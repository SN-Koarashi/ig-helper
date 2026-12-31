import { userIdCache, state, POST_CACHE_MAX_ITEMS } from "../settings";
import {
    logger, getAppID, getCookie, getLSD, getBloks, getDTSG, getSiteData, getJazoest,
    genWebSessionId,
    getHasteBitMapParams,
    getEntryNonce
} from "./general";
import {
    reconcileOwnerFromApiResponse, isOwnerVerifiedThisSession, putUserIdInCache,
    markOwnerVerified, findUsernameByUserId, removeUserIdCacheEntry
} from "./cache";
import { filterResourceData } from "../functions/post";
import { initPersistentCache } from "./persistent_cache";
/*! ESLINT IMPORT END !*/

/**
 * getHighlightStories
 * @description Get a list of all stories in highlight Id. A highlightId isn't a
 *              userId, so there's no "expected username" to check the request
 *              against before it's made (unlike getStories). Once
 *              the response arrives, its owner is used to opportunistically
 *              validate/self-heal the username -> userId cache via
 *              reconcileOwnerFromApiResponse() — this never blocks or delays
 *              serving the resource, since the highlightId already fully
 *              determines the correct content on its own.
 *
 * @param  {Integer}  highlightId
 * @return {Object}
 */
export async function getHighlightStories(highlightId) {
    const api = buildGraphQLData(
        '29299425373007309',
        {
            "initial_reel_id": `highlight:${highlightId}`,
            "reel_ids": [`highlight:${highlightId}`],
            "first": 999,
            "last": 0,
            "__relay_internal__pv__PolarisCommunityNoteStoriesLabelEnabledrelayprovider": true
        },
        "PolarisStoriesV3HighlightsPageQuery",
        "comet.igweb.PolarisProfilePostsTabRoute",
        "xdt_api__v1__feed__reels_media__connection"
    );

    let obj;
    try {
        obj = await requestInstagramAPI(api, {
            label: 'getHighlightStories()',
            isValid: (res) => res?.data?.xdt_api__v1__feed__reels_media__connection != null
        });
    }
    catch (err) {
        logger('getHighlightStories()', 'reject', err.message);
        throw err;
    }

    console.log(obj);

    try {
        const owner = obj?.data?.xdt_api__v1__feed__reels_media__connection?.edges?.[0]?.node?.user;
        const ownerId = owner?.pk ?? owner?.id;
        if (owner?.username && ownerId) {
            await reconcileOwnerFromApiResponse(owner.username, ownerId);
        }
    }
    catch (reconcileErr) {
        logger('getHighlightStories()', 'owner reconciliation failed', reconcileErr);
    }

    return obj;
}

/**
 * getStories
 * @description Get a list of all stories in user Id. When expectedUsername is
 *              provided and hasn't been confirmed yet this session (see
 *              isOwnerVerifiedThisSession()), the resolved owner is checked
 *              against it; on disagreement the cached user id is refreshed live
 *              (see resolveUserIdLive()) and the request is retried once. On
 *              agreement, or once already verified this session, the mapping is
 *              trusted without re-checking until the tab is refreshed.
 *
 * @param  {Integer}  userId
 * @param  {String=}  expectedUsername - Optional owner-mismatch guard.
 * @param  {Boolean=} _retried         - Internal flag to prevent infinite retry loops.
 * @return {Object}
 */
export async function getStories(userId, expectedUsername, _retried) {
    const api = buildGraphQLData(
        "29170422829314651",
        {
            "reel_ids_arr": [userId],
            "__relay_internal__pv__PolarisCommunityNoteStoriesLabelEnabledrelayprovider": true
        },
        "PolarisStoriesV3ReelPageStandaloneQuery",
        "comet.igweb.PolarisProfilePostsTabRoute",
        "xdt_api__v1__feed__reels_media"
    );

    let obj;
    try {
        obj = await requestInstagramAPI(api, {
            label: 'getStories()',
            isValid: (res) => res?.data?.xdt_api__v1__feed__reels_media != null
        });
    }
    catch (err) {
        logger('getStories()', 'reject', err.message);
        throw err;
    }

    logger('getStories()', obj);

    const reel = obj?.data?.xdt_api__v1__feed__reels_media?.reels_media?.[0];
    const reelOwner = reel?.owner || reel?.user;

    const ownerCheckNeeded =
        !!expectedUsername &&
        !_retried &&
        !isOwnerVerifiedThisSession(expectedUsername);
    const canCompareOwner = ownerCheckNeeded && !!reelOwner?.username;
    const ownerMismatch = canCompareOwner && reelOwner.username.toLowerCase() !== expectedUsername.toLowerCase();

    if (ownerMismatch) {
        logger('getStories()', `owner mismatch: expected "${expectedUsername}", got "${reelOwner.username}" — refreshing id`);

        let freshUserInfo;
        try {
            freshUserInfo = await resolveUserIdLive(expectedUsername);
        }
        catch (err) {
            logger('getStories()', 'owner-mismatch refresh failed', err);
            throw 'user_mismatch';
        }

        const freshId = freshUserInfo?.user?.pk ?? freshUserInfo?.user?.id;

        if (freshId && putUserIdInCache(expectedUsername, freshId)) {
            userIdCache.set(expectedUsername.toLowerCase(), freshUserInfo);
        }

        if (freshId && String(freshId) !== String(userId)) {
            return getStories(String(freshId), expectedUsername, true);
        }

        throw 'user_mismatch';
    }

    if (canCompareOwner) {
        // Owner matched what we expected — this mapping is now
        // confirmed for the rest of the tab session.
        markOwnerVerified(expectedUsername);
    }

    return obj;
}

/**
 * getUserIdViaProfileHtml
 * @description Try to resolve a username from Instagram's profile HTML.
 * @param {String} username
 * @return {Promise<Object>}
 */
export async function getUserIdViaProfileHtml(username) {
    const normalized = (username || '').replace(/^@+/, '').trim().toLowerCase();

    if (!normalized) {
        throw new Error('No username provided');
    }

    const profileURL = new URL(
        `/${encodeURIComponent(normalized)}/`,
        'https://www.instagram.com'
    );

    const response = await fetch(profileURL.href, {
        method: 'GET',
        credentials: 'include',
        headers: { Accept: 'text/html' }
    });

    if (!response.ok) {
        throw new Error(`Profile HTML failed with HTTP ${response.status}`);
    }

    const html = await response.text();
    const finalURL = new URL(response.url || profileURL.href);
    const finalUsername = finalURL.pathname.split('/').filter(Boolean)[0] || '';

    // Reject a login/challenge redirect that happens to return HTTP 200.
    if (
        !/(^|\.)instagram\.com$/i.test(finalURL.hostname) ||
        finalUsername.toLowerCase() !== normalized
    ) {
        throw new Error('Profile HTML redirected away from the requested profile');
    }

    const doc = new DOMParser().parseFromString(html, 'text/html');

    const patterns = [
        /"profile_id"\s*:\s*"?(\d+)"?/,
        /"(?:logging_page_id|page_id)"\s*:\s*"profilePage_(\d+)"/,
        /"profilePage_(\d+)"/
    ];

    let id = null;

    for (const pattern of patterns) {
        const match = html.match(pattern);
        if (match) {
            id = match[1];
            break;
        }
    }

    if (!id) {
        const metaId = doc
            .querySelector('meta[property="instapp:owner_user_id"]')
            ?.getAttribute('content');

        if (/^\d+$/.test(metaId || '')) {
            id = metaId;
        }
    }

    if (!id) {
        throw new Error('Profile HTML did not contain a user ID');
    }

    const profilePicUrl =
        doc.querySelector('meta[property="og:image"]')?.getAttribute('content') ??
        null;

    const result = {
        user: {
            id,
            pk: id,
            username: normalized,
            profile_pic_url: profilePicUrl
        }
    };

    logger('getUserIdViaProfileHtml()', result);
    return result;
}

/**
 * getUserIdFromPolarisSearchBoxRefetchableQuery
 * @description Resolve a username through PolarisSearchBoxRefetchableQuery.
 * @param {String} username
 * @return {Promise<Object>}
 */
async function getUserIdFromPolarisSearchBoxRefetchableQuery(username) {
    const normalized = (username || '').replace(/^@+/, '').trim().toLowerCase();

    if (!normalized) {
        throw new Error('No username provided');
    }

    // Doc ID can change when Instagram updates the query.
    const api = buildGraphQLData(
        '27706427925724183',
        {
            "data": {
                "context": "blended",
                "include_reel": "true",
                "query": normalized,
                "rank_token": "",
                "search_surface": "web_top_search"
            },
            "hasQuery": true
        },
        'PolarisSearchBoxRefetchableQuery',
        'comet.igweb.PolarisExploreRoute',
        'xdt_api__v1__fbsearch__topsearch_connection'
    );

    try {
        const obj = await requestInstagramAPI(api, {
            label: 'getUserIdFromPolarisSearchBoxRefetchableQuery()',
            isValid: (res) => res?.data?.xdt_api__v1__fbsearch__topsearch_connection != null
        });

        const users = obj.data.xdt_api__v1__fbsearch__topsearch_connection.users;

        if (!Array.isArray(users) || users.length === 0) {
            throw new Error('Polaris search returned no users');
        }

        // Prefer an exact match, otherwise use the first result.
        const result = users.find((item) =>
            item.user?.username?.toLowerCase() === normalized
        ) ?? users[0];

        if (!result?.user) {
            throw new Error('Polaris search result has no user');
        }

        const rawId = result.user.pk ?? result.user.id;

        if (!rawId) {
            throw new Error('Polaris search result has no user ID');
        }

        const id = String(rawId);
        const userInfo = {
            ...result,
            user: { ...result.user, id, pk: id }
        };

        logger('getUserIdFromPolarisSearchBoxRefetchableQuery()', userInfo);
        return userInfo;
    }
    catch (err) {
        logger('getUserIdFromPolarisSearchBoxRefetchableQuery()', 'reject', err.message);
        throw err;
    }
}

/**
 * resolveUserIdLive
 * @description Resolve a username live, bypassing both caches.
 * Does not show an alert on failure.
 * @param {String} username
 * @return {Promise<Object>}
 */
export async function resolveUserIdLive(username) {
    let profileHtmlError;

    try {
        return await getUserIdViaProfileHtml(username);
    } catch (err) {
        profileHtmlError = err;
        logger(
            'resolveUserIdLive()',
            'profile HTML failed; trying Polaris search',
            err
        );
    }

    try {
        return await getUserIdFromPolarisSearchBoxRefetchableQuery(username);
    } catch (polarisSearchError) {
        const combinedError = new Error(
            'Both profile HTML and Polaris search failed'
        );
        combinedError.profileHtmlError = profileHtmlError;
        combinedError.polarisSearchError = polarisSearchError;

        logger('resolveUserIdLive()', 'both live methods failed', combinedError);
        throw combinedError;
    }
}

/**
 * getUserId
 * @description Orchestrator + caching multi-layer:
 * 1) in-memory Map
 * 2) persistent cache (IndexedDB)
 * 3) profile HTML
 * 4) Polaris GraphQL search
 *
 * @param {String} username
 * @return {Promise<Object>}
 */
export async function getUserId(username) {
    const normalizedUsername =
        (username || state.GL_username || '').toLowerCase();

    if (userIdCache.has(normalizedUsername)) {
        const cachedUserInfo = userIdCache.get(normalizedUsername);
        const cachedId =
            cachedUserInfo?.user?.pk ?? cachedUserInfo?.user?.id;

        if (cachedId && !findUsernameByUserId(cachedId, normalizedUsername)) {
            logger('getUserId()', 'return from cache:', cachedUserInfo);
            return cachedUserInfo;
        }

        logger(
            'getUserId()',
            `invalid in-memory mapping for @${normalizedUsername}; discarding`
        );
        userIdCache.delete(normalizedUsername);
    }

    // Make sure the persistent cache is loaded before falling through to a live lookup.
    await initPersistentCache();
    const persistedId = state.GL_userIdCache?.[normalizedUsername];

    if (persistedId) {
        if (findUsernameByUserId(persistedId, normalizedUsername)) {
            logger(
                'getUserId()',
                `invalid duplicate mapping: @${normalizedUsername} -> ${persistedId}`
            );
            removeUserIdCacheEntry(normalizedUsername);
        } else {
            logger('getUserId()', 'return from persistent cache:', persistedId);

            const userInfo = {
                user: { id: persistedId, pk: persistedId },
                // This cache entry has not yet been confirmed against a live
                // content API response this session.
                _needsOwnerVerification: true
            };

            userIdCache.set(normalizedUsername, userInfo);
            return userInfo;
        }
    }

    try {
        const result = await resolveUserIdLive(normalizedUsername);
        const id = result.user.pk ?? result.user.id;

        if (putUserIdInCache(normalizedUsername, id)) {
            userIdCache.set(normalizedUsername, result);
        }

        return result;
    } catch (searchErr) {
        userIdCache.delete(normalizedUsername);
        logger('getUserId()', 'both live methods failed', searchErr);
        alert(
            'Cannot find user info from getUserId()\nDetails may be in the console.'
        );
        throw searchErr;
    }
}

/**
 * getUserHighSizeProfile
 * @description Get user's high quality avatar image.
 *
 * @param  {Integer}  userId
 * @return {String}
 */
export async function getUserHighSizeProfile(userId) {
    const api = buildGraphQLData(
        "40158838120366999",
        {
            "enable_integrity_filters": true,
            "id": userId,
            "__relay_internal__pv__PolarisCannesGuardianExperienceEnabledrelayprovider": true,
            "__relay_internal__pv__PolarisCASB976ProfileEnabledrelayprovider": false,
            "__relay_internal__pv__PolarisProfileInformTreatmentBannerEnabledrelayprovider": false,
            "__relay_internal__pv__PolarisWebSchoolsEnabledrelayprovider": false,
            "__relay_internal__pv__PolarisProfileRingsGradientEnabledrelayprovider": true,
            "__relay_internal__pv__PolarisRepostsConsumptionEnabledrelayprovider": true,
            "__relay_internal__pv__PolarisShortDramaEnabledrelayprovider": true
        },
        "PolarisProfilePageContentQuery",
        "comet.igweb.PolarisExploreRoute",
        null
    );

    try {
        const obj = await requestInstagramAPI(api, {
            label: 'getUserHighSizeProfile()',
            isValid: (res) => res?.data?.user != null
        });
        logger('getUserHighSizeProfile()', obj);
        return obj.data.user.hd_profile_pic_url_info?.url;
    }
    catch (err) {
        logger('getUserHighSizeProfile()', 'reject', err);
        throw err;
    }
}

/**
 * getPostMediaWithProvider
 * @description Unified aggregation point for post resources.
 *
 * @param  {String}  postPath
 * @return {Promise<{ type: 'GraphQL', data: Object }>}
 */
export async function getPostMediaWithProvider(postPath) {
    if (state.GL_dataCache.posts && state.GL_dataCache.posts[postPath]) {
        logger('getPostMediaWithProvider() Fetch from memory cache:', postPath);
        return state.GL_dataCache.posts[postPath];
    }

    let result = await getMediaList(postPath);

    try {
        const resource = filterResourceData(result.data);
        const ownerId = resource.owner?.pk ?? resource.owner?.id;
        if (resource.owner?.username && ownerId) {
            await reconcileOwnerFromApiResponse(resource.owner.username, ownerId);
        }
    }
    catch (err) {
        logger('getPostMediaWithProvider()', 'owner reconciliation failed', err);
    }

    if (state.GL_dataCache.posts && postPath) {
        // Keep the session cache bounded (oldest entry first)
        const cachedPostKeys = Object.keys(state.GL_dataCache.posts);
        if (cachedPostKeys.length >= POST_CACHE_MAX_ITEMS) {
            delete state.GL_dataCache.posts[cachedPostKeys[0]];
        }
        state.GL_dataCache.posts[postPath] = result;
    }

    return result;
}

export async function getMediaList(postPath) {
    if (!postPath) throw "NOPATH";

    const api = buildGraphQLData(
        '30469030499366397',
        {
            "shortcode": postPath,
            "__relay_internal__pv__PolarisLinksInMediaEnabledrelayprovider": true
        },
        'PolarisPostActionLoadPostQueryShortcodeQuery',
        'comet.igweb.PolarisProfilePostsTabRoute',
        null,
        true
    );

    try {
        const obj = await requestInstagramAPI(api, {
            label: 'getMediaList()',
            isValid: (res) => res?.data?.xdt_api__v1__media__shortcode__web_info?.items?.[0] != null
        });
        logger("getMediaList()", obj);

        return { type: 'GraphQL', data: obj.data.xdt_api__v1__media__shortcode__web_info.items[0] };
    }
    catch (err) {
        logger('getMediaList()', 'reject', err.message);
        throw err;
    }
}


/**
 * requestInstagramAPI
 * @description Send a request built by buildGraphQLData() to Instagram's own API
 *              and return the parsed JSON.
 *
 *              GM_xmlhttpRequest is tried first: it can send the Sec-Ch-Dpr /
 *              Sec-Ch-Viewport-Width headers that make Instagram return the
 *              largest image candidates. It is sent by the userscript manager
 *              with the browser's default cookie store, though, so inside a
 *              container tab (e.g. Brave Containers) it is not logged in as the
 *              tab is. When it fails, the request is sent again with the page's
 *              fetch(), which uses the tab's own cookies but drops every Sec-*
 *              header.
 *
 *              Once GM_xmlhttpRequest has failed and fetch() has worked,
 *              fetch() goes first for the rest of the tab session (and the other
 *              way round), so a container tab does not pay for a failing request
 *              every time.
 *
 * @param  {{url: String, body: FormData, headers: Object}} api - From buildGraphQLData()
 * @param  {Object}    options
 * @param  {String}    options.label   - Caller name for the logger
 * @param  {Function=} options.isValid - (json) => Boolean. A response it rejects
 *                                       counts as a failure and triggers the fallback.
 * @return {Promise<Object>} Parsed JSON response
 */
export async function requestInstagramAPI(api, { label = 'requestInstagramAPI()', isValid = (res) => res?.data != null } = {}) {
    const transports = [
        { name: 'GM_xmlhttpRequest', send: sendViaGMXmlHttpRequest },
        { name: 'fetch', send: sendViaPageFetch }
    ];

    if (state.GL_apiPreferPageFetch) {
        transports.reverse();
    }

    let lastError;

    for (const [index, { name, send }] of transports.entries()) {
        try {
            const { status, text } = await send(api);
            const obj = parseInstagramAPIResponse(status, text, isValid);

            if (index > 0) {
                state.GL_apiPreferPageFetch = (name === 'fetch');
                logger(label, `${name} succeeded after ${transports[0].name} failed; trying ${name} first from now on`);
            }

            return obj;
        }
        catch (err) {
            logger(label, `${name} failed`, err?.message ?? err);
            lastError = err;
        }
    }

    throw lastError;
}

/**
 * sendViaGMXmlHttpRequest
 * @description Send an API request through GM_xmlhttpRequest with every header.
 *
 * @param  {{url: String, body: FormData, headers: Object}} api
 * @return {Promise<{status: Number, text: String}>}
 */
function sendViaGMXmlHttpRequest(api) {
    return new Promise((resolve, reject) => {
        GM_xmlhttpRequest({
            method: "POST",
            url: api.url,
            data: api.body,
            headers: api.headers,
            onload: (response) => resolve({
                status: response.status,
                text: response.responseText ?? response.response
            }),
            onerror: (err) => reject(new Error('GM_xmlhttpRequest network error' + (err?.error ? `: ${err.error}` : ''))),
            ontimeout: () => reject(new Error('GM_xmlhttpRequest timed out')),
            onabort: () => reject(new Error('GM_xmlhttpRequest aborted'))
        });
    });
}

/**
 * sendViaPageFetch
 * @description Send an API request through fetch() with the tab's own cookies.
 *              Sec-* headers are left out: fetch() is not allowed to set them.
 *
 * @param  {{url: String, body: FormData, headers: Object}} api
 * @return {Promise<{status: Number, text: String}>}
 */
async function sendViaPageFetch(api) {
    const headers = Object.fromEntries(
        Object.entries(api.headers).filter(([name]) => !/^sec-/i.test(name))
    );

    const response = await fetch(api.url, {
        method: 'POST',
        body: api.body,
        headers,
        credentials: 'include'
    });

    return { status: response.status, text: await response.text() };
}

/**
 * parseInstagramAPIResponse
 * @description Parse an API response, throwing when it is not a usable result.
 *
 * @param  {Number}   status
 * @param  {String}   text
 * @param  {Function} isValid
 * @return {Object}
 */
function parseInstagramAPIResponse(status, text, isValid) {
    let obj;

    try {
        obj = JSON.parse(text);
    }
    catch (err) {
        throw new Error(`Non-JSON response (HTTP ${status}): ${err.message}`);
    }

    const ok = status >= 200 && status < 300;

    if (!ok || !isValid(obj)) {
        const apiError = obj?.errors
            ?.map((error) => error?.message)
            .filter(Boolean)
            .join('; ') || obj?.message;

        throw new Error(
            (ok ? `Unexpected response (HTTP ${status})` : `Request failed with HTTP ${status}`) +
            (apiError ? `: ${apiError}` : '')
        );
    }

    return obj;
}

export function buildGraphQLData(docId, variables, friendlyName, crn, rootName, isAPI = false) {
    const siteData = getSiteData();
    const hasteData = getHasteBitMapParams();

    logger('buildGraphQLData', { docId, variables, friendlyName, crn, rootName, siteData, hasteData, nonce: getEntryNonce() });

    let body = {
        av: getCookie('ds_user_id') || '0',
        fb_api_caller_class: 'RelayModern',
        fb_api_req_friendly_name: friendlyName,
        server_timestamps: 'true',
        doc_id: docId,
        lsd: getLSD(),
        fb_dtsg: getDTSG(),
        __hs: siteData?.haste_session || '',
        __hsi: siteData?.hsi || '',
        __rev: siteData?.client_revision || '',
        __spin_r: siteData?.__spin_r || '',
        __spin_b: siteData?.__spin_b || '',
        __spin_t: siteData?.__spin_t || '',
        __comet_req: siteData?.comet_env || '',
        ...hasteData,
        __ccg: 'EXCELLENT',
        dpr: '3',
        jazoest: getJazoest(getDTSG()),
        __user: '0',
        __a: '1',
        __d: 'www',
        __req: '1',
        __s: genWebSessionId(),
        variables: JSON.stringify(variables)
    };

    if (crn) {
        body.__crn = crn;
    }

    let headers = {
        // "User-Agent": webViewAgent,
        'Dpr': '3',
        'Sec-Ch-Dpr': '3',
        'Viewport-Width': '3840',
        'Sec-Ch-Viewport-Width': '3840',
        'X-IG-App-ID': getAppID() || '0',
        'X-CSRFToken': getCookie('csrftoken') || '',
        'X-Fb-Friendly-Name': friendlyName,
        'X-Fb-Lsd': getLSD(),
        'X-Bloks-Version-ID': getBloks(),
        'X-Asbd-ID': '359341',
        'X-Fb-Entry-Nonce': getEntryNonce()
    };

    if (rootName) {
        headers['X-Root-Field-Name'] = rootName;
    }

    const formData = new FormData();

    for (const [key, value] of Object.entries(body)) {
        formData.append(key, value);
    }

    return {
        url: new URL(isAPI ? '/api/graphql' : '/graphql/query', window.location.origin).href,
        body: formData,
        headers
    };
}

/**
 * isReelsMediaVideo
 * @description Determine whether a Instagram Stories GraphQL item is a video.
 *              Media type is decided from the API item itself; image cache
 *              presence must never be used to infer the media type.
 *
 * @param  {Object} item
 * @return {Boolean}
 */
export function isReelsMediaVideo(item) {
    if (!item) return false;
    if (item.is_video === true) return true;
    if (item.is_video === false) return false;
    if (item.video_versions?.length) return true;
    if (item.video_resources?.length) return true;
    if (item.video_dash_manifest) return true;
    if (item.media_type != null) return item.media_type !== 1;
    return false;
}