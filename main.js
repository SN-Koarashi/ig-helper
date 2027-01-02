// ==UserScript==
// @name               IG Helper
// @name:ar            أداة IG
// @name:de            IG-Helfer
// @name:es            Ayudante de IG
// @name:fr            Assistant IG
// @name:id            Asisten IG
// @name:it            Assistente IG
// @name:ja            IG助手
// @name:ko            IG조수
// @name:pt-BR         Assistente do IG
// @name:ro            IG Helper
// @name:ru            Помощник IG
// @name:th            ตัวช่วย IG
// @name:tr            IG Yardımcısı
// @name:vi            Trợ lý IG
// @name:zh-CN         IG小助手
// @name:zh-TW         IG小精靈
// @namespace          https://github.snkms.com/
// @version            5.6.4
// @description        Download photos and videos from Instagram posts in one click, including Stories, Reels, and profile pictures.
// @description:ar     نزّل صورًا ومقاطع فيديو من منشورات Instagram بنقرة واحدة، بما في ذلك القصص وReels وصور الملف الشخصي.
// @description:de     Lade Fotos und Videos aus Instagram-Beiträgen mit einem Klick herunter, einschließlich Stories, Reels und Profilbildern.
// @description:es     Descarga fotos y videos de publicaciones de Instagram con un clic, incluyendo Stories, Reels y fotos de perfil.
// @description:fr     Téléchargez en un clic les photos et vidéos des publications Instagram, y compris les Stories, les Reels et les photos de profil.
// @description:id     Unduh foto dan video dari postingan Instagram dalam satu klik, termasuk Stories, Reels, dan foto profil.
// @description:it     Scarica foto e video dai post di Instagram con un solo clic, incluse Storie, Reels e foto del profilo.
// @description:ja     Instagramの投稿の写真や動画をワンクリックでダウンロード。ストーリー、リール、プロフィール写真にも対応。
// @description:ko     한 번의 클릭으로 Instagram 게시물의 사진과 동영상을 다운로드하고, 스토리, 릴스, 프로필 사진도 지원합니다.
// @description:pt-BR  Baixe fotos e vídeos de publicações do Instagram com um clique, incluindo Stories, Reels e fotos de perfil.
// @description:ro     Descarcă cu un singur clic fotografii și videoclipuri din postările Instagram, inclusiv storyuri, reels și fotografii de profil.
// @description:ru     Скачивайте фото и видео из публикаций Instagram в один клик, включая Stories, Reels и фото профиля.
// @description:th     ดาวน์โหลดรูปภาพและวิดีโอจากโพสต์ Instagram ได้ในคลิกเดียว รวมถึง Stories, Reels และรูปโปรไฟล์.
// @description:tr     Instagram gönderilerindeki fotoğraf ve videoları tek tıkla indirin; Hikayeler, Reels ve profil fotoğrafları da dahildir.
// @description:vi     Tải xuống ảnh và video từ bài viết trên Instagram chỉ với một cú nhấp, bao gồm Stories, Reels và ảnh đại diện.
// @description:zh-CN  一键下载 Instagram 帖子中的照片和视频，还包括快拍、Reels 和头像。
// @description:zh-TW  一鍵下載 Instagram 貼文中的照片、影片，還包含限時動態、Reels 與大頭貼。
// @author             SN-Koarashi (5026)
// @match              https://*.instagram.com/*
// @grant              GM_addStyle
// @grant              GM_download
// @grant              GM_getResourceText
// @grant              GM_getValue
// @grant              GM_info
// @grant              GM_notification
// @grant              GM_openInTab
// @grant              GM_registerMenuCommand
// @grant              GM_setValue
// @grant              GM_unregisterMenuCommand
// @grant              GM_xmlhttpRequest
// @connect            cdn.jsdelivr.net
// @connect            i.instagram.com
// @connect            raw.githubusercontent.com
// @require            https://cdn.jsdelivr.net/npm/mediabunny@1.34.5/dist/bundles/mediabunny.min.cjs#sha256-wUFR+x2bDvpqgMAVGy2CvGvULyjTGvGy4UUAm8rae5U=
// @require            https://code.jquery.com/jquery-4.0.0.min.js#sha256-OaVG6prZf4v69dPg6PhVattBXkcOWQB62pdZ3ORyrao=
// @resource           INTERNAL_CSS https://cdn.jsdelivr.net/gh/SN-Koarashi/ig-helper@master/style.css
// @resource           LOCALE_MANIFEST https://cdn.jsdelivr.net/gh/SN-Koarashi/ig-helper@master/locale/manifest.json
// @supportURL         https://github.com/SN-Koarashi/ig-helper/
// @contributionURL    https://ko-fi.com/snkoarashi
// @icon               https://www.google.com/s2/favicons?domain=www.instagram.com&sz=32
// @compatible         chrome >= 100
// @compatible         edge >= 100
// @compatible         firefox >= 100
// @license            GPL-3.0-only
// @run-at             document-idle
// ==/UserScript==

// eslint-disable-next-line no-unused-vars
(function ($, Mediabunny) {
    'use strict';

    /* initial */

    /******** USER SETTINGS ********/
    // !!! DO NOT CHANGE THIS AREA !!!
    // ??? PLEASE CHANGE SETTING WITH MENU ???
    const USER_SETTING = {
        'AUTO_RENAME': true,
        'FORCE_JPG_EXTENSION': false,
        'MATCH_VIDEO_FILENAME_TO_THUMBNAIL': false,
        'CAPTURE_IMAGE_VIA_MEDIA_CACHE': true,
        'CHECK_FOR_UPDATE': true,
        'DIRECT_DOWNLOAD_ALL': false,
        'DIRECT_DOWNLOAD_STORY': false,
        'DIRECT_DOWNLOAD_VISIBLE_RESOURCE': false,
        'DISABLE_VIDEO_LOOPING': false,
        'FORCE_FETCH_ALL_RESOURCES': true,
        'HTML5_VIDEO_CONTROL': false,
        'MODIFY_RESOURCE_EXIF': false,
        'MODIFY_VIDEO_VOLUME': false,
        'AUTO_UNMUTE': false,
        'PREFER_DASH_MANIFEST': false,
        'NEW_TAB_OPEN_HIGHEST_VIDEO': false,
        'DASH_MANIFEST_STORIES_AND_HIGHLIGHTS_ONLY': false,
        'REDIRECT_CLICK_USER_STORY_PICTURE': false,
        'RENAME_PUBLISH_DATE': true,
        'SCROLL_BUTTON': true,
        'SKIP_VIEW_STORY_CONFIRM': false,
        'SKIP_SHARED_WITH_YOU_DIALOG': false,
        'USE_EXTERNAL_DOWNLOAD_MODE': false
    };

    const PARENT_CHILD_MAPPING = {
        'AUTO_RENAME': [
            'RENAME_PUBLISH_DATE'
        ],
        'PREFER_DASH_MANIFEST': [
            'NEW_TAB_OPEN_HIGHEST_VIDEO',
            'DASH_MANIFEST_STORIES_AND_HIGHLIGHTS_ONLY'
        ]
    };

    // Legacy name -> current name. When several legacy names map to the same current
    // name, list the newest first: the first one found is the one that is kept.
    const LEGACY_SETTING_MIGRATIONS = {
        'PREFER_DASH_MANIFEST_FOR_STORIES_AND_HIGHLIGHTS': 'PREFER_DASH_MANIFEST',
        'PREFER_DASH_MANIFEST_FOR_REELS_MEDIA_API': 'PREFER_DASH_MANIFEST',
        'NEW_TAB_OPEN_HIGHEST_VIDEO_VIA_GRAPHQL': 'NEW_TAB_OPEN_HIGHEST_VIDEO',
        'NEW_TAB_OPEN_HIGHEST_VIDEO_VIA_REELS_MEDIA_API': 'NEW_TAB_OPEN_HIGHEST_VIDEO'
    };

    const DEFAULT_RENAME_FORMAT = '%USERNAME%-%SOURCE_TYPE%-%SHORTCODE%-%YEAR%%MONTH%%DAY%_%HOUR%%MINUTE%%SECOND%_%ORIGINAL_NAME_FIRST%';

    const IMAGE_CACHE_KEY = 'URLS_OF_IMAGES_TEMPORARILY_STORED';
    const IMAGE_CACHE_MAX_AGE = 12 * 60 * 60 * 1000;
    const IMAGE_MAX_CACHE_ITEMS = 500;
    const POST_CACHE_MAX_ITEMS = 30;
    // Video sources (video_versions + video_dash_manifest) kept for popup list items.
    const VIDEO_SOURCE_MAX_CACHE_ITEMS = 100;

    const USER_ID_CACHE_KEY = 'USER_IDS_STORED';
    const USER_ID_MAX_CACHE_ITEMS = 1000;

    // Persistent caches live in IndexedDB (see utils/cache.js); settings stay in GM storage.
    const PERSISTENT_CACHE_DB_NAME = 'IG_HELPER';
    const PERSISTENT_CACHE_DB_VERSION = 1;
    const PERSISTENT_CACHE_STORE_NAME = 'DATA_CACHE';
    const PERSISTENT_CACHE_FLUSH_DELAY = 500;
    // Cache key -> `state` field holding its in-memory copy.
    const PERSISTENT_CACHE_BINDINGS = {
        [IMAGE_CACHE_KEY]: 'GL_imageCache',
        [USER_ID_CACHE_KEY]: 'GL_userIdCache'
    };
    /*******************************/

    // Icon download by Google Fonts Material Icon & Lucide
    const SVG = {
        DOWNLOAD: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-download-icon lucide-download"><path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/></svg>',
        TAGGED_PROFILES: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-at-sign-icon lucide-at-sign"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/></svg>',
        NEW_TAB: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-external-link-icon lucide-external-link"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
        THUMBNAIL: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-image-icon lucide-image"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>',
        DOWNLOAD_ALL: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cloud-download-icon lucide-cloud-download"><path d="M12 13v8l-4-4"/><path d="m12 21 4-4"/><path d="M4.393 15.269A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.436 8.284"/></svg>',
        CLOSE: '<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#000000"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"/></svg>',
        FULLSCREEN: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-maximize-icon lucide-maximize"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/></svg>',
        TURN_DEG: '<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#1f1f1f"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M7.34 6.41L.86 12.9l6.49 6.48 6.49-6.48-6.5-6.49zM3.69 12.9l3.66-3.66L11 12.9l-3.66 3.66-3.65-3.66zm15.67-6.26C17.61 4.88 15.3 4 13 4V.76L8.76 5 13 9.24V6c1.79 0 3.58.68 4.95 2.05 2.73 2.73 2.73 7.17 0 9.9C16.58 19.32 14.79 20 13 20c-.97 0-1.94-.21-2.84-.61l-1.49 1.49C10.02 21.62 11.51 22 13 22c2.3 0 4.61-.88 6.36-2.64 3.52-3.51 3.52-9.21 0-12.72z"/></svg>'
    };

    /*******************************/

    // FIX: resourceCountSelector moved to module scope — was previously re-declared
    // inside every createDownloadButton() invocation, and also referenced from the
    // body-level delegated handlers added below.

    // Improve the selector by using the value from the getVisibleNodeIndex function in 'const $viewport'.
    //const resourceCountSelector = '*:not([data-pagelet])>*:not([role]):not([data-pagelet])>*>*>*[role]>*>ul[class] li[style]~li[class]';
    const resourceCountSelector = '*:not([data-pagelet])>*:not([role])>*:not([style])>*>*[role="presentation"]>*>ul[class]>li[style]~li[class][style]';

    /*******************************/
    const checkInterval = 250;
    const style = GM_getResourceText("INTERNAL_CSS");
    const locale_manifest = JSON.parse(GM_getResourceText("LOCALE_MANIFEST"));

    const userIdCache = new Map();
    // export const webViewAgent = "Mozilla/5.0 (Linux; Android 14; Build/UP1A.231005.007; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/156.0.8078.51 Mobile Safari/537.36 Instagram 452.1.0.53.64 Android (34/14; 520dpi; 1220x2712; Pixel; rothko; mt6989; en_US; 1096920925; IABMV/1)";
    // Session-only hot cache for media discovered during the current page session.
    // Persistent media entries remain in state.GL_imageCache and are not preloaded here.
    const mediaCache = new Map();

    // Runtime state of the persistent cache manager (utils/cache.js). Kept here because
    // cache.js is bundled after initial.js, which calls the manager at startup.
    const persistentCacheStore = {
        backend: null,          // 'indexeddb' | 'gm'; null until initPersistentCache() settles
        db: null,
        readyPromise: null,
        values: new Map(),      // cache key -> in-memory value (same object as its state field)
        pending: new Set(),     // cache keys waiting to be written
        flushTimer: null,
        flushChain: Promise.resolve(true)
    };

    // OPTIMIZATION: Cached jQuery body reference — used in many places, jQuery 4
    // creates a new wrapper for each $('body') call. Reusing $body avoids that
    // overhead while remaining 100% behavior-compatible.
    const $body = $('body');

    var state = {
        videoVolume: (GM_getValue('G_VIDEO_VOLUME')) ? GM_getValue('G_VIDEO_VOLUME') : 1,
        // FIX: simple mutexes for onStory()/onHighlightsStory() to prevent
        // two concurrent downloads from starting when the user clicks/presses Alt+S
        // rapidly on successive stories.
        storyDownloadInProgress: false,
        highlightDownloadInProgress: false,
        fileRenameFormat: (GM_getValue('G_RENAME_FORMAT')) ? GM_getValue('G_RENAME_FORMAT') : DEFAULT_RENAME_FORMAT,
        registerMenuIds: [],
        locale: {},
        lang: GM_getValue('UI_LANGUAGE') || navigator.language || navigator.userLanguage,
        currentURL: location.href,
        GL_lastSeenURL: location.href,
        firstStarted: false,
        pageLoaded: false,
        GL_logger: [],
        GL_referrer: null,
        GL_postPath: null,
        GL_username: null,
        GL_repeat: null,
        GL_dataCache: {
            stories: {},
            highlights: {},
            highlightTotal: {},
            posts: {},
            storyTaggedProfiles: {
                profiles: {},
                requests: {
                    stories: {},
                    highlights: {}
                }
            }
        },
        // Exactly one of these two MutationObservers is connected at any time:
        // GL_pageObserver on regular pages, GL_storyObserver on /stories/*.
        GL_pageObserver: null,
        GL_storyObserver: null,
        GL_pageTick: null,
        GL_storyDebounce: null,
        GL_routeTimer: null,
        GL_routeWatchdog: null,
        GL_waitingForVisible: false,
        GL_dialogTimer: null,
        GL_profileTimer: null,
        GL_reelsTimer: null,
        // Auto-unmute: true after the user muted manually (in memory only, cleared on manual unmute or refresh)
        GL_unmuteManual: false,
        // true once GM_xmlhttpRequest failed and fetch() worked for an Instagram API
        // request (e.g. in a container tab): requestInstagramAPI() then tries fetch() first.
        GL_apiPreferPageFetch: false,
        // Filled from IndexedDB by initPersistentCache(); empty until then.
        GL_imageCache: {},
        GL_userIdCache: {},
        // Media ID -> { video_versions, video_dash_manifest } of popup list videos,
        // so a popup download can still pick the DASH manifest (see registerVideoSource()).
        GL_videoSources: new Map(),
        GL_weakCache: {
            overlay: new WeakMap(),
            mutedButton: new WeakMap(),
            // Auto-unmute: video -> source already handled / video with a retry loop running
            unmuteDone: new WeakMap(),
            unmutePending: new WeakSet(),
        },
        debugHotkeyKeyCode: (GM_getValue('G_HOTKEY_DEBUG_KEYCODE')) ? GM_getValue('G_HOTKEY_DEBUG_KEYCODE') : 90,
        settingsHotkeyKeyCode: (GM_getValue('G_HOTKEY_SETTINGS_KEYCODE')) ? GM_getValue('G_HOTKEY_SETTINGS_KEYCODE') : 87,
        keySettingsHotkeyKeyCode: (GM_getValue('G_HOTKEY_KEY_SETTINGS_KEYCODE')) ? GM_getValue('G_HOTKEY_KEY_SETTINGS_KEYCODE') : 67,
        downloadStoryHotkeyKeyCode: (GM_getValue('G_HOTKEY_DOWNLOAD_STORY_KEYCODE')) ? GM_getValue('G_HOTKEY_DOWNLOAD_STORY_KEYCODE') : 83,
        reloadScriptHotkeyKeyCode: (GM_getValue('G_HOTKEY_RELOAD_SCRIPT_KEYCODE')) ? GM_getValue('G_HOTKEY_RELOAD_SCRIPT_KEYCODE') : 82,
        /**
         * resourceObserver
         * @description A single IntersectionObserver shared by all posts. It replaces the
         *              per-post IntersectionObserver + MutationObserver pairs, which kept
         *              detached posts alive while scrolling through a long feed.
         */
        resourceObserver: null,
        /**
         * translationCache
         * @description Result of translateText(). Rebuilding it sorts and joins every
         *              translation, and _i18n() is called several times per post, so it
         *              is built once and reset (set to null) whenever state.locale changes.
         */
        translationCache: null,
        // Page key the image viewer was opened on (null while it is closed); used by
        // handleRouteChange() to close the viewer when the user navigates away.
        imageViewerPageKey: null
    };

    // Observer state (module scope so it exists before the first route check)
    const ROUTE_MAX_RETRIES = 120; // ~30s at checkInterval

    /**
     * postContexts
     * @description Per-post context (containers and button templates) used by the
     *              shared resource observer. A WeakMap keyed by the post element, so
     *              entries disappear together with the post when Instagram removes it
     *              from the feed.
     */
    const postContexts = new WeakMap();

    /**
     * observedSlides
     * @description Elements currently registered on the shared resource observer.
     *              Instagram can unmount a post while it is off-screen; the observer
     *              then never fires a callback for it (its intersection state does
     *              not change), so it would stay observed, and retained, until the
     *              next route change. pruneDetachedSlides() releases those elements.
     */
    const observedSlides = new Set();

    // Work queued by the page observer, flushed once per tick.
    const pageQueue = {
        posts: false,
        slides: new Set(),
        videos: new Set()
    };

    /*******************************/

    // Delayed initialization to avoid React Hydration errors
    setTimeout(() => {
        // initialization script
        initSettings();
        GM_addStyle(style);
        GM_addStyle(`
        ._acay + .x24i39r { top: 37px !important; }
    `);
        registerMenuCommand();

        getTranslationText(state.lang).then((res) => {
            state.locale[state.lang] = res;
            state.translationCache = null;
            repaintingTranslations();
            registerMenuCommand();
            checkingScriptUpdate(300);
        }).catch((err) => {
            registerMenuCommand();
            checkingScriptUpdate(300);

            if (!state.lang.startsWith('en')) {
                console.error('getTranslationText catch error:', err);
            }
        });

        logger('Script Loaded', GM_info.script.name, 'version:', GM_info.script.version);
        registerPostClickHandlers();
        // Load persistent caches from IndexedDB, then drop expired image entries.
        initPersistentCache().then(() => purgeCache());
        initRouteWatcher();
        // Videos that started playing before the settings were loaded
        autoUnmuteAll();
    }, 1500);
    /*******************************/

    /*******************************/
    // Route handling

    /**
     * scheduleRouteCheck
     * @description Debounced entry point of the route handler. Replaces the old
     *              always-running Main Timer: it is triggered by navigation events
     *              and only retries (bounded) while Instagram is still rendering.
     *
     * @param  {Integer}  [delay=0]   - Delay in milliseconds
     * @param  {Integer}  [attempt=0] - Retry counter (0 for a fresh navigation)
     * @return {void}
     */
    function scheduleRouteCheck(delay = 0, attempt = 0) {
        clearTimeout(state.GL_routeTimer);
        state.GL_routeTimer = setTimeout(() => handleRouteChange(attempt), delay);
    }

    /**
     * scheduleRouteCheckWhenVisible
     * @description Run a fresh route check the next time the tab becomes visible,
     *              instead of polling while it is hidden (e.g. a tab restored in the
     *              background at browser startup, where Instagram may keep its splash
     *              screen up for a long time). Registers at most one listener.
     *
     * @return {void}
     */
    function scheduleRouteCheckWhenVisible() {
        if (state.GL_waitingForVisible) return;
        state.GL_waitingForVisible = true;

        const onVisible = () => {
            if (document.hidden) return;

            document.removeEventListener('visibilitychange', onVisible);
            state.GL_waitingForVisible = false;
            scheduleRouteCheck();
        };

        document.addEventListener('visibilitychange', onVisible);
    }

    /**
     * notifyIfUrlChanged
     * @description Schedule a route check once per URL change. Called from the
     *              MutationObserver callbacks, so a client-side navigation is
     *              detected on the very first DOM mutation it causes, even on engines
     *              without the Navigation API (no polling latency).
     *
     * @return {void}
     */
    function notifyIfUrlChanged() {
        if (state.GL_lastSeenURL !== location.href) {
            state.GL_lastSeenURL = location.href;
            scheduleRouteCheck();
        }
    }

    /**
     * initRouteWatcher
     * @description Listen for client-side navigation (pushState/replaceState/popstate).
     *              Uses the Navigation API where available; a low-frequency URL
     *              check is registered only as a fallback for engines without it,
     *              because a userscript sandbox cannot reliably hook the page's own
     *              history.pushState.
     *
     * @return {void}
     */
    function initRouteWatcher() {
        const onNavigate = () => {
            state.GL_lastSeenURL = location.href;
            scheduleRouteCheck();
        };

        if (window.navigation && typeof window.navigation.addEventListener === 'function') {
            window.navigation.addEventListener('currententrychange', onNavigate);
        }
        else {
            state.GL_routeWatchdog = setInterval(notifyIfUrlChanged, 1000);
        }

        window.addEventListener('popstate', onNavigate);
        window.addEventListener('hashchange', onNavigate);

        // Initial page load
        scheduleRouteCheck();
    }

    /**
     * handleRouteChange
     * @description Detect the current route and initialize the matching feature
     *              (posts, reels, profile, stories, highlights). Formerly the body
     *              of the Main Timer.
     *
     * @param  {Integer}  attempt - Retry counter
     * @return {void}
     */
    function handleRouteChange(attempt) {
        // The image viewer belongs to the page it was opened on: close it as soon as
        // the page changes (back/forward, SPA navigation), just like the injected
        // buttons. Only ?img_index= changes (carousel slides) keep it open.
        // Done before any early return below, so excluded routes are covered too.
        if (state.imageViewerPageKey && state.imageViewerPageKey !== getPageKey()) {
            removeImageViewer();
        }

        // page still loading: check again shortly
        // Bounded like the retry at the end of this function; a hidden tab (or one
        // that ran out of retries) waits for the tab to become visible instead.
        if ($('div#splash-screen').length > 0 && !$('div#splash-screen').is(':hidden')) {
            state.pageLoaded = false;

            if (!document.hidden && attempt < ROUTE_MAX_RETRIES) {
                scheduleRouteCheck(checkInterval, attempt + 1);
            }
            else {
                scheduleRouteCheckWhenVisible();
            }
            return;
        }

        // unnecessary route
        if (
            location.pathname.match(/^\/(explore(\/.*)?|challenge\/?.*|direct\/?.*|qr\/?|accounts\/.*|emails\/.*|language\/?.*?|your_activity\/?.*|settings\/help(\/.*)?$)$/ig) ||
            !location.hostname.startsWith('www.') || location.pathname.startsWith('/auth_platform/codeentry/') || location.pathname.startsWith('/auth_platform/recaptcha/') ||
            location.pathname.startsWith('/challenge/') || location.pathname.startsWith('/consent/') || location.pathname.startsWith('/accounts/') ||
            ((location.pathname.endsWith('/followers/') || location.pathname.endsWith('/following/')) && ($(`body > div[class]:not([id^="mount"]) div div[role="dialog"]`).length > 0))
        ) {
            state.pageLoaded = false;
            stopAllObservers();
            return;
        }

        // Only ?img_index= differs (carousel slide change): still the same page
        const isOnlyParamChange = state.firstStarted && state.pageLoaded
            && getPageKey(state.currentURL) === getPageKey();

        //if ((state.currentURL != location.href || !state.firstStarted || !state.pageLoaded) && $('section .html-div').length && !$('[data-visualcompletion="loading-state"]').length) {
        const needsRun = (state.currentURL != location.href || !state.firstStarted || !state.pageLoaded);

        // 'section .html-div' only appears once the splash screen (with the IG logo) is gone,
        // so it signals that the page has finished loading
        if (needsRun && $('section .html-div').length) {
            logger('Route handler', 'triggering');

            // Do not destroy active post observers or reset post state if we are simply switching carousel slides on the same post
            if (!isOnlyParamChange) {
                clearInterval(state.GL_repeat);
                clearInterval(state.GL_dialogTimer);
                clearInterval(state.GL_profileTimer);
                clearInterval(state.GL_reelsTimer);
                cleanupPostObservers();
                state.pageLoaded = false;
            }

            // Keep exactly one MutationObserver connected for the current route
            // (stories/highlights vs. every other page). Idempotent.
            syncObservers();

            // Posts that were processed before the route change lost their observation
            // (the shared resource observer was just disconnected): register them again.
            rearmProcessedPosts();

            state.firstStarted = true;
            state.currentURL = location.href;

            // Non-existent profile page: its 'section main > div' has an inline style attribute,
            // so there is nothing to hook onto.
            if (!$('section main > div:not([style])').length) {
                logger('Route handler', 'nothing to hook onto, stopped');
                state.GL_referrer = location.pathname;
                return;
            }

            // Auto-skip "X shared this with you" dialog on any ?igsh= link
            if (USER_SETTING.SKIP_SHARED_WITH_YOU_DIALOG && window.location.search.includes("igsh")) {
                let tries = 0;
                const skipTimer = setInterval(() => {
                    tries += 1;

                    // stop early if URL no longer has ?igsh (navigation changed)
                    if (!window.location.search.includes("igsh")) {
                        clearInterval(skipTimer);
                        return;
                    }

                    skipSharedWithYouDialog();

                    if (tries >= 20) {
                        clearInterval(skipTimer);
                    }
                }, 200);
            }

            if (location.pathname.startsWith("/p/") || location.pathname.match(/^\/(.*?)\/(p|reel)\//ig) || location.pathname.startsWith("/reel/")) {
                state.GL_dataCache.stories = {};
                state.GL_dataCache.highlights = {};

                logger('isDialog');

                // This is a delayed function call that prevents the dialog element from appearing before the function is called.
                let dialogTries = 0;
                clearInterval(state.GL_dialogTimer);
                state.GL_dialogTimer = setInterval(() => {
                    // Give up after ~10s so the interval can never run forever
                    if (++dialogTries > 100) {
                        clearInterval(state.GL_dialogTimer);
                        return;
                    }

                    // body > div[id^="mount"] section nav + div > article << (mobile page in single post) >>
                    // section:visible > main > div > div > div > div > div > hr << (single foreground post in page, non-floating // <hr> element here is literally the line beneath poster's username) >>
                    // section:visible > main > div > div > article > div > div > div > div > div > header (is the same as above, except that this is on the route of the /{username}/p/{shortcode} structure)
                    // section:visible > main > div > div.xdt5ytf << (former CSS selector for single foreground post in page, non-floating) >>
                    // <hr> is much more unique element than "div.xdt5ytf"
                    if ($(`body > div[class]:not([id^="mount"]) div div[role="dialog"] article,
                                section:visible > main > div > div > div > div > div > hr,
                                body > div[id^="mount"] section nav + div > article,
                                section:visible > main > div > div > article > div > div > div > div > div > header
                            `).length > 0) {
                        clearInterval(state.GL_dialogTimer);

                        // This is to prevent the detection of the "Modify Video Volume" setting from being too slow.
                        setTimeout(() => {
                            clearInterval(state.GL_repeat);
                            state.GL_repeat = null;
                            onReadyMyDW(false);
                        }, 15);
                    }
                }, 100);

                state.pageLoaded = true;
            }

            if (location.pathname.startsWith("/reels/")) {
                logger('isReelsPage');
                setTimeout(() => {
                    onReels(false);
                }, 150);
                state.pageLoaded = true;
            }

            if (location.pathname === "/") {
                state.GL_dataCache.stories = {};
                state.GL_dataCache.highlights = {};

                let hasReferrer = state.GL_referrer?.match(/^\/(stories|highlights)\//ig) != null;

                logger('isHomepage', hasReferrer);
                setTimeout(() => {
                    onReadyMyDW(false, hasReferrer);
                }, 150);

                state.pageLoaded = true;
            }

            if (
                $('header > *[class]:first-child img[alt]').length &&
                // eslint-disable-next-line no-useless-escape
                location.pathname.match(/^(\/)([0-9A-Za-z\.\-_]+)\/?(tagged|reels|saved)?\/?$/ig) &&
                !location.pathname.match(/^(\/explore\/?$|\/stories(\/.*)?$|\/p\/)/ig)
            ) {
                logger('isProfile');
                setTimeout(() => {
                    onProfileAvatar(false);
                }, 150);
                state.pageLoaded = true;
            }

            if (!state.pageLoaded) {
                // Call Instagram stories function
                if (location.pathname.startsWith("/stories/highlights/")) {
                    state.GL_dataCache.highlights = {};

                    logger('isHighlightsStory');

                    onHighlightsStory(false);

                    // The thumbnail button and the position counter are kept in sync by
                    // the story observer (see startStoryObserver()), which is driven by
                    // DOM changes instead of by location.href or a polling timer.

                    if ($(".IG_DWHISTORY").length) {
                        setTimeout(() => {
                            if (USER_SETTING.SKIP_VIEW_STORY_CONFIRM) {
                                var $viewStoryButton = $('div[id^="mount"] section:last-child > div > div:not([class]) div:last-child > div[role="button"]').filter(function () {
                                    return $(this).children().length === 0 && this.textContent.trim() !== "";
                                });
                                $viewStoryButton?.trigger("click");
                            }

                            state.pageLoaded = true;
                        }, 150);
                    }
                }
                else if (location.pathname.startsWith("/stories/")) {
                    logger('isStory');

                    /*
                     *
                     *  $('body div[id^="mount"] > div > div > div[class]').length >= 2 &&
                     *  $('body div[id^="mount"] > div > div > div[class]').last().find('svg > path[d^="M16.792"], svg > path[d^="M34.6 3.1c-4.5"]').length > 0 &&
                     *  $('body div[id^="mount"] > div > div > div[class]').last().find('svg > polyline + line').length > 0
                     *
                     */
                    // ? detect logo element in left-top corner
                    if (
                        $('div[id^="mount"] section > div > a[href="/"]').length > 0 ||
                        $('div[id^="mount"] section > div > a[href^="/?hl="]').length > 0 ||
                        $('div[id^="mount"] section i[aria-label="Instagram"]').length > 0
                    ) {
                        onStory(false);

                        // The immediate attempt above covers the common case. The real
                        // safety net is the story observer (see startStoryObserver()),
                        // a persistent, content-driven watcher that is not tied to
                        // location.href, since Instagram doesn't always update the URL in
                        // sync with the visible story content.
                    }

                    if ($(".IG_DWSTORY").length) {
                        setTimeout(() => {
                            if (USER_SETTING.SKIP_VIEW_STORY_CONFIRM) {
                                var $viewStoryButton = $('div[id^="mount"] section:last-child > div > div:not([class]) div:last-child > div[role="button"]').filter(function () {
                                    return $(this).children().length === 0 && this.textContent.trim() !== "";
                                });
                                $viewStoryButton?.trigger("click");
                            }

                            state.pageLoaded = true;
                        }, 150);
                    }
                }
                else {
                    state.pageLoaded = false;
                    // Remove icons
                    // OPTIMIZATION: Single combined selector + .remove() — replaces 8 separate
                    // $('.CLASS').length checks + removes. Behavior is identical because
                    // .remove() is a no-op on an empty set.
                    $('.IG_DWSTORY, .IG_DWSTORY_ALL, .IG_DWNEWTAB, .IG_DWSTORY_THUMBNAIL, .IG_DWSTORY_TAGGED_PROFILES, .IG_DWSTORY_POSITION, .IG_DWHISTORY, .IG_DWHISTORY_ALL, .IG_DWHINEWTAB, .IG_DWHISTORY_THUMBNAIL, .IG_DWHISTORY_POSITION').remove();
                    restoreMarkedContainers();
                }
            }

            checkingScriptUpdate(300);
            state.GL_referrer = new URL(location.href).pathname;
        }

        // Instagram renders asynchronously: keep retrying (bounded) until the page
        // content exists and the route has been fully handled.
        if (needsRun && attempt < ROUTE_MAX_RETRIES && (!$('section .html-div').length || !state.pageLoaded)) {
            scheduleRouteCheck(checkInterval, attempt + 1);
        }
    }

    /*******************************/
    // Observers
    // Exactly one MutationObserver is connected at any time: the page observer on
    // regular pages and the story observer on stories/highlights (see syncObservers()).

    /**
     * getResourceObserver
     * @description Lazily create the shared resource IntersectionObserver.
     *
     * @return {IntersectionObserver}
     */
    function getResourceObserver() {
        if (!state.resourceObserver) {
            state.resourceObserver = new IntersectionObserver(onPostResourceVisible, {
                root: null,
                rootMargin: "0px",
                threshold: 0.1,
            });
        }

        return state.resourceObserver;
    }

    /**
     * cleanupPostObservers
     * @description Disconnect the shared resource observer (route change / reload).
     *
     * @return {void}
     */
    function cleanupPostObservers() {
        state.resourceObserver?.disconnect();
        state.resourceObserver = null;
        observedSlides.clear();
    }

    /**
     * observeSlide
     * @description Register an element on the shared resource observer, once.
     *
     * @param  {HTMLElement}  element
     * @return {void}
     */
    function observeSlide(element) {
        if (observedSlides.has(element)) return;

        observedSlides.add(element);
        getResourceObserver().observe(element);
    }

    /**
     * pruneDetachedSlides
     * @description Stop observing elements that Instagram removed from the DOM
     *              without the shared resource observer noticing it (see observedSlides).
     *
     * @return {void}
     */
    function pruneDetachedSlides() {
        for (const element of observedSlides) {
            if (!element.isConnected) {
                state.resourceObserver?.unobserve(element);
                observedSlides.delete(element);
            }
        }
    }

    /**
     * onPostResourceVisible
     * @description IntersectionObserver callback: keeps the thumbnail / image viewer
     *              buttons of a post in sync with the resource currently visible.
     *
     * @param  {IntersectionObserverEntry[]}  entries
     * @return {void}
     */
    function onPostResourceVisible(entries) {
        entries.forEach((entry) => {
            // Instagram removed this slide from the DOM: stop observing it
            if (!entry.target.isConnected) {
                state.resourceObserver?.unobserve(entry.target);
                observedSlides.delete(entry.target);
                return;
            }

            if (!entry.isIntersecting) return;

            const postElement = entry.target.closest('[data-snig="canDownload"]');
            const context = postElement && postContexts.get(postElement);
            if (!context) return;

            const { $mainElement, $childElement, ThumbnailElement, ViewerElement } = context;

            var $targetNode = $(entry.target);
            // OPTIMIZATION: combined remove selector instead of 2 separate
            $childElement.find('.IG_THUMBNAIL_MAIN, .IG_IMAGE_VIEWER').remove();

            // The IntersectionObserver target can itself be <video> or <img>,
            // or a sub-container of the post/slide.
            const isVideoInTarget = $targetNode.is('video') || $targetNode.find('video').length > 0;
            const $slide = $targetNode.closest('li');
            const isSlideVideo = $slide.length > 0 && $slide.find('video').length > 0;
            const isSinglePostVideo = ($childElement.find('.button_wrapper').parent().find('ul li').length === 0) && ($mainElement.find('video').length > 0);

            const isVideoTarget = isVideoInTarget || isSlideVideo || isSinglePostVideo;
            const isImageTarget = !isVideoTarget && ($targetNode.is('img') || $targetNode.find('img').length > 0);

            if (isVideoTarget) {
                $mainElement.removeData('igHelper_displayResourceURL');

                const $video = $targetNode.is('video')
                    ? $targetNode
                    : ($targetNode.find('video').first().length
                        ? $targetNode.find('video').first()
                        : ($slide.length && $slide.find('video').first().length ? $slide.find('video').first() : $mainElement.find('video').first()));

                const posterSrc = $video.attr('poster') || $video.prop('poster') || $targetNode.find('img').first().attr('src') || $mainElement.data('igHelper_videoThumbnailURL');
                if (posterSrc) {
                    $mainElement.data('igHelper_videoThumbnailURL', posterSrc);
                } else {
                    $mainElement.removeData('igHelper_videoThumbnailURL');
                }

                if ($childElement.find(".IG_THUMBNAIL_MAIN").length === 0) {
                    $childElement.find(".button_wrapper").append(ThumbnailElement);
                }
                initPostVideoFunction($mainElement);
            } else if (isImageTarget) {
                const imgSrc = $targetNode.is('img') ? $targetNode.attr('src') : $targetNode.find('img').first().attr('src');
                if (imgSrc) {
                    $mainElement.data('igHelper_displayResourceURL', imgSrc);
                    if ($childElement.find(".IG_IMAGE_VIEWER").length === 0) {
                        $childElement.find(".button_wrapper").append(ViewerElement);
                    }
                } else {
                    // Wait for slide image src to finish loading if not ready immediately
                    $targetNode.find('img').one('load', function () {
                        const delayedSrc = $(this).attr('src') || this.currentSrc;
                        if (delayedSrc) {
                            $mainElement.data('igHelper_displayResourceURL', delayedSrc);
                            if ($childElement.find(".IG_IMAGE_VIEWER").length === 0) {
                                $childElement.find(".button_wrapper").append(ViewerElement);
                            }
                        }
                    });
                    $mainElement.removeData('igHelper_displayResourceURL');
                }
            }
        });
    }

    /**
     * observePostSlides
     * @description (Re-)register the resources of a post on the shared observer.
     *              Observing an element that is already observed is a no-op, so this
     *              is safe to call again whenever Instagram renders more slides.
     *
     * @param  {HTMLElement}  postElement
     * @return {void}
     */
    function observePostSlides(postElement) {
        const context = postContexts.get(postElement);
        if (!context) return;

        const { $mainElement, $childElement } = context;

        let $triggeredTarget = null;
        // first onload
        const $bwParent = $childElement.find('.button_wrapper').parent();
        const $slides = $bwParent.find('ul li');

        if ($slides.length > 0) {
            // Carousel layout: observe all slide items directly
            $slides.each(function () {
                if ($(this).find('video').length > 0 || $(this).find('img').length > 0) {
                    observeSlide(this);
                }
            });
        } else {
            // Single media layout: observe button/container wrappers
            $bwParent.find('div[role="button"] > div, div[class] > div').each(function () {
                const $li = $(this);
                const $targetNode = $li.find('video').length > 0
                    ? $li.find('video')?.first()
                    : $li.find('img')?.first();

                // Check if the node is visible and has size,
                // and not the same node as last triggered one to avoid duplicated trigger
                // when switching resources with same container
                if (
                    $targetNode.length > 0 &&
                    $targetNode.is(':visible') &&
                    $targetNode.get(0).getBoundingClientRect().width > 0 &&
                    $targetNode.get(0).getBoundingClientRect().height > 0 &&
                    this.getBoundingClientRect().width > 64 &&
                    this.getBoundingClientRect().height > 64 &&
                    $triggeredTarget?.get(0) != $targetNode?.get(0)
                ) {
                    // Ignore images without alt attribute or belonging to a video container,
                    // because they are used as video thumbnails/posters
                    const isInsideVideo = $li.find('video').length > 0 ||
                        $li.closest('li').find('video').length > 0 ||
                        ($bwParent.find('ul li').length === 0 && $mainElement.find('video').length > 0);

                    if ($targetNode.get(0).tagName === "IMG" && isInsideVideo) {
                        return;
                    }

                    $triggeredTarget = $targetNode;
                    observeSlide(this);
                }
            });
        }
    }

    /**
     * rearmProcessedPosts
     * @description Register posts that already have their buttons on the (freshly
     *              recreated) shared resource observer, e.g. the feed underneath a
     *              post dialog after a route change.
     *
     * @return {void}
     */
    function rearmProcessedPosts() {
        document.querySelectorAll('[data-snig="canDownload"]').forEach((postElement) => {
            if (postContexts.has(postElement)) {
                observePostSlides(postElement);
            }
        });
    }

    /**
     * runPageTick
     * @description Flush the work queued by the page observer: buttons for new posts,
     *              re-registration of carousel slides, video volume and reels buttons.
     *
     * @return {void}
     */
    function runPageTick() {
        state.GL_pageTick = null;

        // New content usually means Instagram unmounted older posts: release them.
        pruneDetachedSlides();

        if (pageQueue.posts) {
            pageQueue.posts = false;
            createDownloadButton();
        }

        if (pageQueue.slides.size > 0) {
            pageQueue.slides.forEach((postElement) => {
                if (!postElement.isConnected) return;

                const context = postContexts.get(postElement);
                if (!context) return;

                tagCarouselSlides(context.$childElement);
                observePostSlides(postElement);
            });
            pageQueue.slides.clear();
        }

        if (pageQueue.videos.size > 0) {
            const $videos = $(Array.from(pageQueue.videos)).filter(function () {
                return this.isConnected;
            });
            pageQueue.videos.clear();

            bindVideoVolumeOnPlay($videos);

            if (location.pathname.startsWith('/reels/')) {
                attachReelsButtons();
            }
        }
    }

    /**
     * onPageMutations
     * @description MutationObserver callback of the regular-page observer. Only
     *              records what needs attention (cheap checks on added nodes) and
     *              defers the real work to runPageTick(). A throttle (not a
     *              debounce) is used so continuous scrolling can never starve it.
     *
     * @param  {MutationRecord[]}  mutations
     * @return {void}
     */
    function onPageMutations(mutations) {
        notifyIfUrlChanged();

        let queued = false;

        for (const mutation of mutations) {
            // Instagram renders/removes carousel slides inside the <ul>
            if (mutation.target.tagName === 'UL') {
                const postElement = mutation.target.closest('[data-snig="canDownload"]');
                if (postElement && postContexts.has(postElement)) {
                    pageQueue.slides.add(postElement);
                    queued = true;
                }
            }

            // Content rendered later inside a post that has no buttons yet
            if (mutation.addedNodes.length && mutation.target.closest('article:not([data-snig])')) {
                pageQueue.posts = true;
                queued = true;
            }

            for (const node of mutation.addedNodes) {
                if (node.nodeType !== 1) continue;

                if (node.tagName === 'ARTICLE' || node.tagName === 'HR' || node.querySelector('article, hr')) {
                    pageQueue.posts = true;
                    queued = true;
                }

                if (node.tagName === 'VIDEO') {
                    pageQueue.videos.add(node);
                    queued = true;
                }
                else if (node.querySelector('video')) {
                    node.querySelectorAll('video').forEach((video) => pageQueue.videos.add(video));
                    queued = true;
                }
            }
        }

        if (queued && !state.GL_pageTick) {
            state.GL_pageTick = setTimeout(runPageTick, 100);
        }
    }

    /**
     * startPageObserver
     * @description The single MutationObserver used on every regular page (feed,
     *              posts, dialogs, profiles, reels). Observes the whole body subtree
     *              (post dialogs are rendered outside of div#mount) so posts that
     *              Instagram lazy-loads while scrolling always get their buttons,
     *              even when the feed container itself is replaced.
     *
     * @return {void}
     */
    function startPageObserver() {
        if (state.GL_pageObserver || !document.body) {
            return;
        }

        state.GL_pageObserver = new MutationObserver(onPageMutations);
        state.GL_pageObserver.observe(document.body, {
            childList: true,
            subtree: true
        });

        // Catch up with anything rendered before the observer was connected
        pageQueue.posts = true;
        if (!state.GL_pageTick) {
            state.GL_pageTick = setTimeout(runPageTick, 100);
        }
    }

    /**
     * stopPageObserver
     * @description Disconnect the regular-page observer and drop its queued work.
     *
     * @return {void}
     */
    function stopPageObserver() {
        state.GL_pageObserver?.disconnect();
        state.GL_pageObserver = null;
        clearTimeout(state.GL_pageTick);
        state.GL_pageTick = null;
        pageQueue.posts = false;
        pageQueue.slides.clear();
        pageQueue.videos.clear();
    }

    /**
     * stopAllObservers
     * @description Disconnect both MutationObservers.
     *
     * @return {void}
     */
    function stopAllObservers() {
        stopPageObserver();
        stopStoryObserver();
    }

    /**
     * syncObservers
     * @description Keep exactly one MutationObserver connected for the current route:
     *              the story observer on /stories/*, the page observer everywhere
     *              else. Idempotent.
     *
     * @return {void}
     */
    function syncObservers() {
        if (location.pathname.startsWith('/stories/')) {
            stopPageObserver();
            startStoryObserver();
        }
        else {
            stopStoryObserver();
            startPageObserver();
        }
    }

    /**
     * bindVideoVolumeOnPlay
     * @description Apply the saved volume the first time a video starts playing.
     *
     * @param  {JQuery<HTMLElement>}  $videos
     * @return {void}
     */
    function bindVideoVolumeOnPlay($videos) {
        if (!USER_SETTING.MODIFY_VIDEO_VOLUME) {
            return;
        }

        $videos.each(function () {
            const $this = $(this);
            $this.one('play playing', function () {
                if (!$this.data('modify')) {
                    $this.data('modify', true);
                    this.volume = state.videoVolume;
                    logger('(audio_observer) Added video event listener #modify');
                }
            });
        });
    }

    /**
     * initStoryVideos
     * @description Initialize the video related features of stories/highlights:
     *              thumbnail button on first playback, HTML5 controller and the
     *              custom volume slider.
     *
     * @param  {JQuery<HTMLElement>}  $videos
     * @return {void}
     */
    function initStoryVideos($videos) {
        const isHighlight = location.pathname.startsWith('/stories/highlights/');
        const storyType = isHighlight ? 'highlight' : 'story';

        $videos.each(function () {
            const $this = $(this);
            $this.one('timeupdate', function () {
                const $video = $(this);

                if (!$video.data('thumbnail-insert')) {
                    $video.data('thumbnail-insert', true);

                    if ($video.parents('div[style][class]').filter(function () {
                        return $(this).width() == $video.width();
                    }).find(isHighlight ? '.IG_DWHISTORY_THUMBNAIL' : '.IG_DWSTORY_THUMBNAIL').length === 0) {
                        if (isHighlight) {
                            onHighlightsStoryThumbnail(false);
                        } else {
                            onStoryThumbnail(false);
                        }

                        logger(`(${storyType}) Manually inserting thumbnail button`);
                    }
                }
            });

            var $video = $(this);


            if (USER_SETTING.HTML5_VIDEO_CONTROL) {
                if (!$video.data('controls')) {
                    logger(`(${storyType})`, 'Added video html5 contorller #modify');

                    if (USER_SETTING.MODIFY_VIDEO_VOLUME) {
                        this.volume = state.videoVolume;

                        $video.on('loadstart', function () {
                            this.volume = state.videoVolume;
                        });
                    }

                    let $videoParent = $video.parents('div').filter(function () {
                        const $this = $(this);
                        return $this.attr('class') == null && $this.attr('style') == null;
                    }).first();

                    // This is mute/unmute's icon
                    let $element_mute_button = $videoParent.parent().find('svg > path[d^="M1.5 13.3c-.8 0-1.5.7-1.5 1.5v18.4c0"], svg > path[d^="M16.636 7.028a1.5 1.5"]').parents('[role="button"]').first();
                    state.GL_weakCache.mutedButton.set($video[0], $element_mute_button);

                    // story bottom bar
                    let $bottomBar = $videoParent.next();

                    // read more button in center
                    let $readMoreButton = $videoParent.find('div[class][role="button"]');

                    let $targets = $video.parent().find('video + div');

                    const hideContextmenu = function (e) {
                        e.preventDefault();
                        e.stopPropagation();

                        let $overlayElement = null;

                        if ($overlayElement == null) {
                            $overlayElement = $(e.target).parent().find('div[aria-label][data-visualcompletion="ignore"]').first();

                            if ($overlayElement.length === 0) {
                                $overlayElement = $(e.target).first();
                            }
                        }

                        state.GL_weakCache.overlay.set($video[0], $overlayElement);

                        $video.css('z-index', '2');
                        $video.attr('controls', true);
                        $targets.css('z-index', '-10');
                        $overlayElement.css('z-index', '-10');

                        $readMoreButton.hide();
                        $bottomBar.hide();

                        toggleVolumeSilder($video, $video.parents('div[style][class]').filter(function () {
                            return $(this).width() == $video.width();
                        }).first(), storyType, 'vertical');
                    };

                    // Hide layout to show controller
                    $targets.off('contextmenu.IG_videoControl').on('contextmenu.IG_videoControl', hideContextmenu);
                    $readMoreButton.off('contextmenu.IG_videoControl').on('contextmenu.IG_videoControl', hideContextmenu);
                    $bottomBar.off('contextmenu.IG_videoControl').on('contextmenu.IG_videoControl', hideContextmenu);
                    $videoParent.off('contextmenu.IG_videoControl').on('contextmenu.IG_videoControl', hideContextmenu);

                    // Restore layout to show details interface
                    $video.on('contextmenu', function (e) {
                        e.preventDefault();
                        e.stopPropagation();

                        $video.css('z-index', '-1');
                        $video.removeAttr('controls');
                        $targets.css('z-index', '1');
                        state.GL_weakCache.overlay.get($video[0])?.css('z-index', '1');

                        $bottomBar.show();
                        $readMoreButton.show();

                        toggleVolumeSilder($video, $video.parents('div[style][class]').filter(function () {
                            return $(this).width() == $video.width();
                        }).first(), storyType, 'vertical');
                    });

                    $video.on('volumechange', function () {
                        let $element_mute_button = state.GL_weakCache.mutedButton.get(this) || {};
                        var is_element_muted = $element_mute_button?.find && $element_mute_button.find('svg > path[d^="M16.636"]').length === 0;

                        if (this.muted != is_element_muted) {
                            this.volume = state.videoVolume;

                            triggerReactClickHandler($element_mute_button.first()[0]);
                        }

                        const $v = $(this);
                        if ($v.data('completed')) {
                            state.videoVolume = this.volume;
                            GM_setValue('G_VIDEO_VOLUME', this.volume);
                        }

                        if (this.volume == state.videoVolume) {
                            $v.data('completed', true);
                        }
                    });

                    $video.css('position', 'absolute');
                    $video.data('controls', true);

                    toggleVolumeSilder($video, $video.parents('div[style][class]').filter(function () {
                        return $(this).width() == $video.width();
                    }).first(), storyType, 'vertical');
                }
            }
            else {
                if (!$video.data('volume-slider-init')) {
                    $video.data('volume-slider-init', true);
                    toggleVolumeSilder($video, $video.parents('div[style][class]').filter(function () {
                        return $(this).width() == $video.width();
                    }).first(), storyType, 'vertical');
                }
            }
        });
    }

    /**
     * checkStoryButtons
     * @description Runs on every settled batch of story/highlight DOM mutations
     *              (debounced ~80ms so rapid navigation doesn't cause layout
     *              thrashing): checks whether we are still on a story or highlight
     *              page, whether the relevant button is missing and whether its
     *              container is now resolvable, and attaches it if so. Also keeps
     *              the position counter and thumbnail button in sync. No
     *              dependency on which URL was current when the check was scheduled.
     *
     * @return {void}
     */
    function checkStoryButtons() {
        const isHighlight = location.pathname.startsWith('/stories/highlights/');
        const isStory = !isHighlight && location.pathname.startsWith('/stories/');

        // Bail if we've since left both story and highlight view entirely.
        if (!isStory && !isHighlight) {
            return;
        }

        if (isHighlight) {
            if ($('.IG_DWHISTORY').length > 0) {
                // Button already attached — just keep the position counter in
                // sync with Instagram's own progress bar as it advances. Safe
                // to call on every settled batch: setStoryProgressIndexText no
                // longer removes the counter reactively, it only updates the
                // text once fresh, valid progress data is available.
                setStoryProgressIndexByUsername($('.IG_DWHISTORY').parent(), getHighlightsStoryUsername(), 'IG_DWHISTORY_POSITION');
                updateHighlightThumbnailButton();
                const $highlightContainer = $('.IG_DWHISTORY').parent();
                if (!$highlightContainer.find('.IG_DWSTORY_TAGGED_PROFILES').length) {
                    setStoryTaggedProfilesButton($highlightContainer, getHighlightsStoryUsername());
                }
                return;
            }

            const $container = getHighlightButtonContainer();
            if ($container.length === 0) {
                // DOM not settled yet for this content change — the next
                // mutation will re-trigger this same check.
                return;
            }

            logger('(highlight) story observer: button missing, attaching');
            onHighlightsStory(false);

            // Switching to a different user's stories rebuilds the container,
            // and right at that moment the new header/username may not have
            // fully rendered yet, so the very first counter read can come back
            // empty. These follow-up reads don't depend on another DOM mutation
            // happening to retrigger this observer — they just retry directly.
            [100, 300, 600].forEach(delay => {
                setTimeout(() => {
                    if (location.pathname.startsWith('/stories/highlights/')) {
                        setStoryProgressIndexByUsername($('.IG_DWHISTORY').parent(), getHighlightsStoryUsername(), 'IG_DWHISTORY_POSITION');
                    }
                }, delay);
            });

            return;
        }

        if ($('.IG_DWSTORY').length > 0) {
            // Button already attached — just keep the position counter in
            // sync with Instagram's own progress bar as it advances. Same
            // reasoning as the highlight branch above.
            const username = $("body > div section._ac0a header._ac0k ._ac0l a + div a").first().text() || location.pathname.split("/").filter(s => s.length > 0).at(1);
            setStoryProgressIndexByUsername($('.IG_DWSTORY').parent(), username, 'IG_DWSTORY_POSITION');
            updateStoryThumbnailButton();
            const $storyContainer = $('.IG_DWSTORY').parent();
            if (!$storyContainer.find('.IG_DWSTORY_TAGGED_PROFILES').length) {
                setStoryTaggedProfilesButton($storyContainer, username);
            }
            return;
        }

        const $container = getStoryButtonContainer();
        if ($container.length === 0) {
            // DOM not settled yet for this content change — the next
            // mutation (there will be one, since the story is still
            // rendering) will re-trigger this same check.
            return;
        }

        logger('(story) story observer: button missing, attaching');
        onStory(false);

        // Same reasoning as the highlight branch above: switching to a
        // different user's stories rebuilds the container, and the new
        // header/username may not be settled yet on the first read.
        [100, 300, 600].forEach(delay => {
            setTimeout(() => {
                if (!location.pathname.startsWith('/stories/highlights/') && location.pathname.startsWith('/stories/')) {
                    const username = $("body > div section._ac0a header._ac0k ._ac0l a + div a").first().text() || location.pathname.split("/").filter(s => s.length > 0).at(1);
                    setStoryProgressIndexByUsername($('.IG_DWSTORY').parent(), username, 'IG_DWSTORY_POSITION');
                }
            }, delay);
        });
    }

    /**
     * handleStoryAddedNode
     * @description Per-node work for elements added while browsing stories/highlights:
     *              publish-time formatting for highlights and video initialization.
     *
     * @param  {HTMLElement}  node
     * @return {void}
     */
    function handleStoryAddedNode(node) {
        if (location.pathname.startsWith('/stories/highlights/')) {
            if (
                node.tagName === 'DIV' &&
                !node.hasAttribute('data-ih-locale-title') &&
                !node.hasAttribute('data-visualcompletion')
            ) {
                const $time = getHighlightCurrentTimeElement($(node));
                setTimeElementDateAndLocaleTime($time);
            }
        }

        // Fast check: skip DOM tree traversal if node is not video and contains no video
        if (node.tagName !== 'VIDEO' && !node.querySelector('video')) {
            return;
        }

        const $node = $(node);
        const $videos = $node.is('video') ? $node : $node.find('video');

        if ($videos.length > 0) {
            bindVideoVolumeOnPlay($videos);
            initStoryVideos($videos);
        }
    }

    /**
     * onStoryMutations
     * @description MutationObserver callback of the story/highlight observer.
     *
     * @param  {MutationRecord[]}  mutations
     * @return {void}
     */
    function onStoryMutations(mutations) {
        // When a change is detected, first delete all existing buttons. This prevents buttons from being left behind in cases where Instagram merely moves DOM elements without re-rendering.
        if ($('.IG_DWSTORY, .IG_DWHISTORY').parent().children(`a[role][href^="/stories/"]`).length > 0) {
            $('div[class^="IG_DW"]').remove();
        }

        notifyIfUrlChanged();

        for (const mutation of mutations) {
            mutation.addedNodes.forEach((node) => {
                if (node.nodeType === 1) {
                    handleStoryAddedNode(node);
                }
            });
        }

        clearTimeout(state.GL_storyDebounce);
        state.GL_storyDebounce = setTimeout(checkStoryButtons, 80);
    }

    /**
     * startStoryObserver
     * @description The single MutationObserver used while browsing stories or
     *              highlights. Keeps the .IG_DWSTORY (stories) or .IG_DWHISTORY
     *              (highlights) button present and initializes newly rendered videos,
     *              driven purely by DOM content changes and NOT by location.href
     *              polling. This matters because Instagram sometimes swaps the
     *              visible content before (or well after) it updates the URL via
     *              pushState, both between individual stories and between highlight
     *              trays. Stays connected across Next/Back and highlight-tray
     *              scrolling; disconnected by syncObservers() when leaving stories.
     *
     * @return {void}
     */
    function startStoryObserver() {
        // Idempotent: safe to call on every route check without spawning duplicates.
        if (state.GL_storyObserver) {
            return;
        }

        const mountRoot = document.querySelector('div[id^="mount"]');
        if (!mountRoot) {
            return;
        }

        state.GL_storyObserver = new MutationObserver(onStoryMutations);
        state.GL_storyObserver.observe(mountRoot, {
            childList: true,
            subtree: true
        });

        // Videos rendered before the observer was connected (late initialization)
        const $existingVideos = $(mountRoot).find('video');
        if ($existingVideos.length > 0) {
            bindVideoVolumeOnPlay($existingVideos);
            initStoryVideos($existingVideos);
        }
    }

    /**
     * stopStoryObserver
     * @description Disconnects the story/highlight observer started by
     *              startStoryObserver(). Called when navigating away from stories.
     *
     * @return {void}
     */
    function stopStoryObserver() {
        state.GL_storyObserver?.disconnect();
        state.GL_storyObserver = null;
        clearTimeout(state.GL_storyDebounce);
    }

    const AUTO_UNMUTE = {
        // Speaker icons (language-independent), same ones used by the volume features
        MUTED_ICON: 'svg > path[d^="M1.5 13.3c-.8"]',
        UNMUTED_ICON: 'svg > path[d^="M16.636 7.028a1.5"]',
        MAX_BUTTON_SIZE: 64, // px, the mute button is small; bigger "buttons" are containers
        MAX_DEPTH: 60,       // stories keep the controls ~20+ levels above the <video>
        TICK: 250,           // ms between checks while the mute button is not rendered yet
        MAX_TRIES: 20,       // ~5 s per video
        MAX_CLICKS: 2,       // React handler first, native click as a fallback
        VERIFY_DELAY: 400    // ms before checking that the click really unmuted the video
    };

    /**
     * tryAutoUnmute
     * @description Unmute a playing video by clicking Instagram's own mute button (so Instagram's
     *              state stays in sync), then verify it worked. Retries while the button is not
     *              rendered yet. Every video source is handled once: a manual mute made later is
     *              never undone.
     *
     * @param  {HTMLVideoElement}  video
     * @param  {Integer}  [attempt=0]
     * @param  {Integer}  [clicks=0]
     * @return {void}
     */
    function tryAutoUnmute(video, attempt = 0, clicks = 0) {
        const { unmuteDone, unmutePending } = state.GL_weakCache;
        const src = video.currentSrc || video.src;

        // Retries re-enter with attempt > 0; a fresh event must not start a second loop
        if (attempt === 0 && unmutePending.has(video)) return;
        unmutePending.delete(video);

        if (!USER_SETTING.AUTO_UNMUTE || state.GL_unmuteManual) return;
        if (!video.isConnected || video.paused || unmuteDone.get(video) === src) return;

        if (!video.muted) {
            unmuteDone.set(video, src);
            return;
        }

        // Browsers refuse unmuted playback until the user has interacted with the page
        if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;

        // Nearest ancestor with a visible "muted" speaker button; stop at the post/story container
        let button = null;

        for (let node = video.parentElement, depth = 0; node && !button && depth < AUTO_UNMUTE.MAX_DEPTH; node = node.parentElement, depth++) {
            button = Array.from(node.querySelectorAll(AUTO_UNMUTE.MUTED_ICON))
                .map((icon) => icon.closest('[role="button"], button'))
                .find((el) => el &&
                    el.offsetWidth <= AUTO_UNMUTE.MAX_BUTTON_SIZE &&
                    el.offsetHeight <= AUTO_UNMUTE.MAX_BUTTON_SIZE &&
                    !el.closest('[aria-hidden="true"], [inert]') &&
                    // Stories/highlights also render the previous/next cards (hidden by opacity)
                    el.checkVisibility?.({ checkOpacity: true, checkVisibilityCSS: true, opacityProperty: true, visibilityProperty: true }) !== false
                ) || null;

            if (node.matches('article, section, main')) break;
        }

        if (button && clicks >= AUTO_UNMUTE.MAX_CLICKS) {
            unmuteDone.set(video, src);
            logger('Auto-unmute: the mute button did not unmute the video, giving up');
            return;
        }

        if (button) {
            clicks++;
            logger(`Auto-unmute: ${clicks === 1 ? 'react' : 'native'} click`);
            clicks === 1 ? triggerReactClickHandler(button) : button.click();
        }
        else if (attempt >= AUTO_UNMUTE.MAX_TRIES) {
            logger('Auto-unmute: mute button not found, giving up');
            return;
        }

        // Check again: the button may not exist yet, or the click has to be verified
        unmutePending.add(video);
        setTimeout(() => tryAutoUnmute(video, attempt + 1, clicks), button ? AUTO_UNMUTE.VERIFY_DELAY : AUTO_UNMUTE.TICK);
    }

    /**
     * autoUnmuteAll
     * @description Catch up with videos that started playing before the script, the setting
     *              or the first user gesture was ready (their 'playing' event already fired).
     *
     * @return {void}
     */
    function autoUnmuteAll() {
        document.querySelectorAll('video').forEach((video) => tryAutoUnmute(video));
    }

    /* Main functions */

    /**
     * getHighlightsStoryUsername
     * @description Get the current highlight story owner's username.
     *
     * @return {?String}
     */
    function getHighlightsStoryUsername() {
        let href = $visibleSections().find('a[href^="/"]').filter(function () {
            return $(this).attr('href').split('/').filter(e => e.length > 0).length === 1
        }).first().attr('href');

        return href?.split('/').filter(e => e.length > 0).at(0);
    }

    /**
     * getBestCandidateUrl
     * @description Return the URL from image_versions2.candidates with the largest height.
     *
     * @param  {?Object}  item
     * @return {String}
     */
    function getBestCandidateUrl(item) {
        const candidates = item?.image_versions2?.candidates;
        if (Array.isArray(candidates) && candidates.length > 0) {
            const best = candidates.reduce((max, c) => {
                if (!c?.url) return max;
                if (!max) return c;
                if ((c.height || 0) !== (max.height || 0)) {
                    return (c.height || 0) > (max.height || 0) ? c : max;
                }
                return (c.width || 0) > (max.width || 0) ? c : max;
            }, null);

            if (best?.url) return best.url;
        }

        return item?.display_url || item?.display_resources?.at(-1)?.src || '';
    }

    /**
     * onHighlightsStoryAll
     * @description Trigger user's highlight all download event.
     *
     * @return {void}
     */
    async function onHighlightsStoryAll() {
        updateLoadingBar(true);

        let date = new Date().getTime();
        let timestamp = Math.floor(date / 1000);
        let highlightId = location.href.replace(/\/$/ig, '').split('/').at(-1);

        // Open popup immediately with loading indicator when not in direct download mode
        if (!USER_SETTING.DIRECT_DOWNLOAD_STORY) {
            IG_createDM(false, true);
            $('.IG_POPUP_DIG #post_info').text(`Highlight: ${highlightId}`);
            $('.IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY').append('<p id="_SNLOAD">' + _i18n("LOAD_BLOB_MULTIPLE") + '</p>');
            updatePopupSelectionSummary();
        }

        try {
            let highStories = await getHighlightStories(highlightId);
            let username = highStories.data.xdt_api__v1__feed__reels_media__connection.edges[0].node.user.username;

            if (USER_SETTING.DIRECT_DOWNLOAD_STORY) {
                let complete = 0;
                const items = highStories.data.xdt_api__v1__feed__reels_media__connection.edges[0].node.items;
                const totalItems = items.length;
                setDownloadProgress(complete, totalItems);

                items.forEach((item, idx) => {
                    setTimeout(() => {
                        if (USER_SETTING.RENAME_PUBLISH_DATE) {
                            timestamp = item.taken_at_timestamp || item.taken_at;
                        }

                        item.image_versions2.candidates.sort((a, b) => (b.height || 0) - (a.height || 0));

                        if (item.is_video || item.video_versions != null) {
                            // `timestamp` is shared by every item: keep this item's value.
                            const itemTimestamp = timestamp;
                            const thumbnailURL = item.image_versions2?.candidates?.[0]?.url;

                            (async () => {
                                const handled = await tryHandleDashFromMediaItem({
                                    mediaItem: item,
                                    username,
                                    sourceType: "highlights",
                                    timestamp: itemTimestamp,
                                    mediaId: item.id,
                                    isPreview: false,
                                    thumbnailURL
                                });

                                if (!handled) {
                                    await saveFiles(item.video_versions[0].url, {
                                        username,
                                        sourceType: "highlights",
                                        timestamp: itemTimestamp,
                                        filetype: 'mp4',
                                        mediaId: item.id,
                                        thumbnailURL
                                    });
                                }
                                setDownloadProgress(++complete, totalItems);
                            })();
                        }
                        else {
                            saveFiles(item.image_versions2.candidates[0].url, {
                                username,
                                sourceType: "highlights",
                                timestamp,
                                filetype: 'jpg',
                                mediaId: item.id
                            }).then(() => {
                                setDownloadProgress(++complete, totalItems);
                            });
                        }
                    }, 100 * idx);
                });
            }
            else {
                createStoryListDOM(highStories.data.xdt_api__v1__feed__reels_media__connection.edges[0].node, 'highlights');
            }
        }
        catch (err) {
            logger('onHighlightsStoryAll', 'Failed to fetch highlight stories', err);
            $('.IG_POPUP_DIG #_SNLOAD').text('Failed to load highlights.');
            updateLoadingBar(false);
        }
    }

    /**
     * onHighlightsStory
     * @description Trigger user's highlight download event or button display event.
     *
     * @param  {Boolean}  isDownload - Check if it is a download operation
     * @param  {Boolean}  isPreview - Check if it is need to open new tab
     * @return {void}
     */
    async function onHighlightsStory(isDownload, isPreview) {
        var username = getHighlightsStoryUsername();

        if (isDownload) {
            // FIX: same mutex + try/catch/finally pattern as onStory(), for the
            // same reason (prevents overlapping concurrent downloads and guarantees
            // the loading bar is reset even if an unexpected exception occurs).
            if (state.highlightDownloadInProgress) {
                logger('onHighlightsStory', 'Download already in progress, ignoring additional call');
                return;
            }

            state.highlightDownloadInProgress = true;
            updateLoadingBar(true);

            let date = new Date().getTime();
            let timestamp = Math.floor(date / 1000);
            let highlightId = location.href.replace(/\/$/ig, '').split('/').at(-1);
            const visibleStoryTimestamp = getVisibleStoryTimestamp();

            try {
                /*
             * mediaId candidate resolution, run BEFORE the highlight fetch
             * when possible, in the same priority order as onStory():
             *   1) DOM JSON fast path — reads the pk straight out of IG's
             *      own embedded reels_media payload
             *      (getMediaIdOfStoryOrHighlightFromEmbeddedJSON). Highlights
             *      carry no numeric mediaId in the URL (unlike Stories), so
             *      there is no urlID step here.
             *   2) resolveMediaIdOfStoryOrHighlightByTimestamp() — tried
             *      further below, once the highlight response is available
             *      (it needs the fetched items to compare timestamps
             *      against, so it cannot run in this pre-fetch section).
             *   3) DOM-derived id from the currently-visible <img>
             *      (getVisibleImageMediaId(), the ig_cache_key trick) —
             *      last-resort local fallback, tried further below only
             *      once steps 1-2 both yielded nothing.
             *
             * candidateIds here is used ONLY for the local media-cache
             * lookup right below — it intentionally also includes the
             * step-3 candidate (domMediaId), since checking the cache is a
             * pure optimization independent of resolution priority: if
             * either candidate is already cached, we can avoid the
             * highlight fetch entirely. Priority order only matters for
             * which candidate becomes the AUTHORITATIVE mediaId when
             * nothing is cached (see below) — there, domMediaId (step 3)
             * is deliberately excluded, same as in onStory().
             */
                const storyItemIndex = getCurrentStoryItemIndex(username);
                const domJsonMediaId = getMediaIdOfStoryOrHighlightFromEmbeddedJSON(storyItemIndex ?? 0);
                const domMediaId = getVisibleImageMediaId();

                const candidateIds = [];
                if (domJsonMediaId) candidateIds.push(domJsonMediaId);
                if (domMediaId) candidateIds.push(domMediaId);

                let mediaId = null;
                const currentHighlightHasVideo = $('body > div section:visible video[playsinline]').length > 0;

                if (USER_SETTING.CAPTURE_IMAGE_VIA_MEDIA_CACHE) {
                    for (const candidateId of candidateIds) {
                        const cached = getImageFromCache(candidateId);

                        if (cached && !currentHighlightHasVideo) {
                            logger("[Restore Cached onHighlightsStory]", candidateId);

                            if (isPreview) {
                                openNewTab(cached);
                            }
                            else {
                                saveFiles(cached, {
                                    username,
                                    sourceType: "highlights",
                                    timestamp,
                                    filetype: 'jpg',
                                    mediaId: candidateId
                                });
                            }

                            return;
                        }
                    }

                    /*
                 * Nothing cached — keep the AUTHORITATIVE local candidate
                 * (if any) as a known mediaId, so it isn't re-derived from
                 * scratch. domMediaId (step 3) is deliberately NOT
                 * considered here — see the resolution-priority note above.
                 */
                    if (domJsonMediaId) {
                        mediaId = domJsonMediaId;
                    }
                }
                else if (domJsonMediaId) {
                    /*
                 * CAPTURE_IMAGE_VIA_MEDIA_CACHE off — no cache lookup, but
                 * we already have a precise pk straight from IG's own
                 * embedded reels_media JSON. Use it directly instead of
                 * falling through to the resolution chain below, which only
                 * kicks in once resolveMediaIdOfStoryOrHighlightByTimestamp()
                 * and domMediaId (step 3) also fail to resolve anything.
                 */
                    mediaId = domJsonMediaId;
                }

                let highStories;
                let items;
                const cachedHighlight = state.GL_dataCache.highlights[highlightId];

                if (cachedHighlight) {
                    logger('Fetch from memory cache:', highlightId);
                    highStories = cachedHighlight;
                    items = highStories.data.xdt_api__v1__feed__reels_media__connection.edges[0].node.items;
                    username = highStories.data.xdt_api__v1__feed__reels_media__connection.edges[0].node.user.username;
                }
                else {
                    try {
                        highStories = await getHighlightStories(highlightId);
                    }
                    catch (err) {
                        logger('onHighlightsStory', 'getHighlightStories() failed', err);
                        alert('Fetch failed for highlight.');
                        return;
                    }

                    // Cache the complete highlight response regardless of which API supplied it.
                    // The cached response is reusable by Download, New Tab and Thumbnail actions.
                    items = highStories.data.xdt_api__v1__feed__reels_media__connection.edges[0].node.items.reverse();
                    username = highStories.data.xdt_api__v1__feed__reels_media__connection.edges[0].node.user.username;
                    state.GL_dataCache.highlights[highlightId] = highStories;
                }

                /*
             * 1) domJsonMediaId, already resolved pre-fetch above (if
             * present) — use it directly instead of re-deriving.
             */
                let target = (mediaId != null ? items.find(item => String(item.pk ?? item.id) === String(mediaId)) : null) || null;

                /*
             * 2) resolveMediaIdOfStoryOrHighlightByTimestamp() — compare
             * the visible <time> element against the fetched items.
             */
                if (target == null) {
                    const bestId = resolveMediaIdOfStoryOrHighlightByTimestamp(highStories, visibleStoryTimestamp);
                    target = (bestId != null ? items.find(item => String(item.pk ?? item.id) === String(bestId)) : null) || null;
                }

                /*
             * 3) DOM-derived id from the currently-visible <img>
             * (domMediaId, the ig_cache_key trick — already computed in the
             * pre-fetch candidate gathering above). Last local resort
             * before falling back to pure DOM-position matching below.
             */
                if (target == null && domMediaId) {
                    target = items.find(item => String(item.pk ?? item.id) === String(domMediaId)) || null;
                }

                // 4) Fallback to visible highlight progress.
                if (target == null) {
                    let $header = getStoryProgress(username);
                    $header.each(function (index) {
                        if (target == null && $(this).children().length > 0) {
                            target = items[index] || null;
                        }
                    });
                }

                // 5) Fallback to the old profile-page / home-page layouts.
                if (target == null) {
                    $('body > div section:visible div.x1ned7t2.x78zum5 > div').each(function (index) {
                        const $this = $(this);
                        if (target == null && $this.hasClass('x1lix1fw') && $this.children().length > 0) {
                            target = items[index] || null;
                        }
                    });

                    $('body > div section:visible ._ac0k > ._ac3r > div').each(function (index) {
                        if (target == null && $(this).children().hasClass('_ac3q')) {
                            target = items[index] || null;
                        }
                    });
                }

                // 6) Ultimate fallback: the first item in the highlight tray.
                target = target || items[0] || null;

                if (!target) {
                    alert('Cannot resolve the Story item from the GraphQL response.');
                    return;
                }

                logger('onHighlightsStory', highlightId, target);

                if (USER_SETTING.RENAME_PUBLISH_DATE) {
                    timestamp = target.taken_at_timestamp || target.taken_at || timestamp;
                }

                mediaId = target.pk ?? target.id;

                /*
             * Check the persistent/session image cache once, before any download work.
             */
                if (USER_SETTING.CAPTURE_IMAGE_VIA_MEDIA_CACHE && !isReelsMediaVideo(target)) {
                    const cached = getImageFromCache(mediaId);
                    if (cached) {
                        logger("[Restore cached onHighlightsStory]", mediaId);
                        if (isPreview) {
                            openNewTab(cached);
                        }
                        else {
                            saveFiles(cached, {
                                username,
                                sourceType: "highlights",
                                timestamp,
                                filetype: 'jpg',
                                mediaId: mediaId
                            });
                        }
                        return;
                    }
                }

                if (target.is_video || target.video_versions != null || isReelsMediaVideo(target)) {
                    const handled = await tryHandleDashFromMediaItem({
                        mediaItem: target,
                        username,
                        sourceType: "highlights",
                        timestamp,
                        mediaId: mediaId,
                        isPreview,
                    });
                    if (handled) {
                        return;
                    }

                    const videoUrl = target.video_versions?.at(-1)?.url || target.video_versions?.[0]?.url || target.video_resources?.at(-1)?.src;

                    if (!videoUrl) {
                        alert('Cannot find highlight video URL.');
                        return;
                    }

                    if (isPreview) {
                        openNewTab(videoUrl, username);
                    }
                    else {
                        saveFiles(videoUrl, {
                            username,
                            sourceType: "highlights",
                            timestamp,
                            filetype: 'mp4',
                            mediaId: mediaId,
                            thumbnailURL: getBestCandidateUrl(target)
                        });
                    }
                }
                else {
                    const imageUrl = getBestCandidateUrl(target);

                    if (!imageUrl) {
                        alert('Cannot find highlight image URL.');
                        return;
                    }

                    if (isPreview) {
                        openNewTab(imageUrl, username);
                    }
                    else {
                        saveFiles(imageUrl, {
                            username,
                            sourceType: "highlights",
                            timestamp,
                            filetype: 'jpg',
                            mediaId: mediaId
                        });
                    }
                }

            }
            catch (err) {
                logger('onHighlightsStory', 'Unexpected error while downloading highlight', err);
                alert('Fetch failed for highlight.');
            }
            finally {
                state.highlightDownloadInProgress = false;
                updateLoadingBar(false);
            }
        }
        else {
            // Add the stories download button
            if (!$('.IG_DWHISTORY').length) {
                let $element = getHighlightButtonContainer();

                if ($element.length > 0) {
                    //$element.css('position','relative');
                    $element.append(`<div data-ih-locale-title="DW" title="${_i18n("DW")}" class="IG_DWHISTORY">${SVG.DOWNLOAD}</div>`);
                    $element.append(`<div data-ih-locale-title="NEW_TAB" title="${_i18n("NEW_TAB")}" class="IG_DWHINEWTAB">${SVG.NEW_TAB}</div>`);

                    // Synchronously append thumbnail button if the volume slider is already present
                    if ($('section').filter(':visible').find('[role="slider"]').length) {
                        $element.append(`<div data-ih-locale-title="VIDEO_THUMBNAIL" title="${_i18n("VIDEO_THUMBNAIL")}" class="IG_DWHISTORY_THUMBNAIL">${SVG.THUMBNAIL}</div>`);
                    }

                    let $header = getStoryProgress(username);
                    if ($header.length > 1) {
                        $element.append(`<div data-ih-locale-title="DW_ALL" title="${_i18n("DW_ALL")}" class="IG_DWHISTORY_ALL">${SVG.DOWNLOAD_ALL}</div>`);
                    }

                    setStoryProgressIndexText($element, $header, 'IG_DWHISTORY_POSITION');
                    setStoryTaggedProfilesButton($element, username);

                    // replace something times ago format to publish time in first init
                    setTimeElementDateAndLocaleTime(getHighlightCurrentTimeElement($header));

                    //// Modify video volume
                    //if(USER_SETTING.MODIFY_VIDEO_VOLUME){
                    //    $element.find('video').each(function(){
                    //        $(this).one('play playing', function(){
                    //            if(!$(this).data('modify')){
                    //                $(this).data('modify', true);
                    //                this.volume = VIDEO_VOLUME;
                    //                logger('(highlight) Added video event listener #modify');
                    //            }
                    //        });
                    //    });
                    //}

                    // Try to use event listener 'timeupdate' in order to detect if highlight is a video
                    //$element.find('video').each(function(){
                    //    $(this).one('timeupdate',function(){
                    //        if(!$(this).data('modify-thumbnail')){
                    //            if($element.find('.IG_DWHISTORY_THUMBNAIL').length === 0){
                    //                $(this).data('modify-thumbnail', true);
                    //                onHighlightsStoryThumbnail(false);
                    //                logger('(highlight) Manually inserting thumbnail button');
                    //            }
                    //            else{
                    //                $(this).data('modify-thumbnail', true);
                    //                logger('(highlight) Thumbnail button already inserted');
                    //            }
                    //        }
                    //    });
                    //});
                }
            }
            else {
                setStoryProgressIndexByUsername($('.IG_DWHISTORY').parent(), getHighlightsStoryUsername(), 'IG_DWHISTORY_POSITION');
                setStoryTaggedProfilesButton($('.IG_DWHISTORY').parent(), username);
                updateHighlightThumbnailButton();
            }
        }
    }


    /**
     * onHighlightsStoryThumbnail
     * @description Trigger user's highlight video thumbnail download event or button display event.
     *
     * @param  {Boolean}  isDownload - Check if it is a download operation
     * @return {void}
     */
    async function onHighlightsStoryThumbnail(isDownload) {
        if (isDownload) {
            let date = new Date().getTime();
            let timestamp = Math.floor(date / 1000);
            let highlightId = location.href.replace(/\/$/ig, '').split('/').at(-1);
            const visibleStoryTimestamp = getVisibleStoryTimestamp();
            let username = getHighlightsStoryUsername();
            let nowIndex = $("body > div section._ac0a header._ac0k > ._ac3r ._ac3n ._ac3p[style]").length ||
                $('body > div section:visible > div > div:not([class]) > div > div div.x1ned7t2.x78zum5 div.x1caxmr6').length ||
                $('body > div div:not([hidden]) section:visible > div div[style]:not([class]) > div').find('div div.x1ned7t2.x78zum5 div.x1caxmr6').length;

            updateLoadingBar(true);

            /*
             * mediaId candidate resolution, run BEFORE the highlight fetch
             * when possible, in the same priority order as
             * onStoryThumbnail() / onHighlightsStory():
             *   1) DOM JSON fast path — reads the pk straight out of IG's
             *      own embedded reels_media payload
             *      (getMediaIdOfStoryOrHighlightFromEmbeddedJSON).
             *   2) resolveMediaIdOfStoryOrHighlightByTimestamp() — tried
             *      further below, once the highlight response is available.
             *   3) DOM-derived id(s) from the currently-visible <video>
             *      poster(s) (getVisibleVideoPosterMediaIds()) —
             *      last-resort local fallback, tried further below only
             *      once steps 1-2 both yielded nothing.
             *
             * candidateIds here is used ONLY for the local media-cache
             * lookup right below — see the matching note in
             * onStoryThumbnail() for why domMediaIds are excluded from the
             * AUTHORITATIVE pre-fetch mediaId assignment further below.
             */
            const storyItemIndex = getCurrentStoryItemIndex(username);
            const domJsonMediaId = getMediaIdOfStoryOrHighlightFromEmbeddedJSON(storyItemIndex ?? 0);
            const domMediaIds = getVisibleVideoPosterMediaIds().filter(id => id !== domJsonMediaId);

            const candidateIds = [];
            if (domJsonMediaId) candidateIds.push(domJsonMediaId);
            candidateIds.push(...domMediaIds);

            let mediaId = null;

            if (USER_SETTING.CAPTURE_IMAGE_VIA_MEDIA_CACHE) {
                for (const candidateId of candidateIds) {
                    const cached = getImageFromCache(candidateId);

                    if (cached) {
                        logger("[Restore Cached onHighlightsStoryThumbnail]", candidateId);

                        saveFiles(cached, {
                            username,
                            sourceType: "highlights",
                            timestamp,
                            filetype: 'jpg',
                            mediaId: candidateId
                        });

                        updateLoadingBar(false);
                        return;
                    }
                }

                /*
                 * Nothing cached — keep the AUTHORITATIVE local candidate
                 * (if any) as a known mediaId, so it isn't re-derived from
                 * scratch. domMediaIds (step 3) are deliberately NOT
                 * considered here — see the resolution-priority note above.
                 */
                if (domJsonMediaId) {
                    mediaId = domJsonMediaId;
                }
            }
            else if (domJsonMediaId) {
                /*
                 * CAPTURE_IMAGE_VIA_MEDIA_CACHE off — no cache lookup, but
                 * we already have a precise pk straight from IG's own
                 * embedded reels_media JSON. Use it directly instead of
                 * falling through to the resolution chain below, which only
                 * kicks in once resolveMediaIdOfStoryOrHighlightByTimestamp()
                 * and domMediaIds (step 3) also fail to resolve anything.
                 */
                mediaId = domJsonMediaId;
            }

            let highStories;
            let items;
            const cachedHighlight = state.GL_dataCache.highlights[highlightId];

            if (cachedHighlight) {
                logger('Fetch from memory cache:', highlightId);
                highStories = cachedHighlight;
                items = highStories.data.xdt_api__v1__feed__reels_media__connection.edges[0].node.items;
                username = highStories.data.xdt_api__v1__feed__reels_media__connection.edges[0].node.user.username;
            }
            else {
                try {
                    highStories = await getHighlightStories(highlightId);
                }
                catch (err) {
                    logger('onHighlightsStoryThumbnail', 'getHighlightStories() failed', err);
                    alert('Fetch failed for highlight.');
                    updateLoadingBar(false);
                    return;
                }

                // Cache the complete highlight response regardless of which API supplied it.
                // A later thumbnail/download/new-tab action can reuse the same response.
                items = highStories.data.xdt_api__v1__feed__reels_media__connection.edges[0].node.items.reverse();
                username = highStories.data.xdt_api__v1__feed__reels_media__connection.edges[0].node.user.username;
                state.GL_dataCache.highlights[highlightId] = highStories;
            }

            /*
             * 1) domJsonMediaId, already resolved pre-fetch above (if
             * present) — use it directly instead of re-deriving.
             */
            let target = (mediaId != null ? items.find(item => String(item.pk ?? item.id) === String(mediaId)) : null) || null;

            /*
             * 2) resolveMediaIdOfStoryOrHighlightByTimestamp() — highlight
             * target resolution is API-agnostic and timestamp-first.
             */
            if (target == null) {
                const bestId = resolveMediaIdOfStoryOrHighlightByTimestamp(highStories, visibleStoryTimestamp);
                target = (bestId != null ? items.find(item => String(item.pk ?? item.id) === String(bestId)) : null) || null;
            }

            /*
             * 3) DOM-derived id(s) from the currently-visible <video>
             * poster(s) (domMediaIds — already computed in the pre-fetch
             * candidate gathering above). Last local resort before falling
             * back to pure DOM-position matching below.
             */
            if (target == null) {
                for (const domMediaId of domMediaIds) {
                    const found = items.find(item => String(item.pk ?? item.id) === String(domMediaId));
                    if (found) {
                        target = found;
                        break;
                    }
                }
            }

            // 4) Fallback to visible highlight progress.
            if (target == null) {
                let $header = getStoryProgress(username);
                $header.each(function (index) {
                    if (target == null && $(this).children().length > 0) {
                        target = items[index] || null;
                    }
                });
            }

            // 5) Ultimate fallback: position-count-based.
            if (target == null) {
                let totIndex = items.length;
                target = items[totIndex - nowIndex] || items[0] || null;
            }

            if (!target) {
                alert('Cannot resolve the Highlight thumbnail item from the GraphQL response.');
                updateLoadingBar(false);
                return;
            }

            mediaId = target.pk ?? target.id;

            if (USER_SETTING.RENAME_PUBLISH_DATE) {
                timestamp = target.taken_at_timestamp || target.taken_at || timestamp;
            }

            if (USER_SETTING.CAPTURE_IMAGE_VIA_MEDIA_CACHE) {
                const cached = getImageFromCache(mediaId);
                if (cached) {
                    logger("[Restore cached onHighlightsStoryThumbnail]", mediaId);
                    saveFiles(cached, {
                        username,
                        sourceType: "highlights",
                        timestamp,
                        filetype: 'jpg',
                        mediaId: mediaId
                    });
                    updateLoadingBar(false);
                    return;
                }
            }

            // Thumbnail is always an image — this must never enter the DASH/video path.
            const thumbnailURL = getBestCandidateUrl(target);

            if (!thumbnailURL) {
                alert('No highlight thumbnail URL found.');
                updateLoadingBar(false);
                return;
            }

            saveFiles(thumbnailURL, {
                username,
                sourceType: "highlights",
                timestamp,
                filetype: 'jpg',
                mediaId: mediaId
            });

            updateLoadingBar(false);
        }
        else {
            setStoryProgressIndexByUsername($('.IG_DWHISTORY').parent(), getHighlightsStoryUsername(), 'IG_DWHISTORY_POSITION');
            updateHighlightThumbnailButton();
        }
    }


    /**
     * onReadyMyDW
     * @description Create an event entry point for the download button for the post.
     *              The page observer does the main work; the repeating timer here is
     *              only a low-frequency safety net.
     *
     * @param  {Boolean}  NoDialog    - Check if it not showing the dialog
     * @param  {?Boolean}  hasReferrer - Check if the source of the previous page is a story page
     * @return {void}
     */
    function onReadyMyDW(NoDialog, hasReferrer) {
        if (hasReferrer === true) {
            logger('hasReferrer', 'regenerated');
            $('article[data-snig="canDownload"], div[data-snig="canDownload"]').filter(function () {
                return $(this).find('.IG_DW_MAIN').length === 0;
            }).removeAttr('data-snig');
        }

        clearInterval(state.GL_repeat);
        state.GL_repeat = null;

        // Whether is Instagram dialog?
        if (NoDialog == false) {
            const maxCall = 50;
            let i = 0;

            state.GL_repeat = setInterval(() => {
                /*
                 * Fast-path check:
                 * Do not call createDownloadButton() when there are no new <article>
                 * elements waiting to be processed.
                 *
                 * createDownloadButton() also supports the special <hr>-based single
                 * post layout, so that layout is checked separately below.
                 */
                let hasPendingArticle = document.querySelector('article:not([data-snig="canDownload"])') !== null;
                let hasPendingHrContainer = false;

                /*
                 * section:visible > main > div > div > div > div > div > hr << (single foreground post in page, non-floating // <hr> element here is literally the line beneath poster's username) >>
                 * section:visible > main > div > div.xdt5ytf[data-snig="canDownload"] << (former CSS selector for single foreground post in page, non-floating) >>
                 * <hr> is much more unique element than "div.xdt5ytf"
                 */
                const hrElements = document.querySelectorAll(
                    'section > main > div > div > div > div > div > hr'
                );

                if (!hasPendingArticle) {
                    for (const hr of hrElements) {
                        if (hr.getClientRects().length === 0) continue;

                        const container =
                            hr.parentElement?.parentElement?.parentElement?.parentElement;

                        if (container && !container.hasAttribute('data-snig')) {
                            hasPendingHrContainer = true;
                            break;
                        }
                    }
                }

                // Check whether any post container currently exists in the DOM.
                const hasAnyPost = (document.querySelector('article') !== null) || (hrElements.length > 0);

                /*
                 * FIX (Homepage navigation & Dialog coexistence):
                 * 1) When navigating to the homepage, React may take 200-600ms to render the feed.
                 *    During that window, hasAnyPost is false (0 articles in DOM). We must KEEP WAITING
                 *    instead of prematurely terminating the timer.
                 * 2) When a dialog opens (isDialog), foreground post has no data-snig yet (hasPendingArticle is true).
                 *    We must allow createDownloadButton() to process it even if background posts already have data-snig.
                 * 3) Stop repeating ONLY when posts actually exist in DOM (hasAnyPost is true) AND all of them
                 *    have been processed (!hasPendingArticle && !hasPendingHrContainer).
                 */
                if (hasAnyPost && !hasPendingArticle && !hasPendingHrContainer) {
                    clearInterval(state.GL_repeat);
                    state.GL_repeat = null;
                    return;
                }

                if (i > maxCall) {
                    clearInterval(state.GL_repeat);
                    state.GL_repeat = null;

                    //alert('Trying to call button creation method reached to maximum try times. If you want to re-register method, please open script menu and press "Reload Script" button or hotkey "R" to reload main timer.');
                    console.warn('onReadyMyDW() Timer', 'maximum number of repetitions reached, terminated');
                    return;
                }

                createDownloadButton();
                i++;
            }, 100);
        }
        else {
            createDownloadButton();
        }
    }


    /**
     * initPostVideoFunction
     * @description Initialize settings related to the video resources in the post.
     *
     * @param  {JQuery<HTMLElement>}  $mainElement
     * @return {Void}
     */
    function initPostVideoFunction($mainElement) {
        // OPTIMIZATION: cache $videos — used in 3-4 separate .find('video') traversals below
        const $videos = $mainElement.find('video');

        $videos.each(function () {
            $(this).off('fullscreenchange.IG_videoControl').on('fullscreenchange.IG_videoControl', function () {
                const $vid = $(this);
                if ($vid.attr('style').includes('object-fit')) {
                    if (document.fullscreenElement == this) {
                        $vid.css('object-fit', 'contain');
                    }
                    else {
                        $vid.css('object-fit', 'cover');
                    }
                }
            });
        });

        // Disable video autoplay
        if (USER_SETTING.DISABLE_VIDEO_LOOPING) {
            $videos.each(function () {
                $(this).one('ended', function () {
                    this.pause();
                    logger('(post) Stop video playing #loop');
                });
            });
        }

        // Modify video volume
        if (USER_SETTING.MODIFY_VIDEO_VOLUME) {
            $videos.each(function () {
                const $vid = $(this);
                $(this).one('play playing', function () {
                    if (!$vid.data('modify')) {
                        $vid.data('modify', true);
                        this.volume = state.videoVolume;
                        logger('(post) Added video event listener #modify');
                    }
                });
            });
        }

        if (USER_SETTING.HTML5_VIDEO_CONTROL) {
            const handleSwitchController = function (e) {
                e.preventDefault();
                e.stopPropagation();

                let $overlayElement = null;

                if ($overlayElement == null) {
                    $overlayElement = $(e.target).parents('div[aria-label][data-visualcompletion="ignore"]').first();
                }

                $videos.each(function () {
                    $(this).css('z-index', '2');
                    $(this).attr('controls', true);
                    state.GL_weakCache.overlay.set(this, $overlayElement);
                });

                $overlayElement.css('z-index', '-10');
                $mainElement.find('a[href^="/reels/"]').first().attr("draggable", false);
            };

            $mainElement.off('contextmenu.IG_videoControl').on('contextmenu.IG_videoControl', handleSwitchController);

            $videos.each(function () {
                const $video = $(this);
                if (!$video.data('controls')) {

                    logger('(post) Added video html5 contorller #modify');

                    if (USER_SETTING.MODIFY_VIDEO_VOLUME) {
                        this.volume = state.videoVolume;

                        $video.on('loadstart', function () {
                            this.volume = state.videoVolume;
                        });
                    }


                    let $mute_button_wrapper = $video.parent().find('video + div > div');
                    $mute_button_wrapper = $mute_button_wrapper.add($mainElement);

                    // eslint-disable-next-line no-unused-vars
                    let $element_mute_button = $mute_button_wrapper.find('button[type="button"], div[role="button"]').filter(function (idx) {
                        const $b = $(this);
                        // This is mute/unmute's icon
                        return $b.width() <= 64 && $b.height() <= 64 && $b.find('svg > path[d^="M16.636 7.028a1.5"], svg > path[d^="M1.5 13.3c-.8"]').length > 0;
                    });

                    state.GL_weakCache.mutedButton.set(this, $element_mute_button);

                    let $targets = $video.parent().find('video + div > div').first();

                    // Hide layout to show controller
                    $targets.off('contextmenu.IG_videoControl').on('contextmenu.IG_videoControl', handleSwitchController);

                    // Restore layout to show details interface
                    $video.on('contextmenu', function (e) {
                        e.preventDefault();
                        e.stopPropagation();

                        $video.css('z-index', '-1');
                        $video.removeAttr('controls');

                        $targets.css('z-index', '1');
                        state.GL_weakCache.overlay.get(this)?.css('z-index', '1');
                        $(this).parents('a[href^="/reels/"]').first().removeAttr("draggable");
                    });

                    $video.on('volumechange', function () {
                        let video = this;
                        let $element_mute_button = state.GL_weakCache.mutedButton.get(this) || {};
                        let is_element_muted = $element_mute_button.find && $element_mute_button.find('svg > path[d^="M16.636"]').length === 0;

                        if (this.muted != is_element_muted) {
                            this.volume = state.videoVolume;

                            if ($element_mute_button.length === 1) {
                                triggerReactClickHandler($element_mute_button.first()[0]);
                            }
                            else {
                                let $firstElementMuteButton = $element_mute_button.filter(function () {
                                    return $(this).closest(state.GL_weakCache.overlay.get(video)).length > 0;
                                }).first();

                                triggerReactClickHandler($firstElementMuteButton.first()[0]);
                            }
                        }

                        const $v = $(this);
                        if ($v.data('completed')) {
                            state.videoVolume = this.volume;
                            GM_setValue('G_VIDEO_VOLUME', this.volume);
                        }

                        if (this.volume == state.videoVolume) {
                            $v.data('completed', true);
                        }
                    });

                    $video.parents('a[href^="/reels/"]').first().on('click', function (e) {
                        if ($video.attr('controls')) {
                            e.preventDefault();
                            e.stopPropagation();
                        }
                    });

                    $video.css('position', 'absolute');
                    $video.data('controls', true);
                }
            });
        }

        var $buttonParent = $mainElement.find('video + div > div').first();
        toggleVolumeSilder($videos, $buttonParent, 'post', 'bottom');
    };


    /**
     * createDownloadButton
     * @description Create a download button in the upper right corner of each post.
     *
     * @return {void}
     */
    function createDownloadButton() {
        // Add download icon per each posts

        /*
         * OPTIMIZATION:
         * Avoid the expensive `:visible` + jQuery `.height()` / `.width()` checks
         * on every invocation.
         *
         * <article> is the normal post container.
         * The <hr>-based layout is kept because Instagram still uses it for some
         * single foreground post layouts.
         */
        const candidates = [];

        document.querySelectorAll('article:not([data-snig="canDownload"])').forEach((element) => {
            if (element.getClientRects().length === 0) return;
            candidates.push(element);
        });

        document.querySelectorAll('section > main > div > div > div > div > div > hr').forEach((element) => {
            if (element.getClientRects().length === 0) return;

            const container =
                element.parentElement?.parentElement?.parentElement?.parentElement;

            if (!container || container.hasAttribute('data-snig')) return;

            candidates.push(container);
        });

        $(candidates).each(function (index) {
            // OPTIMIZATION: cache $(this) — referenced 8+ times in this each() body
            const $self = $(this);
            // If it is have not download icon
            // class x1iyjqo2 mean user profile pages post list container
            if (!$self.attr('data-snig') && !$self.hasClass('x1iyjqo2') && !$self.children('article')?.hasClass('x1iyjqo2') && $self.parents('div#scrollview').length === 0) {
                logger("Found post container", $self);

                const $mainElement = $self;
                const tagName = this.tagName;

                // not loop each in single top post
                if (tagName === "DIV" && index != 0) {
                    return;
                }

                const $childElement = $mainElement.children("div").children("div");

                if ($mainElement.find('> .button_wrapper, .button_wrapper').length > 0) {
                    $mainElement.attr('data-snig', 'canDownload');
                    return;
                }

                if ($childElement.length === 0) return;

                logger("Found insert point", $childElement);

                // Modify carousel post counter's position to not interfere with our buttons
                // Handled natively via injected CSS rule "._acay + .x24i39r { top: 37px !important; }"
                const $acayX24 = $mainElement.find('._acay + .x24i39r');
                if ($acayX24.length > 0) {
                    $acayX24.css('top', '37px');
                }

                $childElement.eq((tagName === "DIV") ? 0 : $childElement.length - 2).append(`<div class="button_wrapper">`);

                // Add icons
                const DownloadElement = `<div data-ih-locale-title="DW" title="${_i18n("DW")}" class="IG_DW_MAIN">${SVG.DOWNLOAD}</div>`;
                const NewTabElement = `<div data-ih-locale-title="NEW_TAB" title="${_i18n("NEW_TAB")}" class="IG_NEWTAB_MAIN">${SVG.NEW_TAB}</div>`;
                const ThumbnailElement = `<div data-ih-locale-title="VIDEO_THUMBNAIL" title="${_i18n("VIDEO_THUMBNAIL")}" class="IG_THUMBNAIL_MAIN">${SVG.THUMBNAIL}</div>`;
                const ViewerElement = `<div data-ih-locale-title="IMAGE_VIEWER" title="${_i18n("IMAGE_VIEWER")}" class="IG_IMAGE_VIEWER">${SVG.FULLSCREEN}</div>`;

                // OPTIMIZATION: cache .button_wrapper inside $childElement (used 5+ times)
                const $buttonWrapper = $childElement.find(".button_wrapper");
                $buttonWrapper.append(DownloadElement);

                const resource_count = $mainElement.find(resourceCountSelector).length;

                if (resource_count > 1 && USER_SETTING.DIRECT_DOWNLOAD_VISIBLE_RESOURCE && !USER_SETTING.DIRECT_DOWNLOAD_ALL) {
                    const DownloadAllElement = `<div data-ih-locale-title="DW_ALL" title="${_i18n("DW_ALL")}" class="IG_DW_ALL_MAIN">${SVG.DOWNLOAD_ALL}</div>`;
                    $buttonWrapper.append(DownloadAllElement);
                }

                $buttonWrapper.append(NewTabElement);

                let $resourceLayout = $childElement.filter(function () {
                    const element = this;
                    return element.getClientRects().length > 0 &&
                        element.getBoundingClientRect().width > 100 &&
                        element.getBoundingClientRect().height > 100;
                }).first();

                let $isNewPostStyleLayout = $resourceLayout.find(`a[role="link"][tabindex="0"][href^="/"]`).filter(function () {
                    const href = $(this).attr('href');
                    return !href.startsWith("/p/") && !href.startsWith("/reels/");
                }).length > 0;

                // Make sure the button wrapper doesn't cover the "More Options" button.
                if ($isNewPostStyleLayout) {
                    $buttonWrapper.css('top', '45px');
                }

                // Immediate initial check for visible resource without waiting for IntersectionObserver
                tagCarouselSlides($childElement);
                const $carouselSlides = $buttonWrapper.parent().find('ul[class]>li[style]~li[class][style]');
                const $hasCarousel = $carouselSlides.length > 1;
                const $firstSlide = $hasCarousel ? $carouselSlides.first() : null;
                const $initVideo = $hasCarousel
                    ? ($firstSlide.find('video').length > 0 ? $firstSlide.find('video').first() : $())
                    : ($mainElement.find('video:visible').first().length ? $mainElement.find('video:visible').first() : $mainElement.find('video').first());
                const $mediaScope = $hasCarousel
                    ? $firstSlide
                    : ($buttonWrapper.parent().find('img').length > 0 ? $buttonWrapper.parent() : $mainElement);
                const $initImgs = getPostImages($mediaScope);

                if ($initVideo.length > 0) {
                    const posterSrc = $initVideo.attr('poster') || $initVideo.prop('poster') || $initImgs.first().attr('src');
                    if (posterSrc) {
                        $mainElement.data('igHelper_videoThumbnailURL', posterSrc);
                    }
                    if ($buttonWrapper.find('.IG_THUMBNAIL_MAIN').length === 0) {
                        $buttonWrapper.append(ThumbnailElement);
                    }
                    initPostVideoFunction($mainElement);
                } else if ($initImgs.length > 0) {
                    const $initImg = $initImgs.first();
                    const imgSrc = $initImg.attr('src') || $initImg[0]?.currentSrc;
                    if (imgSrc) {
                        $mainElement.data('igHelper_displayResourceURL', imgSrc);
                        if ($buttonWrapper.find('.IG_IMAGE_VIEWER').length === 0) {
                            $buttonWrapper.append(ViewerElement);
                        }
                    } else {
                        // Wait for initial image src to finish loading if not ready immediately
                        $initImg.one('load', function () {
                            const delayedSrc = $(this).attr('src') || this.currentSrc;
                            if (delayedSrc) {
                                $mainElement.data('igHelper_displayResourceURL', delayedSrc);
                                if ($buttonWrapper.find('.IG_IMAGE_VIEWER').length === 0) {
                                    $buttonWrapper.append(ViewerElement);
                                }
                            }
                        });
                    }
                }

                setTimeout(() => {
                    if (!$mainElement[0].isConnected) return;

                    // Register the post on the shared resource observer
                    postContexts.set($mainElement[0], { $mainElement, $childElement, ThumbnailElement, ViewerElement });
                    observePostSlides($mainElement[0]);

                    const $bwParent = $childElement.find('.button_wrapper').parent();
                    const listRoot =
                        $bwParent.find('ul li, div[role="button"] > div').first().parent()[0] ||
                        $bwParent.find('ul').first()[0];

                    if (!listRoot) {
                        initPostVideoFunction($mainElement);
                        logger("Cannot find resource list root element, thumbnail and viewer button may not work.");
                    }
                }, 50);

                markContainerPositioned($childElement);

                // Add the mark that download is ready
                var username = $self.find(':is(div[role="presentation"] header, article div.xbmvrgn + div[class]:not([style]), div:has(+ hr)) a[href] div>span[dir="auto"]').filter(function () {
                    return $(this)?.text()?.length > 0;
                }).first().text();

                $self.attr('data-snig', 'canDownload');
                $self.data('username', username);
            }
        });
    }


    /**
     * registerPostClickHandlers
     * @description Registers delegated body-level handlers for post download/view actions.
     *
     * FIX: Registers all post-button click handlers exactly once on $('body') using
     * the event namespace ".igHelperPost". Body-level delegation means jQuery stores
     * only a single handler object per event type (not one per article), and the
     * handlers themselves never hold strong references to article DOM nodes —
     * they resolve the relevant article at click-time via $(this).closest().
     *
     * Cleanup is a single $('body').off('.igHelperPost') call in reloadScript().
     */
    function registerPostClickHandlers() {
        if (state.bodyEventsRegistered) return;
        state.bodyEventsRegistered = true;

        // OPTIMIZATION: All body-level delegated handlers now use cached $body reference
        $body.on('click.igHelperPost', '.IG_IMAGE_VIEWER', function () {
            const { $article, postPath } = getPostContextFromButton(this);
            const ctx = getPostVisibleMediaContext($article, postPath);
            const url = ctx.cachedUrl || ctx.displayUrl || $article.data('igHelper_displayResourceURL') || null;

            if (url) {
                openImageViewer(url);
            } else {
                alert("Cannot find resource url. #IG_IMAGE_VIEWER");
            }
        });

        $body.on('click.igHelperPost', '.IG_THUMBNAIL_MAIN', async function () {
            updateLoadingBar(true);

            try {
                const { $article, postPath } = getPostContextFromButton(this);
                if ($article.length === 0 || !postPath) {
                    alert('Cannot determine post path.');
                    return;
                }

                state.GL_username = $article.data('username');
                state.GL_postPath = postPath;

                if (USER_SETTING.CAPTURE_IMAGE_VIA_MEDIA_CACHE) {
                    const ctx = getPostVisibleMediaContext($article, postPath);
                    const cached = ctx.cachedUrl || (ctx.mediaId ? getImageFromCache(ctx.mediaId) : null);

                    if (cached) {
                        logger('[Restore cached post video thumbnail]', ctx.mediaId || postPath);

                        const publish_time = new Date(
                            $article.find('a[href]>span[dir="auto"]>time[datetime]').filter(function () {
                                let href = $(this).parents("a[href]").attr("href");
                                return href?.startsWith("/p/") || href?.match(/\/([\w.\-_]+)\/(p|reel)\//ig) != null;
                            }).first().attr('datetime')
                        ).getTime();

                        await saveFiles(cached, {
                            username: state.GL_username,
                            sourceType: 'thumbnail',
                            timestamp: USER_SETTING.RENAME_PUBLISH_DATE ? publish_time : new Date().getTime(),
                            filetype: 'jpg',
                            shortcode: postPath,
                            mediaId: ctx.mediaId
                        });
                        return;
                    }
                }

                const index = getVisibleNodeIndex($article);

                IG_createDM(true, false);

                const totalInserted = await createMediaListDOM(
                    state.GL_postPath,
                    ".IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY",
                    ""
                );

                if (!totalInserted || totalInserted < 1) {
                    alert('Cannot find thumbnail URL. .IG_THUMBNAIL_MAIN #totalInserted not found.');
                    return;
                }

                const $popupBody = $('.IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY');
                const $videoThumbnail = $popupBody
                    .find('a[data-globalindex="' + (index + 1) + '"]')
                    .parent()
                    .find('.videoThumbnail')
                    .first();

                if ($videoThumbnail.length > 0) {
                    $videoThumbnail.trigger("click");
                }
                else {
                    alert('Cannot find thumbnail URL. .IG_THUMBNAIL_MAIN .videoThumbnail not found.');
                }
            }
            catch (err) {
                logger('registerPostClickHandlers .IG_THUMBNAIL_MAIN', err);
                alert('Cannot find thumbnail URL.');
            }
            finally {
                updateLoadingBar(false);
                $('.IG_POPUP_DIG').remove();
            }
        });

        $body.on('click.igHelperPost', '.IG_NEWTAB_MAIN', async function () {
            updateLoadingBar(true);

            try {
                const { $article, postPath } = getPostContextFromButton(this);
                if ($article.length === 0 || !postPath) {
                    alert('Cannot determine post path.');
                    return;
                }

                state.GL_username = $article.data('username');
                state.GL_postPath = postPath;

                const ctx = getPostVisibleMediaContext($article, postPath);

                if (USER_SETTING.CAPTURE_IMAGE_VIA_MEDIA_CACHE && !ctx.isVideo) {
                    if (ctx.cachedUrl) {
                        logger('[Fast path] Restore cached visible resource for new tab', ctx.mediaId);
                        openNewTab(ctx.cachedUrl);
                        return;
                    }
                }

                // If not in cache, but it's an image and we have a display URL from DOM, open it directly without API
                if (!ctx.isVideo && ctx.displayUrl) {
                    openNewTab(replaceSameOriginHost(ctx.displayUrl));
                    return;
                }

                const index = getVisibleNodeIndex($article);

                IG_createDM(true, false);

                const totalInserted = await createMediaListDOM(
                    state.GL_postPath,
                    ".IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY",
                    ""
                );

                if (!totalInserted || totalInserted < 1) {
                    alert('Cannot find open tab URL. .IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY not found.');
                    return;
                }

                const $popupBody = $('.IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY');
                const $linkElement = $popupBody.find('a[data-globalindex="' + (index + 1) + '"]');

                if ($linkElement.length === 0) {
                    alert('Cannot find open tab URL. .IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY a[data-globalindex="' + (index + 1) + '"] not found.');
                    return;
                }

                if ($linkElement.data('type') === 'mp4' && await tryOpenRegisteredVideoInNewTab($linkElement.attr('media-id'), $linkElement.data('name'))) {
                    return;
                }

                const href = $linkElement.data('href');
                if (href) {
                    openNewTab(replaceSameOriginHost(href));
                }
                else {
                    alert('Cannot find open tab URL. No href attribute found on the link element.');
                }
            }
            catch (err) {
                logger('registerPostClickHandlers .IG_NEWTAB_MAIN', err);
                alert('Cannot find open tab URL. .IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY a[data-globalindex] not found.');
            }
            finally {
                updateLoadingBar(false);
                $('.IG_POPUP_DIG').remove();
            }
        });

        $body.on('click.igHelperPost', '.IG_DW_ALL_MAIN', async function () {
            try {
                const { $article, postPath } = getPostContextFromButton(this);
                if ($article.length === 0 || !postPath) {
                    alert('Cannot determine post path.');
                    return;
                }

                state.GL_username = $article.data('username');
                state.GL_postPath = postPath;

                IG_createDM(USER_SETTING.DIRECT_DOWNLOAD_ALL, true);
                $("#article-id").html(`<a href="https://www.instagram.com/p/${state.GL_postPath}">${state.GL_postPath}</a>`);

                const totalInserted = await createMediaListDOM(
                    state.GL_postPath,
                    ".IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY",
                    _i18n("LOAD_BLOB_MULTIPLE")
                );

                if (!totalInserted || totalInserted < 1) {
                    $('.IG_POPUP_DIG').remove();
                    return;
                }

                const links = [];
                $('.IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY a').each(function () {
                    links.push($(this));
                });

                await batchDownloadPostFiles(links);
            }
            catch (err) {
                logger('registerPostClickHandlers .IG_DW_ALL_MAIN', err);
            }
            finally {
                $('.IG_POPUP_DIG').remove();
            }
        });

        $body.on('click.igHelperPost', '.IG_DW_MAIN', async function () {
            try {
                const { $article, postPath } = getPostContextFromButton(this);
                if ($article.length === 0 || !postPath) {
                    alert('Cannot determine post path.');
                    return;
                }

                state.GL_username = $article.data('username');
                state.GL_postPath = postPath;

                const ctx = getPostVisibleMediaContext($article, postPath);
                const publish_time = new Date(
                    $article.find('a[href]>span[dir="auto"]>time[datetime]').filter(function () {
                        let href = $(this).parents("a[href]").attr("href");
                        return href?.startsWith("/p/") || href?.match(/\/([\w.\-_]+)\/(p|reel)\//ig) != null;
                    }).first().attr('datetime')
                ).getTime();

                if (USER_SETTING.DIRECT_DOWNLOAD_VISIBLE_RESOURCE) {
                    $('.IG_POPUP_DIG').remove();
                    updateLoadingBar(true);
                    IG_createDM(true, true);
                    IG_setDM(true);
                    const index = getVisibleNodeIndex($article);

                    try {
                        if (USER_SETTING.CAPTURE_IMAGE_VIA_MEDIA_CACHE && !ctx.isVideo && ctx.cachedUrl) {
                            logger('[Restore cached visible resource]', ctx.mediaId);

                            await saveFiles(ctx.cachedUrl, {
                                username: state.GL_username,
                                sourceType: 'photo',
                                timestamp: USER_SETTING.RENAME_PUBLISH_DATE ? publish_time : new Date().getTime(),
                                filetype: 'jpg',
                                shortcode: postPath || ctx.code || ctx.mediaId,
                                index: index + 1,
                                mediaId: ctx.mediaId
                            });

                            updateLoadingBar(false);
                            $('.IG_POPUP_DIG').remove();
                            return;
                        }

                        if (!ctx.isVideo && ctx.displayUrl) {
                            await saveFiles(ctx.displayUrl, {
                                username: state.GL_username,
                                sourceType: 'photo',
                                timestamp: USER_SETTING.RENAME_PUBLISH_DATE ? publish_time : new Date().getTime(),
                                filetype: 'jpg',
                                shortcode: postPath || ctx.code || ctx.mediaId,
                                index: index + 1,
                                mediaId: ctx.mediaId
                            });

                            updateLoadingBar(false);
                            $('.IG_POPUP_DIG').remove();
                            return;
                        }

                        const totalInserted = await createMediaListDOM(
                            state.GL_postPath,
                            ".IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY",
                            ""
                        );

                        console.log(totalInserted);

                        if (!totalInserted || totalInserted < 1) {
                            alert('Cannot find download URL. .IG_DW_MAIN #totalInserted not found.');
                            return;
                        }

                        const $popupBody = $('.IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY');
                        const $targetLink = $popupBody.find('a[data-globalindex="' + (index + 1) + '"]');
                        const href = $targetLink.data('href');

                        if ($targetLink.length > 0 && href) {
                            $targetLink.trigger("click");
                        }
                        else {
                            alert('Cannot find download URL. .IG_DW_MAIN $targetLink not found.');
                        }
                    }
                    catch (err) {
                        logger('registerPostClickHandlers .IG_DW_MAIN visibleResource', err);
                        alert('Cannot find download URL.');
                    }
                    finally {
                        updateLoadingBar(false);
                        $('.IG_POPUP_DIG').remove();
                    }

                    return;
                }

                IG_createDM(USER_SETTING.DIRECT_DOWNLOAD_ALL, true);
                $("#article-id").html(`<a href="https://www.instagram.com/p/${state.GL_postPath}">${state.GL_postPath}</a>`);

                if (!USER_SETTING.DIRECT_DOWNLOAD_ALL) {
                    let s = 0;
                    const $resourceItems = $article.find(resourceCountSelector);
                    let multiple = $resourceItems.length;
                    let blob = USER_SETTING.FORCE_FETCH_ALL_RESOURCES;

                    if (USER_SETTING.FORCE_FETCH_ALL_RESOURCES) {
                        await createMediaListDOM(
                            state.GL_postPath,
                            ".IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY",
                            multiple ? _i18n("LOAD_BLOB_MULTIPLE") : _i18n("LOAD_BLOB_ONE")
                        );
                    }
                    else {
                        // When there is no intention to force fetching, first check if the resource can be obtained from the DOM.
                        if (multiple) {
                            $resourceItems.each(function () {
                                let element_videos = $(this).parent().parent().parent().find('video');
                                if (element_videos && element_videos.attr('src')) {
                                    blob = true;
                                }
                            });

                            if (blob) {
                                await createMediaListDOM(
                                    state.GL_postPath,
                                    ".IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY",
                                    _i18n("LOAD_BLOB_MULTIPLE")
                                );
                            }
                            else {
                                const $popupBody = $('.IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY');
                                $resourceItems.each(function () {
                                    s++;
                                    const $this = $(this);
                                    let element_videos = $this.find('video');
                                    let element_images = getPostImages($this);
                                    let imgLink = (element_images.attr('srcset')) ? element_images.attr('srcset').split(" ")[0] : element_images.attr('src');
                                    let itemMediaId = imgLink ? mediaIdFromURL(imgLink) : null;
                                    let cachedItem = (USER_SETTING.CAPTURE_IMAGE_VIA_MEDIA_CACHE && itemMediaId) ? getImageFromCache(itemMediaId) : null;
                                    if (cachedItem) imgLink = cachedItem;

                                    if (element_videos && element_videos.attr('src')) {
                                        blob = true;
                                    }
                                    if (element_images.length > 0 && imgLink) {
                                        $popupBody.append(`<a media-id="${itemMediaId || ''}" datetime="${publish_time}" data-needed="direct" data-path="${state.GL_postPath}" data-name="photo" data-type="jpg" data-username="${state.GL_username || ''}" data-globalIndex="${s}" href="javascript:;" data-href="${imgLink}"><img width="100" src="${imgLink}" /><br/>- <span data-ih-locale="IMG">${_i18n("IMG")}</span> ${s} -</a>`);
                                    }
                                });

                                if (blob) {
                                    await createMediaListDOM(
                                        state.GL_postPath,
                                        ".IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY",
                                        _i18n("LOAD_BLOB_RELOAD")
                                    );
                                }
                            }
                        }
                        else {
                            s++;
                            let element_videos = $article.find('video');
                            let element_images = getPostImages($article);
                            let imgLink = (element_images.attr('srcset')) ? element_images.attr('srcset').split(" ")[0] : element_images.attr('src');

                            if (USER_SETTING.CAPTURE_IMAGE_VIA_MEDIA_CACHE && ctx.cachedUrl && !ctx.isVideo) {
                                imgLink = ctx.cachedUrl;
                            }

                            if (element_videos.length > 0 && element_videos.attr('src')) {
                                await createMediaListDOM(
                                    state.GL_postPath,
                                    ".IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY",
                                    _i18n("LOAD_BLOB_ONE")
                                );
                            }
                            if (element_images.length > 0 && imgLink) {
                                $('.IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY').append(`<a media-id="${ctx.mediaId || ''}" datetime="${publish_time}" data-needed="direct" data-path="${state.GL_postPath}" data-name="photo" data-type="jpg" data-username="${state.GL_username || ''}" data-globalIndex="${s}" href="javascript:;" data-href="${imgLink}"><img width="100" src="${imgLink}" /><br/>- <span data-ih-locale="IMG">${_i18n("IMG")}</span> ${s} -</a>`);
                            }
                            else if (element_videos.length === 0 && !blob) {
                                await createMediaListDOM(
                                    state.GL_postPath,
                                    ".IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY",
                                    _i18n("LOAD_BLOB_ONE")
                                );
                            }

                            if ($('.IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY').find('a').length === 0) {
                                await createMediaListDOM(
                                    state.GL_postPath,
                                    ".IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY",
                                    _i18n("LOAD_BLOB_ONE")
                                );
                            }
                        }
                    }
                }

                $('.IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY a').each(function () {
                    const $a = $(this);
                    if ($a.parent().is('div') && $a.prev('.inner_box_wrapper').length > 0) {
                        return;
                    }

                    $a.wrap('<div></div>');
                    $a.before('<label class="inner_box_wrapper"><input class="inner_box" type="checkbox"><span></span></label>');
                    $a.after(`<div data-ih-locale-title="NEW_TAB" title="${_i18n("NEW_TAB")}" class="newTab">${SVG.NEW_TAB}</div>`);

                    if ($a.data('name') == 'video') {
                        $a.after(`<div data-ih-locale-title="VIDEO_THUMBNAIL" title="${_i18n("VIDEO_THUMBNAIL")}" class="videoThumbnail">${SVG.THUMBNAIL}</div>`);
                    }

                    updatePopupSelectionSummary();
                });

                $('.IG_POPUP_DIG #batch_download_selected, .IG_POPUP_DIG #batch_download_direct').prop('disabled', false);
                updatePopupSelectionSummary();

                if (USER_SETTING.DIRECT_DOWNLOAD_ALL) {
                    const $resourceItems = $article.find(resourceCountSelector);
                    if ($resourceItems.length <= 1 && !ctx.isVideo && ctx.cachedUrl) {
                        // Fast path: single cached image post download directly
                        await saveFiles(ctx.cachedUrl, {
                            username: state.GL_username,
                            sourceType: 'photo',
                            timestamp: USER_SETTING.RENAME_PUBLISH_DATE ? publish_time : new Date().getTime(),
                            filetype: 'jpg',
                            shortcode: postPath || ctx.code || ctx.mediaId,
                            mediaId: ctx.mediaId
                        });
                        $('.IG_POPUP_DIG').remove();
                        return;
                    }

                    const totalInserted = await createMediaListDOM(
                        state.GL_postPath,
                        ".IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY",
                        _i18n("LOAD_BLOB_MULTIPLE")
                    );

                    if (!totalInserted || totalInserted < 1) {
                        $('.IG_POPUP_DIG').remove();
                        return;
                    }

                    const links = [];
                    $('.IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY a').each(function () {
                        links.push($(this));
                    });

                    await batchDownloadPostFiles(links);
                    $('.IG_POPUP_DIG').remove();
                }
            }
            catch (err) {
                logger('registerPostClickHandlers .IG_DW_MAIN', err);
                $('.IG_POPUP_DIG').remove();
            }
        });
    }


    /**
     * filterResourceData
     * @description Standardized resource object format.
     *
     * @param  {Object}  data
     * @return {Object}
     */
    function filterResourceData(data) {
        var resource = data.shortcode_media ?? data;
        if (resource.owner == null && resource.user != null) {
            resource.owner = resource.user;
        }

        if (resource.owner == null) {
            logger('carousel_media:', 'undefined username');
            alert('carousel_media: undefined username');
        }

        return resource;
    }


    /**
     * createMediaListDOM
     * @description Create a list of media elements from post URLs.
     *
     * @param  {String}  postURL
     * @param  {String}  selector - Use CSS element selectors to choose where it appears.
     * @param  {String}  message - i18n display loading message
     * @return {Promise<number>}  The number of <a> elements inserted into the DOM
     */
    async function createMediaListDOM(postURL, selector, message) {
        try {
            // OPTIMIZATION: cache the popup body selection used many times below
            const $target = $(selector);
            $target.find('a').remove();
            $target.append('<p id="_SNLOAD">' + message + '</p>');
            $('.IG_POPUP_DIG #batch_download_selected, .IG_POPUP_DIG #batch_download_direct, .IG_POPUP_DIG #batch_download_thumbnail').prop('disabled', true);

            let result = await getPostMediaWithProvider(postURL);
            let resource = filterResourceData(result.data);
            const resourceShortcode = resource.code || resource.shortcode || postURL;

            if (resource.carousel_media) {
                logger('carousel_media');

                resource.carousel_media.forEach((mda, ind) => {
                    let idx = ind + 1;
                    // Image
                    if (mda.video_versions == null) {
                        mda.image_versions2.candidates.sort(function (a, b) {
                            let aSTP = new URL(a.url).searchParams.get('stp');
                            let bSTP = new URL(b.url).searchParams.get('stp');

                            if (aSTP && bSTP) {
                                if (aSTP.length > bSTP.length) return 1;
                                if (aSTP.length < bSTP.length) return -1;
                            }
                            else {
                                if (a.width < b.width) return 1;
                                if (a.width > b.width) return -1;
                            }

                            return 0;
                        });

                        let itemUrl = mda.image_versions2.candidates[0].url;
                        let previewUrl = mda.image_versions2.candidates.at(-1).url;
                        if (USER_SETTING.CAPTURE_IMAGE_VIA_MEDIA_CACHE) {
                            const cachedImg = getImageFromCache(String(mda.pk));
                            if (cachedImg) itemUrl = cachedImg;
                        }
                        $target.append(`<a media-id="${mda.pk}" datetime="${mda.taken_at || resource.taken_at}" data-blob="true" data-needed="direct" data-path="${resourceShortcode}" data-name="photo" data-type="jpg" data-username="${resource.owner.username}" data-globalIndex="${idx}" href="javascript:;" data-href="${itemUrl}"><img width="100" src="${previewUrl}" /><br/>- <span data-ih-locale="IMG">${_i18n("IMG")}</span> ${idx} -</a>`);
                    }
                    // Video
                    else {
                        registerVideoSource(mda.pk, mda);
                        $target.append(`<a media-id="${mda.pk}" datetime="${mda.taken_at || resource.taken_at}" data-blob="true" data-needed="direct" data-path="${resourceShortcode}" data-name="video" data-type="mp4" data-username="${resource.owner.username}" data-globalIndex="${idx}" href="javascript:;" data-href="${mda.video_versions[0].url}"><img width="100" src="${mda.image_versions2.candidates[0].url}" /><br/>- <span data-ih-locale="VID">${_i18n("VID")}</span> ${idx} -</a>`);
                    }
                });
            }
            else {
                let idx = 1;
                // Image
                if (resource.video_versions == null) {
                    resource.image_versions2.candidates.sort(function (a, b) {
                        let aSTP = new URL(a.url).searchParams.get('stp');
                        let bSTP = new URL(b.url).searchParams.get('stp');

                        if (aSTP && bSTP) {
                            if (aSTP.length > bSTP.length) return 1;
                            if (aSTP.length < bSTP.length) return -1;
                        }
                        else {
                            if (a.width < b.width) return 1;
                            if (a.width > b.width) return -1;
                        }

                        return 0;
                    });

                    let itemUrl = resource.image_versions2.candidates[0].url;
                    let previewUrl = resource.image_versions2.candidates.at(-1).url;
                    if (USER_SETTING.CAPTURE_IMAGE_VIA_MEDIA_CACHE) {
                        const cachedImg = getImageFromCache(String(resource.pk));
                        if (cachedImg) itemUrl = cachedImg;
                    }
                    $target.append(`<a media-id="${resource.pk}" datetime="${resource.taken_at}" data-blob="true" data-needed="direct" data-path="${resourceShortcode}" data-name="photo" data-type="jpg" data-username="${resource.owner.username}" data-globalIndex="${idx}" href="javascript:;" data-href="${itemUrl}"><img width="100" src="${previewUrl}" /><br/>- <span data-ih-locale="IMG">${_i18n("IMG")}</span> ${idx} -</a>`);
                }
                // Video
                else {
                    registerVideoSource(resource.pk, resource);
                    $target.append(`<a media-id="${resource.pk}" datetime="${resource.taken_at}" data-blob="true" data-needed="direct" data-path="${resourceShortcode}" data-name="video" data-type="mp4" data-username="${resource.owner.username}" data-globalIndex="${idx}" href="javascript:;" data-href="${resource.video_versions[0].url}"><img width="100" src="${resource.image_versions2?.candidates?.[0]?.url || ''}" /><br/>- <span data-ih-locale="VID">${_i18n("VID")}</span> ${idx} -</a>`);
                }
            }


            $("#_SNLOAD").remove();
            $('.IG_POPUP_DIG #batch_download_selected, .IG_POPUP_DIG #batch_download_direct').prop('disabled', false);
            $('.IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY a').each(function () {
                const $a = $(this);
                $a.wrap('<div></div>');
                $a.before('<label class="inner_box_wrapper"><input class="inner_box" type="checkbox"><span></span></label>');
                $a.after(`<div data-ih-locale-title="NEW_TAB" title="${_i18n("NEW_TAB")}" class="newTab">${SVG.NEW_TAB}</div>`);

                if ($a.data('name') == 'video') {
                    $a.after(`<div data-ih-locale-title="VIDEO_THUMBNAIL" title="${_i18n("VIDEO_THUMBNAIL")}" class="videoThumbnail">${SVG.THUMBNAIL}</div>`);
                }
            });
            updatePopupSelectionSummary();

            console.log($target.find('a').length);
            return $target.find('a').length;
        }
        catch (err) {
            logger('createMediaListDOM', err);
            $("#_SNLOAD").remove();
            $('.IG_POPUP_DIG #batch_download_selected, .IG_POPUP_DIG #batch_download_direct, .IG_POPUP_DIG #batch_download_thumbnail').prop('disabled', false);
            return 0;
        }
    }


    /**
     * tagCarouselSlides
     * @description Identifies and marks real carousel slide <li> elements with
     *              the igh-res-index="N" attribute (1-based index).
     *              Calculates position mathematically from inline transform: translateX(...)
     *              and slide width, with sibling relative position fallback.
     *
     * @param  {JQuery|HTMLElement} container - Post container ($article) or carousel <ul>
     * @return {void}
     */
    function tagCarouselSlides(container) {
        if (!container) return;
        const $el = $(container);
        const $ul = $el.is('ul') ? $el : $el.find('ul[class]').filter(function () {
            return $(this).children('li').length > 0;
        }).first();

        if ($ul.length === 0) return;

        // Match real carousel items (li elements), excluding dummy 1px/spacer elements
        const $slides = $ul.children('li').filter(function () {
            const w = this.getBoundingClientRect().width;
            return w > 64 && ($(this).find('img, video').length > 0 || $(this).attr('class'));
        });

        if ($slides.length === 0) return;

        // Determine uniform slide width
        let slideWidth = 0;
        $slides.each(function () {
            const w = this.getBoundingClientRect().width;
            if (w > 64 && !slideWidth) {
                slideWidth = w;
            }
        });

        // Fallback for slide width from child div style if bounding client rect is not available
        if (!slideWidth) {
            $slides.each(function () {
                const innerDivStyle = $(this).children('div').first().attr('style') || '';
                const wMatch = innerDivStyle.match(/width:\s*(\d+(?:\.\d+)?)px/);
                if (wMatch && !slideWidth) {
                    slideWidth = parseFloat(wMatch[1]);
                }
            });
        }

        if (!slideWidth) {
            const viewport = $ul.parent()[0];
            slideWidth = viewport ? viewport.getBoundingClientRect().width : 0;
        }

        $slides.each(function () {
            const li = this;
            const style = li.getAttribute('style') || '';

            // 1. Primary: exact mathematical calculation via translateX
            if (style.includes('translateX') && slideWidth > 0) {
                const match = style.match(/translateX\(([^p]+)px\)/);
                if (match && match[1]) {
                    const totalOffset = parseFloat(match[1]);
                    const pos = Math.round(totalOffset / slideWidth) + 1; // 1-based position
                    if (pos > 0) {
                        li.setAttribute('igh-res-index', String(pos));
                        return;
                    }
                }
            }

            // 2. Relative sibling deduction fallback if translateX is absent or unparseable
            if (!li.hasAttribute('igh-res-index')) {
                const prev = li.previousElementSibling;
                const next = li.nextElementSibling;
                if (prev && prev.hasAttribute('igh-res-index')) {
                    const prevPos = parseInt(prev.getAttribute('igh-res-index'), 10);
                    if (!isNaN(prevPos) && prevPos > 0) {
                        li.setAttribute('igh-res-index', String(prevPos + 1));
                    }
                } else if (next && next.hasAttribute('igh-res-index')) {
                    const nextPos = parseInt(next.getAttribute('igh-res-index'), 10);
                    if (!isNaN(nextPos) && nextPos > 1) {
                        li.setAttribute('igh-res-index', String(nextPos - 1));
                    }
                }
            }
        });
    }

    /**
     * getVisibleNodeIndex
     * @description Get element visible node index in a carousel post (0-based).
     *
     * @param  {Object}  $main - jQuery post container element ($article)
     * @return {Integer} 0-based index of the currently visible slide
     */
    function getVisibleNodeIndex($main) {
        // 1. Highest priority: Read 'img_index' directly from URL query parameters if present (1-based index)
        try {
            const urlParams = new URLSearchParams(window.location.search);
            const imgIndex = urlParams.get('img_index');
            if (imgIndex) {
                const parsed = parseInt(imgIndex, 10);
                if (!isNaN(parsed) && parsed >= 1) {
                    return parsed - 1; // Convert 1-based index to 0-based
                }
            }
            // eslint-disable-next-line no-unused-vars
        } catch (_) { /* empty */ }

        var index = 0;

        // 2. Geometric algorithm: locate the carousel viewport and the active slide
        const $ul = $main.find('ul[class]').filter(function () {
            return $(this).children('li').length > 0;
        }).first();

        if ($ul.length === 0) {
            return 0;
        }

        // Tag all current real slide items with igh-res-index attribute
        tagCarouselSlides($ul);

        // Match real carousel items (li elements), excluding dummy 1px/12px spacers
        const $slides = $ul.children('li').filter(function () {
            const w = this.getBoundingClientRect().width;
            return w > 64 && ($(this).find('img, video').length > 0 || $(this).attr('class'));
        });

        if ($slides.length <= 1) {
            // Even if only 1 slide is rendered, check if it has igh-res-index
            if ($slides.length === 1) {
                const ighPos = $slides.get(0).getAttribute('igh-res-index');
                if (ighPos) {
                    const parsed = parseInt(ighPos, 10);
                    if (!isNaN(parsed) && parsed >= 1) return parsed - 1;
                }
            }
            return 0;
        }

        // Locate viewport element:
        // Prioritize button_wrapper's parent (placed directly into the media container by createDownloadButton),
        // then the grandparent of ul (viewport mask with overflow:hidden), then parent
        let $viewport = $main.find('.button_wrapper').parent();
        if ($viewport.length === 0 || $viewport.get(0).getBoundingClientRect().width === 0) {
            $viewport = $main.find('*:not([data-pagelet])>*:not([role])>*:not([style])>*>*[role="presentation"]>*>ul[class]').parent().parent('[role]');
        }
        if ($viewport.length === 0 || $viewport.get(0).getBoundingClientRect().width === 0) {
            $viewport = $ul.parent().parent();
        }
        if ($viewport.length === 0 || $viewport.get(0).getBoundingClientRect().width === 0) {
            $viewport = $ul.parent();
        }

        if ($viewport.length > 0) {
            const viewportRect = $viewport.get(0).getBoundingClientRect();
            const itemWidth = viewportRect.width;

            if (itemWidth > 0) {
                // STAGE 1: Visual positioning, find the slide closest to the viewport center
                const viewportCenter = (viewportRect.left + viewportRect.right) / 2;
                let closestSlideElement = null;
                let minDistance = Infinity;

                $slides.each(function () {
                    if (this.getBoundingClientRect().width === 0) return;

                    const slideRect = this.getBoundingClientRect();
                    const slideCenter = (slideRect.left + slideRect.right) / 2;
                    const distance = Math.abs(slideCenter - viewportCenter);

                    if (distance < minDistance) {
                        minDistance = distance;
                        closestSlideElement = this;
                    }
                });

                // STAGE 2: Index calculation using the identified active slide
                if (closestSlideElement) {
                    // Method 1: Read custom igh-res-index attribute (1-based -> 0-based)
                    const ighPos = closestSlideElement.getAttribute('igh-res-index');
                    if (ighPos) {
                        const parsed = parseInt(ighPos, 10);
                        if (!isNaN(parsed) && parsed >= 1) {
                            return parsed - 1;
                        }
                    }

                    // Method 2: If inline translateX is used, calculate absolute offset index directly
                    const style = $(closestSlideElement).attr('style') || '';
                    if (style.includes('translateX')) {
                        const offsetMatch = style.match(/translateX\(([^p]+)px\)/);
                        if (offsetMatch && offsetMatch[1]) {
                            const totalOffset = parseFloat(offsetMatch[1]);
                            const slideWidth = closestSlideElement.getBoundingClientRect().width;
                            const divisor = slideWidth > 0 ? slideWidth : itemWidth;
                            if (divisor > 0) {
                                const offsetIdx = Math.round(totalOffset / divisor);
                                if (offsetIdx >= 0) {
                                    return offsetIdx;
                                }
                            }
                        }
                    }

                    // Method 3: Fallback to exact 0-based position among filtered real slides in DOM
                    const slideIdx = $slides.index(closestSlideElement);
                    if (slideIdx >= 0) {
                        index = slideIdx;
                    }
                }
            }
        }

        return index >= 0 ? index : 0;
    }


    /**
     * batchDownloadPostFiles
     * @description Batch download media files in posts to prevent browser crashes.
     * @param {jQuery} $elements
     * @return {Promise<void>}
     */
    async function batchDownloadPostFiles($elements) {
        let index = 0;
        const totalLen = $elements.length;
        setDownloadProgress(0, totalLen);

        for (const element of $elements) {
            try {
                await triggerLinkElement($(element), false);
            } catch (err) {
                console.error('batchDownloadPostFiles failed:', err, element?.dataset?.href);
            }

            index++;
            setDownloadProgress(index, totalLen);
            await new Promise(resolve => setTimeout(resolve, 1000));
        }
    }


    /**
     * shortcodeToId
     * @description Converts Instagram post shortcode (base64-like) to numeric media ID.
     *              Uses BigInt to avoid 64-bit integer precision loss.
     *
     * @param  {String} shortcode
     * @return {?String}
     */
    function shortcodeToId(shortcode) {
        if (!shortcode || typeof shortcode !== 'string') return null;
        const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

        if (shortcode.length > 28) {
            // Instagram shortcodes longer than 28 characters are invalid for media ID conversion
            shortcode = shortcode.substring(0, shortcode.length - 28);
        }

        let mediaId = BigInt(0);
        const base = BigInt(64);
        const clean = shortcode.trim();
        if (clean.length === 0) return null;
        for (let i = 0; i < clean.length; i++) {
            const idx = alphabet.indexOf(clean[i]);
            if (idx === -1) return null;
            mediaId = mediaId * base + BigInt(idx);
        }
        return mediaId.toString();
    }

    /**
     * idToShortcode
     * @description Converts numeric media ID to Instagram post shortcode.
     *              Uses BigInt to avoid 64-bit integer precision loss.
     *
     * @param  {String|BigInt} id
     * @return {?String}
     */
    function idToShortcode(id) {
        if (id === null || id === undefined) return null;

        const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
        const base = BigInt(64);

        let mediaId;

        try {
            const clean = String(id).trim();
            if (!/^\d+$/.test(clean)) return null;
            mediaId = BigInt(clean);
        } catch {
            return null;
        }

        if (mediaId < 0n) return null;
        if (mediaId === 0n) return alphabet[0];

        let shortcode = '';

        while (mediaId > 0n) {
            const remainder = Number(mediaId % base);
            shortcode = alphabet[remainder] + shortcode;
            mediaId /= base;
        }

        return shortcode;
    }

    /**
     * getPostImages
     * @description Extract content images from a post container, excluding avatars,
     *              header icons, and tiny thumbnails.
     *
     * @param  {JQuery} $container
     * @return {JQuery}
     */
    function getPostImages($container) {
        if (!$container || $container.length === 0) return $();
        return $container.find('img').filter(function () {
            const $img = $(this);

            // 1. Exclude images inside <header>
            if ($img.closest('header').length > 0) return false;

            // 2. Exclude images inside user profile links (e.g. <a href="/username/">)
            const $parentLink = $img.closest('a[href^="/"]');
            if ($parentLink.length > 0) {
                const href = $parentLink.attr('href') || '';
                if (!href.startsWith('/p/') && !href.startsWith('/reel/') && !href.startsWith('/explore/')) {
                    return false;
                }
            }

            // 3. Exclude images with alt text indicating avatar/profile picture
            const alt = ($img.attr('alt') || '').toLowerCase();
            if (alt.includes('profile picture') || alt.includes('profil') || alt.includes('avatar')) {
                return false;
            }

            // 4. Exclude typical avatar/thumbnail URL patterns
            const src = $img.attr('src') || this.currentSrc || '';
            if (!src || src.startsWith('data:')) return false;
            if (src.match(/_[sp](\d+)x\1(?!\d)/) || src.includes('/s150x150/') || src.includes('/s320x320/') || src.includes('/s100x100/') || src.includes('/s64x64/')) {
                return false;
            }

            // 5. On-screen rendered dimensions: avatars are small on screen (<= 80px)
            const rect = this.getBoundingClientRect();
            if (rect.width > 0 && rect.width <= 80 && rect.height > 0 && rect.height <= 80) {
                return false;
            }

            // 6. Natural dimensions fallback
            if (this.naturalWidth > 0 && this.naturalWidth <= 64) return false;
            if (this.naturalHeight > 0 && this.naturalHeight <= 64) return false;

            return true;
        });
    }

    /**
     * getPostVisibleMediaContext
     * @description Resolves the currently visible media resource, candidate URLs,
     *              and candidate media IDs from the post article container, checking
     *              both in-memory cache and persistent media cache before any network call.
     *
     * @param  {JQuery} $article
     * @param  {?String} postPath
     * @return {{ isVideo: Boolean, code: ?String, mediaId: ?String, cachedUrl: ?String, displayUrl: ?String, posterUrl: ?String, candidateIds: String[] }}
     */
    function getPostVisibleMediaContext($article, postPath) {
        if (!$article || $article.length === 0) {
            return { isVideo: false, code: null, mediaId: null, cachedUrl: null, displayUrl: null, posterUrl: null, candidateIds: [] };
        }

        const postMediaId = shortcodeToId(postPath);
        const candidateIds = [];
        const candidateUrls = [];

        const storedDisplay = $article.data('igHelper_displayResourceURL');
        const storedPoster = $article.data('igHelper_videoThumbnailURL');

        let $activeContainer = $article.find('.button_wrapper').parent();
        if ($activeContainer.length === 0 || $activeContainer.find('img, video').length === 0) {
            $activeContainer = $article;
        }

        // Locate carousel ul and real slides
        const $ul = $article.find('ul[class]').filter(function () {
            return $(this).children('li').length > 0;
        }).first();

        const $slides = ($ul.length > 0)
            ? $ul.children('li').filter(function () {
                const w = this.getBoundingClientRect().width;
                return w > 64 && ($(this).find('img, video').length > 0 || $(this).attr('class'));
            })
            : $();

        if ($slides.length > 0) {
            tagCarouselSlides($article);
            const targetSlideIndex = getVisibleNodeIndex($article);
            const targetPos = String(targetSlideIndex + 1);

            // Match slide by igh-res-index attribute first
            const $matchingSlide = $slides.filter(`[igh-res-index="${targetPos}"]`);
            if ($matchingSlide.length > 0) {
                $activeContainer = $matchingSlide.first();
            } else {
                // Fallback: locate geometrically closest slide to viewport center
                let $viewport = $article.find('.button_wrapper').parent();
                if ($viewport.length === 0 || $viewport.get(0).getBoundingClientRect().width === 0) {
                    $viewport = $ul.parent().parent();
                }
                const vpRect = $viewport.length > 0 ? $viewport.get(0).getBoundingClientRect() : null;
                const vpCenter = vpRect && vpRect.width > 0 ? (vpRect.left + vpRect.right) / 2 : (window.innerWidth / 2);

                let closestSlide = null;
                let minDistance = Infinity;

                $slides.each(function () {
                    if (this.getBoundingClientRect().width === 0) return;
                    const r = this.getBoundingClientRect();
                    const c = (r.left + r.right) / 2;
                    const d = Math.abs(c - vpCenter);
                    if (d < minDistance) {
                        minDistance = d;
                        closestSlide = this;
                    }
                });

                if (closestSlide) {
                    $activeContainer = $(closestSlide);
                } else if (targetSlideIndex >= 0 && targetSlideIndex < $slides.length) {
                    $activeContainer = $slides.eq(targetSlideIndex);
                } else if ($slides.length > 0) {
                    $activeContainer = $slides.first();
                }
            }
        }

        // In a carousel, only check the active slide container for video,
        // to prevent other inactive/offscreen video slides in the same post
        // from falsely marking the current photo slide as video.
        const isCarousel = $slides.length > 0 && $activeContainer.is('li');
        const $video = isCarousel
            ? ($activeContainer.find('video').length > 0 ? $activeContainer.find('video').first() : $())
            : ($activeContainer.find('video:visible').length > 0
                ? $activeContainer.find('video:visible').first()
                : ($article.find('video:visible').length > 0
                    ? $article.find('video:visible').first()
                    : $activeContainer.find('video').first()));

        const isVideo = isCarousel
            ? ($video.length > 0)
            : ($video.length > 0 && ($video.is(':visible') || $activeContainer.is($video.closest('li'))));

        let posterUrl = (isVideo && storedPoster) ? storedPoster : null;
        if ($video.length > 0) {
            const p = $video.attr('poster') || $video.prop('poster');
            if (p) {
                posterUrl = p;
                candidateUrls.push(p);
            }
        }

        const $contentImages = getPostImages($activeContainer);
        let displayUrl = null;

        $contentImages.each(function () {
            const src = $(this).attr('src') || this.currentSrc;
            const srcset = $(this).attr('srcset');
            if (srcset) {
                const firstSrc = srcset.split(',')[0]?.trim().split(' ')[0];
                if (firstSrc) candidateUrls.push(firstSrc);
                const lastSrc = srcset.split(',').at(-1)?.trim().split(' ')[0];
                if (lastSrc && lastSrc !== firstSrc) candidateUrls.push(lastSrc);
            }
            if (src) {
                if (!displayUrl) displayUrl = src;
                candidateUrls.push(src);
            }
        });

        if (!displayUrl && storedDisplay && !isVideo) {
            displayUrl = storedDisplay;
            candidateUrls.push(storedDisplay);
        }

        // Search article ONLY if not a carousel and not a video to avoid grabbing media from other slides
        if (!displayUrl && !isCarousel && !isVideo) {
            getPostImages($article).each(function () {
                const src = $(this).attr('src') || this.currentSrc;
                if (src) {
                    if (!displayUrl) displayUrl = src;
                    candidateUrls.push(src);
                }
            });
        }

        for (const u of candidateUrls) {
            const mid = mediaIdFromURL(u);
            if (mid && !candidateIds.includes(mid)) {
                candidateIds.push(mid);
            }
        }

        if (postMediaId && !candidateIds.includes(postMediaId)) {
            candidateIds.push(postMediaId);
        }

        let cachedUrl = null;
        let resolvedMediaId = null;

        if (USER_SETTING.CAPTURE_IMAGE_VIA_MEDIA_CACHE) {
            for (const cid of candidateIds) {
                const hit = getImageFromCache(cid);
                if (hit) {
                    cachedUrl = hit;
                    resolvedMediaId = cid;
                    break;
                }
            }
        }

        return {
            isVideo,
            code: postPath || null,
            mediaId: resolvedMediaId || candidateIds[0] || postMediaId || null,
            cachedUrl,
            displayUrl: cachedUrl || displayUrl || candidateUrls[0] || null,
            posterUrl: (isVideo && cachedUrl) ? cachedUrl : (posterUrl || null),
            candidateIds
        };
    }


    function getPostContextFromButton(target) {
        const $article = $(target).closest('[data-snig="canDownload"], article, div[data-snig]');
        if ($article.length === 0) {
            return { $article: $(), postPath: null };
        }

        const candidates = [];
        const pushHref = (href) => {
            if (typeof href === 'string' && href.trim().length > 0) {
                candidates.push(href.trim());
            }
        };

        pushHref($article.find('a[href^="/p/"]').first().attr('href'));
        pushHref($article.find('a[href^="/reel/"]').first().attr('href'));
        pushHref($article.find('a[href*="/p/"]').first().attr('href'));
        pushHref($article.find('a[href*="/reel/"]').first().attr('href'));

        $article.find('a[role="link"][href], a[href]').each(function () {
            const href = $(this).attr('href') || '';
            if (href.startsWith('/p/') || href.startsWith('/reel/') || href.match(/^\/[^/]+\/(p|reel)\//i)) {
                pushHref(href);
                return false;
            }
        });

        let postPath = null;
        for (const href of candidates) {
            const parts = href.split('/').filter(Boolean);
            const idx = parts.findIndex(p => p === 'p' || p === 'reel');
            if (idx >= 0 && parts[idx + 1]) {
                postPath = parts[idx + 1];
                break;
            }
            if ((href.startsWith('/p/') || href.startsWith('/reel/')) && parts[1]) {
                postPath = parts[1];
                break;
            }
        }

        if (!postPath) {
            const pathParts = location.pathname.replace(/\/$/, '').split('/').filter(Boolean);
            if ((pathParts[0] === 'p' || pathParts[0] === 'reel') && pathParts[1]) {
                postPath = pathParts[1];
            }
            else {
                const routeIndex = pathParts.findIndex(p => p === 'p' || p === 'reel');
                if (routeIndex >= 0 && pathParts[routeIndex + 1]) {
                    postPath = pathParts[routeIndex + 1];
                }
            }
        }

        return { $article, postPath };
    }

    /**
     * onProfileAvatar
     * @description Trigger user avatar download event or button display event.
     *
     * @param  {Boolean}  isDownload - Check if it is a download operation
     * @return {void}
     */
    async function onProfileAvatar(isDownload) {
        if (isDownload) {
            updateLoadingBar(true);

            let date = new Date().getTime();
            let timestamp = Math.floor(date / 1000);
            let username = location.pathname.replaceAll(/(reels|tagged)\/$/ig, '').split('/').filter(s => s.length > 0).at(-1);
            let userInfo = await getUserId(username);
            try {
                let dataURL = await getUserHighSizeProfile(userInfo.user.pk);
                saveFiles(dataURL, {
                    username,
                    sourceType: "avatar",
                    timestamp,
                    filetype: 'jpg',
                    uid: userInfo.user.id
                });
            }
            // eslint-disable-next-line no-unused-vars
            catch (err) {
                saveFiles(userInfo.user.profile_pic_url, {
                    username,
                    sourceType: "avatar",
                    timestamp,
                    filetype: 'jpg',
                    uid: userInfo.user.id
                });
            }

            updateLoadingBar(false);
        }
        else {
            // Add the profile download button
            if (!$('.IG_DWPROFILE').length) {
                let profileTries = 0;
                clearInterval(state.GL_profileTimer);
                state.GL_profileTimer = setInterval(() => {
                    // Stop once the button exists or after ~15s, so it can never run forever
                    if ($('.IG_DWPROFILE').length || ++profileTries > 100) {
                        clearInterval(state.GL_profileTimer);
                        return;
                    }

                    const selector = 'header > *[class]:first-child > *[class]:first-child img[alt]';
                    const $draggableElements = $(`${selector}[draggable]`).parent().parent();
                    const $nonDraggableElements = $(`${selector}:not([draggable])`).parent().parent().parent();
                    $draggableElements.append(`<div data-ih-locale-title="DW" title="${_i18n("DW")}" class="IG_DWPROFILE">${SVG.DOWNLOAD}</div>`);
                    markContainerPositioned($draggableElements);
                    $nonDraggableElements.append(`<div data-ih-locale-title="DW" title="${_i18n("DW")}" class="IG_DWPROFILE">${SVG.DOWNLOAD}</div>`);
                    markContainerPositioned($nonDraggableElements);
                }, 150);
            }
        }
    }


    /**
     * skipSharedWithYouDialog
     * @description Auto-skip the "X shared this with you" dialog for ?igsh= links.
     *
     * @return {void}
     */
    function skipSharedWithYouDialog() {
        if (!USER_SETTING.SKIP_SHARED_WITH_YOU_DIALOG) return;

        let url;
        try {
            url = new URL(window.location.href);
        }
        catch (e) {
            logger("[skipSharedWithYouDialog] invalid URL", e);
            return;
        }

        // only for shared links with the tracking param ?igsh=...
        if (!url.searchParams || !url.searchParams.has("igsh")) return;

        const $dialogs = $("div[role=\"dialog\"]");
        if (!$dialogs || !$dialogs.length) {
            return;
        }

        const profileUsername = location.pathname
            .split("/")
            .filter(s => s.length > 0)
            .at(0)?.toLowerCase();

        $dialogs.each(function () {
            const $dialog = $(this);

            if (!$dialog.is(":visible")) {
                return;
            }

            const $headers = $dialog.find("h2");
            if (!$headers.length) {
                return;
            }

            // Heuristic: header text that looks like "profile_name shared this with you"
            const isSharedHeader = $headers.filter(function () {
                const rawText = (this.textContent || "").trim().toLowerCase();
                if (!rawText) return false;

                // Typical case
                if (rawText.includes("shared this with you")) return true;
                if (rawText.includes("shared with you")) return true;

                // Fallback: contains username + "shared"
                if (profileUsername &&
                    rawText.includes(profileUsername) &&
                    rawText.includes("shared")) {
                    return true;
                }

                return false;
            }).length > 0;

            if (!isSharedHeader) {
                return;
            }

            const $buttons = $dialog.find("div[role=\"button\"]");
            if (!$buttons.length) {
                logger("[skipSharedWithYouDialog] dialog has no buttons");
                return;
            }

            let $notNow = null;

            // Prefer a button whose text is exactly "Not now" (case-insensitive)
            $buttons.each(function () {
                const text = (this.textContent || "").trim().toLowerCase();
                if (!text) return;

                if (text === "not now") {
                    $notNow = $(this);
                    return false;
                }
            });

            // Fallback: if there are exactly 2 buttons, assume the second is "Not now"
            if ((!$notNow || !$notNow.length) && $buttons.length === 2) {
                $notNow = $buttons.last();
            }

            if (!$notNow || !$notNow.length) {
                logger("[skipSharedWithYouDialog] could not find \"Not now\" button");
                return;
            }

            logger("[skipSharedWithYouDialog] clicking \"Not now\" button");
            $notNow.trigger("click");
        });
    }

    /**
     * onReels
     * @description Trigger user's reels download event or button display event.
     *
     * @param  {Boolean}  isDownload - Check if it is a download operation
     * @param  {Boolean}  isVideo - Check if reel is a video element
     * @param  {Boolean}  isPreview - Check if it is need to open new tab
     * @return {void}
     */
    async function onReels(isDownload, isVideo, isPreview, clickedButton) {
        try {
            if (isDownload) {
                updateLoadingBar(true);

                let reelsPath = location.href.split('?').at(0).split('instagram.com/reels/').at(-1).replaceAll('/', '');

                // .IG_REELS_THUMBNAIL is handled by onReels(), so the cache check
                // happens here, before getBlobMediaWithQueryID(). Uses the exact
                // Reel container belonging to the clicked button instead of
                // globally selecting the first visible video on the page.
                if (!isVideo && USER_SETTING.CAPTURE_IMAGE_VIA_MEDIA_CACHE && clickedButton) {
                    const $button = $(clickedButton);
                    const $reelContainer = $button.parents().filter(function () {
                        return $(this).find('video').length > 0;
                    }).first();

                    const candidateUrls = [];
                    $reelContainer.find('video').each(function () {
                        const poster = this.getAttribute('poster') || this.poster;
                        if (poster) candidateUrls.push(poster);
                    });
                    $reelContainer.find('img[src]').each(function () {
                        const src = this.getAttribute('src');
                        if (src) candidateUrls.push(src);
                    });

                    const seenIds = new Set();
                    for (const candidateUrl of candidateUrls) {
                        const mediaId = mediaIdFromURL(candidateUrl);
                        if (!mediaId || seenIds.has(mediaId)) continue;
                        seenIds.add(mediaId);

                        const cachedThumbnail = getImageFromCache(mediaId);
                        if (!cachedThumbnail) continue;

                        logger('[Restore cached reel thumbnail]', mediaId);

                        let cachedTimestamp = Date.now();
                        if (USER_SETTING.RENAME_PUBLISH_DATE) {
                            const timeValue = $reelContainer.find('a[href] time[datetime]').first().attr('datetime');
                            if (timeValue) cachedTimestamp = new Date(timeValue).getTime();
                        }

                        // The Reel container often has a profile/avatar link whose visible
                        // text is empty, so the username is resolved from the href first,
                        // then falls back to text/data attributes.
                        const excludedProfilePaths = /^(reels|explore|accounts|direct|stories|p|about|developer|privacy|terms|web|directory|emails|challenge)$/i;
                        let cachedUsername = '';

                        $reelContainer.find('a[href]').each(function () {
                            if (cachedUsername) return;

                            const href = $(this).attr('href') || '';
                            try {
                                const pathParts = new URL(href, location.origin).pathname.split('/').filter(Boolean);
                                if (pathParts.length === 1 &&
                                    /^[A-Za-z0-9._]+$/.test(pathParts[0]) &&
                                    !excludedProfilePaths.test(pathParts[0])) {
                                    cachedUsername = pathParts[0];
                                }
                                // eslint-disable-next-line no-unused-vars
                            } catch (_) {
                                // Ignore malformed/non-URL hrefs and continue searching.
                            }
                        });

                        if (!cachedUsername) {
                            cachedUsername = $reelContainer.find('[data-username]').filter(function () {
                                return !!$(this).attr('data-username');
                            }).first().attr('data-username') || '';
                        }

                        if (!cachedUsername) {
                            cachedUsername = $reelContainer.find('a[href^="/"]').filter(function () {
                                return ($(this).text() || '').trim().length > 0;
                            }).first().text().trim();
                        }

                        if (!cachedUsername) {
                            cachedUsername = state.GL_username || '';
                        }

                        if (!cachedUsername) {
                            logger('[Fast path] Cached Reel thumbnail found, but username could not be resolved; skipping save to avoid API lookup', mediaId);
                            updateLoadingBar(false);
                            return;
                        }

                        await saveFiles(cachedThumbnail, {
                            username: cachedUsername,
                            sourceType: 'reels',
                            timestamp: USER_SETTING.RENAME_PUBLISH_DATE ? cachedTimestamp : Date.now(),
                            filetype: 'jpg',
                            shortcode: reelsPath,
                            mediaId
                        });
                        updateLoadingBar(false);
                        return;
                    }

                    logger('[Cache miss] No cached Reel thumbnail for clicked Reel', candidateUrls);
                }

                // Only reach the network when the persistent media cache does not contain
                // the currently visible Reel thumbnail. When the Polaris switch is enabled,
                // this uses PolarisPostRootQuery instead of the legacy media query endpoints.
                let result = await getPostMediaWithProvider(reelsPath);
                let media = filterResourceData(result.data);

                let timestamp = new Date().getTime();

                if (USER_SETTING.RENAME_PUBLISH_DATE) {
                    timestamp = media.taken_at || media.taken_at_timestamp;
                }

                if (isVideo && media.video_versions != null) {
                    if (isPreview) {
                        const handled = await tryHandleDashFromMediaItem({
                            mediaItem: media,
                            sourceType: "reels",
                            mediaId: media.pk ?? media.id,
                            isPreview: true
                        });

                        if (!handled) {
                            openNewTab(media.video_versions[0].url);
                        }
                    }
                    else {
                        const handled = await tryHandleDashFromMediaItem({
                            mediaItem: media,
                            username: media.owner.username,
                            sourceType: "reels",
                            timestamp,
                            mediaId: media.pk ?? media.id,
                            isPreview: false,
                            shortcode: reelsPath,
                            thumbnailURL: media.image_versions2?.candidates?.[0]?.url
                        });

                        if (!handled) {
                            saveFiles(media.video_versions[0].url, {
                                username: media.owner.username,
                                sourceType: "reels",
                                timestamp,
                                filetype: 'mp4',
                                shortcode: reelsPath,
                                mediaId: media.pk ?? media.id,
                                thumbnailURL: media.image_versions2?.candidates?.[0]?.url
                            });
                        }
                    }
                }
                else {
                    if (isPreview) {
                        openNewTab(media.image_versions2.candidates[0].url);
                    }
                    else {
                        let type = 'jpg';
                        saveFiles(media.image_versions2.candidates[0].url, {
                            username: media.owner.username,
                            sourceType: "reels",
                            timestamp,
                            filetype: type,
                            shortcode: reelsPath,
                            mediaId: media.pk ?? media.id
                        });
                    }
                }


                updateLoadingBar(false);
            }
            else {
                const svgClose = 'svg > polyline[points^="20.643 3.357 12 12 3.353 20.647"] ~ line';
                let reelsTries = 0;
                clearInterval(state.GL_reelsTimer);
                state.GL_reelsTimer = setInterval(() => {
                    // Give up after ~30s so the interval can never run forever
                    if (++reelsTries > 120) {
                        clearInterval(state.GL_reelsTimer);
                        return;
                    }

                    const hasTiktokStyleLayout = $(svgClose).length > 0;
                    if (hasTiktokStyleLayout || $('section > main[role="main"] > div div.x1qjc9v5 video').length > 0) {
                        clearInterval(state.GL_reelsTimer);

                        if (USER_SETTING.SCROLL_BUTTON) {
                            $('#scrollWrapper').remove();
                            // OPTIMIZATION: cache reels main element (used 5 times below)
                            const $reelsMain = $('section > main[role="main"]');
                            $reelsMain.append('<section id="scrollWrapper"></section>');
                            const $scrollWrapper = $reelsMain.find('> #scrollWrapper');
                            $scrollWrapper.append('<div class="button-up"><div></div></div>');
                            $scrollWrapper.append('<div class="button-down"><div></div></div>');

                            $scrollWrapper.find('> .button-up').on('click', function () {
                                $reelsMain.find('> div')[0].scrollBy({ top: -30, behavior: "smooth" });
                            });
                            $scrollWrapper.find('> .button-down').on('click', function () {
                                $reelsMain.find('> div')[0].scrollBy({ top: 30, behavior: "smooth" });
                            });
                        }

                        attachReelsButtons();
                    }
                }, 250);
            }
        }
        catch (err) {
            console.error("[reels]", err);
        }
    }

    /**
     * attachReelsButtons
     * @description Attach the download buttons to every fully visible reel that
     *              does not have them yet. Idempotent (appendReelsButton() skips
     *              reels that already have the buttons), so it can be called again
     *              whenever Instagram renders more reels while scrolling.
     *
     * @return {void}
     */
    function attachReelsButtons() {
        $('div[aria-busy][tabindex]').children('div').each(function () {
            const $this = $(this);
            if (
                $this.children().length > 0 &&
                $this.width() > window.innerWidth * 0.8 &&
                $this.height() > window.innerHeight * 0.8 &&
                $this.find('video').length > 0
            ) {
                appendReelsButton($this);
            }
        });
    }

    /**
     * appendReelsButton
     * @description Append the download / new tab / thumbnail buttons and the video
     *              helpers to a single reel.
     *
     * @param  {JQuery<HTMLElement>}  $main - Reel container
     * @return {void}
     */
    function appendReelsButton($main) {
        // OPTIMIZATION: cache $main.children() and $main.find('video') usage
        const $mainChildren = $main.children();
        if (!$mainChildren.find('.IG_REELS').length) {
            markContainerPositioned($mainChildren);

            $mainChildren.append(`<div data-ih-locale-title="DW" title="${_i18n("DW")}" class="IG_REELS">${SVG.DOWNLOAD}</div>`);
            $mainChildren.append(`<div data-ih-locale-title="NEW_TAB" title="${_i18n("NEW_TAB")}" class="IG_REELS_NEWTAB">${SVG.NEW_TAB}</div>`);
            $mainChildren.append(`<div data-ih-locale-title="VIDEO_THUMBNAIL" title="${_i18n("VIDEO_THUMBNAIL")}" class="IG_REELS_THUMBNAIL">${SVG.THUMBNAIL}</div>`);

            const $videos = $main.find('video');

            $videos.each(function () {
                $(this).off('fullscreenchange.IG_videoControl').on('fullscreenchange.IG_videoControl', function () {
                    const $vid = $(this);
                    if ($vid.attr('style').includes('object-fit')) {
                        if (document.fullscreenElement == this) {
                            $vid.css('object-fit', 'contain');
                        }
                        else {
                            $vid.css('object-fit', 'cover');
                        }
                    }
                });
            });

            // Disable video autoplay
            if (USER_SETTING.DISABLE_VIDEO_LOOPING) {
                $videos.each(function () {
                    $(this).one('ended', function () {
                        const $this = $(this);

                        let $element_play_button = $this.next().find('div[role="presentation"] > div svg > path[d^="M5.888"]').parents('button[role="button"], div[role="button"]');
                        if ($element_play_button.length > 0) {
                            $element_play_button.trigger("click");
                            logger('(reel) Stop video playing #loop, then paused click()');
                        }
                        else {
                            $this.parent().find('.xpgaw4o').removeAttr('style');
                            this.pause();
                            logger('(reel) Stop video playing #loop, then paused pause()');
                        }

                    });
                });
            }

            if (USER_SETTING.HTML5_VIDEO_CONTROL) {

                const handleSwitchController = function (e) {
                    e.preventDefault();
                    e.stopPropagation();
                    let $overlayElement = null;
                    if ($overlayElement == null) {
                        $overlayElement = $(e.target).parents('div[aria-label][data-visualcompletion="ignore"]').first();
                    }

                    $videos.each(function () {
                        const $v = $(this);
                        $v.css('z-index', '2');
                        $v.attr('controls', true);
                        state.GL_weakCache.overlay.set(this, $overlayElement);
                    });

                    $overlayElement.css('z-index', '-10');
                    $main.find('a[href^="/reels/"]').first().attr("draggable", false);
                };

                $main.off('contextmenu.IG_videoControl').on('contextmenu.IG_videoControl', handleSwitchController);
                $videos.each(function () {
                    const $video = $(this);
                    if (!$video.data('controls')) {

                        logger('(reel) Added video html5 contorller #modify');

                        if (USER_SETTING.MODIFY_VIDEO_VOLUME) {
                            this.volume = state.videoVolume;

                            $video.on('loadstart', function () {
                                this.volume = state.videoVolume;
                            });
                        }

                        let $mute_button_wrapper = $video.parent().find('video + div > div');
                        $mute_button_wrapper = $mute_button_wrapper.add($main);

                        // eslint-disable-next-line no-unused-vars
                        let $element_mute_button = $mute_button_wrapper.find('button[type="button"], div[role="button"]').filter(function (idx) {
                            const $b = $(this);
                            return $b.width() <= 64 && $b.height() <= 64 && $b.find('svg > path[d^="M16.636 7.028a1.5"], svg > path[d^="M1.5 13.3c-.8"]').length > 0;
                        });

                        state.GL_weakCache.mutedButton.set(this, $element_mute_button);

                        let $targets = $video.parent().find('video + div div[role="button"]').filter(function () {
                            const $t = $(this);
                            return $t.parent('div[role="presentation"]').length > 0 && $t.css('cursor') === 'pointer' && $t.attr('style') != null;
                        }).first();

                        $video.on('contextmenu', function (e) {
                            e.preventDefault();
                            e.stopPropagation();

                            $video.css('z-index', '-1');
                            $video.removeAttr('controls');
                            $targets.css('z-index', '1');
                            state.GL_weakCache.overlay.get(this)?.css('z-index', '1');
                        });

                        $targets.off('contextmenu.IG_videoControl').on('contextmenu.IG_videoControl', handleSwitchController);

                        $video.on('volumechange', function () {
                            let video = this;
                            let $element_mute_button = state.GL_weakCache.mutedButton.get(this) || {};
                            let is_element_muted = $element_mute_button.find && $element_mute_button.find('svg > path[d^="M16.636"]').length === 0;

                            if (this.muted != is_element_muted) {
                                this.volume = state.videoVolume;

                                if ($element_mute_button.length === 1) {
                                    triggerReactClickHandler($element_mute_button.first()[0]);
                                }
                                else {
                                    let $firstElementMuteButton = $element_mute_button.filter(function () {
                                        return $(this).closest(state.GL_weakCache.overlay.get(video)).length > 0;
                                    }).first();

                                    triggerReactClickHandler($firstElementMuteButton.first()[0]);
                                }
                            }

                            const $v = $(this);
                            if ($v.data('completed')) {
                                state.videoVolume = this.volume;
                                GM_setValue('G_VIDEO_VOLUME', this.volume);
                            }

                            if (this.volume == state.videoVolume) {
                                $v.data('completed', true);
                            }
                        });

                        markContainerPositioned($video);
                        $video.data('controls', true);
                    }
                });
            }

            var $buttonParent = $main.find('div[role="presentation"] > div[role="button"] > div').first();
            toggleVolumeSilder($videos, $buttonParent, 'reel');
        }
    }

    const PROFILE_CACHE_MAX_AGE = 5 * 60 * 1000;
    const STORY_TIMESTAMP_TOLERANCE = 5;
    const STORY_POSITION_SELECTOR = '.IG_DWSTORY_POSITION, .IG_DWHISTORY_POSITION';

    /**
     * @typedef {Object} TaggedProfile
     * @property {String} username Instagram username.
     * @property {String} href Absolute Instagram profile URL.
     */

    /**
     * @typedef {Object} TaggedProfileState
     * @property {?String} mediaId Active story media ID when available.
     * @property {?String} username Story or highlight owner's username.
     * @property {TaggedProfile[]} profiles Tagged or mentioned profiles.
     */

    /**
     * pushUniqueUsername
     * @description Add a username to an array when it is not already present.
     *
     * @param  {String[]}  usernames - List of usernames to append to
     * @param  {?String}  username - Username to add
     * @return {void}
     */
    function pushUniqueUsername(usernames, username) {
        if (typeof username !== 'string' || !username) return;

        const normalizedUsername = username.toLowerCase();
        if (!usernames.some(value => value.toLowerCase() === normalizedUsername)) {
            usernames.push(username);
        }
    }

    /**
     * getActiveStoryScope
     * @description Get the visible story section associated with a control element.
     *
     * @param  {HTMLElement|JQuery|null}  scope - Element inside the story viewer
     * @return {JQuery}
     */
    function getActiveStoryScope(scope) {
        const $scope = scope ? $(scope).closest('section:visible') : $();
        if ($scope.length) return $scope.first();

        return $('body > div section:visible').first();
    }

    /**
     * getCurrentStoryUsernameFromLocation
     * @description Get the regular story owner from the current URL.
     *
     * @return {?String}
     */
    function getCurrentStoryUsernameFromLocation() {
        const paths = location.pathname.split('/').filter(Boolean);
        if (paths[0] !== 'stories' || paths[1] === 'highlights') return null;

        return paths[1] || null;
    }

    /**
     * getCurrentStoryUsernameCandidates
     * @description Build a de-duplicated list of possible story owner usernames.
     *
     * @param  {?String}  preferredUsername - Username to place first
     * @return {String[]}
     */
    function getCurrentStoryUsernameCandidates(preferredUsername) {
        const usernames = [];

        pushUniqueUsername(usernames, preferredUsername);
        pushUniqueUsername(usernames, getCurrentStoryUsernameFromLocation());

        return usernames;
    }

    /**
     * getCurrentHighlightIdFromLocation
     * @description Get the active highlight ID from the current URL.
     *
     * @return {?String}
     */
    function getCurrentHighlightIdFromLocation() {
        const paths = location.pathname.split('/').filter(Boolean);
        const highlightId = paths[2] || '';

        return paths[0] === 'stories' && paths[1] === 'highlights' && /^\d{10,}$/.test(highlightId)
            ? highlightId
            : null;
    }

    /**
     * getCurrentStoryMediaIdFromLocation
     * @description Get the active regular-story media ID from the current URL.
     *
     * @return {?String}
     */
    function getCurrentStoryMediaIdFromLocation() {
        if (getCurrentHighlightIdFromLocation()) return null;

        return location.pathname.split('/').filter(path => /^\d{10,}$/.test(path)).at(-1) || null;
    }

    /**
     * getVisibleTaggedStoryTimestamp
     * @description Get the visible story item's timestamp in seconds.
     *
     * @param  {HTMLElement|JQuery|null}  scope - Element inside the story viewer
     * @return {?Number}
     */
    function getVisibleTaggedStoryTimestamp(scope) {
        const $scope = getActiveStoryScope(scope);
        const $time = $scope.length ? getHighlightCurrentTimeElement($scope) : $();

        if (!$time.length) return null;

        const timestamp = Math.floor(new Date($time.attr('datetime')).getTime() / 1000);
        return Number.isFinite(timestamp) && timestamp > 0 ? timestamp : null;
    }

    /**
     * getStoryPositionText
     * @description Read the visible "current / total" position text near a story control.
     *
     * @param  {HTMLElement|JQuery|null}  scope - Element inside the story controls
     * @return {String}
     */
    function getStoryPositionText(scope) {
        const $controlRoot = scope ? $(scope).parent() : $();
        return ($controlRoot.find(STORY_POSITION_SELECTOR).first().text()
            || $(STORY_POSITION_SELECTOR).first().text()).trim();
    }

    /**
     * getCurrentStoryIdentitySignature
     * @description Create a cache key for the currently visible story or highlight item.
     *
     * @param  {HTMLElement|JQuery|null}  scope - Tagged-profiles button element
     * @return {String}
     */
    function getCurrentStoryIdentitySignature(scope) {
        const username = getCurrentStoryUsernameCandidates($(scope).attr('data-story-owner')).join('|');
        const mediaId = getCurrentStoryMediaIdFromLocation() || '';
        const highlightId = getCurrentHighlightIdFromLocation() || '';
        const positionText = getStoryPositionText(scope);
        const visibleTimestamp = getVisibleTaggedStoryTimestamp(scope) || '';

        return [location.pathname, username, mediaId, highlightId, positionText, visibleTimestamp].join('::');
    }

    /**
     * getGraphQLReel
     * @description Get the Story or Highlight reel from the existing GraphQL responses.
     *
     * @param  {*}  source - Story or Highlight GraphQL response
     * @return {?Object}
     */
    function getGraphQLReel(source) {
        return source?.data?.xdt_api__v1__feed__reels_media?.reels_media?.[0]
            || source?.data?.xdt_api__v1__feed__reels_media__connection?.edges?.[0]?.node
            || null;
    }

    /**
     * getStoryItems
     * @description Read the items from a Story or Highlight GraphQL reel.
     *
     * @param  {*}  source - Story or Highlight GraphQL response
     * @return {?Object[]}
     */
    function getStoryItems(source) {
        const items = getGraphQLReel(source)?.items;
        return Array.isArray(items) ? items : null;
    }

    /**
     * getStorySourceOwnerUsername
     * @description Read the owner from a Story or Highlight GraphQL reel.
     *
     * @param  {*}  source - Story or Highlight GraphQL response
     * @return {?String}
     */
    function getStorySourceOwnerUsername(source) {
        const reel = getGraphQLReel(source);
        const username = reel?.user?.username || reel?.owner?.username;
        return typeof username === 'string' ? username : null;
    }

    /**
     * getStoryItemIds
     * @description Get all media ID variants exposed by a story item.
     *
     * @param  {*}  item - Story item from the reel
     * @return {String[]}
     */
    function getStoryItemIds(item) {
        const ids = [item?.id, item?.pk]
            .filter(id => id != null)
            .map(id => `${id}`);

        ids.slice().forEach(id => {
            const baseId = id.split('_')[0];
            if (!ids.includes(baseId)) {
                ids.push(baseId);
            }
        });

        return ids;
    }

    /**
     * storyItemMatchesMediaId
     * @description Check whether a story item matches a media ID.
     *
     * @param  {*}  item - Story item from the reel
     * @param  {?String}  mediaId - Media ID to compare against
     * @return {Boolean}
     */
    function storyItemMatchesMediaId(item, mediaId) {
        return mediaId != null && getStoryItemIds(item).includes(`${mediaId}`);
    }

    /**
     * getVisibleStoryProgress
     * @description Read the active story position from the progress UI.
     *
     * @param  {?String}  username - Story owner's username
     * @param  {HTMLElement|JQuery|null}  scope - Element inside the story controls
     * @return {?Object}
     */
    function getVisibleStoryProgress(username, scope) {
        const $header = getStoryProgress(username);
        const progress = getStoryProgressIndex($header);
        if (progress != null) return progress;

        const match = getStoryPositionText(scope).match(/^(\d+)\s*\/\s*(\d+)$/);
        if (!match) return null;

        return {
            current: parseInt(match[1], 10),
            total: parseInt(match[2], 10)
        };
    }

    /**
     * resolveStoryItemByProgress
     * @description Resolve the active story item from the visible progress position.
     *
     * @param  {*}  source - Story or Highlight GraphQL response
     * @param  {?String}  username - Story owner's username
     * @param  {HTMLElement|JQuery|null}  scope - Element inside the story controls
     * @return {?Object}
     */
    function resolveStoryItemByProgress(source, username, scope) {
        const items = getStoryItems(source);
        const progress = getVisibleStoryProgress(username, scope);

        if (!items?.length || progress == null || !Number.isFinite(progress.current)) return null;
        if (Number.isFinite(progress.total) && progress.total !== items.length) return null;

        return items[progress.current - 1] || null;
    }

    /**
     * resolveStoryItemByVisibleTimestamp
     * @description Resolve the active story item by matching its visible timestamp.
     *
     * @param  {*}  source - Story or Highlight GraphQL response
     * @param  {HTMLElement|JQuery|null}  scope - Element inside the story viewer
     * @return {?Object}
     */
    function resolveStoryItemByVisibleTimestamp(source, scope) {
        const items = getStoryItems(source);
        const visibleTimestamp = getVisibleTaggedStoryTimestamp(scope);

        if (!items?.length || visibleTimestamp == null) return null;

        const bestMatch = items.reduce((best, item) => {
            const itemTimestamp = Number(item?.taken_at_timestamp || item?.taken_at || 0);
            if (!Number.isFinite(itemTimestamp) || itemTimestamp <= 0) return best;

            const difference = Math.abs(itemTimestamp - visibleTimestamp);
            return difference < best.difference ? { item, difference } : best;
        }, { item: null, difference: Infinity });

        return bestMatch.difference <= STORY_TIMESTAMP_TOLERANCE ? bestMatch.item : null;
    }

    /**
     * resolveCurrentStoryItem
     * @description Resolve the currently visible item from a story or highlight payload.
     *
     * @param  {*}  source - Story or Highlight GraphQL response
     * @param  {?String}  username - Story owner's username
     * @param  {HTMLElement|JQuery|null}  scope - Element inside the story viewer
     * @return {?Object}
     */
    function resolveCurrentStoryItem(source, username, scope) {
        const items = getStoryItems(source);
        if (!items?.length) return null;

        const urlMediaId = getCurrentStoryMediaIdFromLocation();
        if (urlMediaId) {
            const matchingItem = items.find(item => storyItemMatchesMediaId(item, urlMediaId));
            if (matchingItem) return matchingItem;

            if (items.some(item => getStoryItemIds(item).length)) return null;
        }

        const embeddedMediaId = getMediaIdOfStoryOrHighlightFromEmbeddedJSON(
            getCurrentStoryItemIndex(username) ?? 0, username
        );
        const embeddedItem = embeddedMediaId
            ? items.find(item => storyItemMatchesMediaId(item, embeddedMediaId))
            : null;
        if (embeddedItem) return embeddedItem;

        const timestampItem = resolveStoryItemByVisibleTimestamp(source, scope);
        if (getCurrentHighlightIdFromLocation() && timestampItem) return timestampItem;

        return resolveStoryItemByProgress(source, username, scope) || timestampItem;
    }

    /**
     * getCachedValue
     * @description Reuse upstream's cache and deduplicate in-flight GraphQL requests.
     *
     * @param  {Object}  bucket - Data cache bucket, e.g. state.GL_dataCache.stories
     * @param  {Object}  requestBucket - Map of in-flight requests for the same bucket
     * @param  {String}  key - Cache key, used as-is like story.js / highlight.js
     * @param  {Function}  producer - Fetches the value on a cache miss
     * @return {Promise<*>}
     */
    function getCachedValue(bucket, requestBucket, key, producer) {
        if (Object.prototype.hasOwnProperty.call(bucket, key)) {
            return Promise.resolve(bucket[key]);
        }
        if (requestBucket[key]) return requestBucket[key];

        requestBucket[key] = Promise.resolve()
            .then(producer)
            .then(result => {
                bucket[key] = result;
                return result;
            })
            .finally(() => {
                delete requestBucket[key];
            });

        return requestBucket[key];
    }

    /**
     * getCachedStories
     * @description Get a regular-story payload from cache or the existing story API flow.
     *
     * @param  {String}  username - Story owner's username
     * @return {Promise<Object>}
     */
    async function getCachedStories(username) {
        return getCachedValue(
            state.GL_dataCache.stories,
            state.GL_dataCache.storyTaggedProfiles.requests.stories,
            username,
            async () => {
                const userInfo = await getUserId(username);
                const userId = userInfo?.user?.pk ?? userInfo?.user?.id;
                if (!userId) throw new Error(`Could not resolve user ID for @${username}`);
                return getStories(String(userId), username);
            }
        );
    }

    /**
     * getCachedHighlightStories
     * @description Get a highlight payload from cache or the existing highlight API flow.
     *
     * @param  {String}  highlightId - Highlight ID from the URL
     * @return {Promise<Object>}
     */
    async function getCachedHighlightStories(highlightId) {
        return getCachedValue(
            state.GL_dataCache.highlights,
            state.GL_dataCache.storyTaggedProfiles.requests.highlights,
            highlightId,
            async () => {
                const response = await getHighlightStories(highlightId);
                const items = response?.data?.xdt_api__v1__feed__reels_media__connection?.edges?.[0]?.node?.items;
                if (Array.isArray(items)) items.reverse();
                return response;
            }
        );
    }

    /**
     * extractStoryTaggedProfiles
     * @description Extract GraphQL mention stickers from the currently selected item.
     *
     * @param  {*}  item - Active story item
     * @param  {?String}  excludeUsername - Username to leave out, usually the story owner
     * @return {TaggedProfile[]}
     */
    function extractStoryTaggedProfiles(item, excludeUsername) {
        const profiles = new Map();
        const stickers = Array.isArray(item?.story_bloks_stickers) ? item.story_bloks_stickers : [];

        // GraphQL: items[index].story_bloks_stickers[].bloks_sticker.sticker_data.ig_mention.username
        for (const sticker of stickers) {
            const username = sticker?.bloks_sticker?.sticker_data?.ig_mention?.username;
            if (typeof username !== 'string' || !username || username.toLowerCase() === excludeUsername?.toLowerCase()) continue;

            const key = username.toLowerCase();
            if (!profiles.has(key)) {
                profiles.set(key, {
                    username,
                    href: `https://www.instagram.com/${encodeURIComponent(username)}/`
                });
            }
        }
        return Array.from(profiles.values());
    }

    /**
     * createTaggedProfileStateFromSource
     * @description Build tagged-profile state from a story or highlight payload.
     *
     * @param  {*}  source - Story or Highlight GraphQL response
     * @param  {?String}  username - Expected story owner's username
     * @param  {HTMLElement|JQuery|null}  scope - Element inside the story viewer
     * @return {?TaggedProfileState}
     */
    function createTaggedProfileStateFromSource(source, username, scope) {
        const sourceUsername = getStorySourceOwnerUsername(source);
        if (sourceUsername && username && sourceUsername.toLowerCase() !== username.toLowerCase()) {
            throw new Error(`Story owner mismatch: expected @${username}, got @${sourceUsername}`);
        }
        const ownerUsername = sourceUsername || username || null;
        const item = resolveCurrentStoryItem(source, ownerUsername, scope);
        if (!item) return null;

        const itemId = item?.pk ?? getStoryItemIds(item)[0];
        const mediaId = itemId ? `${itemId}`.split('_')[0] : getCurrentStoryMediaIdFromLocation();

        return {
            mediaId: mediaId || null,
            profiles: extractStoryTaggedProfiles(item, ownerUsername),
            username: ownerUsername
        };
    }

    /**
     * resolveHighlightTaggedProfiles
     * @description Look up mention stickers for the active Highlight using GraphQL.
     *
     * @param  {String}  highlightId - Highlight ID from the URL
     * @param  {?String}  activeUsername - Expected highlight owner's username
     * @param  {HTMLElement}  button - Tagged-profiles button element
     * @return {Promise<TaggedProfileState>}
     */
    async function resolveHighlightTaggedProfiles(highlightId, activeUsername, button) {
        const payload = await getCachedHighlightStories(highlightId);
        const result = createTaggedProfileStateFromSource(payload, activeUsername, button);
        if (!result) throw new Error('Could not identify active highlight item');

        logger('resolveHighlightTaggedProfiles', result.profiles.length ? 'source: highlight' : 'empty');
        return result;
    }

    /**
     * resolveRegularStoryTaggedProfiles
     * @description Look up mention stickers for the active Story using GraphQL.
     *
     * @param  {String[]}  usernames - Candidate story owner usernames, tried in order
     * @param  {?String}  mediaId - Media ID from the URL, used when the item has none
     * @param  {HTMLElement}  button - Tagged-profiles button element
     * @return {Promise<TaggedProfileState>}
     */
    async function resolveRegularStoryTaggedProfiles(usernames, mediaId, button) {
        let emptyState = null;
        let lastError = null;

        for (const candidateUsername of usernames) {
            try {
                const payload = await getCachedStories(candidateUsername);
                const result = createTaggedProfileStateFromSource(payload, candidateUsername, button);
                if (!result) continue;

                if (result.profiles.length) {
                    logger('resolveRegularStoryTaggedProfiles', 'source: story');
                    return result;
                }
                emptyState = { ...result, mediaId: result.mediaId || mediaId };
            }
            catch (err) {
                lastError = err;
                logger('resolveRegularStoryTaggedProfiles', 'story lookup failed', err);
            }
        }

        if (emptyState) {
            logger('resolveRegularStoryTaggedProfiles', 'empty');
            return emptyState;
        }
        throw lastError || new Error('Could not identify active story item');
    }

    /**
     * resolveCurrentStoryTaggedProfiles
     * @description Use the existing GraphQL response for Stories and Highlights.
     *
     * @param  {?String}  username - Story owner's username
     * @param  {HTMLElement}  button - Tagged-profiles button element
     * @return {Promise<TaggedProfileState>}
     */
    async function resolveCurrentStoryTaggedProfiles(username, button) {
        const usernames = getCurrentStoryUsernameCandidates(username);
        const activeUsername = usernames[0] || username || null;
        const highlightId = getCurrentHighlightIdFromLocation();

        if (highlightId) {
            return resolveHighlightTaggedProfiles(highlightId, activeUsername, button);
        }
        return resolveRegularStoryTaggedProfiles(usernames, getCurrentStoryMediaIdFromLocation(), button);
    }

    /**
     * getCachedProfileState
     * @description Get a non-expired final tagged-profile result.
     *
     * @param  {String}  identitySignature - Key from getCurrentStoryIdentitySignature()
     * @return {?TaggedProfileState}
     */
    function getCachedProfileState(identitySignature) {
        const profileCache = state.GL_dataCache.storyTaggedProfiles.profiles;
        const cached = identitySignature ? profileCache[identitySignature] : null;
        if (!cached) return null;

        const cacheAge = Date.now() - cached.createdAt;
        if (!cached.profiles?.length || cacheAge > PROFILE_CACHE_MAX_AGE) {
            delete profileCache[identitySignature];
            logger('getCachedProfileState', cached.profiles?.length ? 'cache expired' : 'cache invalid');
            return null;
        }

        logger('getCachedProfileState', 'cache hit');
        return cached;
    }

    /**
     * setCachedProfileState
     * @description Cache a successful final tagged-profile result.
     *
     * @param  {String}  identitySignature - Key from getCurrentStoryIdentitySignature()
     * @param  {TaggedProfileState}  profileState - Resolved result to cache
     * @return {void}
     */
    function setCachedProfileState(identitySignature, profileState) {
        if (!identitySignature || !profileState) return;

        const profileCache = state.GL_dataCache.storyTaggedProfiles.profiles;
        const profiles = profileState.profiles || [];
        if (!profiles.length) {
            delete profileCache[identitySignature];
            return;
        }

        profileCache[identitySignature] = {
            mediaId: profileState.mediaId || '',
            username: profileState.username || '',
            profiles: profiles.map(profile => ({
                username: profile.username,
                href: profile.href || `https://www.instagram.com/${profile.username}/`
            })),
            createdAt: Date.now()
        };
    }

    /**
     * createTaggedProfileLink
     * @description Create a popup link for one tagged profile.
     *
     * @param  {TaggedProfile}  profile - Profile to link to
     * @return {JQuery}
     */
    function createTaggedProfileLink(profile) {
        return $('<a />', {
            class: 'IG_TAGGED_PROFILE_LINK',
            href: profile.href,
            target: '_blank',
            rel: 'noopener noreferrer',
            'aria-label': `@${profile.username}`
        })
            .append($('<span />', { class: 'IG_TAGGED_PROFILE_USERNAME', text: `@${profile.username}` }))
            .append($('<span />', {
                class: 'IG_TAGGED_PROFILE_OPEN',
                html: SVG.NEW_TAB,
                'aria-hidden': 'true'
            }));
    }

    /**
     * showStoryTaggedProfilesDialog
     * @description Show tagged profiles in an IG Helper popup dialog.
     *
     * @param  {TaggedProfile[]}  profiles - Profiles to list
     * @param  {?String}  [mediaId=null] - Media ID shown in the dialog header
     * @param  {?String}  [errorMessage=null] - Error shown instead of the list
     * @return {void}
     */
    function showStoryTaggedProfilesDialog(profiles, mediaId = null, errorMessage = null) {
        $('.IG_POPUP_DIG').remove();
        IG_createDM(false, false);

        const $dialog = $('.IG_POPUP_DIG').last().addClass('IG_TAGGED_PROFILES_DIALOG');
        const $main = $dialog.find('.IG_POPUP_DIG_MAIN').attr({
            role: 'dialog',
            'aria-modal': 'true',
            'aria-label': _i18n('TAGGED_PROFILES')
        });
        const $body = $main.find('.IG_POPUP_DIG_BODY').empty();
        const displayMediaId = mediaId ? `${mediaId}`.split('_')[0] : '-';

        $dialog.find('#post_info').text(_i18n('TAGGED_PROFILES'));
        $body.append(
            $('<section />', { class: 'IG_TAGGED_PROFILE_META' })
                .append($('<p />', { class: 'IG_TAGGED_PROFILE_MEDIA_ID' })
                    .append($('<span />', { text: `${_i18n('MEDIA_ID')}:` }))
                    .append($('<code />', { text: displayMediaId })))
        );

        if (errorMessage || !profiles.length) {
            $body.append($('<p />', {
                class: `IG_TAGGED_PROFILE_EMPTY${errorMessage ? ' IG_TAGGED_PROFILE_ERROR' : ''}`,
                role: errorMessage ? 'alert' : 'status',
                text: errorMessage || _i18n('NO_TAGGED_PROFILES')
            }));
            return;
        }

        const $list = $('<ul />', {
            class: 'IG_TAGGED_PROFILE_LIST',
            'aria-label': _i18n('TAGGED_PROFILES')
        });
        profiles.forEach(profile => {
            $('<li />')
                .append(createTaggedProfileLink(profile))
                .appendTo($list);
        });
        $body.append($list);
    }

    /**
     * onStoryTaggedProfiles
     * @description Resolve and display tagged profiles for the active story item.
     *
     * @param  {HTMLElement}  button - Clicked tagged-profiles button
     * @return {Promise<void>}
     */
    async function onStoryTaggedProfiles(button) {
        const username = getCurrentStoryUsernameFromLocation() || $(button).attr('data-story-owner') || null;
        const identitySignature = getCurrentStoryIdentitySignature(button);

        if (!username && !getCurrentStoryMediaIdFromLocation() && !getCurrentHighlightIdFromLocation()) {
            showStoryTaggedProfilesDialog([], getCurrentStoryMediaIdFromLocation());
            return;
        }

        const cached = getCachedProfileState(identitySignature);
        if (cached) {
            showStoryTaggedProfilesDialog(cached.profiles, cached.mediaId);
            return;
        }

        updateLoadingBar(true);
        try {
            const profileState = await resolveCurrentStoryTaggedProfiles(username, button);
            const currentIdentitySignature = getCurrentStoryIdentitySignature(button);

            if (currentIdentitySignature !== identitySignature) {
                logger('onStoryTaggedProfiles', 'Discarded stale story result after navigation.');
                return;
            }

            setCachedProfileState(identitySignature, profileState);
            showStoryTaggedProfilesDialog(profileState.profiles, profileState.mediaId);
        }
        catch (err) {
            logger('onStoryTaggedProfiles', err);

            if (getCurrentStoryIdentitySignature(button) !== identitySignature) {
                logger('onStoryTaggedProfiles','Discarded stale story error after navigation.');
                return;
            }

            showStoryTaggedProfilesDialog(
                [],
                getCurrentStoryMediaIdFromLocation(),
                _i18n('TAGGED_PROFILES_LOAD_FAILED')
            );
        }
        finally {
            updateLoadingBar(false);
        }
    }

    /**
     * createStoryTaggedProfilesButton
     * @description Create the tagged-profiles story control.
     *
     * @return {JQuery}
     */
    function createStoryTaggedProfilesButton() {
        return $('<div />', {
            class: 'IG_DWSTORY_TAGGED_PROFILES',
            title: _i18n('TAGGED_PROFILES'),
            'data-ih-locale-title': 'TAGGED_PROFILES',
            html: SVG.TAGGED_PROFILES
        });
    }

    /**
     * setStoryTaggedProfilesButton
     * @description Add or update the tagged-profiles control in a story viewer.
     *
     * @param  {JQuery}  $element - Story control container to append the button to
     * @param  {?String}  username - Story owner's username
     * @return {void}
     */
    function setStoryTaggedProfilesButton($element, username) {
        if ($element == null || !$element.length) return;

        let $button = $element.find('.IG_DWSTORY_TAGGED_PROFILES').first();
        if (!$button.length) {
            $button = createStoryTaggedProfilesButton();
            $element.append($button);
        }

        const resolvedUsername = username || getCurrentStoryUsernameFromLocation();
        $button.attr('data-story-owner', resolvedUsername || '');
    }

    /**
     * createStoryListDOM
     * @description Create a list of story items in the popup dialog.
     *
     * @param  {Object}  obj   - Reel media response data
     * @param  {String}  type  - Source type ('stories' or 'highlights')
     * @return {void}
     */
    async function createStoryListDOM(obj, type) {
        try {
            $('.IG_POPUP_DIG #post_info').text(`${type} ID: ${obj.id}`);
            const selector = '.IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY';
            const $selector = $(selector);

            // Remove loading indicator once data is ready
            $selector.find('#_SNLOAD').remove();

            const items = obj.items;

            items.forEach((item, idx) => {
                let date = new Date().getTime();
                let timestamp = Math.floor(date / 1000);
                let username = obj?.user?.username || obj?.owner?.username;

                if (USER_SETTING.RENAME_PUBLISH_DATE) {
                    timestamp = item.taken_at_timestamp || item.taken_at;
                }

                item.image_versions2.candidates.sort((a, b) => (b.height || 0) - (a.height || 0));

                if (item.is_video || item.video_versions != null) {
                    registerVideoSource(item.id, item);
                    $selector.append(`<a media-id="${item.id}" datetime="${timestamp}" data-blob="true" data-needed="direct" data-name="${type}" data-type="mp4" data-username="${username}" data-globalIndex="${idx + 1}" href="javascript:;" data-href="${item.video_versions[0].url}"><img width="100" src="${item.image_versions2.candidates[0].url}" /><br/>- <span data-ih-locale-title="VID">${_i18n("VID")}</span> ${idx} -</a>`);
                }
                else {
                    $selector.append(`<a media-id="${item.id}" datetime="${timestamp}" data-blob="true" data-needed="direct" data-name="${type}" data-type="jpg" data-username="${username}" data-globalIndex="${idx + 1}" href="javascript:;" data-href="${item.image_versions2.candidates[0].url}"><img width="100" src="${item.image_versions2.candidates[0].url}" /><br/>- <span data-ih-locale-title="IMG">${_i18n("IMG")}</span> ${idx} -</a>`);
                }
            });

            $selector.find('a').each(function () {
                const $a = $(this);
                $a.wrap('<div></div>');
                $a.before('<label class="inner_box_wrapper"><input class="inner_box" type="checkbox"><span></span></label>');
                $a.after(`<div data-ih-locale-title="NEW_TAB" title="${_i18n("NEW_TAB")}" class="newTab">${SVG.NEW_TAB}</div>`);

                if ($a.data('type') == 'mp4') {
                    $a.after(`<div data-ih-locale-title="VIDEO_THUMBNAIL" title="${_i18n("VIDEO_THUMBNAIL")}" class="videoThumbnail">${SVG.THUMBNAIL}</div>`);
                }
            });

            // Single source of truth: activates BATCH_DOWNLOAD_DIRECT (since total > 0)
            // and keeps BATCH_DOWNLOAD_SELECTED disabled until an item is checked
            updatePopupSelectionSummary();
            updateLoadingBar(false);
        }
        catch (err) {
            console.error('createStoryListDOM()', err);
            $('.IG_POPUP_DIG #_SNLOAD').text('Failed to load items.');
            updateLoadingBar(false);
        }
    }

    /**
     * onStoryAll
     * @description Trigger user's story all download event.
     *
     * @return {void}
     */
    async function onStoryAll() {
        updateLoadingBar(true);

        let date = new Date().getTime();
        let timestamp = Math.floor(date / 1000);
        let username = $("body > div section._ac0a header._ac0k ._ac0l a + div a").first().text() || location.pathname.split("/").filter(s => s.length > 0).at(1);

        // Open popup immediately with loading indicator when not in direct download mode
        if (!USER_SETTING.DIRECT_DOWNLOAD_STORY) {
            IG_createDM(false, true);
            $('.IG_POPUP_DIG #post_info').text(`Story: @${username}`);
            $('.IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_BODY').append('<p id="_SNLOAD">' + _i18n("LOAD_BLOB_MULTIPLE") + '</p>');
            updatePopupSelectionSummary();
        }

        try {
            let userInfo = await getUserId(username);
            let userId = userInfo.user.pk;
            let stories = await getStories(userId, username);

            if (USER_SETTING.DIRECT_DOWNLOAD_STORY) {
                let complete = 0;
                const items = stories.data.xdt_api__v1__feed__reels_media.reels_media[0].items;
                const totalItems = items.length;
                setDownloadProgress(complete, totalItems);

                items.forEach((item, idx) => {
                    setTimeout(() => {
                        if (USER_SETTING.RENAME_PUBLISH_DATE) {
                            timestamp = item.taken_at_timestamp || item.taken_at;
                        }

                        item.image_versions2.candidates.sort((a, b) => (b.height || 0) - (a.height || 0));

                        if (item.is_video || item.video_versions != null) {
                            // `timestamp` is shared by every item: keep this item's value.
                            const itemTimestamp = timestamp;
                            const thumbnailURL = item.image_versions2?.candidates?.[0]?.url;

                            (async () => {
                                const handled = await tryHandleDashFromMediaItem({
                                    mediaItem: item,
                                    username,
                                    sourceType: "stories",
                                    timestamp: itemTimestamp,
                                    mediaId: item.id,
                                    isPreview: false,
                                    thumbnailURL
                                });

                                if (!handled) {
                                    await saveFiles(item.video_versions[0].url, {
                                        username,
                                        sourceType: "stories",
                                        timestamp: itemTimestamp,
                                        filetype: 'mp4',
                                        mediaId: item.id,
                                        thumbnailURL
                                    });
                                }
                                setDownloadProgress(++complete, totalItems);
                            })();
                        }
                        else {
                            saveFiles(item.image_versions2.candidates[0].url, {
                                username,
                                sourceType: "stories",
                                timestamp,
                                filetype: 'jpg',
                                mediaId: item.id
                            }).then(() => {
                                setDownloadProgress(++complete, totalItems);
                            });
                        }
                    }, 100 * idx);
                });
            }
            else {
                createStoryListDOM(stories.data.xdt_api__v1__feed__reels_media.reels_media[0], 'stories');
            }
        }
        catch (err) {
            logger('onStoryAll', 'Failed to fetch stories', err);
            $('.IG_POPUP_DIG #_SNLOAD').text('Failed to load stories.');
            updateLoadingBar(false);
        }
    }

    /**
     * onStory
     * @description Trigger user's story download event or button display event.
     *
     * @param  {Boolean}  isDownload - Check if it is a download operation
     * @param  {Boolean}  isForce - Force a fresh getStories() tray fetch
     *                    instead of reusing state.GL_dataCache.stories. Does
     *                    NOT bypass the persistent media cache — a cached
     *                    resource is still served with no API call at all.
     * @param  {Boolean}  isPreview - Check if it is need to open new tab
     * @return {void}
     */
    async function onStory(isDownload, isForce, isPreview) {
        var username = $("body > div section._ac0a header._ac0k ._ac0l a + div a").first().text() || location.pathname.split("/").filter(s => s.length > 0).at(1);

        if (isDownload) {
            // FIX (freeze during rapid story navigation): a simple mutex
            // prevents two concurrent downloads from overlapping (rapid clicks
            // + Alt+S on successive stories).
            if (state.storyDownloadInProgress) {
                logger('onStory', 'Download already in progress, ignoring additional call');
                return;
            }

            state.storyDownloadInProgress = true;
            updateLoadingBar(true);

            let date = new Date().getTime();
            let timestamp = Math.floor(date / 1000);

            // FIX: the entire download logic is now wrapped in a
            // try/catch/finally. Previously, an unexpected exception anywhere in this
            // long chain (e.g. userInfo being null during rate limiting) could skip
            // updateLoadingBar(false) permanently, leaving it stuck. The loading bar
            // and mutex are now guaranteed to reset regardless of how the function
            // exits.
            try {
                let mediaId = null;

                const urlID = location.pathname
                    .split('/')
                    .filter(s => s.length > 0 && /^\d{10,}$/.test(s))
                    .at(-1);

                /*
                 * Candidate mediaId gathering, run BEFORE any getStories()
                 * call, in priority order:
                 *   1) numeric mediaId embedded in the Story URL (urlID)
                 *   2) DOM JSON fast path — mandatory whenever the URL
                 *      carries no numeric mediaId. Reads the pk straight out
                 *      of IG's own embedded reels_media payload
                 *      (getMediaIdOfStoryOrHighlightFromEmbeddedJSON), so it
                 *      works for video Stories too (unlike the ig_cache_key
                 *      technique below, which needs an <img>).
                 *   3) resolveMediaIdOfStoryOrHighlightByTimestamp() — tried
                 *      further below, once the getStories() response is
                 *      available (it needs the fetched items to compare
                 *      timestamps against, so it cannot run in this
                 *      pre-fetch section).
                 *   4) DOM-derived id from the currently visible <img>, via
                 *      its `ig_cache_key` query param (getVisibleImageMediaId(),
                 *      same technique v4 used) — last-resort local fallback
                 *      for picture Stories, tried further below only once
                 *      steps 1-3 all yielded nothing.
                 *
                 * candidateIds here is used ONLY for the local media-cache
                 * lookup right below — it intentionally also includes the
                 * step-4 candidate (domMediaId), since checking the cache is
                 * a pure optimization independent of resolution priority: if
                 * ANY candidate is already cached, we can avoid the
                 * getStories() call entirely, regardless of that candidate's
                 * priority. Priority order only matters for which candidate
                 * becomes the AUTHORITATIVE mediaId when nothing is cached
                 * (see below) — there, domMediaId (step 4) is deliberately
                 * excluded, and is only used after step 3 fails post-fetch.
                 *
                 * FIX (domJsonMediaId gated on CAPTURE_IMAGE_VIA_MEDIA_CACHE):
                 * candidate gathering now always runs, even with that setting
                 * off. Reading the DOM JSON fast path (2) is strictly more
                 * precise than the progress-bar position match done further
                 * below (last resolution step) — it's a real pk from IG's own
                 * payload, not an inferred DOM index — so there's no reason
                 * to withhold it just because caching is disabled. Only the
                 * actual cache lookup (which candidate, if any, is already
                 * downloaded) stays behind that setting; the mediaId itself,
                 * when resolvable, is used either way. No media-type test is
                 * done for the cache lookup: if a candidate is cached, that
                 * cached resource is served regardless of whether the Story
                 * is currently an image or a video. Only if none of the
                 * candidates are cached (or caching is off) do we fall
                 * through to getUserId()/getStories() below.
                 *
                 * FIX (isForce bypassed the cache): this must run regardless
                 * of isForce. isForce=true (e.g. .IG_DWNEWTAB, which calls
                 * onStory(true, true, true)) means "force a fresh tray fetch
                 * below, don't reuse state.GL_dataCache.stories" — it never
                 * meant "skip a resource we already have cached". Gating this
                 * check on !isForce made New Tab always call getStories()
                 * even when the exact mediaId was already cached.
                 */
                const candidateIds = [];
                let domJsonMediaId = null;
                let domMediaId = null;
                const visibleStoryTimestamp = getVisibleStoryTimestamp();

                if (urlID) {
                    candidateIds.push(urlID);
                }
                else {
                    // FIX (always read reels_media[0].items[0]): the embedded
                    // payload lists ALL of the user's story items, but only the
                    // one matching the visible progress-bar segment
                    // (IG_DWSTORY_POSITION, e.g. "1/2") is the one actually on
                    // screen. Resolve that index first so multi-story trays
                    // don't always resolve to the first item.
                    const storyItemIndex = getCurrentStoryItemIndex(username);
                    domJsonMediaId = getMediaIdOfStoryOrHighlightFromEmbeddedJSON(storyItemIndex ?? 0, username);
                    if (domJsonMediaId) candidateIds.push(domJsonMediaId);

                    domMediaId = getVisibleImageMediaId();
                    if (domMediaId) candidateIds.push(domMediaId);
                }

                const currentStoryHasVideo = $('body > div section:visible video[playsinline]').length > 0;

                if (USER_SETTING.CAPTURE_IMAGE_VIA_MEDIA_CACHE) {
                    for (const candidateId of candidateIds) {
                        const cached = getImageFromCache(candidateId);

                        if (cached && !currentStoryHasVideo) {
                            logger("[Restore Cached onStory]", candidateId);

                            if (isPreview) {
                                openNewTab(cached);
                            }
                            else {
                                saveFiles(cached, {
                                    username,
                                    sourceType: "stories",
                                    timestamp,
                                    filetype: 'jpg',
                                    mediaId: candidateId
                                });
                            }

                            return;
                        }
                    }

                    /*
                     * Nothing cached — keep the best AUTHORITATIVE local
                     * candidate (if any) as a known mediaId for the getStories()
                     * lookup below, so it isn't re-derived from
                     * scratch. domMediaId (step 4, the ig_cache_key trick)
                     * is deliberately NOT considered here — see the
                     * resolution-priority note above.
                     */
                    if (urlID) {
                        mediaId = urlID;
                    }
                    else if (domJsonMediaId) {
                        mediaId = domJsonMediaId;
                    }
                }
                else if (domJsonMediaId) {
                    /*
                     * CAPTURE_IMAGE_VIA_MEDIA_CACHE off — no cache lookup, but
                     * we already have a precise pk straight from IG's own
                     * embedded reels_media JSON. Use it directly instead of
                     * falling through to the resolution chain below, which
                     * only kicks in once resolveMediaIdOfStoryOrHighlightByTimestamp()
                     * and domMediaId (step 4) also fail to resolve anything.
                     */
                    mediaId = domJsonMediaId;
                }

                /*
                 * getStories() path. Only reached once the cache
                 * verification step above found nothing cached (or
                 * CAPTURE_IMAGE_VIA_MEDIA_CACHE is off).
                 */
                let stories;

                /*
                 * Session tray cache. getStories() has no caching of its own,
                 * so state.GL_dataCache.stories[username] — the same in-session
                 * tray cache used by the highlights branches above — is reused
                 * here, avoiding a re-fetch when the tray for this username was
                 * already fetched in the current session and isForce was not
                 * requested.
                 */
                if (!isForce && state.GL_dataCache.stories[username]) {
                    logger('Fetch from memory cache:', username);
                    stories = state.GL_dataCache.stories[username];
                }
                else {
                    try {
                        const userInfo = await getUserId(username);
                        const userId = userInfo?.user?.pk ?? userInfo?.user?.id;

                        if (!userId) {
                            throw new Error(`Could not resolve userId for @${username}`);
                        }

                        stories = await getStories(String(userId), username);

                        // Persist the freshly-fetched tray so subsequent onStory() calls
                        // for the same username reuse it instead of re-hitting the API.
                        state.GL_dataCache.stories[username] = stories;
                    }
                    catch (err) {
                        logger('onStory', 'getStories() failed', err);
                        alert('Fetch failed for story.');
                        return;
                    }
                }

                const items = stories?.data?.xdt_api__v1__feed__reels_media?.reels_media?.[0]?.items || [];

                /*
                 * 1) Match directly by story media ID from URL. Only
                 * reached when the cache-verification step above did not
                 * already resolve a mediaId (isForce, cache disabled, or no
                 * local candidate at all).
                 */
                if (mediaId == null) {
                    items.forEach(item => {
                        if ((item.pk ?? item.id) == urlID) {
                            mediaId = item.pk ?? item.id;
                        }
                    });
                }

                /*
                 * 2) resolveMediaIdOfStoryOrHighlightByTimestamp() — only
                 * reachable here when neither urlID nor the DOM JSON fast
                 * path (domJsonMediaId) resolved anything above. Compares
                 * the visible <time> element against the items just fetched.
                 */
                if (mediaId == null) {
                    mediaId = resolveMediaIdOfStoryOrHighlightByTimestamp(stories, visibleStoryTimestamp);
                }

                /*
                 * 3) DOM-derived id from the currently visible <img>
                 * (domMediaId, the ig_cache_key trick — already computed in
                 * the pre-fetch candidate gathering above). Last local
                 * resort before falling back to pure DOM-position matching
                 * below.
                 */
                if (mediaId == null && domMediaId) {
                    mediaId = domMediaId;
                }

                /*
                 * 4) Fallback to visible Story progress.
                 *
                 * FIX (align with onStoryThumbnail): guard added so the loop
                 * keeps the FIRST matching segment instead of letting a
                 * later one silently overwrite mediaId (could happen if two
                 * segments briefly both read as "filled" mid-transition).
                 */
                if (mediaId == null) {
                    let $header = getStoryProgress(username);

                    $header.each(function (index) {
                        if (mediaId) return;

                        if ($(this).children().length > 0 && items[index]) {
                            mediaId = items[index].pk ?? items[index].id;
                        }
                    });
                }

                /*
                 * 5) Fallback to the old profile-page layout.
                 * 6) Fallback to the home-page layout.
                 *
                 * FIX (align with onStoryThumbnail): both loops guarded so
                 * they keep the FIRST matching segment instead of letting a
                 * later one silently overwrite mediaId.
                 */
                if (mediaId == null) {
                    $('body > div section:visible div.x1ned7t2.x78zum5 > div').each(function (index) {
                        if (mediaId) return;

                        const $this = $(this);

                        if ($this.hasClass('x1lix1fw')) {
                            if ($this.children().length > 0 && items[index]) {
                                mediaId = items[index].pk ?? items[index].id;
                            }
                        }
                    });

                    $('body > div section:visible ._ac0k > ._ac3r > div').each(function (index) {
                        if (mediaId) return;

                        if ($(this).children().hasClass('_ac3q') && items[index]) {
                            mediaId = items[index].pk ?? items[index].id;
                        }
                    });
                }

                if (mediaId == null) {
                    mediaId = location.pathname
                        .split('/')
                        .filter(s => s.length > 0 && s.match(/^([0-9]{10,})$/))
                        .at(-1);
                }

                // Resolve the story item from the already-fetched reels_media payload.
                const resolvedMediaItem = items.find(item => String(item.pk ?? item.id) === String(mediaId));

                const result = {
                    status: resolvedMediaItem ? 'ok' : 'fail',
                    items: resolvedMediaItem ? [resolvedMediaItem] : [],
                    message: resolvedMediaItem
                        ? ''
                        : 'Media item not found in getStories() response for id ' + mediaId
                };

                if (USER_SETTING.RENAME_PUBLISH_DATE) {
                    timestamp = result.items?.[0]?.taken_at || result.items?.[0]?.taken_at_timestamp || timestamp;
                }

                if (result.status === 'ok') {
                    const mediaItem = result.items[0];

                    if (isReelsMediaVideo(mediaItem)) {
                        // Video item — try the DASH manifest first.
                        const handled = await tryHandleDashFromMediaItem({
                            mediaItem: mediaItem,
                            username,
                            sourceType: "stories",
                            timestamp,
                            mediaId: mediaId,
                            isPreview,
                        });

                        if (handled) {
                            return;
                        }

                        if (isPreview) {
                            openNewTab(mediaItem.video_versions[0].url);
                        }
                        else {
                            saveFiles(mediaItem.video_versions[0].url, {
                                username,
                                sourceType: "stories",
                                timestamp,
                                filetype: 'mp4',
                                mediaId: mediaId,
                                thumbnailURL: getBestCandidateUrl(mediaItem)
                            });
                        }
                    }
                    else {
                        const bestStoryImgUrl = getBestCandidateUrl(mediaItem);
                        if (isPreview) {
                            openNewTab(bestStoryImgUrl);
                        }
                        else {
                            saveFiles(bestStoryImgUrl, {
                                username,
                                sourceType: "stories",
                                timestamp,
                                filetype: 'jpg',
                                mediaId: mediaId
                            });
                        }
                    }
                }
                else {
                    alert('Fetch failed for story. API response message: ' + result.message);
                    logger(result);
                }
            }
            catch (err) {
                logger('onStory', 'Unexpected error while downloading story', err);
                alert('Fetch failed for story.');
            }
            finally {
                state.storyDownloadInProgress = false;
                updateLoadingBar(false);
            }
        }
        else {
            // Add the stories download button
            if (!$('.IG_DWSTORY').length) {
                state.GL_dataCache.stories = {};

                // Resolved via getStoryButtonContainer() so onStory() and the
                // startStoryObserver() watcher always agree on where the
                // button belongs. Note: unlike the watcher's read-only usage,
                // onStory() still applies position:relative to the resolved
                // element (needed for the button's absolute positioning), same
                // as the original per-fallback behavior.
                let $element = getStoryButtonContainer();
                markContainerPositioned($element);

                if ($element.length > 0) {
                    // OPTIMIZATION: cache .first() once
                    const $firstEl = $element.first();

                    $firstEl.append(`<div data-ih-locale-title="DW" title="${_i18n("DW")}" class="IG_DWSTORY">${SVG.DOWNLOAD}</div>`);
                    $firstEl.append(`<div data-ih-locale-title="NEW_TAB" title="${_i18n("NEW_TAB")}" class="IG_DWNEWTAB">${SVG.NEW_TAB}</div>`);

                    // Synchronously append thumbnail button if the volume slider is already present
                    if ($('section').filter(':visible').find('[role="slider"]').length) {
                        $firstEl.append(`<div data-ih-locale-title="VIDEO_THUMBNAIL" title="${_i18n("VIDEO_THUMBNAIL")}" class="IG_DWSTORY_THUMBNAIL">${SVG.THUMBNAIL}</div>`);
                    }

                    let $header = getStoryProgress(username);
                    if ($header.length > 1) {
                        $firstEl.append(`<div data-ih-locale-title="DW_ALL" title="${_i18n("DW_ALL")}" class="IG_DWSTORY_ALL">${SVG.DOWNLOAD_ALL}</div>`);
                    }

                    setStoryProgressIndexText($firstEl, $header, 'IG_DWSTORY_POSITION');
                    setStoryTaggedProfilesButton($firstEl, username);

                    // Modify video volume
                    //if(USER_SETTING.MODIFY_VIDEO_VOLUME){
                    //    $element.find('video').each(function(){
                    //        $(this).one('play playing', function(){
                    //            if(!$(this).data('modify')){
                    //                $(this).data('modify', true);
                    //                this.volume = VIDEO_VOLUME;
                    //                logger('(story) Added video event listener #modify');
                    //            }
                    //        });
                    //    });
                    //}

                    // Try to use event listener 'timeupdate' in order to detect if story is a video
                    //$element.find('video').each(function(){
                    //    $(this).one('timeupdate',function(){
                    //        if(!$video.data('modify-thumbnail')){
                    //            if($element.find('.IG_DWSTORY_THUMBNAIL').length === 0){
                    //                $(this).data('modify-thumbnail', true);
                    //                onStoryThumbnail(false);
                    //                logger('(story) Manually inserting thumbnail button');
                    //            }
                    //            else{
                    //                $(this).data('modify-thumbnail', true);
                    //                logger('(story) Thumbnail button already inserted');
                    //            }
                    //        }
                    //    });
                    //});
                }
            }
            else {
                setStoryProgressIndexByUsername($('.IG_DWSTORY').parent(), username, 'IG_DWSTORY_POSITION');
                setStoryTaggedProfilesButton($('.IG_DWSTORY').parent(), username);
                updateStoryThumbnailButton();
            }
        }
    }


    /**
     * onStoryThumbnail
     * @description Trigger user's story video thumbnail download event or button display event.
     *
     * @param  {Boolean}  isDownload - Check if it is a download operation
     * @param  {Boolean}  isForce - Force a fresh getStories() tray fetch
     *                    instead of reusing state.GL_dataCache.stories. Does
     *                    NOT bypass the persistent media cache — a cached
     *                    resource is still served with no API call at all.
     * @return {void}
     */
    async function onStoryThumbnail(isDownload, isForce) {
        if (isDownload) {

            // Download stories if it is video
            let date = new Date().getTime();
            let timestamp = Math.floor(date / 1000);
            let type = 'jpg';
            let username = $("body > div section._ac0a header._ac0k ._ac0l a + div a").first().text() || location.pathname.split('/').at(2);

            // Download thumbnail
            let videoThumbnailURL = "";
            let mediaId = null;
            const selectThumbnail = item => {
                videoThumbnailURL = getBestCandidateUrl(item);
                if (videoThumbnailURL) {
                    mediaId = item.pk ?? item.id;
                    if (USER_SETTING.RENAME_PUBLISH_DATE) {
                        timestamp = item.taken_at_timestamp ?? item.taken_at ?? timestamp;
                    }
                }
            };

            updateLoadingBar(true);

            /*
             * Candidate mediaId gathering, run BEFORE any getStories()
             * call, in priority order:
             *   1) numeric mediaId embedded in the Story URL (urlID)
             *   2) DOM JSON fast path — mandatory whenever the URL carries
             *      no numeric mediaId. Reads the pk straight out of IG's own
             *      embedded reels_media payload
             *      (getMediaIdOfStoryOrHighlightFromEmbeddedJSON).
             *   3) resolveMediaIdOfStoryOrHighlightByTimestamp() — tried
             *      further below, once the getStories() response is
             *      available (it needs the fetched items to compare
             *      timestamps against, so it cannot run in this pre-fetch
             *      section).
             *   4) DOM-derived id(s) from the currently-visible <video>
             *      poster(s) (getVisibleVideoPosterMediaIds(), same
             *      technique v4 used, and the same one onReels() uses for
             *      Reel thumbnails): onStoryThumbnail() targets VIDEO
             *      stories, whose <video src="blob:..."> has no
             *      ig_cache_key of its own, but its `poster` attribute IS a
             *      real IG image URL that does carry one, decoded via
             *      mediaIdFromURL(). Last-resort local fallback, tried
             *      further below only once steps 1-3 all yielded nothing.
             *
             * candidateIds here is used ONLY for the local media-cache
             * lookup right below — it intentionally also includes the
             * step-4 candidates (domMediaIds), since checking the cache is
             * a pure optimization independent of resolution priority. See
             * the matching note in onStory() for why domMediaIds are
             * excluded from the AUTHORITATIVE pre-fetch mediaId assignment
             * further below.
             *
             * FIX (domJsonMediaId gated on CAPTURE_IMAGE_VIA_MEDIA_CACHE):
             * candidate gathering now always runs, even with that setting
             * off — same reasoning as onStory(). The thumbnail is always an
             * image even when the underlying Story is a video, so once a
             * candidate is resolved, a cache hit for it is unconditionally
             * valid to serve directly, no media-type check needed. Only the
             * actual cache lookup stays behind CAPTURE_IMAGE_VIA_MEDIA_CACHE;
             * the mediaId itself, when resolvable, is used either way. Only
             * if none of the candidates are cached (or caching is off) do we
             * fall through to getUserId()/getStories() below.
             *
             * FIX (isForce bypassed the cache): this must run regardless of
             * isForce — see the matching fix in onStory() for why.
             */
            let urlID = location.pathname
                .split('/')
                .filter(s => s.length > 0 && s.match(/^([0-9]{10,})$/))
                .at(-1);

            const candidateIds = [];
            let domJsonMediaId = null;
            let domMediaIds = [];
            const visibleStoryTimestamp = getVisibleStoryTimestamp();

            if (urlID) {
                candidateIds.push(urlID);
            }
            else {
                // FIX: same reasoning as onStory() — pick the item matching
                // the visible progress-bar position, not always items[0].
                const storyItemIndex = getCurrentStoryItemIndex(username);
                domJsonMediaId = getMediaIdOfStoryOrHighlightFromEmbeddedJSON(storyItemIndex ?? 0, username);
                if (domJsonMediaId) candidateIds.push(domJsonMediaId);

                domMediaIds = getVisibleVideoPosterMediaIds().filter(id => id !== domJsonMediaId);
                candidateIds.push(...domMediaIds);
            }

            if (USER_SETTING.CAPTURE_IMAGE_VIA_MEDIA_CACHE) {
                for (const candidateId of candidateIds) {
                    const cached = getImageFromCache(candidateId);

                    if (cached) {
                        logger("[Restore Cached onStoryThumbnail]", candidateId);

                        saveFiles(cached, {
                            username,
                            sourceType: "thumbnail",
                            timestamp,
                            filetype: type,
                            mediaId: candidateId
                        });

                        updateLoadingBar(false);
                        return;
                    }
                }

                /*
                 * Nothing cached — keep the best AUTHORITATIVE local
                 * candidate (if any) as a known mediaId for the getStories()
                 * lookup below, so it isn't re-derived from scratch.
                 * domMediaIds (step 4, the poster trick) are deliberately
                 * NOT considered here — see the resolution-priority note
                 * above.
                 */
                if (urlID) {
                    mediaId = urlID;
                }
                else if (domJsonMediaId) {
                    mediaId = domJsonMediaId;
                }
            }
            else if (domJsonMediaId) {
                /*
                 * CAPTURE_IMAGE_VIA_MEDIA_CACHE off — no cache lookup, but we
                 * already have a precise pk straight from IG's own embedded
                 * reels_media JSON. Use it directly instead of falling
                 * through to the resolution chain below, which only kicks in
                 * once resolveMediaIdOfStoryOrHighlightByTimestamp() and
                 * domMediaIds (step 4) also fail to resolve anything.
                 */
                mediaId = domJsonMediaId;
            }

            /*
             * getStories() path. Only reached once the cache verification
             * step above found nothing cached (or CAPTURE_IMAGE_VIA_MEDIA_CACHE
             * is off). mediaId is resolved independently of
             * RENAME_PUBLISH_DATE below.
             */
            let stories;

            /*
             * Session tray cache. Same as onStory(): reuse
             * state.GL_dataCache.stories[username] when the tray for this
             * username was already fetched in the current session and
             * isForce was not requested, instead of re-hitting
             * getStories().
             */
            if (!isForce && state.GL_dataCache.stories[username]) {
                logger('Fetch from memory cache:', username);
                stories = state.GL_dataCache.stories[username];
            }
            else {
                let userInfo = await getUserId(username);
                let userId = userInfo.user.pk;
                stories = await getStories(String(userId), username);

                // Persist the freshly-fetched tray so subsequent calls for
                // the same username reuse it instead of re-hitting the API.
                state.GL_dataCache.stories[username] = stories;
            }

            const items = stories.data.xdt_api__v1__feed__reels_media.reels_media[0].items;

            /*
             * 1) Match directly by story media ID from URL. Only reached
             * when the cache-verification step above did not already
             * resolve a mediaId (isForce, cache disabled, or no local
             * candidate at all).
             */
            if (!mediaId && urlID) {
                for (const item of items) {
                    if (String(item.pk ?? item.id) === String(urlID)) {
                        mediaId = item.pk ?? item.id;
                        break;
                    }
                }
            }

            /*
             * 2) resolveMediaIdOfStoryOrHighlightByTimestamp() — only
             * reachable here when neither urlID nor domJsonMediaId
             * resolved anything above.
             */
            if (!mediaId) {
                mediaId = resolveMediaIdOfStoryOrHighlightByTimestamp(stories, visibleStoryTimestamp);
            }

            /*
             * 3) DOM-derived id(s) from the currently-visible <video>
             * poster(s) (domMediaIds — already computed in the
             * pre-fetch candidate gathering above). Last local resort
             * before falling back to pure DOM-position matching below.
             */
            if (!mediaId) {
                for (const domMediaId of domMediaIds) {
                    if (items.some(item => String(item.pk ?? item.id) === String(domMediaId))) {
                        mediaId = domMediaId;
                        break;
                    }
                }
            }

            // 4) Fallback to visible story progress.
            if (!mediaId) {
                let $header = getStoryProgress(username);

                $header.each(function (index) {
                    if (mediaId) return;

                    if ($(this).children().length > 0 && items[index]) {
                        mediaId = items[index].pk ?? items[index].id;
                    }
                });
            }

            // 5) Fallback to the old profile-page layout.
            if (!mediaId) {
                $('body > div section:visible div.x1ned7t2.x78zum5 > div').each(function (index) {
                    if (mediaId) return;

                    const $this = $(this);

                    if ($this.hasClass('x1lix1fw') && $this.children().length > 0 && items[index]) {
                        mediaId = items[index].pk ?? items[index].id;
                    }
                });

                // 6) Fallback to the home-page layout.
                if (!mediaId) {
                    $('body > div section:visible ._ac0k > ._ac3r > div').each(function (index) {
                        if (mediaId) return;

                        if ($(this).children().hasClass('_ac3q') && items[index]) {
                            mediaId = items[index].pk ?? items[index].id;
                        }
                    });
                }
            }

            // Not cached — derive the thumbnail URL from the resolved item.
            const resolvedItem = items.find(item => String(item.pk ?? item.id) === String(mediaId));

            if (resolvedItem) {
                selectThumbnail(resolvedItem);
            }

            if (!videoThumbnailURL) {
                logger('Story thumbnail URL not found:', mediaId || urlID);
                alert('Cannot find story video thumbnail URL.');
                updateLoadingBar(false);
                return;
            }

            await saveFiles(videoThumbnailURL, {
                username,
                sourceType: "thumbnail",
                timestamp,
                filetype: type,
                mediaId: mediaId
            });

            updateLoadingBar(false);
        }
        else {
            const username = $("body > div section._ac0a header._ac0k ._ac0l a + div a").first().text() || location.pathname.split("/").filter(s => s.length > 0).at(1);
            setStoryProgressIndexByUsername($('.IG_DWSTORY').parent(), username, 'IG_DWSTORY_POSITION');
            updateStoryThumbnailButton();
        }
    }

    /* utils */

    /*
    ──────────────────────────────────────────────────────────────
           PERSISTENT CACHE MANAGER (IndexedDB)
    ──────────────────────────────────────────────────────────────

        Single access point for the persistent *caches* (PERSISTENT_CACHE_BINDINGS).
        User settings are NOT managed here and stay in GM_setValue.

        - getPersistentCache() is synchronous and served from an in-memory mirror.
        - setPersistentCache() updates the mirror immediately; every change made in
          the same PERSISTENT_CACHE_FLUSH_DELAY window is written in one transaction.
        - initPersistentCache() loads the stored caches and puts them into their
          `state` fields. Entries added before it settles are merged with the stored
          ones (session entries win), so nothing captured early is lost.
        - On first run, the old GM_setValue copy is moved into IndexedDB once, then
          replaced by {} so the userscript manager stops preloading it on every page.
        - If IndexedDB cannot be used, the caches fall back to GM_setValue as before.
    */

    /**
     * idbRequest
     * @description Wrap an IDBRequest into a Promise.
     *
     * @param  {IDBRequest} request
     * @return {Promise<any>}
     */
    function idbRequest(request) {
        return new Promise((resolve, reject) => {
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    /**
     * idbTransactionDone
     * @description Resolve once a transaction has committed, reject if it fails or aborts.
     *
     * @param  {IDBTransaction} transaction
     * @return {Promise<void>}
     */
    function idbTransactionDone(transaction) {
        return new Promise((resolve, reject) => {
            transaction.oncomplete = () => resolve();
            transaction.onerror = () => reject(transaction.error);
            transaction.onabort = () => reject(transaction.error ?? new Error('Transaction aborted'));
        });
    }

    /**
     * openDB
     * @description Open (or create on first run) the IG_HELPER IndexedDB database.
     *              The connection closes itself when another tab upgrades the schema;
     *              getPersistentCacheDB() reopens it on the next access.
     *
     * @return {Promise<IDBDatabase>}
     */
    function openDB() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(PERSISTENT_CACHE_DB_NAME, PERSISTENT_CACHE_DB_VERSION);

            request.onupgradeneeded = () => {
                const db = request.result;
                if (!db.objectStoreNames.contains(PERSISTENT_CACHE_STORE_NAME)) {
                    db.createObjectStore(PERSISTENT_CACHE_STORE_NAME, { keyPath: 'id' });
                }
            };

            request.onsuccess = () => {
                const db = request.result;
                const forget = () => {
                    if (persistentCacheStore.db === db) persistentCacheStore.db = null;
                };
                db.onversionchange = () => {
                    db.close();
                    forget();
                };
                db.onclose = forget;
                resolve(db);
            };
            request.onerror = () => reject(request.error);
            request.onblocked = () => reject(new Error('IndexedDB open blocked by another tab'));
        });
    }

    /**
     * getPersistentCacheDB
     * @description Return the shared connection, opening it if needed.
     *
     * @return {Promise<IDBDatabase>}
     */
    async function getPersistentCacheDB() {
        if (!persistentCacheStore.db) {
            persistentCacheStore.db = await openDB();
        }
        return persistentCacheStore.db;
    }

    /**
     * mergeCacheEntries
     * @description Merge stored cache entries with entries added during this session.
     *              Session entries win on conflict.
     *
     * @param  {any} stored
     * @param  {any} session
     * @return {any}
     */
    function mergeCacheEntries(stored, session) {
        const isPlainObject = (value) => !!value && typeof value === 'object' && !Array.isArray(value);

        if (!isPlainObject(stored)) return session;
        if (!isPlainObject(session)) return stored;
        return { ...stored, ...session };
    }

    /**
     * initPersistentCache
     * @description Load every persistent cache from IndexedDB (moving the old
     *              GM_setValue copy over on first run) and put each one into its
     *              `state` field. Safe to call many times: every call returns the
     *              same promise. Never rejects; on failure it falls back to GM storage.
     *
     * @return {Promise<'indexeddb'|'gm'>} The backend in use.
     */
    function initPersistentCache() {
        if (persistentCacheStore.readyPromise) return persistentCacheStore.readyPromise;

        persistentCacheStore.readyPromise = (async () => {
            const keys = Object.keys(PERSISTENT_CACHE_BINDINGS);
            let stored = {};

            try {
                if (typeof indexedDB === 'undefined') {
                    throw new Error('IndexedDB is not available');
                }

                const db = await getPersistentCacheDB();
                const readStore = db.transaction(PERSISTENT_CACHE_STORE_NAME, 'readonly')
                    .objectStore(PERSISTENT_CACHE_STORE_NAME);
                const records = await Promise.all(keys.map((key) => idbRequest(readStore.get(key))));

                const migrated = [];
                keys.forEach((key, i) => {
                    if (records[i] !== undefined) {
                        stored[key] = records[i].value;
                        return;
                    }

                    const legacyValue = GM_getValue(key);
                    if (legacyValue !== undefined) {
                        stored[key] = legacyValue;
                        migrated.push(key);
                    }
                });

                if (migrated.length > 0) {
                    const transaction = db.transaction(PERSISTENT_CACHE_STORE_NAME, 'readwrite');
                    const writeStore = transaction.objectStore(PERSISTENT_CACHE_STORE_NAME);
                    const now = Date.now();

                    for (const key of migrated) {
                        writeStore.put({ id: key, value: stored[key], updatedAt: now });
                    }
                    await idbTransactionDone(transaction);

                    // Only release the GM copy once IndexedDB has committed it.
                    for (const key of migrated) {
                        GM_setValue(key, {});
                    }
                    logger('initPersistentCache()', `moved ${migrated.join(', ')} from GM storage to IndexedDB`);
                }

                persistentCacheStore.backend = 'indexeddb';
            }
            catch (err) {
                logger('initPersistentCache()', 'IndexedDB unavailable, falling back to GM storage', err);
                persistentCacheStore.backend = 'gm';
                stored = {};
                for (const key of keys) {
                    stored[key] = GM_getValue(key);
                }
            }

            // Put each cache into its state field. This runs synchronously, so no
            // write can slip in between reading the session entries and replacing them.
            for (const key of keys) {
                const field = PERSISTENT_CACHE_BINDINGS[key];
                const session = state[field];
                const hasSessionEntries = !!session && Object.keys(session).length > 0;
                const merged = (stored[key] === undefined) ? session : mergeCacheEntries(stored[key], session);

                state[field] = merged;
                persistentCacheStore.values.set(key, merged);
                if (hasSessionEntries) persistentCacheStore.pending.add(key);
            }

            // Best effort: persist pending writes before the tab goes away.
            window.addEventListener('pagehide', () => flushPersistentCache());
            document.addEventListener('visibilitychange', () => {
                if (document.visibilityState === 'hidden') flushPersistentCache();
            });

            if (persistentCacheStore.pending.size > 0) schedulePersistentCacheFlush();

            return persistentCacheStore.backend;
        })();

        return persistentCacheStore.readyPromise;
    }

    /**
     * setPersistentCache
     * @description Update the in-memory value right away and queue a batched write.
     *
     * @param  {string} key
     * @param  {any}    value - Must be structured-cloneable.
     * @return {void}
     */
    function setPersistentCache(key, value) {
        persistentCacheStore.values.set(key, value);
        persistentCacheStore.pending.add(key);
        schedulePersistentCacheFlush();
    }

    /**
     * schedulePersistentCacheFlush
     * @description Debounce writes so a burst of changes becomes one transaction.
     *
     * @return {void}
     */
    function schedulePersistentCacheFlush() {
        if (persistentCacheStore.flushTimer) return;

        persistentCacheStore.flushTimer = setTimeout(() => {
            persistentCacheStore.flushTimer = null;
            flushPersistentCache();
        }, PERSISTENT_CACHE_FLUSH_DELAY);
    }

    /**
     * flushPersistentCache
     * @description Write every pending change now. Flushes run one after another,
     *              never in parallel. Starts initPersistentCache() if needed.
     *
     * @return {Promise<boolean>} False when the write failed (the keys stay queued).
     */
    function flushPersistentCache() {
        if (persistentCacheStore.flushTimer) {
            clearTimeout(persistentCacheStore.flushTimer);
            persistentCacheStore.flushTimer = null;
        }

        persistentCacheStore.flushChain = persistentCacheStore.flushChain.then(writePendingPersistentCache);
        return persistentCacheStore.flushChain;
    }

    /**
     * writePendingPersistentCache
     * @description Write the pending keys to the active backend. The value written is
     *              the latest one in memory, so changes made after set() are included.
     *              On failure, the keys are queued again for the next flush.
     *
     * @return {Promise<boolean>}
     */
    async function writePendingPersistentCache() {
        await initPersistentCache();
        if (persistentCacheStore.pending.size === 0) return true;

        const batch = [...persistentCacheStore.pending];
        persistentCacheStore.pending.clear();

        try {
            if (persistentCacheStore.backend === 'indexeddb') {
                const db = await getPersistentCacheDB();
                const transaction = db.transaction(PERSISTENT_CACHE_STORE_NAME, 'readwrite');
                const store = transaction.objectStore(PERSISTENT_CACHE_STORE_NAME);
                const now = Date.now();

                for (const key of batch) {
                    store.put({ id: key, value: persistentCacheStore.values.get(key), updatedAt: now });
                }
                await idbTransactionDone(transaction);
            }
            else {
                for (const key of batch) {
                    GM_setValue(key, persistentCacheStore.values.get(key));
                }
            }

            return true;
        }
        catch (err) {
            // The connection may be dead; reopen it on the next attempt.
            persistentCacheStore.db = null;
            for (const key of batch) {
                persistentCacheStore.pending.add(key);
            }

            logger('flushPersistentCache()', `write failed, ${batch.length} key(s) queued again`, err);
            return false;
        }
    }

    /**
     * findUsernameByUserId
     * @description Find which cached username currently owns a given user ID.
     *              A user ID may belong to at most one cached username.
     *
     * @param  {String|Number} userId
     * @param  {String=} excludeUsername - Username that is allowed to own this ID.
     * @return {?String}
     */
    function findUsernameByUserId(userId, excludeUsername = '') {
        if (!userId) return null;

        const targetId = String(userId).trim();
        const excluded = String(excludeUsername || '').trim().toLowerCase();

        for (const [cachedUsername, cachedUserId] of Object.entries(state.GL_userIdCache || {})) {
            if (String(cachedUserId) === targetId && cachedUsername.toLowerCase() !== excluded) {
                return cachedUsername;
            }
        }

        return null;
    }

    /**
     * removeUserIdCacheEntry
     * @description Remove a username -> user ID mapping from both caches.
     *
     * @param  {String} username
     * @return {Boolean}
     */
    function removeUserIdCacheEntry(username) {
        if (!username) return false;

        const normalizedUsername = String(username).trim().toLowerCase();
        if (!normalizedUsername) return false;

        const existed = Object.prototype.hasOwnProperty.call(state.GL_userIdCache || {}, normalizedUsername);

        if (existed) {
            delete state.GL_userIdCache[normalizedUsername];
            setPersistentCache(USER_ID_CACHE_KEY, state.GL_userIdCache);
        }

        userIdCache.delete(normalizedUsername);

        if (existed) {
            logger('removeUserIdCacheEntry()', `removed cached userId mapping for @${normalizedUsername}`);
        }

        return existed;
    }

    /**
     * putUserIdInCache
     * @description Save a resolved (username -> user id) mapping in both the in-memory
     *              userIdCache and the persistent USER_IDS_STORED bucket. Self-heals: if
     *              this user ID is currently assigned to a different username (Instagram
     *              reassigned the ID, or the username changed), that stale mapping is
     *              dropped and replaced, since every caller here supplies live/confirmed
     *              data (getUserId()'s live fetch, getStories()'s
     *              owner-mismatch refresh, reconcileOwnerFromApiResponse()). The persistent
     *              bucket is capped at USER_ID_MAX_CACHE_ITEMS entries; once full, a random
     *              existing entry is evicted to make room for the new one.
     *
     * @param  {String} username
     * @param  {String|Number} userId
     * @return {Boolean} True when the mapping was cached, false on invalid input.
     */
    function putUserIdInCache(username, userId) {
        if (!username || !userId) return false;

        const normalizedUsername = String(username).trim().toLowerCase();
        const normalizedUserId = String(userId).trim();
        if (!normalizedUsername || !normalizedUserId) return false;

        const existingUsername = findUsernameByUserId(normalizedUserId, normalizedUsername);
        if (existingUsername) {
            logger('putUserIdInCache()', `userId ${normalizedUserId} was assigned to @${existingUsername}; reassigning it to @${normalizedUsername}`);
            removeUserIdCacheEntry(existingUsername);
        }

        const isNewPersistentEntry = !state.GL_userIdCache[normalizedUsername];
        const keys = Object.keys(state.GL_userIdCache);
        if (isNewPersistentEntry && keys.length >= USER_ID_MAX_CACHE_ITEMS) {
            const randomUsername = keys[Math.floor(Math.random() * keys.length)];
            delete state.GL_userIdCache[randomUsername];
            userIdCache.delete(randomUsername);
        }

        state.GL_userIdCache[normalizedUsername] = normalizedUserId;
        userIdCache.set(normalizedUsername, { user: { id: normalizedUserId, pk: normalizedUserId } });
        setPersistentCache(USER_ID_CACHE_KEY, state.GL_userIdCache);

        return true;
    }

    /**
     * getPersistedUserId
     * @description Read-only lookup of the userId persisted for `username` in the
     *              persistent cache (USER_IDS_STORED), without touching the
     *              in-memory userIdCache Map.
     *
     * @param  {String} username
     * @return {?String}
     */
    function getPersistedUserId(username) {
        const normalizedUsername = String(username || '').trim().toLowerCase();
        if (!normalizedUsername) return null;

        const persistedId = state.GL_userIdCache?.[normalizedUsername];
        return persistedId ? String(persistedId) : null;
    }

    /**
     * isOwnerVerifiedThisSession
     * @description True when `username`'s userId is already trusted for the rest of
     *              the tab session: either resolved live this session (getUserId()
     *              sets no flag in that case), or already confirmed once against a
     *              real content API response after being promoted from the persistent
     *              cache (see `_needsOwnerVerification` below). False when the
     *              in-memory Map has no entry yet, or the entry still carries that flag.
     *
     * @param  {String} username
     * @return {Boolean}
     */
    function isOwnerVerifiedThisSession(username) {
        const normalizedUsername = String(username || '').trim().toLowerCase();
        if (!normalizedUsername) return false;

        const cached = userIdCache.get(normalizedUsername);
        return !!cached && !cached._needsOwnerVerification;
    }

    /**
     * markOwnerVerified
     * @description Clears the `_needsOwnerVerification` flag on a userIdCache Map
     *              entry, so later calls in the same tab session trust it without
     *              re-checking against a content API response. Stays cleared until
     *              the tab is refreshed, since userIdCache is a plain in-memory Map
     *              recreated empty on load.
     *
     * @param  {String} username
     * @return {void}
     */
    function markOwnerVerified(username) {
        const normalizedUsername = String(username || '').trim().toLowerCase();
        const cached = userIdCache.get(normalizedUsername);
        if (cached) delete cached._needsOwnerVerification;
    }

    /**
     * reconcileOwnerFromApiResponse
     * @description For endpoints that resolve content by shortcode/highlightId rather
     *              than by a cached userId (getPolarisPostRootQuery, getBlobMediaWithQueryID,
     *              getBlobMediaWithQueryHash, getHighlightStories), there is no "expected
     *              username" known before the request is made — the owner is only known
     *              once the response comes back. This uses that authoritative response to
     *              validate (and self-heal) the username -> userId cache, without ever
     *              blocking or re-fetching the content itself: the shortcode/highlightId
     *              already fully determines the correct resource regardless of any userId
     *              bookkeeping issue, so the caller should always proceed to serve it.
     *
     *              Skipped entirely when `username` is already trusted in the in-memory
     *              Map this session. Otherwise:
     *                - no persisted mapping yet for `username`, and its id is not claimed
     *                  by a different username either -> the response itself becomes the
     *                  new trusted baseline (same trust level as a fresh live resolution);
     *                - persisted mapping agrees with the response -> promoted to trusted
     *                  in the Map, persistent bucket left untouched;
     *                - persisted mapping disagrees (stale/reassigned id, or the id is
     *                  currently claimed by a different username) -> a fresh id is resolved
     *                  live for `username` (see resolveUserIdLive), the old conflicting
     *                  entries are dropped, and the corrected mapping is saved to both caches.
     *
     * @param  {String}        username - Owner username as reported by the API response.
     * @param  {String|Number}  userId  - Owner id as reported by the API response.
     * @return {Promise<void>}
     */
    async function reconcileOwnerFromApiResponse(username, userId) {
        if (!username || !userId) return;

        const normalizedUsername = String(username).trim().toLowerCase();
        if (!normalizedUsername) return;

        // The decision below depends on the persisted mapping, so wait until it is loaded.
        await initPersistentCache();

        if (isOwnerVerifiedThisSession(normalizedUsername)) return;

        const reportedId = String(userId).trim();
        const persistedId = getPersistedUserId(normalizedUsername);
        const collidingUsername = findUsernameByUserId(reportedId, normalizedUsername);

        const isConsistent = (!persistedId || persistedId === reportedId) && !collidingUsername;

        if (isConsistent) {
            if (!persistedId) {
                putUserIdInCache(normalizedUsername, reportedId);
            }
            else {
                markOwnerVerified(normalizedUsername);
            }
            return;
        }

        logger(
            'reconcileOwnerFromApiResponse()',
            `stale mapping for @${normalizedUsername} (cached: ${persistedId ?? 'none'}` +
            `${collidingUsername ? `, id ${reportedId} claimed by @${collidingUsername}` : ''}` +
            `, api reports: ${reportedId}) — refreshing`
        );

        try {
            const fresh = await resolveUserIdLive(normalizedUsername);
            const freshId = fresh?.user?.pk ?? fresh?.user?.id;
            if (!freshId) return;

            if (collidingUsername) removeUserIdCacheEntry(collidingUsername);
            removeUserIdCacheEntry(normalizedUsername);

            if (putUserIdInCache(normalizedUsername, freshId)) {
                userIdCache.set(normalizedUsername, fresh);
            }
        }
        catch (err) {
            logger('reconcileOwnerFromApiResponse()', `live refresh failed for @${normalizedUsername}`, err);
        }
    }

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
    async function getHighlightStories(highlightId) {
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
    async function getStories(userId, expectedUsername, _retried) {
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
    async function getUserIdViaProfileHtml(username) {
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
    async function resolveUserIdLive(username) {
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
    async function getUserId(username) {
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
    async function getUserHighSizeProfile(userId) {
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
    async function getPostMediaWithProvider(postPath) {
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

    async function getMediaList(postPath) {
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
    async function requestInstagramAPI(api, { label = 'requestInstagramAPI()', isValid = (res) => res?.data != null } = {}) {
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

    function buildGraphQLData(docId, variables, friendlyName, crn, rootName, isAPI = false) {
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
    function isReelsMediaVideo(item) {
        if (!item) return false;
        if (item.is_video === true) return true;
        if (item.is_video === false) return false;
        if (item.video_versions?.length) return true;
        if (item.video_resources?.length) return true;
        if (item.video_dash_manifest) return true;
        if (item.media_type != null) return item.media_type !== 1;
        return false;
    }

    const HASTE_BITMAP_ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_';

    /**
     * isMacOS
     * @description Detect whether the current browser runs on macOS. Used to pick the
     *              correct modifier-key glyph in tooltips and hotkey labels.
     *
     * @return {boolean}
     */
    function isMacOS() {
        return /Macintosh|Mac OS/i.test(navigator.userAgent);
    }

    /**
     * getPlatformModifierKey
     * @description Return the display glyph for the Alt/Option modifier key, matching
     *              the current operating system's conventions.
     *
     * @return {string}
     */
    function getPlatformModifierKey() {
        return isMacOS() ? '⌥' : 'Alt';
    }

    /**
     * getStoryId
     * @description Obtain the media id through the resource URL.
     *
     * @param  {string}  url
     * @return {string}
     */
    function getStoryId(url) {
        let obj = new URL(url);
        let base64 = obj?.searchParams?.get('ig_cache_key')?.split('.').at(0);
        if (base64) {
            return atob(base64);
        }
        else {
            return null;
        }
    }

    /**
     * getAppID
     * @description Get Instagram App ID.
     *
     * @return {?string}
     */
    function getAppID() {
        let result = null;
        $('script[type="application/json"]').each(function () {
            const regexp = /"APP_ID":"([0-9]+)"/ig;
            const $this = $(this);
            const text = $this.text();
            const matcher = text.match(regexp);
            if (matcher != null && result == null) {
                result = [...text.matchAll(regexp)];
            }
        })

        return (result) ? result.at(0).at(-1) : null;
    }

    /**
     * getLSD
     * @description Get Instagram LSD.
     *
     * @return {?string}
     */
    function getLSD() {
        let result = null;
        $('script[type="application/json"][data-sjs]').each(function () {
            const regexp = /\["LSD",\[\],\{"token":"([0-9a-z_-]+)"\}/i;
            const $this = $(this);
            const text = $this.text();
            const matcher = text.match(regexp);
            if (matcher != null && result == null) {
                result = matcher[1];
            }
        })

        return result;
    }

    /**
     * getBloks
     * @description Get Instagram Bloks.
     *
     * @return {?string}
     */
    function getBloks() {
        let result = null;
        $('script[type="application/json"][data-sjs]').each(function () {
            const regexp = /"WebBloksVersioningID",\[\],\{"versioningID":"([0-9a-z_-]+)"\}/i;
            const $this = $(this);
            const text = $this.text();
            const matcher = text.match(regexp);
            if (matcher != null && result == null) {
                result = matcher[1];
            }
        })

        return result;
    }

    /**
     * getDTSG
     * @description Get Instagram DTSG.
     *
     * @return {?string}
     */
    function getDTSG() {
        let result = null;
        $('script[type="application/json"][data-sjs]').each(function () {
            const regexp = /"DTSGInitialData",\[\],\{"token":"([0-9a-z_:-]+)"\}/i;
            const $this = $(this);
            const text = $this.text();
            const matcher = text.match(regexp);
            if (matcher != null && result == null) {
                result = matcher[1];
            }
        })

        return result;
    }

    /**
     * getSiteData
     * @description Get Instagram SiteData.
     *
     * @return {?string}
     */
    function getSiteData() {
        let result = null;
        $('script[type="application/json"][data-sjs]').each(function () {
            const regexp = /"SiteData",\[\],\{/i;
            const $this = $(this);
            const text = $this.text();
            const matcher = text.match(regexp);
            if (matcher != null && result == null) {
                result = text;
            }
        })

        const siteData = result ? findConfig(JSON.parse(result), "SiteData") : null;
        return siteData;
    }

    /**
     * getEntryNonce
     * @description Get Instagram Entry Nonce.
     *
     * @return {?string}
     */
    function getEntryNonce() {
        let result = null;
        $('script[type="application/json"][id="envjson"]').each(function () {
            const regexp = /"sjsNonce":"([0-9a-z_-]+)"/i;
            const $this = $(this);
            const text = $this.text();
            const matcher = text.match(regexp);
            if (matcher != null && result == null) {
                result = matcher[1];
            }
        })

        return result;;
    }

    /**
     * getJazoest
     * @description Get Instagram jazoest.
     *
     * @return {?string}
     */
    function getJazoest(fbDtsg) {
        if (!fbDtsg) return "";
        let sum = 0;
        for (let i = 0; i < fbDtsg.length; i++) {
            sum += fbDtsg.charCodeAt(i);
        }
        return "2" + sum;
    }

    /**
     * findConfig
     * @description Find the configuration object with the specified name in the given data structure.
     *
     * @return {?string}
     */
    function findConfig(data, name) {
        const stack = [data];
        while (stack.length) {
            const node = stack.pop();
            if (Array.isArray(node)) {
                if (node[0] === name && node.length >= 3 &&
                    node[2] && typeof node[2] === "object" && !Array.isArray(node[2])) {
                    return node[2];
                }
                stack.push(...node);
            } else if (node && typeof node === "object") {
                stack.push(...Object.values(node));
            }
        }
        return null;
    }

    /**
     * encodeHasteBitMap
     * @description Encode a set of indexes the same way as Instagram's BitMap.toCompressedString():
     *              run-length encode the bitmap, write each run length as an Elias-gamma code,
     *              then pack the bit string into 6-bit chunks with a custom base64 alphabet.
     *
     * @param  {Iterable<number>}  indexes
     * @return {string}  An empty string when there are no indexes.
     */
    function encodeHasteBitMap(indexes) {
        const bits = [];
        for (const index of indexes) {
            if (Number.isInteger(index) && index >= 0) bits[index] = 1;
        }
        if (bits.length === 0) return '';

        const gamma = (num) => {
            const binary = num.toString(2);
            return '0'.repeat(binary.length - 1) + binary;
        };

        let lastValue = bits[0] || 0;
        let runLength = 1;
        let output = String(lastValue);
        for (let i = 1; i < bits.length; i++) {
            const value = bits[i] || 0;
            if (value === lastValue) {
                runLength++;
            }
            else {
                output += gamma(runLength);
                lastValue = value;
                runLength = 1;
            }
        }
        output += gamma(runLength);

        const chunks = (output + '00000').match(/[01]{6}/g) || [];
        return chunks.map((chunk) => HASTE_BITMAP_ALPHABET[parseInt(chunk, 2)]).join('');
    }

    /**
     * parseHasteResourceIndexes
     * @description Parse a resource index string such as ":12,34,56" (HasteResourceIndexUtil format).
     *
     * @param  {string}  value
     * @return {number[]}
     */
    function parseHasteResourceIndexes(value) {
        if (typeof value !== 'string' || value[0] !== ':') return [];
        return value.slice(1).split(',').map((item) => parseInt(item, 10)).filter(Number.isInteger);
    }

    /**
     * getHasteBitMapParams
     * @description Rebuild the __dyn / __csr / __hsdp / __hblp / __sjsp request parameters from the
     *              ServerJS payloads embedded in the current page, mirroring Instagram's own logic:
     *              - __dyn  : define entries [name, deps, data, id] with id >= 0 (ServerJSDefine)
     *              - __csr  : rsrcMap entries / data-bootloader-hash tags whose "c" flag is set,
     *                         taken from their "p" indexes when BootloaderConfig.csrOn is true (Bootloader)
     *              - __hsdp : indexUpgrades.__hsdp (Bootloader.handlePayload)
     *              - __hblp : indexUpgrades.__hblp (Bootloader.handlePayload)
     *              - __sjsp : phd2_indexes (ServerJS.handle)
     *              Only the initial page state is covered: indexes that the browser adds later from
     *              GraphQL / AJAX responses after SPA navigation are not included. Preloaded
     *              AsyncData.resolve payloads are skipped, since Instagram only handles them once
     *              they are consumed.
     *
     * @return {Object<string, string>}  Parameter name to value; empty bitmaps are omitted, just
     *                                   like Instagram's getAsyncParams.
     */
    function getHasteBitMapParams() {
        const dynIndexes = new Set();
        const hasteIndexes = { __csr: new Set(), __hsdp: new Set(), __hblp: new Set(), __sjsp: new Set() };
        const addHasteIndex = (name, index) => {
            if (!hasteIndexes[name]) hasteIndexes[name] = new Set();
            hasteIndexes[name].add(index);
        };
        const resources = [];
        let csrOn = true;

        const isDefineList = (value) => Array.isArray(value) &&
            value.every((entry) => Array.isArray(entry) && typeof entry[0] === 'string');

        const walk = (data) => {
            const stack = [data];
            while (stack.length) {
                const node = stack.pop();
                if (Array.isArray(node)) {
                    if (node[0] === 'AsyncData' && node[1] === 'resolve') continue;
                    if (node[0] === 'BootloaderConfig' && node[2] && typeof node[2] === 'object' && 'csrOn' in node[2]) {
                        csrOn = !!node[2].csrOn;
                    }
                    stack.push(...node);
                    continue;
                }
                if (!node || typeof node !== 'object') continue;

                if (isDefineList(node.define)) {
                    node.define.forEach((entry) => {
                        if (Number.isInteger(entry[3]) && entry[3] >= 0) dynIndexes.add(entry[3]);
                    });
                }
                if (typeof node.phd2_indexes === 'string') {
                    parseHasteResourceIndexes(node.phd2_indexes).forEach((index) => addHasteIndex('__sjsp', index));
                }
                if (node.indexUpgrades && typeof node.indexUpgrades === 'object') {
                    Object.entries(node.indexUpgrades).forEach(([name, value]) => {
                        parseHasteResourceIndexes(value).forEach((index) => addHasteIndex(name, index));
                    });
                }
                if (node.rsrcMap && typeof node.rsrcMap === 'object') {
                    resources.push(...Object.values(node.rsrcMap));
                }
                stack.push(...Object.values(node));
            }
        };

        document.querySelectorAll('script[type="application/json"][data-sjs]').forEach((script) => {
            try {
                walk(JSON.parse(script.textContent));
            }
            catch {
                // Ignore blocks that are not valid JSON.
            }
        });

        document.querySelectorAll('script[data-bootloader-hash], link[data-bootloader-hash]').forEach((element) => {
            const c = element.getAttribute('data-c');
            resources.push({
                type: element.tagName === 'LINK' ? 'css' : 'js',
                p: element.getAttribute('data-p'),
                c: c === '1' ? 1 : (c === '2' ? 2 : 0)
            });
        });

        // csrOn is only known after every payload has been read, so __csr is collected last.
        if (csrOn) {
            resources.forEach((resource) => {
                if (!resource || resource.type === 'async' || resource.type === 'csr' || resource.p == null || !resource.c) return;
                parseHasteResourceIndexes(resource.p).forEach((index) => {
                    // 0 is HasteResourceIndexUtil.UNKNOWN_RESOURCE_INDEX
                    if (index !== 0) addHasteIndex('__csr', index);
                });
            });
        }

        const result = {};
        const dyn = encodeHasteBitMap(dynIndexes);
        if (dyn) result.__dyn = dyn;
        Object.entries(hasteIndexes).forEach(([name, indexes]) => {
            const value = encodeHasteBitMap(indexes);
            if (value) result[name] = value;
        });
        return result;
    }

    /**
     * rand6
     * @description Generate a random 6-character string.
     *
     * @return {string}
     */
    function rand6() {
        return Math.floor(Math.random() * 2 ** 31).toString(36).padStart(6, "0");
    }


    function genWebSessionId() {
        return `${rand6()}:${rand6()}:${rand6()}`;
    }

    /**
     * getTimeElementBaseDateSource
     * @description Get the base date text source and cache key from a time element.
     *
     * @param  {JQuery}  $time
     * @return {{dateText: ?string, cacheKey: ?string}}
     */
    function getTimeElementBaseDateSource($time) {
        const titleText = $time.attr('title')?.trim();
        if (titleText) {
            return {
                dateText: titleText,
                cacheKey: `title:${titleText}`
            };
        }

        const datetime = $time.attr('datetime')?.trim();
        if (datetime) {
            const date = new Date(datetime);
            if (!Number.isNaN(date.getTime())) {
                return {
                    dateText: new Intl.DateTimeFormat(undefined, {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                    }).format(date),
                    cacheKey: `datetime:${datetime}`
                };
            }
        }

        return {
            dateText: null,
            cacheKey: null
        };
    }

    /**
     * getTimeElementBaseDateText
     * @description Get the preserved absolute date text from a time element.
     *
     * @param  {JQuery}  $time
     * @return {?string}
     */
    function getTimeElementBaseDateText($time) {
        const preservedText = $time.attr('data-ih-original-date')?.trim();
        const preservedKey = $time.attr('data-ih-original-date-key')?.trim();
        const { dateText, cacheKey } = getTimeElementBaseDateSource($time);

        if (preservedText && preservedKey && cacheKey && preservedKey === cacheKey) {
            return preservedText;
        }

        if (dateText && cacheKey) {
            $time.attr('data-ih-original-date', dateText);
            $time.attr('data-ih-original-date-key', cacheKey);
            return dateText;
        }

        return null;
    }

    /**
     * setTimeElementDateAndLocaleTime
     * @description Replace time element text with absolute date and localized time.
     *
     * @param  {JQuery}  $time
     * @return {void}
     */
    function setTimeElementDateAndLocaleTime($time) {
        if ($time == null || $time.length === 0) {
            return;
        }

        const datetime = $time.attr('datetime');
        if (!datetime) {
            return;
        }

        const date = new Date(datetime);
        if (Number.isNaN(date.getTime())) {
            return;
        }

        const dateText = getTimeElementBaseDateText($time);
        if (!dateText) {
            return;
        }

        const localeTime = new Intl.DateTimeFormat(undefined, {
            hour: 'numeric',
            minute: '2-digit'
        }).format(date);

        if (!localeTime) {
            return;
        }

        const finalText = `${dateText} ${localeTime}`;

        if ($time.text()?.trim() !== finalText) {
            $time.text(finalText);
            $time.css('white-space', 'break-spaces');
        }
    }

    /**
     * getHighlightCurrentTimeElement
     * @description Get the publish time element in the current highlight view.
     *
     * @param  {JQuery}  $element
     * @return {JQuery}
     */
    function getHighlightCurrentTimeElement($element) {
        if ($element == null || $element.length === 0) {
            $element = $body;
        }

        let $section = $element.closest('section:visible');
        if ($section.length === 0) {
            $section = $('body > div section:visible').last();
        }

        if ($section.length === 0) {
            return $();
        }

        let $times = $section.find('time[datetime]').filter(function () {
            const $time = $(this);

            return (
                $time.is(':visible') &&
                $time.closest('a[href^="/stories/highlights/"]').length === 0 &&
                $time.closest('[role="button"]').length === 0
            );
        });

        if ($times.length === 0) {
            return $();
        }

        return $times.first();
    }

    /**
     * updateLoadingBar
     * @description Update loading state.
     *
     * FIX: this function previously manipulated Instagram's root application
     * container directly (div[id^="mount"] > div > div > div:first),
     * removing a layout class and increasing its z-index to 20000. If
     * updateLoadingBar(false) failed to run for any reason (for example, an
     * unexpected exception somewhere in the async download chain), Instagram's
     * container remained permanently in the "modified" state, which broke its
     * own click/key dispatch until refresh — exactly the freeze bug seen during
     * rapid navigation between stories.
     *
     * The function now uses a dedicated script element instead (see the CSS
     * for #IG_HELPER_LOADING_OVERLAY injected below), which has
     * pointer-events: none. This guarantees that, regardless of what happens
     * next (including if the "loading" state remains stuck at true for an
     * unexpected reason), the overlay can never intercept clicks or key presses —
     * at worst, a loading bar remains visible; the Instagram application itself
     * does not become blocked.
     *
     * @param  {Boolean}  isLoading - Check if loading state
     * @return {void}
     */
    function updateLoadingBar(isLoading) {
        let $overlay = $('#IG_HELPER_LOADING_OVERLAY');

        if ($overlay.length === 0) {
            $overlay = $('<div id="IG_HELPER_LOADING_OVERLAY"></div>').appendTo(document.body);
        }

        $overlay.toggleClass('is-active', !!isLoading);
    }

    // PERF: jQuery cannot hand ":visible" to the browser, so a selector such as
    // 'body > div section:visible a span' is matched in JavaScript against every
    // candidate element in the document. Resolve the few sections natively first,
    // then search only inside them. Same visibility test as jQuery's ":visible".
    function isElementVisible(el) {
        return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
    }

    function $visibleSections() {
        return $(Array.from(document.getElementsByTagName('section'))
            .filter(el => isElementVisible(el) && el.matches('body > div section')));
    }

    // PERF: last resolved progress bar, reused while it still belongs to the same user.
    let storyProgressCache = null;

    /**
     * getStoryProgress
     * @description Get the story progress of the username (post several stories).
     *
     * @param  {String}  username - Get progress of username
     * @return {Object}
     */
    function getStoryProgress(username) {
        const lowerUsername = username?.toLowerCase();
        const linkSelector = 'a[href^="/' + (username) + '"]';

        const cached = storyProgressCache;
        if (cached && cached.username === username &&
            cached.bar.parentElement === cached.header && cached.bar.children.length > 0 &&
            isElementVisible(cached.bar) && cached.header.querySelector(linkSelector)) {
            return $(cached.bar).children();
        }

        const $sections = $visibleSections();
        let $header = $sections.find(linkSelector + ' span').filter(function () {
            const $this = $(this);
            return $this.children().length === 0 && $this.find('svg').length === 0 && $this.text()?.toLowerCase() === lowerUsername;
        }).parents('div:not([class]):not([style])').filter(function () {
            return $(this).text()?.toLowerCase() !== lowerUsername
        }).filter(function () {
            return $(this).children().length > 1
        }).first();

        if ($header.length === 0) {
            $header = $sections.find(linkSelector).filter(function () {
                return $(this).find('img').length > 0
            }).parents('div:not([class]):not([style])').filter(function () {
                return $(this).text()?.toLowerCase() !== lowerUsername
            }).filter(function () {
                return $(this).children().length > 1
            }).first();
        }

        const $bar = $header.children().filter(function () {
            return $(this).height() < 10
        }).first();

        storyProgressCache = $bar.children().length > 0
            ? { username, header: $header[0], bar: $bar[0] }
            : null;

        return $bar.children();
    }

    /**
     * getStoryProgressIndex
     * @description Get the current story index and total count from Instagram's progress bar.
     *
     * @param  {Object}  $header - Progress bar items returned by getStoryProgress
     * @return {?Object}
     */
    function getStoryProgressIndex($header) {
        let current = 0;
        let total = $header.length;

        if (total === 0) {
            return null;
        }

        $header.each(function (index) {
            if ($(this).children().length > 0) {
                current = index + 1;
            }
        });

        if (current === 0) {
            return null;
        }

        return { current, total };
    }

    /**
     * setStoryProgressIndexText
     * @description Render the current story index and total count.
     *
     * @param  {Object}  $element - Element to append the counter to
     * @param  {Object}  $header - Progress bar items returned by getStoryProgress
     * @param  {String}  className - Counter class name
     * @return {void}
     */
    function setStoryProgressIndexText($element, $header, className) {
        let progress = getStoryProgressIndex($header);

        if (progress == null) {
            // Don't tear the counter down reactively during transient header-detection
            // mid-transition — leave whatever's there untouched so it updates smoothly in-place.
            return;
        }

        if (progress.total < 2) {
            $element.find('.' + className).remove();
            return;
        }

        let $counter = $element.find('.' + className).first();
        let text = progress.current + '/' + progress.total;
        let title = _i18n('ITEM_POSITION')
            .replace('%CURRENT%', progress.current)
            .replace('%TOTAL%', progress.total);

        if ($counter.length === 0) {
            $counter = $('<div>').addClass(className);
            $element.append($counter);
        }

        if ($counter.text() !== text) {
            $counter.text(text);
        }

        if ($counter.attr('title') !== title) {
            $counter.attr('title', title);
        }

        if ($counter.attr('aria-label') !== title) {
            $counter.attr('aria-label', title);
        }
    }

    /**
     * setStoryProgressIndexByUsername
     * @description Render current story index and total count from a username.
     *
     * @param  {Object}  $element - Element to append the counter to
     * @param  {String}  username - Story owner's username
     * @param  {String}  className - Counter class name
     * @return {void}
     */
    function setStoryProgressIndexByUsername($element, username, className) {
        if ($element == null || $element.length === 0 || username == null) {
            return;
        }

        let $header = getStoryProgress(username);
        setStoryProgressIndexText($element, $header, className);
    }

    /**
     * getMediaIdOfStoryOrHighlightFromEmbeddedJSON
     * @description Reads the pk of the currently-viewed Story OR Highlight
     *              item straight out of Instagram's own server-rendered
     *              xdt_api__v1__feed__reels_media payload.
     *
     *              For Highlights, the embedded payload is accepted only
     *              when its highlight node id exactly matches the numeric
     *              highlight ID from the current /stories/highlights/<id>/ URL.
     *              This prevents a stale DOM payload from another highlight
     *              being used after client-side navigation.
     *
     *              For Stories, the existing reels_media[0].items shape
     *              remains supported.
     *
     * @param  {Number}  [itemIndex=0] - 0-based index of the Story/Highlight
     *                    item currently visible in the viewer (see
     *                    getCurrentStoryItemIndex()). Defaults to 0.
     * @param  {?String}  [expectedUsername=null] - Expected Story owner. On regular
     *                    Story pages, when omitted, it is derived from the current
     *                    /stories/<username>/... URL and must match the embedded
     *                    payload owner. Ignored for Highlights.
     * @return {?string}  pk of the embedded item, or null if absent/unparseable or
     *                    the Story owner does not match the current URL.
     */
    function getMediaIdOfStoryOrHighlightFromEmbeddedJSON(itemIndex = 0, expectedUsername = null) {
        const idx = Number.isInteger(itemIndex) && itemIndex >= 0 ? itemIndex : 0;
        const isHighlightPage = location.pathname.startsWith('/stories/highlights/');

        // For regular Stories, always derive the expected owner from the current
        // /stories/<username>/... URL when the caller did not provide one. This
        // prevents a stale embedded payload from another user's story tray from
        // being accepted merely because it contains a valid reels_media item.
        if (!isHighlightPage && !expectedUsername) {
            const pathParts = location.pathname.split('/').filter(Boolean);
            if (pathParts[0] === 'stories' && pathParts[1]) {
                expectedUsername = decodeURIComponent(pathParts[1]);
            }
        }
        const highlightId = isHighlightPage
            ? location.pathname.replace(/\/+$/, '').split('/').filter(Boolean).at(-1)
            : null;
        const expectedHighlightNodeId = /^\d+$/.test(highlightId || '')
            ? `highlight:${highlightId}`
            : null;

        function findKeyDeep(obj, key, depth = 12) {
            if (!obj || typeof obj !== 'object' || depth < 0) return undefined;
            if (Object.prototype.hasOwnProperty.call(obj, key)) return obj[key];

            for (const k in obj) {
                const val = obj[k];
                if (val && typeof val === 'object') {
                    const found = findKeyDeep(val, key, depth - 1);
                    if (found !== undefined) return found;
                }
            }

            return undefined;
        }

        /*
         * extractPkFromCompositeStoryId: some single-item Story payloads omit
         * "pk" entirely and only carry a composite "id" shaped like
         * "<pk>_<userId>" (e.g. "3980127151482536531_4032195876"). Returns
         * the numeric part before the first underscore, or null if the id
         * doesn't match that shape.
         */
        function extractPkFromCompositeStoryId(id) {
            if (typeof id !== 'string') return null;

            const underscorePos = id.indexOf('_');
            if (underscorePos === -1) return null;

            const candidate = id.slice(0, underscorePos);
            return /^\d+$/.test(candidate) ? candidate : null;
        }

        /*
         * getDirectItemPk: resolves an item's own "pk" (never item.user.pk).
         * Falls back to extractPkFromCompositeStoryId() whenever an item
         * has no "pk" of its own but does have a composite "id" — this
         * fallback only ever activates in the absence of a direct "pk", so
         * it applies the same way to both Stories and Highlights.
         */
        function getDirectItemPk(item) {
            if (!item || typeof item !== 'object') return null;
            if (Object.prototype.hasOwnProperty.call(item, 'pk')) return item.pk;

            return extractPkFromCompositeStoryId(item.id);
        }

        /*
         * countDirectItemPks: counts how many entries in the `items` array
         * resolve to a usable, item-level pk via getDirectItemPk() — i.e.
         * their OWN "pk" (deliberately ignoring anything nested deeper, like
         * item.user.pk), or the composite-id fallback above. Used to tell
         * whether the embedded payload actually reaches as far as the item
         * we need — IG's server-rendered payload is not guaranteed to
         * contain every item of a long Highlight/Story, so a raw
         * items.length check would still trust an array that looks
         * complete but silently stops short of the visible item.
         */
        function countDirectItemPks(items) {
            if (!Array.isArray(items)) return 0;
            return items.reduce((count, item) => (
                count + (getDirectItemPk(item) ? 1 : 0)
            ), 0);
        }

        /*
         * FIX (truncated data-sjs recovery): large Highlights (many items,
         * each with a huge video_dash_manifest) can get cut off mid-string
         * by IG's own rendering — the tag's real textContent.length ends up
         * shorter than its own data-content-len attribute says it should
         * be. JSON.parse() on such a tag always throws, even though the
         * item we actually need (index 0's pk) usually sits well BEFORE the
         * point of truncation. This does a narrow string-search recovery
         * for that one specific, common case — first item only, Highlight
         * pages only, since the node.id used to pick the right edge is also
         * near the front of the string. Anything else (itemIndex > 0, or a
         * truncated Story tag) safely returns null and falls through to
         * resolveMediaIdOfStoryOrHighlightByTimestamp() same as before.
         */
        function recoverFirstItemPkFromTruncatedHighlight(text, nodeIdMarker) {
            const nodePos = text.indexOf(nodeIdMarker);
            if (nodePos === -1) return null;

            const itemsMarker = '"items":[';
            const itemsPos = text.indexOf(itemsMarker, nodePos);
            if (itemsPos === -1) return null;

            const slice = text.slice(itemsPos + itemsMarker.length, itemsPos + itemsMarker.length + 200);
            const m = slice.match(/^\{"pk":"(\d+)"/);
            return m ? m[1] : null;
        }

        let result = null;

        $('script[type="application/json"][data-sjs]').each(function () {
            if (result) return;

            const text = $(this).text();
            if (!text.includes('xdt_api__v1__feed__reels_media')) return;

            try {
                const parsed = JSON.parse(text);
                const reelsMedia = findKeyDeep(parsed, isHighlightPage ? 'xdt_api__v1__feed__reels_media__connection' : 'xdt_api__v1__feed__reels_media')
                    || findKeyDeep(parsed, 'xdt_api__v1__feed__reels_media')
                    || findKeyDeep(parsed, 'xdt_api__v1__feed__reels_media__connection');
                if (!reelsMedia) return;

                let items = null;

                if (isHighlightPage) {
                    // A Highlight payload may remain in the DOM after SPA navigation.
                    // Accept it only when the embedded node belongs to the current URL.
                    if (!expectedHighlightNodeId) return;

                    const edges = reelsMedia?.edges;
                    const matchingEdge = Array.isArray(edges)
                        ? edges.find(edge => String(edge?.node?.id ?? '') === expectedHighlightNodeId)
                        : null;

                    if (!matchingEdge) {
                        logger('[getMediaIdOfStoryOrHighlightFromEmbeddedJSON]', 'stale/mismatched highlight node, expected:', expectedHighlightNodeId, 'edges:', edges?.map(e => e?.node?.id));
                        return;
                    }

                    items = matchingEdge.node?.items;
                }
                else {
                    items = reelsMedia?.reels_media?.[0]?.items;

                    const ownerUsername = reelsMedia?.reels_media?.[0]?.user?.username;
                    if (expectedUsername) {
                        if (!ownerUsername || ownerUsername.toLowerCase() !== expectedUsername.toLowerCase()) {
                            logger('[getMediaIdOfStoryOrHighlightFromEmbeddedJSON]', 'stale/mismatched story owner, expected:', expectedUsername, 'got:', ownerUsername ?? null);
                            return;
                        }
                    }
                }

                const pkCount = countDirectItemPks(items);

                if (idx >= pkCount) {
                    logger('[getMediaIdOfStoryOrHighlightFromEmbeddedJSON]', 'payload incomplete: only', pkCount, 'direct pk(s) present, requested index:', idx);
                    return;
                }

                const item = items[idx];
                const pk = getDirectItemPk(item);

                if (pk) result = String(pk);
            }
            catch (e) {
                const declaredLen = parseInt(this.getAttribute('data-content-len') || '', 10);
                const isTruncated = Number.isFinite(declaredLen) && text.length < declaredLen;

                logger('[getMediaIdOfStoryOrHighlightFromEmbeddedJSON]', isTruncated ? 'tag truncated:' : 'tag not parseable, len:', text.length, isTruncated ? `/ ${declaredLen}` : e.message);

                if (isTruncated && isHighlightPage && idx === 0 && expectedHighlightNodeId) {
                    const recoveredPk = recoverFirstItemPkFromTruncatedHighlight(text, `"id":"${expectedHighlightNodeId}"`);
                    if (recoveredPk) {
                        logger('[getMediaIdOfStoryOrHighlightFromEmbeddedJSON]', 'recovered pk from truncated tag:', recoveredPk);
                        result = recoveredPk;
                    }
                }
            }
        });

        if (result) {
            logger('[getMediaIdOfStoryOrHighlightFromEmbeddedJSON]', 'found:', result, 'at index:', idx);
        }

        return result;
    }

    /**
     * getCurrentStoryItemIndex
     * @description Resolves the 0-based index of the Story/Highlight item
     *              currently visible in the viewer, read from Instagram's
     *              own progress-bar segments — the same data
     *              IG_DWSTORY_POSITION (setStoryProgressIndexText/
     *              getStoryProgressIndex) uses to show "current/total".
     *              Used so getMediaIdOfStoryOrHighlightFromEmbeddedJSON()
     *              picks the item matching what's on screen instead of
     *              always assuming the first one in the embedded payload.
     *
     * @param  {String}  username - Story/Highlight owner's username
     * @return {?Number}          - 0-based index, or null if undetermined
     *                    (no progress bar found — caller should fall back
     *                    to index 0)
     */
    function getCurrentStoryItemIndex(username) {
        const $header = getStoryProgress(username);
        const progress = getStoryProgressIndex($header);

        return progress ? progress.current - 1 : null;
    }

    /**
     * getVisibleStoryTimestamp
     * @description Captures the currently visible Story/Highlight <time datetime>
     *              value before any asynchronous API request can change the DOM.
     *              The captured Unix timestamp is later passed to the media-id
     *              resolver so it does not re-read a potentially changed Story.
     *
     * @return {?Number} Unix timestamp in seconds, or null if unavailable/invalid
     */
    function getVisibleStoryTimestamp() {
        const $time = $(
            'body > div section:visible time[datetime]'
        ).filter(function () {
            const $this = $(this);
            return (
                $this.is(':visible') &&
                $this.closest('a[href^="/stories/highlights/"]').length === 0 &&
                $this.closest('[role="button"]').length === 0
            );
        }).first();

        if ($time.length === 0) return null;

        const visibleTs = Math.floor(new Date($time.attr('datetime')).getTime() / 1000);
        return Number.isFinite(visibleTs) && visibleTs !== 0
            ? visibleTs
            : null;
    }

    /**
     * resolveMediaIdOfStoryOrHighlightByTimestamp
     * @description Identifies the currently visible Story or Highlight item by
     *              comparing a timestamp captured from the viewer DOM before
     *              the API request with the timestamps in the fetched items.
     *              More reliable than index-based DOM mapping because it does
     *              not depend on CSS class names or progress-bar structure.
     *
     * @param  {Object}  mediaResponse - Full getStories() / getHighlightStories() response
     * @param  {?Number} visibleTs     - Timestamp captured before the API request
     * @return {?String}                - Best-matching item id, or null if undetermined
     */
    function resolveMediaIdOfStoryOrHighlightByTimestamp(mediaResponse, visibleTs) {
        const items =
            mediaResponse?.data?.xdt_api__v1__feed__reels_media__connection?.edges?.[0]?.node?.items ||
            mediaResponse?.data?.xdt_api__v1__feed__reels_media?.reels_media?.[0]?.items ||
            mediaResponse?.data?.reels_media?.[0]?.items;
        if (!items || items.length === 0) return null;
        if (!Number.isFinite(visibleTs) || visibleTs === 0) return null;

        let bestId = null;
        let minDiff = Infinity;

        items.forEach(item => {
            const diff = Math.abs((item.taken_at_timestamp || item.taken_at || 0) - visibleTs);
            if (diff < minDiff) {
                minDiff = diff;
                bestId = item.pk ?? item.id;
            }
        });

        logger('[resolveMediaIdOfStoryOrHighlightByTimestamp]', 'best match:', bestId, 'diff(s):', minDiff);
        return bestId;  // always return best match, better than any index heuristic
    }

    /**
     * getVisibleImageMediaId
     * @description DOM-derived last-resort candidate: extracts a mediaId
     *              from the ig_cache_key query param of the currently-visible
     *              <img> in the Story/Highlight viewer (same technique v4
     *              used). Works for the visible resource regardless of
     *              whether it turns out to be a photo or a video item —
     *              IG still renders a poster-like <img> either way — so it
     *              is used by both onStory() and onHighlightsStory(), which
     *              each handle photo AND video items in one function.
     *              Tried only when both the DOM JSON fast path
     *              (getMediaIdOfStoryOrHighlightFromEmbeddedJSON) and
     *              resolveMediaIdOfStoryOrHighlightByTimestamp() found
     *              nothing.
     *
     * @return {?String} mediaId decoded from the visible <img>, or null if none found
     */
    function getVisibleImageMediaId() {
        let domSrcset = $('body > div section:visible img[referrerpolicy][class], body > div section:visible img[crossorigin][class]:not([alt])').attr('srcset')?.split(',')[0]?.split(' ')[0];

        let domLink = (domSrcset)
            ? domSrcset
            : $('body > div section:visible img[referrerpolicy][class], body > div section:visible img[crossorigin][class]:not([alt])').filter(function () {
                const $this = $(this);
                return $this.parents('a').length === 0 && $this.width() === $this.parent().width();
            }).attr('src');

        if (!domLink) {
            // _aa63 mean stories picture in stories page (not avatar)
            let $domElement = $('body > div section:visible img._aa63');
            domLink = ($domElement.attr('srcset'))
                ? $domElement.attr('srcset')?.split(',')[0]?.split(' ')[0]
                : $domElement.attr('src');
        }

        return domLink ? getStoryId(domLink) : null;
    }

    /**
     * getVisibleVideoPosterMediaIds
     * @description DOM-derived last-resort candidate(s): the currently-visible
     *              <video>'s <video src="blob:..."> has no ig_cache_key of
     *              its own, but its `poster` attribute IS a real IG image
     *              URL that does carry one, decoded via mediaIdFromURL()
     *              (same technique v4 used, and the same one onReels() uses
     *              for Reel thumbnails). Shared between onStoryThumbnail()
     *              and onHighlightsStoryThumbnail(), which both target VIDEO
     *              items specifically. Tried only when both the DOM JSON
     *              fast path (getMediaIdOfStoryOrHighlightFromEmbeddedJSON)
     *              and resolveMediaIdOfStoryOrHighlightByTimestamp() found
     *              nothing.
     *
     * @return {String[]} deduplicated mediaIds, in DOM order, decoded from
     *                    every currently-visible <video>'s poster (may be empty)
     */
    function getVisibleVideoPosterMediaIds() {
        const posterMediaIds = [];
        const seenIds = new Set();

        $('body > div section:visible video').each(function () {
            const poster = this.getAttribute('poster') || this.poster;
            if (!poster) return;

            const domMediaId = mediaIdFromURL(poster);
            if (!domMediaId || seenIds.has(domMediaId)) return;

            seenIds.add(domMediaId);
            posterMediaIds.push(domMediaId);
        });

        return posterMediaIds;
    }

    /**
     * markContainerPositioned / restoreMarkedContainers
     * @description FIX (freeze when story buttons spawn): onStory()
     *              used to unconditionally force position:relative on Instagram's
     *              NATIVE container (needed to absolutely position our buttons
     *              inside it) without ever restoring it.
     *              This meant that on EVERY navigation between stories, at the
     *              exact moment Instagram was building/rendering the container
     *              (i.e. the exact window described as "when the buttons spawn"),
     *              we changed its stacking context live — creating a real risk of
     *              colliding with Instagram's own invisible click zones
     *              (prev/next) if the change happened while Instagram was still
     *              initializing that element.
     *
     *              markContainerPositioned() applies position:relative ONLY
     *              if the element does not already have a computed position other
     *              than static (so we do not perform a redundant mutation every
     *              time), and marks the element as "ours" with an attribute.
     *              restoreMarkedContainers() restores those elements to their
     *              initial state — called at every point where we remove the
     *              buttons (including navigation between stories and leaving
     *              the page).
     *
     * @param  {jQuery}  $el
     * @return {void}
     */
    function markContainerPositioned($el) {
        if (!$el || $el.length === 0) {
            return;
        }

        $el.each(function () {
            const $this = $(this);

            if ($this.attr('data-ihelper-owns-position') === '1') {
                return;
            }

            if ($this.css('position') === 'static') {
                $this.attr('data-ihelper-owns-position', '1');
                $this.css('position', 'relative');
            }
        });
    }

    function restoreMarkedContainers() {
        $('[data-ihelper-owns-position="1"]').each(function () {
            $(this).css('position', '').removeAttr('data-ihelper-owns-position');
        });
    }

    /**
     * getHighlightButtonContainer
     * @description Resolve the container element where onHighlightsStory(false)
     *              attaches the .IG_DWHISTORY button, using the same fallback chain
     *              onHighlightsStory() uses. Extracted for the same reason as
     *              getStoryButtonContainer() below: so the persistent watcher
     *              (startStoryObserver) and onHighlightsStory() can never
     *              disagree about where the button belongs.
     *
     *              Note: position:relative is applied only on the "single story
     *              layout mode" fallback branch, matching the original inline
     *              logic exactly (the section._ac0a branch and the div-layout-mode
     *              branch never had it applied either) — this is a preserved quirk
     *              of the original code, not a new behavior.
     *
     * @return {jQuery}  Empty jQuery object if no container is currently resolvable.
     */
    function getHighlightButtonContainer() {
        let $element = null;

        // Default detector (section layout mode)
        if ($('body > div section._ac0a').length > 0) {
            $element = $visibleSections().filter('._ac0a');
        }
        else {
            $element = $visibleSections().find('> div > div[style]:not([class])');
            markContainerPositioned($element);
        }

        // Detector for div layout mode
        if ($element.length === 0) {
            let $$element = $visibleSections()
                .filter((i, el) => el.matches('body > div div:not([hidden]) section'))
                .find('> div div[class][style] > div[style]:not([class])');
            let nowSize = 0;

            $$element.each(function () {
                const $this = $(this);
                const width = $this.width();

                if (width > nowSize) {
                    nowSize = width;
                    $element = $this.children('div').first();
                }
            });
        }

        if ($element != null && $element.length > 0) {
            const $nonPreview = $element.filter(function () {
                return $(this).children('a[role][href^="/stories/"]').length === 0;
            });
            const $pool = $nonPreview.length > 0 ? $nonPreview : $element;

            const $candidates = $pool.filter(function () {
                return this.getAttribute('style') !== 'top: 0px;';
            });
            const $finalPool = $candidates.length > 0 ? $candidates : $pool;

            const areas = $finalPool.get().map(el => {
                if (typeof el.getBoundingClientRect !== 'function') return 0;
                const r = el.getBoundingClientRect();
                const a = r.width * r.height;
                return Number.isFinite(a) ? a : 0;
            });
            const maxArea = Math.max(...areas);

            return $finalPool.filter(function (i) {
                return (maxArea - areas[i]) < 2000;
            }).first();
        }
        else {
            return $();
        }
    }

    /**
     * getStoryButtonContainer
     * @description Resolve the container element where onStory(false) attaches the
     *              .IG_DWSTORY button, using the same fallback chain onStory() uses.
     *              Extracted so the persistent watcher (startStoryObserver)
     *              can watch/verify the exact container, instead of the whole mount tree,
     *              and so onStory() and the watcher can never disagree about where the
     *              button belongs.
     *
     * @return {jQuery}  Empty jQuery object if no container is currently resolvable.
     */
    function getStoryButtonContainer() {
        let $element = null;

        // Default detector (section layout mode)
        if ($('body > div section._ac0a').length > 0) {
            $element = $visibleSections().filter('._ac0a');
        }
        // detector (single story layout mode)
        else {
            $element = $visibleSections().find('> div > div[style]:not([class])');
        }

        if ($element.length === 0) {
            $element = $('div[id^="mount"] section > div > a[href="/"]').parent().parent().parent().find('section').filter(':visible').find('> div > div[style]:not([class])');
        }

        if ($element.length === 0) {
            $element = $('div[id^="mount"] section > div > a[href="/"]').parent().parent().parent().find('section').filter(':visible').find('> div div[style]:not([class]) > div:not([data-visualcompletion="loading-state"])');
        }

        if ($element.length === 0) {
            $element = $('div[id^="mount"] section > div a[href="/"]').parents('section:visible').find('div[style]:not([class])');
        }

        // Detector for div layout mode
        if ($element.length === 0) {
            let $$element = $visibleSections()
                .filter((i, el) => el.matches('body > div div:not([hidden]) section'))
                .find('> div div[class][style] > div[style]:not([class])');
            let nowSize = 0;

            $$element.each(function () {
                const $this = $(this);
                const width = $this.width();

                if (width > nowSize) {
                    nowSize = width;
                    $element = $this.children('div').first();
                }
            });
        }

        if ($element != null && $element.length > 0) {
            const $nonPreview = $element.filter(function () {
                return $(this).children('a[role][href^="/stories/"]').length === 0;
            });
            const $pool = $nonPreview.length > 0 ? $nonPreview : $element;

            const $candidates = $pool.filter(function () {
                return this.getAttribute('style') !== 'top: 0px;';
            });
            const $finalPool = $candidates.length > 0 ? $candidates : $pool;

            const areas = $finalPool.get().map(el => {
                if (typeof el.getBoundingClientRect !== 'function') return 0;
                const r = el.getBoundingClientRect();
                const a = r.width * r.height;
                return Number.isFinite(a) ? a : 0;
            });
            const maxArea = Math.max(...areas);

            return $finalPool.filter(function (i) {
                return (maxArea - areas[i]) < 2000;
            }).first();
        }
        else {
            return $();
        }
    }

    /**
     * updateStoryThumbnailButton
     * @description Smoothly manages the presence of the story video thumbnail button.
     *              Keeps the button intact across video-to-video transitions to eliminate
     *              flicker, and fades it out smoothly when the active story is an image.
     *
     * @return {void}
     */
    function updateStoryThumbnailButton() {
        let $container = $('.IG_DWSTORY').parent();

        if ($container.length === 0) {
            $container = getStoryButtonContainer().first();
        }

        if ($container.length === 0) {
            return;
        }

        const $section = $container.closest('section:visible');
        const $scope = $section.length ? $section : $('body > div section:visible');

        // Treat presence of the volume slider or a visible video element as active video content
        const hasVideo = $scope.find('[role="slider"]').length > 0 || $scope.find('video').filter(function () {
            return $(this).is(':visible') && this.getClientRects().length > 0;
        }).length > 0;

        const $thumb = $('.IG_DWSTORY_THUMBNAIL');

        if (hasVideo) {
            if ($thumb.length === 0) {
                markContainerPositioned($container);

                $container.append(
                    `<div data-ih-locale-title="VIDEO_THUMBNAIL" title="${_i18n("VIDEO_THUMBNAIL")}" class="IG_DWSTORY_THUMBNAIL">${SVG.THUMBNAIL}</div>`
                );
            } else {
                $thumb.stop(true, true).show();
            }
        } else {
            // Active story is an image -> remove any stale thumbnail.
            $thumb.remove();
        }
    }

    /**
     * updateHighlightThumbnailButton
     * @description Smoothly manages the presence of the highlight video thumbnail button.
     *              Keeps the button intact across video-to-video transitions to eliminate
     *              flicker, and fades it out smoothly when the active highlight is an image.
     *
     * @return {void}
     */
    function updateHighlightThumbnailButton() {
        let $container = $('.IG_DWHISTORY').parent();

        if ($container.length === 0) {
            $container = getHighlightButtonContainer().first();
        }

        if ($container.length === 0) {
            return;
        }

        const $section = $container.closest('section:visible');
        const $scope = $section.length ? $section : $('body > div section:visible');

        // Treat presence of the volume slider or a visible video element as active video content
        const hasVideo = $scope.find('[role="slider"]').length > 0 || $scope.find('video').filter(function () {
            return $(this).is(':visible') && this.getClientRects().length > 0;
        }).length > 0;

        const $thumb = $('.IG_DWHISTORY_THUMBNAIL');

        if (hasVideo) {
            if ($thumb.length === 0) {
                markContainerPositioned($container);

                $container.append(
                    `<div data-ih-locale-title="VIDEO_THUMBNAIL" title="${_i18n("VIDEO_THUMBNAIL")}" class="IG_DWHISTORY_THUMBNAIL">${SVG.THUMBNAIL}</div>`
                );
            } else {
                $thumb.stop(true, true).show();
            }
        } else {
            // Active highlight is an image -> remove any stale thumbnail.
            $thumb.remove();
        }
    }

    /**
     * setDownloadProgress
     * @description Show and set download circle progress.
     *
     * @param  {Integer}  now
     * @param  {Integer}  total
     * @return {Void}
     */
    function setDownloadProgress(now, total) {
        // OPTIMIZATION: cache the circle wrapper lookup
        const $circle = $('.circle_wrapper');
        if ($circle.length) {
            $circle.find('span').text(`${now}/${total}`);

            if (now >= total) {
                $circle.fadeOut(250, function () {
                    $(this).remove();
                });
            }
        }
        else {
            $body.append(`<div class="circle_wrapper"><circle></circle><span>${now}/${total}</span></div>`);
        }
    }

    /**
     * saveFiles
     * @description Download the specified media URL to the computer.
     *
     * @param  {String}  downloadLink
     * @param  {Object}  metadata
     * @param  {String}  metadata.username
     * @param  {String}  metadata.sourceType
     * @param  {Integer}  metadata.timestamp
     * @param  {String}  metadata.filetype
     * @param  {String}  metadata.shortcode
     * @param  {Integer|null}  metadata.index
     * @param  {String|null}  metadata.uid
     * @param  {String|null}  metadata.mediaId
     * @return {Promise}
     */
    function saveFiles(downloadLink, metadata) {
        return new Promise(resolve => {
            setTimeout(() => {
                updateLoadingBar(true);

                // Only posts can fall back to a numeric Media ID here (postPath || code || mediaId);
                // turn it back into the real post shortcode. Stories/highlights have no shortcode
                // and pass their ID as metadata.mediaId instead.
                if (metadata?.shortcode?.match(/^\d+$/) != null) {
                    metadata.shortcode = idToShortcode(metadata.shortcode);
                }

                const { filetype, shortcode, sourceType } = metadata;
                // GM_download gives no blob before saving, so the image format comes from the URL.
                const downloadName = getSaveFileName(downloadLink, {
                    ...metadata,
                    filetype: resolveImageFiletype(filetype, { url: downloadLink })
                });

                // JPEG photos that need their EXIF rewritten must go through fetch()
                const needsExifRewrite =
                    USER_SETTING.MODIFY_RESOURCE_EXIF &&
                    filetype === 'jpg' &&
                    shortcode &&
                    sourceType === 'photo';

                // A forced .jpg goes through fetch() too, so triggerDownload() can relabel the blob
                const forcesJpg = USER_SETTING.FORCE_JPG_EXTENSION && filetype === 'jpg';

                if (USER_SETTING.USE_EXTERNAL_DOWNLOAD_MODE && !needsExifRewrite && !forcesJpg) {
                    GM_download({
                        url: downloadLink,
                        name: downloadName,
                        onload: () => {
                            updateLoadingBar(false);
                            resolve(true);
                        },
                        // eslint-disable-next-line no-unused-vars
                        onerror: (err) => {
                            updateLoadingBar(false);
                            resolve(true);
                        },
                    });
                }
                else {
                    fetch(downloadLink)
                        .then(res => res.blob())
                        .then(dwel => {
                            updateLoadingBar(false);
                            return createSaveFileElement(downloadLink, dwel, metadata);
                        })
                        .then(() => resolve(true))
                        .catch(err => {
                            updateLoadingBar(false);
                            console.error('saveFiles failed:', err);
                            resolve(false);
                        });
                }
            }, 50);
        });
    }

    /**
     * fetchArrayBuffer
     * @description Download URL as ArrayBuffer.
     *
     * @param {string} url
     * @return {Promise<ArrayBuffer>}
     */
    async function fetchArrayBuffer(url) {
        updateLoadingBar(true);
        try {
            const res = await fetch(url);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return await res.arrayBuffer();
        } finally {
            updateLoadingBar(false);
        }
    }

    /**
     * parseDashManifest
     * @description Parse an Instagram video_dash_manifest (MPD XML).
     *              Returns best video/audio representation URLs.
     *
     * @param  {string} mpdXml
     * @return {{ video: any|null, audio: any|null }}
     */
    function parseDashManifest(mpdXml) {
        try {
            if (!mpdXml || typeof mpdXml !== 'string') return { video: null, audio: null };

            const xml = new DOMParser().parseFromString(mpdXml, 'application/xml');
            if (xml.querySelector('parsererror')) return { video: null, audio: null };

            const reps = Array.from(xml.querySelectorAll('Representation'));
            const candidates = reps.map((rep) => {
                const base = rep.querySelector('BaseURL')?.textContent?.trim();
                if (!base) return null;

                const set = rep.closest('AdaptationSet');
                const mimeType = rep.getAttribute('mimeType') || set?.getAttribute('mimeType') || '';
                const contentType = set?.getAttribute('contentType') || '';
                const codecs = rep.getAttribute('codecs') || set?.getAttribute('codecs') || '';
                const bandwidth = parseInt(rep.getAttribute('bandwidth') || '0', 10) || 0;
                const width = parseInt(rep.getAttribute('width') || '0', 10) || 0;
                const height = parseInt(rep.getAttribute('height') || '0', 10) || 0;
                const id = rep.getAttribute('id') || '';

                return { id, url: base, mimeType, contentType, codecs, bandwidth, width, height };
            }).filter(Boolean);

            const isVideo = (c) => ((c.contentType || '').includes('video') || (c.mimeType || '').startsWith('video'));
            const isAudio = (c) => ((c.contentType || '').includes('audio') || (c.mimeType || '').startsWith('audio'));

            const bestVideo = candidates
                .filter(isVideo)
                .sort((a, b) => (b.height - a.height) || (b.bandwidth - a.bandwidth) || (b.width - a.width))[0] || null;

            const bestAudio = candidates
                .filter(isAudio)
                .sort((a, b) => (b.bandwidth - a.bandwidth))[0] || null;

            return { video: bestVideo, audio: bestAudio };
        } catch (e) {
            logger('[DASH]', 'parseDashManifest() error:', e);
            return { video: null, audio: null };
        }
    }

    /**
     * muxDashVideoAudioToMp4
     * @description Mux DASH video+audio into one MP4 using Mediabunny (demux + mux).
     *
     * @param {ArrayBuffer} videoBuf
     * @param {ArrayBuffer} audioBuf
     * @return {Promise<ArrayBuffer>}
     */
    async function muxDashVideoAudioToMp4(videoBuf, audioBuf) {
        const MB = Mediabunny;

        const videoInput = new MB.Input({
            formats: [MB.MP4],
            source: new MB.BufferSource(videoBuf),
        });
        const audioInput = new MB.Input({
            formats: [MB.MP4],
            source: new MB.BufferSource(audioBuf),
        });

        const vTrack = await videoInput.getPrimaryVideoTrack();
        if (!vTrack || !vTrack.codec) throw new Error('No video track found');

        const aTrack = await audioInput.getPrimaryAudioTrack();
        if (!aTrack || !aTrack.codec) throw new Error('No audio track found');

        const vSink = new MB.EncodedPacketSink(vTrack);
        const aSink = new MB.EncodedPacketSink(aTrack);

        const output = new MB.Output({
            format: new MB.Mp4OutputFormat({ fastStart: 'in-memory' }),
            target: new MB.BufferTarget(),
        });

        const vSource = new MB.EncodedVideoPacketSource(vTrack.codec);
        const aSource = new MB.EncodedAudioPacketSource(aTrack.codec);

        output.addVideoTrack(vSource, { rotation: vTrack.rotation || 0 });
        output.addAudioTrack(aSource);

        await output.start();

        const vDecoderConfig = await vTrack.getDecoderConfig();
        const aDecoderConfig = await aTrack.getDecoderConfig();

        const vMeta = vDecoderConfig ? { decoderConfig: vDecoderConfig } : undefined;
        const aMeta = aDecoderConfig ? { decoderConfig: aDecoderConfig } : undefined;

        const vIter = vSink.packets();
        const aIter = aSink.packets();

        let vNext = await vIter.next();
        let aNext = await aIter.next();
        let vSentMeta = false;
        let aSentMeta = false;

        while (!vNext.done || !aNext.done) {
            const takeVideo = (() => {
                if (vNext.done) return false;
                if (aNext.done) return true;
                return vNext.value.timestamp <= aNext.value.timestamp;
            })();

            if (takeVideo) {
                await vSource.add(vNext.value, vSentMeta ? undefined : vMeta);
                vSentMeta = true;
                vNext = await vIter.next();
            } else {
                await aSource.add(aNext.value, aSentMeta ? undefined : aMeta);
                aSentMeta = true;
                aNext = await aIter.next();
            }
        }

        await output.finalize();

        const outBuf = output.target.buffer;
        if (outBuf instanceof ArrayBuffer) return outBuf;
        if (outBuf && outBuf.buffer) {
            return outBuf.buffer.slice(outBuf.byteOffset, outBuf.byteOffset + outBuf.byteLength);
        }
        throw new Error('Unexpected output buffer type');
    }

    /**
     * downloadDashStreams
     * @description Download a DASH video track and, when there is one, its audio track,
     *              muxed into one MP4. Without an audio track the video track is saved
     *              as is; if muxing fails both tracks are saved separately.
     *
     * @param  {string}  videoUrl
     * @param  {string=} audioUrl
     * @param  {Object}  metadata - Same metadata as saveFiles(); filetype is set here.
     * @return {Promise<boolean>}
     */
    async function downloadDashStreams(videoUrl, audioUrl, metadata) {
        const videoMetadata = { ...metadata, filetype: 'mp4' };

        logger('[DASH]', 'downloadDashStreams()', {
            videoUrl: videoUrl,
            audioUrl: audioUrl || null,
            sourceType: metadata.sourceType,
            mediaId: metadata.mediaId
        });

        if (!audioUrl) {
            logger('[DASH]', 'Downloaded DASH video only (no audio rep / has_audio=false).');
            await saveFiles(videoUrl, videoMetadata);
            return true;
        }

        try {
            logger('[DASH]', 'Fetching DASH streams for mux...');
            const [vBuf, aBuf] = await Promise.all([
                fetchArrayBuffer(videoUrl),
                fetchArrayBuffer(audioUrl)
            ]);

            logger('[DASH]', 'Muxing DASH video+audio into one MP4 (mp4box main thread)...');
            const mergedBuf = await muxDashVideoAudioToMp4(vBuf, aBuf);
            const mergedBlob = new Blob([mergedBuf], { type: 'video/mp4' });

            await createSaveFileElement(videoUrl, mergedBlob, videoMetadata);
            logger('[DASH]', 'Merged MP4 download triggered.');
            return true;
        } catch (e) {
            logger('[DASH]', 'Mux failed -> fallback to separate downloads', e?.message || e);
            await saveFiles(videoUrl, videoMetadata);
            // Same base name as the video (extension aside) is intentional here,
            // consistent with how these two fallback downloads already shared a
            // base name under AUTO_RENAME before this setting existed.
            await saveFiles(audioUrl, { ...metadata, filetype: 'm4a' });
            return true;
        }
    }

    /**
     * getVideoPixelCount
     * @description Resolution of a video as its pixel count (width x height), so that
     *              portrait and landscape videos compare the same way.
     *
     * @param  {{ width?: number|string, height?: number|string }} video
     * @return {number} 0 when the size is unknown.
     */
    function getVideoPixelCount(video) {
        const width = parseInt(video?.width, 10) || 0;
        const height = parseInt(video?.height, 10) || 0;
        return width * height;
    }

    /**
     * selectBestVideoSource
     * @description Pick the highest-resolution video source of a media item, out of its
     *              progressive files (video_versions) and its DASH manifest
     *              (video_dash_manifest). When both have the same resolution, the DASH
     *              manifest wins. A source whose size is unknown counts as resolution 0.
     *
     * @param  {Array<{url: string, width?: number, height?: number}>=} videoVersions - video_versions
     * @param  {string=} videoDashManifest - video_dash_manifest (MPD XML)
     * @return {?{
     *     source: 'dash'|'progressive',
     *     videoUrl: string,
     *     audioUrl: ?string,
     *     width: number,
     *     height: number
     * }} null when neither source has a usable URL. audioUrl is only set for 'dash'
     *    (and only when the manifest has an audio track): a progressive file already
     *    carries its audio.
     */
    function selectBestVideoSource(videoVersions, videoDashManifest) {
        // Highest resolution among video_versions; on a tie keep the earlier entry,
        // since Instagram lists its preferred file first.
        let progressive = null;
        for (const version of (Array.isArray(videoVersions) ? videoVersions : [])) {
            if (!version?.url) continue;
            if (!progressive || getVideoPixelCount(version) > getVideoPixelCount(progressive)) {
                progressive = version;
            }
        }

        const dash = videoDashManifest ? parseDashManifest(videoDashManifest) : null;
        const dashVideo = dash?.video?.url ? dash.video : null;

        const progressivePixels = getVideoPixelCount(progressive);
        const dashPixels = getVideoPixelCount(dashVideo);

        logger('[DASH]', 'selectBestVideoSource()', {
            progressive: progressive ? { width: progressive.width, height: progressive.height } : null,
            dash: dashVideo ? { width: dashVideo.width, height: dashVideo.height, bandwidth: dashVideo.bandwidth, codecs: dashVideo.codecs } : null,
            dashAudio: dash?.audio ? { bandwidth: dash.audio.bandwidth, codecs: dash.audio.codecs } : null
        });

        if (dashVideo && (!progressive || dashPixels >= progressivePixels)) {
            return {
                source: 'dash',
                videoUrl: dashVideo.url,
                audioUrl: dash.audio?.url || null,
                width: dashVideo.width,
                height: dashVideo.height
            };
        }

        if (progressive) {
            return {
                source: 'progressive',
                videoUrl: progressive.url,
                audioUrl: null,
                width: parseInt(progressive.width, 10) || 0,
                height: parseInt(progressive.height, 10) || 0
            };
        }

        return null;
    }

    /**
     * registerVideoSource
     * @description Remember the video sources of a popup list item, keyed by the
     *              media-id of its <a> element, so that triggerLinkElement() and
     *              tryOpenRegisteredVideoInNewTab() can still prefer the DASH manifest
     *              when the item is downloaded or opened later.
     *              Only items that have a DASH manifest are kept.
     *
     * @param  {string|number} mediaId
     * @param  {Object}        mediaItem - Instagram media item.
     * @return {void}
     */
    function registerVideoSource(mediaId, mediaItem) {
        if (mediaId == null || !mediaItem?.video_dash_manifest) return;

        const key = String(mediaId);
        const sources = state.GL_videoSources;

        // Re-insert so that the entry counts as the newest one.
        sources.delete(key);
        sources.set(key, {
            video_versions: mediaItem.video_versions,
            video_dash_manifest: mediaItem.video_dash_manifest
        });

        while (sources.size > VIDEO_SOURCE_MAX_CACHE_ITEMS) {
            sources.delete(sources.keys().next().value);
        }
    }

    /**
     * tryOpenRegisteredVideoInNewTab
     * @description Open a popup list video (see registerVideoSource()) in a new tab
     *              through tryHandleDashFromMediaItem().
     *
     * @param  {string|number} mediaId    - media-id of the popup list <a> element.
     * @param  {string}        sourceType - data-name of that element (e.g. stories, highlights, video).
     * @return {Promise<boolean>} true if it was opened, false to let the caller open
     *                            its regular video URL.
     */
    async function tryOpenRegisteredVideoInNewTab(mediaId, sourceType) {
        const videoSource = mediaId != null ? state.GL_videoSources.get(String(mediaId)) : null;
        if (!videoSource) return false;

        return tryHandleDashFromMediaItem({
            mediaItem: videoSource,
            sourceType,
            mediaId: String(mediaId),
            isPreview: true
        });
    }

    /**
     * isDashManifestAllowedFor
     * @description Whether the DASH manifest rule applies to this kind of media:
     *              with DASH_MANIFEST_STORIES_AND_HIGHLIGHTS_ONLY on, only Stories and
     *              Highlights use it; otherwise every video does.
     *
     * @param  {string} sourceType - stories, highlights, reels, video, ...
     * @return {boolean}
     */
    function isDashManifestAllowedFor(sourceType) {
        if (!USER_SETTING.DASH_MANIFEST_STORIES_AND_HIGHLIGHTS_ONLY) return true;
        return sourceType === 'stories' || sourceType === 'highlights';
    }

    /**
     * tryHandleDashFromMediaItem
     * @description Download (or open) a video through selectBestVideoSource() when
     *              PREFER_DASH_MANIFEST is on and the item has a video_dash_manifest.
     *              Works for every kind of media item (posts, Reels, Stories, Highlights).
     *              The source with the higher resolution is used; on a tie, the DASH
     *              manifest. Opening in a new tab only goes through here when
     *              NEW_TAB_OPEN_HIGHEST_VIDEO is on as well. With
     *              DASH_MANIFEST_STORIES_AND_HIGHLIGHTS_ONLY on, both only apply to
     *              Stories and Highlights.
     *
     * @param   {Object}   args
     * @param   {Object}   args.mediaItem    - Instagram media item (needs video_dash_manifest).
     * @param   {string}   args.username
     * @param   {string}   args.sourceType   - Also decides DASH_MANIFEST_STORIES_AND_HIGHLIGHTS_ONLY.
     * @param   {number}   args.timestamp
     * @param   {string}   args.mediaId
     * @param   {boolean}  args.isPreview    - true = new tab; false = download.
     * @param   {string=}  args.shortcode    - Post/Reel shortcode, for the file name.
     * @param   {number=}  args.index
     * @param   {string=}  args.thumbnailURL - Defaults to the item's best image candidate.
     * @return  {Promise<boolean>} true if it was handled here, false to let the caller fall back.
     */
    async function tryHandleDashFromMediaItem({
        mediaItem,
        username,
        sourceType,
        timestamp,
        mediaId,
        isPreview,
        shortcode,
        index,
        thumbnailURL
    }) {
        try {
            if (!USER_SETTING.PREFER_DASH_MANIFEST) return false;
            if (isPreview && !USER_SETTING.NEW_TAB_OPEN_HIGHEST_VIDEO) return false;
            if (!isDashManifestAllowedFor(sourceType)) return false;

            if (!mediaItem?.video_dash_manifest) {
                logger('[DASH]', 'No video_dash_manifest available; falling back to the regular video file', { sourceType, mediaId });
                return false;
            }

            const best = selectBestVideoSource(mediaItem.video_versions, mediaItem.video_dash_manifest);
            if (!best) return false;

            logger('[DASH]', 'best source selected', {
                sourceType,
                mediaId,
                source: best.source,
                width: best.width,
                height: best.height,
                hasAudioTrack: !!best.audioUrl
            });

            if (isPreview) {
                // A DASH video track has no audio; a progressive file does.
                logger('[DASH]', `preview -> open ${best.source} video`);
                openNewTab(best.videoUrl);
                return true;
            }

            const metadata = {
                username,
                sourceType,
                timestamp,
                filetype: 'mp4',
                shortcode,
                mediaId,
                index,
                thumbnailURL: thumbnailURL || getBestCandidateUrl(mediaItem)
            };

            if (best.source === 'progressive') {
                logger('[DASH]', 'download mode -> progressive video (higher resolution than DASH)');
                await saveFiles(best.videoUrl, metadata);
                return true;
            }

            logger('[DASH]', 'download mode -> DASH');
            await downloadDashStreams(best.videoUrl, best.audioUrl, metadata);
            return true;
        } catch (e) {
            logger('[DASH]', 'tryHandleDashFromMediaItem failed -> fallback', e?.message || e);
            return false;
        }
    }

    /**
     * triggerDownload
     * @description Trigger download from Blob with filename.
     *
     * @param {Blob} blob
     * @param {string} filename
     */
    function triggerDownload(blob, filename) {
        return new Promise(resolve => {
            // Relabel the blob so the browser keeps the forced .jpg extension (bytes are unchanged)
            if (USER_SETTING.FORCE_JPG_EXTENSION && filename.endsWith('.jpg') && blob.type !== 'image/jpeg') {
                blob = new Blob([blob], { type: 'image/jpeg' });
            }

            const url = URL.createObjectURL(blob);

            if (USER_SETTING.USE_EXTERNAL_DOWNLOAD_MODE) {
                GM_download({
                    url: url,
                    name: filename,
                    onload: () => {
                        URL.revokeObjectURL(url);
                        resolve();
                    },
                    onerror: () => {
                        URL.revokeObjectURL(url);
                        resolve();
                    },
                });
            }
            else {
                const link = document.createElement("a");
                link.href = url;
                link.download = filename;
                link.rel = "noopener";
                link.style.display = "none";
                document.body.appendChild(link);
                link.click();
                setTimeout(() => {
                    // eslint-disable-next-line no-unused-vars
                    try { document.body.removeChild(link); } catch (e) { /* noop */ }
                    URL.revokeObjectURL(url);
                    resolve();
                }, 250);
            }
        });
    }

    /**
     * getSaveFileName
     * @description Get the file name for downloaded media according to the user settings and resource information.
     *
     * @param  {String}  downloadLink
     * @param  {Object}  metadata
     * @param  {String}  metadata.username
     * @param  {String}  metadata.sourceType
     * @param  {Integer}  metadata.timestamp
     * @param  {String}  metadata.filetype
     * @param  {String}  metadata.shortcode
     * @param  {Integer|null}  metadata.index
     * @param  {String|null}  metadata.uid
     * @return {String}  The generated filename
     */
    function getSaveFileName(downloadLink, metadata) {
        let { username, sourceType, timestamp, filetype, shortcode, index, uid, mediaId, thumbnailURL } = metadata;

        /*
         * MATCH_VIDEO_FILENAME_TO_THUMBNAIL: for video files (and the .m4a
         * fallback saved when DASH mux fails), derive the filename from the
         * video's own thumbnail URL instead of the rename template, taking
         * priority over AUTO_RENAME/RENAME_PUBLISH_DATE. ThumbnailURL is
         * whatever the caller resolved directly from the API response/DOM.
         * If it's missing for any reason, this falls through unchanged to
         * the normal naming logic below.
         */
        if (USER_SETTING.MATCH_VIDEO_FILENAME_TO_THUMBNAIL && (filetype === 'mp4' || filetype === 'm4a') && thumbnailURL) {
            const thumbnailName = new URL(thumbnailURL).pathname.split('/').at(-1).split('.').slice(0, -1).join('.');
            return username + '_' + thumbnailName + '.' + filetype;
        }

        timestamp = parseInt(timestamp.toString().padEnd(13, '0'));
        index = (index != null) ? index : 0;

        const date = new Date(timestamp);

        const original_name = new URL(downloadLink).pathname.split('/').at(-1).split('.').slice(0, -1).join('.');
        const year = date.getFullYear().toString();
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const day = date.getDate().toString().padStart(2, '0');
        const hour = date.getHours().toString().padStart(2, '0');
        const minute = date.getMinutes().toString().padStart(2, '0');
        const second = date.getSeconds().toString().padStart(2, '0');

        var filename = state.fileRenameFormat.replace(/%([^%]+)%/g, (match, content) => {
            return `%${content.toUpperCase()}%`;
        });

        var replacements = {
            '%USERNAME%': username,
            '%SOURCE_TYPE%': sourceType,
            '%SHORTCODE%': shortcode || '',
            '%YEAR%': year,
            '%2-YEAR%': year.substr(-2),
            '%MONTH%': month,
            '%DAY%': day,
            '%HOUR%': hour,
            '%MINUTE%': minute,
            '%SECOND%': second,
            '%ORIGINAL_NAME%': original_name,
            '%ORIGINAL_NAME_FIRST%': original_name.split('_').at(0),
            '%INDEX%': index.toString(),
            '%UID%': uid || '',
            '%MEDIA_ID%': resolveMediaId(mediaId, shortcode),
        };

        // eslint-disable-next-line no-useless-escape
        filename = filename.replace(/%[\w\-]+%/g, function (str) {
            if (replacements[str] == null) {
                return str;
            }

            return replacements[str];
        });

        const originally = username + '_' + original_name + '.' + filetype;
        const downloadName = USER_SETTING.AUTO_RENAME ? filename + '.' + filetype : originally;

        return downloadName;
    }

    /**
     * resolveImageFiletype
     * @description Callers request every image as 'jpg', but Instagram also serves WEBP and PNG.
     *              Returns the real image extension, taken from the downloaded blob's MIME type,
     *              then from the URL (data: MIME type or path extension). Non-image file types
     *              (mp4/m4a) and unknown formats are returned unchanged.
     *
     * @param  {String}  filetype - Requested file type.
     * @param  {Object}  source
     * @param  {String=}  source.mime - MIME type of the downloaded blob.
     * @param  {String=}  source.url - Download URL.
     * @return {String}
     */
    function resolveImageFiletype(filetype, { mime, url } = {}) {
        if (filetype !== 'jpg') return filetype;
        if (USER_SETTING.FORCE_JPG_EXTENSION) return 'jpg';

        /**
         * IMAGE_EXTENSIONS_BY_MIME / IMAGE_EXTENSIONS_BY_SUFFIX
         * @description Image formats Instagram may serve, mapped from MIME type / URL extension
         *              to the file extension used when saving.
         */
        const IMAGE_EXTENSIONS_BY_MIME = {
            'image/jpeg': 'jpg',
            'image/jpg': 'jpg',
            'image/webp': 'webp',
            'image/png': 'png',
            'image/gif': 'gif',
            'image/heic': 'heic',
            'image/avif': 'avif'
        };
        const IMAGE_EXTENSIONS_BY_SUFFIX = {
            'jpg': 'jpg',
            'jpeg': 'jpg',
            'webp': 'webp',
            'png': 'png',
            'gif': 'gif',
            'heic': 'heic',
            'avif': 'avif'
        };

        const fromMime = (type) => IMAGE_EXTENSIONS_BY_MIME[String(type || '').split(';')[0].trim().toLowerCase()];

        const fromUrl = (link) => {
            if (!link) return undefined;
            const dataMime = String(link).match(/^data:([^;,]+)/i)?.[1];
            if (dataMime) return fromMime(dataMime);

            try {
                const suffix = new URL(link, location.href).pathname.split('/').at(-1).split('.').at(-1).toLowerCase();
                return IMAGE_EXTENSIONS_BY_SUFFIX[suffix];
            }
            catch {
                return undefined;
            }
        };

        return fromMime(mime) ?? fromUrl(url) ?? filetype;
    }

    /**
     * resolveMediaId
     * @description Resolve the numeric media ID of a resource for the %MEDIA_ID% rename parameter.
     *              Uses the explicit media ID when given ("pk" or "pk_userId"). Otherwise it falls
     *              back to converting the post/reel shortcode back to its ID.
     *
     * @param  {String|Number|null}  mediaId
     * @param  {String|null}  shortcode
     * @return {String}
     */
    function resolveMediaId(mediaId, shortcode) {
        const fromId = (value) => String(value ?? '').trim().match(/^(\d+)(?:_\d+)?$/)?.[1] ?? null;

        return fromId(mediaId)
            ?? fromId(shortcode)
            ?? ((typeof shortcode === 'string' && shortcode) ? shortcodeToId(shortcode) : null)
            ?? '';
    }

    /**
     * createSaveFileElement
     * @description Download the specified media with link element.
     *
     * @param  {String}  downloadLink
     * @param  {Object}  object
     * @param  {Object}  metadata
     * @param  {String}  metadata.username
     * @param  {String}  metadata.sourceType
     * @param  {Integer}  metadata.timestamp
     * @param  {String}  metadata.filetype
     * @param  {String}  metadata.shortcode
     * @param  {Integer|null}  metadata.index
     * @param  {String|null}  metadata.uid
     * @return {void}
     */
    async function createSaveFileElement(downloadLink, object, metadata) {
        let { username, sourceType, filetype, shortcode } = metadata;

        if (metadata.uid == null) {
            username = metadata.username;
            if (!userIdCache.has(username)) {
                userIdCache.set(username, getUserId(username));
            }
            try {
                const userInfo = await userIdCache.get(username);
                metadata.uid = userInfo?.user?.id ?? null;
                // eslint-disable-next-line no-unused-vars
            } catch (err) {
                userIdCache.delete(username);
                metadata.uid = null;
            }
        }

        // Name the file after the real image format (WEBP/PNG/...), not the requested 'jpg'.
        // `filetype` itself stays unchanged so the EXIF check below still applies to WEBP.
        const downloadName = getSaveFileName(downloadLink, {
            ...metadata,
            filetype: resolveImageFiletype(filetype, { mime: object?.type, url: downloadLink })
        });

        if (
            USER_SETTING.MODIFY_RESOURCE_EXIF &&
            filetype === 'jpg' &&
            shortcode &&
            sourceType === 'photo' &&
            (object.type === 'image/jpeg' || object.type === 'image/webp')
        ) {
            try {
                const newBlob = await changeExifData(object, metadata);
                await triggerDownload(newBlob, downloadName);
            } catch (err) {
                console.error('Failed to strip EXIF and/or attach post URL to EXIF.', err);
                await triggerDownload(object, downloadName);
            }
            return;
        }
        else {
            await triggerDownload(object, downloadName);
        }
    }

    /**
     * changeExifData
     * @description Strips EXIF metadata and attaches post URLs to the EXIF of downloaded image resources.
     *
     * @param  {Object}  blob
     * @param  {Object}  metadata
     * @param  {String}  metadata.username
     * @param  {String}  metadata.sourceType
     * @param  {Integer}  metadata.timestamp
     * @param  {String}  metadata.filetype
     * @param  {String}  metadata.shortcode
     * @param  {Integer|null}  metadata.index
     * @param  {String}  metadata.uid
     * @return {Blob}
     */
    async function changeExifData(blob, metadata) {
        const concat = (...arr) => {
            const len = arr.reduce((s, a) => s + a.length, 0);
            const out = new Uint8Array(len);
            let p = 0;
            for (const a of arr) {
                out.set(a, p);
                p += a.length;
            }
            return out;
        };
        const u32le = v => {
            const b = new Uint8Array(4);
            new DataView(b.buffer).setUint32(0, v, true);
            return b;
        };
        const u16le = v => {
            const b = new Uint8Array(2);
            new DataView(b.buffer).setUint16(0, v, true);
            return b;
        };
        const enc = s => new TextEncoder().encode(s);
        const encUtf16le = s => {
            const out = new Uint8Array(s.length * 2);
            for (let i = 0; i < s.length; i++) {
                const code = s.charCodeAt(i);
                out[i * 2] = code & 0xFF;
                out[i * 2 + 1] = (code >> 8) & 0xFF;
            }
            return out;
        };
        const formatExifDate = ts => {
            let parsed = Number(ts);
            if (!Number.isFinite(parsed)) {
                parsed = Date.now();
            }
            if (parsed < 1e12) {
                parsed *= 1000;
            }

            const date = new Date(parsed);
            if (Number.isNaN(date.getTime())) {
                return '1970:01:01 00:00:00';
            }

            const y = String(date.getFullYear()).padStart(4, '0');
            const m = String(date.getMonth() + 1).padStart(2, '0');
            const d = String(date.getDate()).padStart(2, '0');
            const hh = String(date.getHours()).padStart(2, '0');
            const mm = String(date.getMinutes()).padStart(2, '0');
            const ss = String(date.getSeconds()).padStart(2, '0');
            return `${y}:${m}:${d} ${hh}:${mm}:${ss}`;
        };
        const makeIFDEntry = (tag, type, count, valueOrOffset) =>
            concat(u16le(tag), u16le(type), u32le(count), u32le(valueOrOffset));
        const fourCC = (dv, o) =>
            String.fromCharCode(dv.getUint8(o), dv.getUint8(o + 1), dv.getUint8(o + 2), dv.getUint8(o + 3));

        const head = new Uint8Array(await blob.slice(0, 12).arrayBuffer());
        const isJPEG = head[0] === 0xFF && head[1] === 0xD8;
        const isWEBP = head.length >= 12 &&
            String.fromCharCode(...head.subarray(0, 4)) === 'RIFF' &&
            String.fromCharCode(...head.subarray(8, 12)) === 'WEBP';
        if (!isJPEG && !isWEBP) throw new Error('Not a JPEG or WEBP');

        const exifDateString = `${formatExifDate(metadata.timestamp)}\0`;
        const username = `${(metadata.username || 'unknown').toString()}\0`;
        const url = `https://www.instagram.com/p/${metadata.shortcode}/?img_index=${metadata.index || 1}`;
        const commentUrl = `https://www.instagram.com/uid/${metadata.uid || 'unknown'}`;

        const dateBytes = enc(exifDateString);
        const artistBytes = enc(username);
        const keywordBytes = encUtf16le(`${url}\0`);
        const xpCommentBytes = encUtf16le(`${commentUrl}\0`);

        const exifPrefix = enc('Exif\0\0');
        const tiffHeader = Uint8Array.from([0x49, 0x49, 0x2A, 0x00, 0x08, 0x00, 0x00, 0x00]);

        const ifd0Count = 4;
        const exifIfdCount = 1;

        const ifd0Size = 2 + (ifd0Count * 12) + 4;
        const exifIfdOffset = 8 + ifd0Size;
        const exifIfdSize = 2 + (exifIfdCount * 12) + 4;
        const dataStartOffset = 8 + ifd0Size + exifIfdSize;

        const artistOffset = dataStartOffset;
        const keywordOffset = artistOffset + artistBytes.length;
        const xpCommentOffset = keywordOffset + keywordBytes.length;
        const dateOffset = xpCommentOffset + xpCommentBytes.length;

        const ifd0 = concat(
            u16le(ifd0Count),
            makeIFDEntry(0x013B, 2, artistBytes.length, artistOffset),                 // Artist
            makeIFDEntry(0x8769, 4, 1, exifIfdOffset),                                 // Exif Offset
            makeIFDEntry(0x9C9C, 1, xpCommentBytes.length, xpCommentOffset),           // XPComment
            makeIFDEntry(0x9C9E, 1, keywordBytes.length, keywordOffset),               // XPKeywords
            u32le(0)
        );

        const exifIfd = concat(
            u16le(exifIfdCount),
            makeIFDEntry(0x9003, 2, dateBytes.length, dateOffset),
            u32le(0)
        );

        const tiffBody = concat(tiffHeader, ifd0, exifIfd, artistBytes, keywordBytes, xpCommentBytes, dateBytes);

        if (isJPEG) {
            const ab = await blob.arrayBuffer();
            const dv = new DataView(ab);
            const app1Body = concat(exifPrefix, tiffBody);
            const app1Header = new Uint8Array(4);
            new DataView(app1Header.buffer).setUint16(0, 0xFFE1);
            new DataView(app1Header.buffer).setUint16(2, app1Body.length + 2);
            const newAPP1 = concat(app1Header, app1Body);

            const parts = [new Uint8Array(ab, 0, 2)];
            let off = 2,
                added = false;
            while (off < dv.byteLength) {
                const marker = dv.getUint16(off);
                if ((marker & 0xFF00) !== 0xFF00) break;
                if (marker === 0xFFDA) {
                    if (!added) parts.push(newAPP1);
                    parts.push(new Uint8Array(ab, off));
                    break;
                }
                const len = dv.getUint16(off + 2) + 2;
                if (marker === 0xFFE1) {
                    off += len;
                    continue;
                }
                parts.push(new Uint8Array(ab, off, len));
                off += len;
            }
            const total = parts.reduce((s, a) => s + a.length, 0);
            const out = new Uint8Array(total);
            let p = 0;
            parts.forEach(a => {
                out.set(a, p);
                p += a.length;
            });
            return new Blob([out], {
                type: 'image/jpeg'
            });
        }

        const ab = await blob.arrayBuffer();
        const dv = new DataView(ab);
        const chunks = [];
        let vp8xIdx = -1;
        let offset = 12;
        while (offset < dv.byteLength) {
            const cc = fourCC(dv, offset);
            const sz = dv.getUint32(offset + 4, true);
            const pad = sz & 1;
            const full = 8 + sz + pad;
            if (cc !== 'EXIF' && cc !== 'XMP ') {
                chunks.push(new Uint8Array(ab, offset, full));
                if (cc === 'VP8X') vp8xIdx = chunks.length - 1;
            }
            offset += full;
        }
        let exifChunk = concat(
            enc('EXIF'),
            u32le(exifPrefix.length + tiffBody.length),
            exifPrefix,
            tiffBody
        );
        if (exifChunk.length & 1) exifChunk = concat(exifChunk, Uint8Array.of(0));
        if (vp8xIdx !== -1) {
            const vp8x = new Uint8Array(chunks[vp8xIdx]);
            vp8x[8] |= 0x10;
            chunks[vp8xIdx] = vp8x;
            chunks.splice(vp8xIdx + 1, 0, exifChunk);
        } else {
            chunks.push(exifChunk);
        }
        const payload = chunks.reduce((s, c) => s + c.length, 0);
        const riffHeader = concat(enc('RIFF'), u32le(payload + 4), enc('WEBP'));
        const finalBuf = concat(riffHeader, ...chunks);
        return new Blob([finalBuf], {
            type: 'image/webp'
        });
    }

    /**
     * triggerLinkElement
     * @description Trigger the link element to start downloading or previewing the resource.
     *
     * @param  {Object}   element     - The element containing resource link metadata.
     * @param  {Boolean}  [isPreview] - True to preview in a new tab instead of downloading.
     * @return {void}
     */
    async function triggerLinkElement($element, isPreview = false) {
        try {
            const $el = $($element);

            let date = new Date().getTime();
            let timestamp = Math.floor(date / 1000);
            let username = $el.data('username') ? $el.data('username') : state.GL_username;
            let index = parseInt($el.attr('data-globalindex') || 0, 10) || 0;

            if (username == null) username = 'NONE';

            if (USER_SETTING.RENAME_PUBLISH_DATE && $el.attr('datetime')) {
                timestamp = parseInt($el.attr('datetime'), 10) || timestamp;
            }

            const mediaId = $el.attr('media-id') || $el.attr('data-media-id') || null;
            const sourceType = $el.data('name');
            const filetype = $el.data('type') || 'jpg';
            const shortcode = $el.data('path');
            const href = $el.data('href');
            // Every video entry in these popup/batch lists renders its own thumbnail
            // as the <img> inside the same <a> (see the .videoThumbnail button, which
            // already reads this exact same src to download it directly).
            const thumbnailURL = filetype === 'mp4' ? $el.find('img').first().attr('src') : undefined;

            const downloadOnly = !isPreview;

            if (!isPreview && index < 0) {
                alert(_i18n('NO_CHECK_RESOURCE'));
                return;
            }

            if (USER_SETTING.CAPTURE_IMAGE_VIA_MEDIA_CACHE) {
                const cached = getImageFromCache(mediaId);

                if (cached && filetype !== 'mp4') {
                    if (!downloadOnly && isPreview) {
                        openNewTab(cached);
                    } else {
                        await saveFiles(cached, {
                            username,
                            sourceType,
                            timestamp,
                            filetype: filetype || 'jpg',
                            shortcode,
                            index,
                            mediaId
                        });
                    }
                    return;
                }
            }

            if (filetype === 'mp4' && mediaId) {
                const videoSource = state.GL_videoSources.get(String(mediaId));
                if (videoSource) {
                    const handled = await tryHandleDashFromMediaItem({
                        mediaItem: videoSource,
                        username,
                        sourceType,
                        timestamp,
                        mediaId,
                        isPreview,
                        shortcode,
                        index,
                        thumbnailURL
                    });
                    if (handled) return;
                }
            }

            if (href) {
                if (!downloadOnly && isPreview) {
                    openNewTab(replaceSameOriginHost(href));
                } else {
                    await saveFiles(href, {
                        username,
                        sourceType,
                        timestamp,
                        filetype,
                        shortcode,
                        index,
                        mediaId,
                        thumbnailURL
                    });
                }
                return;
            }

            alert('triggerLinkElement(): Cannot find download URL.');
        } catch (err) {
            console.error('Occur error in triggerLinkElement:', err);
            logger('Occur error in triggerLinkElement:', err);
        }
    }

    /**
     * replaceSameOriginHost
     * @description Replace the host of the URL to bypass the same-origin policy for certain video resources that cannot be downloaded directly.
     *
     * @param  {string}  url
     * @return {string}
     */
    function replaceSameOriginHost(url) {
        // replace https://instagram.ftpe8-2.fna.fbcdn.net/ to https://scontent.cdninstagram.com/ becase of same origin policy (some video)
        var urlObj = new URL(url);
        urlObj.host = 'scontent.cdninstagram.com';

        return urlObj.href;
    }

    /**
     * checkingScriptUpdate
     * @description Check if there is a new version of the script and push notification.
     *
     * @param  {Integer}  interval
     * @return {void}
     */
    function checkingScriptUpdate(interval) {
        if (!USER_SETTING.CHECK_FOR_UPDATE) return;

        const check_timestamp = GM_getValue('G_CHECK_TIMESTAMP') ?? new Date().getTime();
        const now_time = new Date().getTime();

        if (now_time > (parseInt(check_timestamp) + (interval * 1000))) {
            GM_setValue('G_CHECK_TIMESTAMP', new Date().getTime());
            callNotification();
        }
    }

    /**
     * callNotification
     * @description Call desktop notification by browser.
     *
     * @return {void}
     */
    function callNotification() {
        const currentVersion = GM_info.script.version;
        const remoteScriptURL = 'https://raw.githubusercontent.com/SN-Koarashi/ig-helper/refs/heads/master/main.js';

        GM_xmlhttpRequest({
            method: "GET",
            url: remoteScriptURL,
            onload: function (response) {
                const remoteScript = response.responseText;
                const match = remoteScript.match(/\/\/\s+@version\s+([0-9.\-a-zA-Z]+)/i);

                if (match && match[1]) {
                    const remoteVersion = match[1];
                    logger('Current version: ', currentVersion, '|', 'Remote version: ', remoteVersion);

                    if (remoteVersion !== currentVersion) {
                        GM_notification({
                            text: _i18n("NOTICE_UPDATE_CONTENT"),
                            title: _i18n("NOTICE_UPDATE_TITLE"),
                            tag: 'ig_helper_notice',
                            highlight: true,
                            timeout: 5000,
                            zombieTimeout: 5000,
                            image: "https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=http://www.instagram.com&size=64",
                            onclick: (event) => {
                                event?.preventDefault();
                                var w = GM_openInTab(GM_info.script.downloadURL);
                                setTimeout(() => {
                                    w.close();
                                }, 250);
                            }
                        });
                    } else {
                        logger('there is no new update');
                    }
                } else {
                    console.error('Could not find version in the remote script.');
                }
            }
        });
    }

    /**
     * openNewTab
     * @description Open URL in new tab.
     *
     * @param  {String}  link
     * @return {void}
     */
    function openNewTab(link) {
        var a = document.createElement('a');
        a.href = link;
        a.target = '_blank';

        document.body.appendChild(a);
        a.click();
        a.remove();

        setTimeout(() => { updateLoadingBar(false); }, 125);
    }

    /**
     * reloadScript
     * @description Reset all injected UI and state, then re-run the route handler
     *              (replaces the old "re-register main timer" behavior).
     *
     * @return {void}
     */
    function reloadScript() {
        clearInterval(state.GL_repeat);
        clearInterval(state.GL_dialogTimer);
        clearInterval(state.GL_profileTimer);
        clearInterval(state.GL_reelsTimer);
        cleanupPostObservers();

        // OPTIMIZATION: use cached $body and combine .off() calls
        $body.off('.igHelperPost');
        state.bodyEventsRegistered = false;

        removeImageViewer();

        $('.button_wrapper').remove();
        $('.IG_DWPROFILE, .IG_DWPROFILE, .IG_DWSTORY, .IG_DWSTORY_ALL, .IG_DWSTORY_THUMBNAIL, .IG_DWSTORY_TAGGED_PROFILES, .IG_DWSTORY_POSITION, .IG_DWNEWTAB, .IG_DWHISTORY, .IG_DWHISTORY_ALL, .IG_DWHINEWTAB, .IG_DWHISTORY_THUMBNAIL, .IG_DWHISTORY_POSITION, .IG_REELS, .IG_REELS_NEWTAB, .IG_REELS_THUMBNAIL').remove();
        restoreMarkedContainers();
        $('[data-snig]').removeAttr('data-snig');

        state.pageLoaded = false;
        state.firstStarted = false;
        state.currentURL = location.href;
        stopAllObservers();

        // Re-register delegated click handlers
        registerPostClickHandlers();

        // Re-run the route handler (also reconnects the right observer)
        scheduleRouteCheck();

        logger('script reload completed');
    }

    /**
     * sanitizeForLog
     * @description Convert DOM nodes and jQuery objects into short strings, so the
     *              in-memory log never keeps detached DOM trees alive.
     *
     * @param  {*}  item
     * @return {*}
     */
    function sanitizeForLog(item) {
        if (item == null) return item;
        if (item instanceof jQuery) {
            const el = item[0];
            return `[jQuery: ${el ? el.tagName + (el.id ? '#' + el.id : '') + (el.className ? '.' + String(el.className).trim().split(/\s+/).slice(0, 3).join('.') : '') : 'empty'}]`;
        }
        if (item instanceof Element) {
            return `[Element: ${item.tagName}${item.id ? '#' + item.id : ''}${item.className ? '.' + String(item.className).trim().split(/\s+/).slice(0, 3).join('.') : ''}]`;
        }
        return item;
    }

    /**
     * logger
     * @description Event record.
     *
     * @return {void}
     */
    function logger(...messages) {
        var dd = new Date();
        // Sanitize once and reuse it for console.log() too: the browser console keeps
        // its arguments alive even with DevTools closed, so raw jQuery/DOM arguments
        // would retain detached Instagram trees (e.g. feed posts that were unmounted).
        const content = messages.map(sanitizeForLog);

        state.GL_logger.push({
            time: dd.getTime(),
            content
        });

        if (state.GL_logger.length > 200) {
            state.GL_logger.splice(0, state.GL_logger.length - 200);
        }

        console.log(`[${dd.toISOString()}]`, ...content);
    }

    /**
     * initSettings
     * @description Initialize preferences.
     *
     * @return {void}
     */
    function initSettings() {
        for (const [legacyName, currentName] of Object.entries(LEGACY_SETTING_MIGRATIONS)) {
            const legacyValue = GM_getValue(legacyName);
            if (GM_getValue(currentName) == null && typeof legacyValue === 'boolean') {
                GM_setValue(currentName, legacyValue);
            }
        }

        for (let name in USER_SETTING) {
            if (GM_getValue(name) != null && typeof GM_getValue(name) === 'boolean') {
                USER_SETTING[name] = GM_getValue(name);

                if (name === "MODIFY_VIDEO_VOLUME" && GM_getValue(name) !== true) {
                    state.videoVolume = 1;
                }
            }
        }
    }


    /**
     * toggleVolumeSilder
     * @description Toggle display of custom volume slider.
     *
     * @param  {object}  $videos
     * @param  {object}  $buttonParent
     * @param  {string}  loggerType
     * @param  {string}  customClass
     * @return {void}
     */
    function toggleVolumeSilder($videos, $buttonParent, loggerType, customClass = "") {
        // Set initial volume listener only once per video
        $videos.each(function () {
            const $this = $(this);
            $this.one('play playing', function () {
                if (!$this.data('volume-slider')) {
                    $this.data('volume-slider', true);
                    this.volume = state.videoVolume;
                    //logger(`(${loggerType})`, 'video volume changed #volume-slider');
                }
            });
        });

        if ($buttonParent.find('div.volume_slider').length > 0) {
            return;
        }

        const $newSlider = $('<div class="volume_slider ' + customClass + '" />');
        $buttonParent.append($newSlider);

        $newSlider.append('<div><input type="range" max="1" min="0" step="0.05" value="' + state.videoVolume + '" /></div>');
        const $sliderInput = $newSlider.find('input');

        const syncSliderUI = (val) => {
            const percent = (val * 100) + '%';
            $sliderInput.val(val);
            $sliderInput.attr('style', '--ig-track-progress: ' + percent);
        };

        const applyVolumeToVideos = (val) => {
            state.videoVolume = val;
            GM_setValue('G_VIDEO_VOLUME', val);

            $videos.each(function () {
                //logger(`(${loggerType})`, 'video volume changed #slider');
                this.volume = val;
            });
        };

        syncSliderUI(state.videoVolume);

        $sliderInput.on('input', function () {
            const val = parseFloat(this.value);
            syncSliderUI(val);
            applyVolumeToVideos(val);
        });

        $sliderInput.on('mouseenter', function () {
            syncSliderUI(state.videoVolume);
        });

        $newSlider.on('click', function (e) {
            e.stopPropagation();
            e.preventDefault();
        });
    }

    /**
     * triggerReactClickHandler
     * @description Trigger the React synthetic onClick handler bound to the given DOM
     *              node. Locates the internal __reactProps* or __reactEventHandlers*
     *              key React attaches to each fiber-linked node and calls onClick with
     *              a minimal synthetic event.
     *
     * @param  {HTMLElement}  el
     * @return {void}
     */
    function triggerReactClickHandler(el) {
        const reactKey = Object.keys(el).find(k => k.startsWith('__reactProps') || k.startsWith('__reactEventHandlers'));
        const props = el[reactKey];

        if (props && typeof props.onClick === 'function') {
            const mockEvent = {
                target: el,
                currentTarget: el,
                preventDefault: () => { },
                stopPropagation: () => { },
                nativeEvent: new MouseEvent('click')
            };

            props.onClick(mockEvent);
        } else {
            logger('No React click handler found for the element:', el);
        }
    };

    function getCookie(name) {
        const m = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
        return m ? decodeURIComponent(m[1]) : null;
    }

    // /**
    //  * getPointerElement
    //  * @description Get the element at the pointer position and check if it is the target element or if it is covered by another element.
    //  *
    //  * @param {JQuery<HTMLElement>} $target
    //  * @param {number} clientX
    //  * @param {number} clientY
    //  */
    // export function getPointerElement($target, clientX, clientY) {
    //     let element = $target.get(0);
    //     const rect = element.getBoundingClientRect();

    //     const viewportWidth = window.innerWidth;
    //     const viewportHeight = window.innerHeight;

    //     const visibleX = Math.max(rect.left, 0) + (Math.min(rect.right, viewportWidth) - Math.max(rect.left, 0)) / 2;
    //     const visibleY = Math.max(rect.top, 0) + (Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0)) / 2;

    //     if (visibleX < 0 || visibleX > viewportWidth || visibleY < 0 || visibleY > viewportHeight) {
    //         if (clientX == null || clientY == null) {
    //             return { self: false, topElement: null, target: $target, error: 'out_of_viewport', rect };
    //         }
    //     }

    //     const topElement = document.elementFromPoint(clientX || visibleX, clientY || visibleY);

    //     if ($(topElement).height() > document.body.clientHeight) {
    //         return { self: false, topElement: null, target: $target, error: 'oversize_element', rect };
    //     }

    //     if ($(topElement).width() < 100 || $(topElement).height() < 100) {
    //         return { self: false, topElement: null, target: $target, error: 'small_element', rect };
    //     }

    //     if (topElement && topElement !== element && !element.contains(topElement)) {
    //         if ($(topElement).find($target).length > 0) {
    //             // return { self: false, topElement, target: $target };
    //             return { self: false, topElement: null, target: $target, error: 'covered_by_element', rect };
    //         }

    //         if ($(topElement).width() != $target.width() || $(topElement).height() != $target.height()) {
    //             return { self: false, topElement: null, target: $target, error: 'different_dimensions', rect };
    //         }


    //         // return { self: false, topElement: null, target: $target, error: 'none_of_element', rect };
    //         return { self: false, topElement, target: $target };
    //     } else {
    //         return { self: true, topElement, target: $target };
    //     }
    // }

    /**
     * getPopupVideoLinks
     * @description Returns the video resource links in the popup dialog, i.e. the
     *              links that have a video thumbnail button next to them.
     *
     * @param {string|JQuery} [root='.IG_POPUP_DIG'] - Selector or jQuery object for the popup root.
     * @return {JQuery}
     */
    function getPopupVideoLinks(root = '.IG_POPUP_DIG') {
        const $root = (typeof root === 'string') ? $(root) : root;
        return $root.find('.IG_POPUP_DIG_BODY a[data-needed="direct"]').filter(function () {
            return $(this).siblings('.videoThumbnail').length > 0;
        });
    }

    /**
     * updatePopupSelectionSummary
     * @description Updates selection summary text and dynamically manages the
     *              enabled/disabled states of the batch download buttons in the popup dialog.
     *
     * @param {string|JQuery} [root='.IG_POPUP_DIG'] - Selector or jQuery object for the popup root.
     * @return {void}
     */
    function updatePopupSelectionSummary(root = '.IG_POPUP_DIG') {
        const $root = (typeof root === 'string') ? $(root) : root;
        if (!$root || $root.length === 0) return;

        const $items = $root.find('.IG_POPUP_DIG_BODY .inner_box');
        const total = $items.length;
        const selected = $items.filter(':checked').length;
        const isLoading = $root.find('#_SNLOAD').length > 0;

        $root.find('#batch_download_direct').prop('disabled', isLoading || total === 0);
        $root.find('#batch_download_selected').prop('disabled', isLoading || selected === 0);

        const videoTotal = getPopupVideoLinks($root).length;
        $root.find('#batch_download_thumbnail')
            .toggle(videoTotal > 0)
            .prop('disabled', isLoading || videoTotal === 0);

        const $titleCheckbox = $root.find('.IG_POPUP_DIG_TITLE .checkbox');
        const $countSpan = $titleCheckbox.find('.item-count');
        if ($titleCheckbox.length === 0 || $countSpan.length === 0) return;

        $titleCheckbox.find('input').prop('checked', total > 0 && selected === total);

        const formatCount = (count, singularKey, pluralKey) => {
            const key = count === 1 ? singularKey : pluralKey;
            const template = _i18n(key);
            return (typeof template === 'string')
                ? template.replace('%COUNT%', count)
                : String(count);
        };

        const totalLabel = formatCount(total, 'ITEM_COUNT_SINGULAR', 'ITEM_COUNT_PLURAL');
        const selectedLabel = formatCount(selected, 'SELECTED_COUNT_SINGULAR', 'SELECTED_COUNT_PLURAL');

        $countSpan.text(` (${selectedLabel} / ${totalLabel})`);
    }

    /**
     * getPageKey
     * @description Page identity: pathname + query, without the carousel's img_index.
     *
     * @param  {String}  [href=location.href]
     * @return {String}
     */
    function getPageKey(href = location.href) {
        const url = new URL(href, location.origin);
        url.searchParams.delete('img_index');
        return url.pathname + url.search;
    }

    /**
     * IG_createDM
     * @description A dialog showing a list of all media files in the post.
     *
     * @param  {Boolean}  hasHidden
     * @param  {Boolean}  hasCheckbox
     * @return {void}
     */
    function IG_createDM(hasHidden, hasCheckbox) {
        let isHidden = (hasHidden) ? "hidden" : "";
        $body.append('<div class="IG_POPUP_DIG ' + isHidden + '"><div class="IG_POPUP_DIG_BG"></div><div class="IG_POPUP_DIG_MAIN"><div class="IG_POPUP_DIG_TITLE"></div><div class="IG_POPUP_DIG_BODY"></div></div></div>');
        // OPTIMIZATION: cache popup title element used 3+ times in this function
        const $title = $('.IG_POPUP_DIG .IG_POPUP_DIG_MAIN .IG_POPUP_DIG_TITLE');
        $title.append(`<div style="position:relative;min-height:36px;text-align:center;margin-bottom: 7px;"><div style="position:absolute;left:0px;line-height: 18px;"><kbd>${getPlatformModifierKey()}</kbd>+<kbd>Q</kbd> [<span data-ih-locale="CLOSE">${_i18n("CLOSE")}</span>]</div><div style="line-height: 18px;">IG Helper v${GM_info.script.version}</div><div id="post_info" style="line-height: 14px;font-size:14px;">Post ID: <span id="article-id"></span></div><div class="IG_POPUP_DIG_BTN">${SVG.CLOSE}</div></div>`);

        if (hasCheckbox) {
            $title.append(`<div style="text-align: center;" id="button_group"></div>`);
            const $btnGroup = $title.find('> div#button_group');
            $btnGroup.append(`<button id="batch_download_selected" disabled data-ih-locale="BATCH_DOWNLOAD_SELECTED">${_i18n('BATCH_DOWNLOAD_SELECTED')}</button>`);
            $btnGroup.append(`<button id="batch_download_direct" disabled data-ih-locale="BATCH_DOWNLOAD_DIRECT">${_i18n('BATCH_DOWNLOAD_DIRECT')}</button>`);
            $btnGroup.append(`<button id="batch_download_thumbnail" disabled style="display: none;" data-ih-locale="BATCH_DOWNLOAD_THUMBNAIL">${_i18n('BATCH_DOWNLOAD_THUMBNAIL')}</button>`);
            $title.append(`<label class="checkbox"><input value="yes" type="checkbox" /><span data-ih-locale="ALL_CHECK">${_i18n('ALL_CHECK')}</span><span class="item-count"></span></label>`);
        }
    }

    /**
     * IG_setDM
     * @description Set a dialog status.
     *
     * @param  {Boolean}  hasHidden
     * @return {void}
     */
    function IG_setDM(hasHidden) {
        const $popup = $('.IG_POPUP_DIG');
        if ($popup.length) {
            if (hasHidden) {
                $popup.addClass("hidden");
            }
            else {
                $popup.removeClass("hidden");
            }
        }
    }


    /**
     * registerMenuCommand
     * @description Register script menu command.
     *
     * @return {void}
     */
    function registerMenuCommand() {
        for (let id of state.registerMenuIds) {
            logger('GM_unregisterMenuCommand', id);
            GM_unregisterMenuCommand(id);
        }

        state.registerMenuIds.push(GM_registerMenuCommand(_i18n('SETTING'), () => {
            showSetting();
        }, {
            accessKey: "w"
        }));

        state.registerMenuIds.push(GM_registerMenuCommand(_i18n('HOTKEY_KEY_SETTINGS_KEY'), () => {
            showHotkeySetting();
        }, {
            accessKey: "q"
        }));

        state.registerMenuIds.push(GM_registerMenuCommand(_i18n('DONATE'), () => {
            GM_openInTab("https://ko-fi.com/snkoarashi", { active: true });
        }, {
            accessKey: "d"
        }));

        state.registerMenuIds.push(GM_registerMenuCommand(_i18n('DEBUG'), () => {
            showDebugDOM();
        }, {
            accessKey: "z"
        }));

        state.registerMenuIds.push(GM_registerMenuCommand(_i18n('FEEDBACK'), () => {
            showFeedbackDOM();
        }, {
            accessKey: "f"
        }));

        state.registerMenuIds.push(GM_registerMenuCommand(_i18n('CHECK_FOR_UPDATE'), () => {
            callNotification();
        }, {
            accessKey: "c"
        }));

        state.registerMenuIds.push(GM_registerMenuCommand(_i18n('RELOAD_SCRIPT'), () => {
            reloadScript();
        }, {
            accessKey: "r"
        }));
    }

    function showHotkeySetting() {
        $('.IG_POPUP_DIG').remove();
        IG_createDM();

        $('.IG_POPUP_DIG #post_info').text('Hotkey Settings');

        const $popupBody = $('.IG_POPUP_DIG .IG_POPUP_DIG_BODY');

        const hotkeyOptions = [
            { value: '87', label: 'Alt+W' },
            { value: '90', label: 'Alt+Z' },
            { value: '88', label: 'Alt+X' },
            { value: '68', label: 'Alt+D' },
            { value: '75', label: 'Alt+K' },
            { value: '67', label: 'Alt+C' },
            { value: '83', label: 'Alt+S' },
            { value: '82', label: 'Alt+R' },
            { value: '192', label: 'Alt+~' },
            { value: '49', label: 'Alt+1' },
            { value: '50', label: 'Alt+2' },
            { value: '51', label: 'Alt+3' },
            { value: '52', label: 'Alt+4' },
            { value: '53', label: 'Alt+5' }
        ];

        const hotkeyConfigs = [
            { name: 'HOTKEY_SETTINGS', key: 'HOTKEY_SETTINGS_KEY', stateKey: 'settingsHotkeyKeyCode', storageKey: 'G_HOTKEY_SETTINGS_KEYCODE', defaultKeyCode: 87 },
            { name: 'HOTKEY_KEY_SETTINGS', key: 'HOTKEY_KEY_SETTINGS_KEY', stateKey: 'keySettingsHotkeyKeyCode', storageKey: 'G_HOTKEY_KEY_SETTINGS_KEYCODE', defaultKeyCode: 67 },
            { name: 'HOTKEY_DEBUG', key: 'HOTKEY_DEBUG_KEY', stateKey: 'debugHotkeyKeyCode', storageKey: 'G_HOTKEY_DEBUG_KEYCODE', defaultKeyCode: 90 },
            { name: 'HOTKEY_DOWNLOAD_STORY', key: 'HOTKEY_DOWNLOAD_STORY_KEY', stateKey: 'downloadStoryHotkeyKeyCode', storageKey: 'G_HOTKEY_DOWNLOAD_STORY_KEYCODE', defaultKeyCode: 83 },
            { name: 'HOTKEY_RELOAD_SCRIPT', key: 'HOTKEY_RELOAD_SCRIPT_KEY', stateKey: 'reloadScriptHotkeyKeyCode', storageKey: 'G_HOTKEY_RELOAD_SCRIPT_KEYCODE', defaultKeyCode: 82 },
        ];

        function checkHotkeyConflict(keyCode, excludeStateKey) {
            for (const config of hotkeyConfigs) {
                if (config.stateKey !== excludeStateKey && state[config.stateKey] === keyCode) {
                    return true;
                }
            }
            return false;
        }

        function createHotkeySetting(name, key, stateKey, storageKey, defaultKeyCode) {
            const currentKeyCode = state[stateKey];
            const $container = $(`
                <label class="globalSettings hotkey-setting-item" data-hotkey="${name}" style="position: relative;display: flex; align-items: center; padding-right: 5px;">
                    <span>${_i18n(key)}</span>
                    <div class="hotkey-select-wrapper" style="display: flex; align-items: center; gap: 8px; justify-content: flex-end; flex: 1;">
                        <select class="hotkey-preset" data-storage="${storageKey}" data-state="${stateKey}" data-default="${defaultKeyCode}">
                            ${hotkeyOptions.filter(o => o.value != defaultKeyCode.toString()).map(o => `<option value="${o.value}" ${o.value == currentKeyCode ? 'selected' : ''}>${o.label}</option>`).join('')}
                            <option value="${defaultKeyCode}" ${currentKeyCode == defaultKeyCode ? 'selected' : ''}>Alt+${String.fromCharCode(defaultKeyCode)}</option>
                        </select>
                        <button class="hotkey-reset" title="${_i18n('HOTKEY_RESET')}">${_i18n('HOTKEY_RESET')}</button>
                    </div>
                    <div class="hotkey-conflict-warning" style="pointer-events: none; position: absolute; bottom: -10px; display: none; font-size: 11px; color: #e74c3c;">▲ ${_i18n('HOTKEY_CONFLICT_WARNING')}</div>
                </label>
            `);

            $container.find('.hotkey-reset').on('click', function () {
                const $preset = $container.find('.hotkey-preset');
                const defaultCode = parseInt($preset.data('default'));
                const stateKeyName = $preset.data('state');
                const storage = $preset.data('storage');

                state[stateKeyName] = defaultCode;
                GM_setValue(storage, defaultCode);
                $preset.val(defaultCode);
                $container.find('.hotkey-conflict-warning').hide();
            });

            $container.find('.hotkey-preset').on('change', function () {
                const $this = $(this);
                const val = $this.val();
                const storage = $this.data('storage');
                const stateKeyName = $this.data('state');
                const defaultCode = parseInt($this.data('default'));
                const keyCode = parseInt(val);

                if (checkHotkeyConflict(keyCode, stateKeyName)) {
                    state[stateKeyName] = defaultCode;
                    GM_setValue(storage, defaultCode);
                    $this.val(defaultCode);
                    $container.find('.hotkey-conflict-warning').show().delay(2000).fadeOut(500);
                } else {
                    state[stateKeyName] = keyCode;
                    GM_setValue(storage, keyCode);
                    $container.find('.hotkey-conflict-warning').hide();
                }
            });

            return $container;
        }

        $popupBody.append('<span style="display: block; margin-bottom: 15px;" class="hotkey-settings-container"></span>');
        const $container = $popupBody.find('.hotkey-settings-container');

        hotkeyConfigs.forEach((config) => {
            $container.append(
                createHotkeySetting(config.name, config.key, config.stateKey, config.storageKey, config.defaultKeyCode)
            );
        });
    }

    /**
     * showSetting
     * @description Show script settings window.
     *
     * @return {void}
     */
    function showSetting() {
        $('.IG_POPUP_DIG').remove();
        IG_createDM();

        $('.IG_POPUP_DIG #post_info').text('Preference Settings');
        $('.IG_POPUP_DIG .IG_POPUP_DIG_TITLE > div')
            .append(`
                <select id="langSelect"></select>
                <div style="font-size: 12px;">
                    Some texts are machine-translated and may be inaccurate; translation contributions are welcome on GitHub.
                </div>
            `);

        // OPTIMIZATION: cache the lang select once
        const $langSelect = $('#langSelect');
        for (const o in locale_manifest) {
            $langSelect.append(
                `<option value="${o}" ${(state.lang === o) ? 'selected' : ''}>${locale_manifest[o]}</option>`
            );
        }

        const $popupBody = $('.IG_POPUP_DIG .IG_POPUP_DIG_BODY');

        for (const name in USER_SETTING) {
            $popupBody.append(`
                <label class="globalSettings"
                       title="${_i18n(name + '_INTRO')}"
                       data-ih-locale-title="${name + '_INTRO'}">

                    <span data-ih-locale="${name}">${_i18n(name)}</span>
                    <input id="${name}" value="box" type="checkbox"
                           ${USER_SETTING[name] === true ? 'checked' : ''}>
                    <div class="chbtn"><div class="rounds"></div></div>
                </label>`
            );

            if (name === 'MODIFY_VIDEO_VOLUME') {
                $popupBody.find(`input[id="${name}"]`).parent('label').on('contextmenu', function (e) {
                    e.preventDefault();
                    const $this = $(this);
                    if (!$this.find('#tempWrapper').length) {
                        $this.append('<div id="tempWrapper"></div>')
                            .children('#tempWrapper')
                            .append(`<input value="${state.videoVolume}" type="range" min="0" max="1" step="0.05" />`)
                            .append(`<input value="${state.videoVolume}" step="0.05" type="number" />`)
                            .append(`<div class="IG_POPUP_DIG_BTN">${SVG.CLOSE}</div>`);
                    }
                });
            }

            if (name === 'AUTO_RENAME') {
                $popupBody.find(`input[id="${name}"]`).parent('label').on('contextmenu', function (e) {
                    e.preventDefault();
                    showRenameFormatEditor();
                });
            }
        }

        $('.IG_POPUP_DIG .IG_POPUP_DIG_BODY input#CHECK_FOR_UPDATE').closest('label').prependTo('.IG_POPUP_DIG .IG_POPUP_DIG_BODY');

        arrangeSettingHierarchy();
    }

    /**
     * arrangeSettingHierarchy
     * @description Arrange specific settings under the corresponding setting.
     *
     * @return {void}
     */
    function arrangeSettingHierarchy() {
        Object.entries(PARENT_CHILD_MAPPING).forEach(([parent, children]) => {

            let $prev = $(`.IG_POPUP_DIG .IG_POPUP_DIG_BODY input#${parent}`).closest('label');

            children.forEach(child => {
                const $childLbl = $(`.IG_POPUP_DIG .IG_POPUP_DIG_BODY input#${child}`).closest('label').detach();
                $childLbl.addClass("child");
                $prev.after($childLbl);
                $prev = $childLbl;
            });
        });
    }

    /**
     * showDebugDOM
     * @description Show full DOM tree.
     *
     * @return {void}
     */
    function showDebugDOM() {
        $('.IG_POPUP_DIG').remove();
        IG_createDM();
        $('.IG_POPUP_DIG #post_info').text('IG Debug DOM Tree');

        // OPTIMIZATION: cache popup body
        const $popupBody = $('.IG_POPUP_DIG .IG_POPUP_DIG_BODY');
        $popupBody.append(`<textarea style="font-family: monospace;width:100%;box-sizing: border-box;height:300px;background: transparent;" readonly></textarea>`);
        $popupBody.append(`<span style="display:block;text-align:center;">`);
        const $span = $popupBody.find('span').last();
        $span.append(`<button style="margin: 3px;" class="IG_DISPLAY_DOM_TREE"><a>${_i18n('SHOW_DOM_TREE')}</a></button>`);
        $span.append(`<button style="margin: 3px;" class="IG_SELECT_DOM_TREE"><a>${_i18n('SELECT_AND_COPY')}</a></button>`);
        $span.append(`<button style="margin: 3px;" class="IG_DOWNLOAD_DOM_TREE"><a>${_i18n('DOWNLOAD_DOM_TREE')}</a></button><br/>`);
        $span.append(`<button style="margin: 3px;" class="IG_REPORT_GITHUB"><a href="https://github.com/SN-Koarashi/ig-helper/issues" target="_blank">${_i18n('REPORT_GITHUB')}</a></button>`);
        $span.append(`<button style="margin: 3px;" class="IG_REPORT_DISCORD"><a href="https://discord.gg/q3KT4hdq8x" target="_blank">${_i18n('REPORT_DISCORD')}</a></button>`);
    }

    /**
     * showFeedbackDOM
     * @description Show feedback options.
     *
     * @return {void}
     */
    function showFeedbackDOM() {
        $('.IG_POPUP_DIG').remove();
        IG_createDM();
        $('.IG_POPUP_DIG #post_info').text('Feedback Options');

        const $popupBody = $('.IG_POPUP_DIG .IG_POPUP_DIG_BODY');
        $popupBody.append(`<span style="display:block;text-align:center;">`);
        const $span = $popupBody.find('span').last();
        $span.append(`<button style="margin: 3px;" class="IG_REPORT_FORK"><a href="https://greasyfork.org/en/scripts/404535-ig-helper/feedback" target="_blank">${_i18n('REPORT_FORK')}</a></button>`);
        $span.append(`<button style="margin: 3px;" class="IG_REPORT_GITHUB"><a href="https://github.com/SN-Koarashi/ig-helper/issues" target="_blank">${_i18n('REPORT_GITHUB')}</a></button>`);
        $span.append(`<button style="margin: 3px;" class="IG_REPORT_DISCORD"><a href="https://discord.gg/q3KT4hdq8x" target="_blank">${_i18n('REPORT_DISCORD')}</a></button>`);
    }

    /**
     * RENAME_FORMAT_KEYS
     * @description Parameters supported by getSaveFileName().
     *              Keep this list in sync with the replacements map in getSaveFileName().
     */
    const RENAME_FORMAT_KEYS = [
        'USERNAME',
        'SOURCE_TYPE',
        'SHORTCODE',
        'YEAR',
        '2-YEAR',
        'MONTH',
        'DAY',
        'HOUR',
        'MINUTE',
        'SECOND',
        'ORIGINAL_NAME',
        'ORIGINAL_NAME_FIRST',
        'INDEX',
        'UID',
        'MEDIA_ID'
    ];

    /**
     * RENAME_FORMAT_SEPARATORS
     * @description Literal text chips offered in the rename format editor.
     */
    const RENAME_FORMAT_SEPARATORS = ['-', '_', '.', ' ', '(', ')', '[', ']'];

    /**
     * parseRenameFormat
     * @description Split a rename format string into a list of param / text tokens.
     *              Unknown %PLACEHOLDER% values are kept as literal text, matching the
     *              behavior of getSaveFileName().
     *
     * @param  {String}  format
     * @return {Array<{type: String, key?: String, value?: String}>}
     */
    function parseRenameFormat(format) {
        const tokens = [];
        const regex = /%([\w-]+)%/g;
        let lastIndex = 0;
        let match;

        const pushText = (text) => {
            if (!text) return;
            const prev = tokens.at(-1);
            if (prev && prev.type === 'text') {
                prev.value += text;
            }
            else {
                tokens.push({ type: 'text', value: text });
            }
        };

        while ((match = regex.exec(format || '')) !== null) {
            const key = match[1].toUpperCase();
            pushText(format.slice(lastIndex, match.index));

            if (RENAME_FORMAT_KEYS.includes(key)) {
                tokens.push({ type: 'param', key });
            }
            else {
                pushText(match[0]);
            }

            lastIndex = regex.lastIndex;
        }

        pushText((format || '').slice(lastIndex));
        return tokens;
    }

    /**
     * serializeRenameFormat
     * @description Convert a token list back into a rename format string.
     *
     * @param  {Array}  tokens
     * @return {String}
     */
    function serializeRenameFormat(tokens) {
        return tokens.map((token) => (token.type === 'param') ? `%${token.key}%` : token.value).join('');
    }

    /**
     * getRenameFormatDescriptions
     * @description Read the localized description of every parameter from AUTO_RENAME_INTRO
     *              (lines formatted as "%KEY% - description"), so no extra translation is needed.
     *
     * @return {Object<String, String>}
     */
    function getRenameFormatDescriptions() {
        const result = {};
        const intro = _i18n('AUTO_RENAME_INTRO') || '';

        intro.split('\n').forEach((line) => {
            const match = line.trim().match(/^%([\w-]+)%\s*[-–—:：]\s*(.+)$/);
            if (match) {
                result[match[1].toUpperCase()] = match[2].trim();
            }
        });

        return result;
    }

    /**
     * getRenameFormatSamples
     * @description Sample values used for the chip hints and the live preview.
     *
     * @return {Object<String, String>}
     */
    function getRenameFormatSamples() {
        const date = new Date();
        const pad = (n) => n.toString().padStart(2, '0');
        const originalName = '321565527_679025940443063_4318007696887450953_n';

        return {
            'USERNAME': 'instagram',
            'SOURCE_TYPE': 'photo',
            'SHORTCODE': 'C1a2B3c4D5e',
            'YEAR': date.getFullYear().toString(),
            '2-YEAR': date.getFullYear().toString().slice(-2),
            'MONTH': pad(date.getMonth() + 1),
            'DAY': pad(date.getDate()),
            'HOUR': pad(date.getHours()),
            'MINUTE': pad(date.getMinutes()),
            'SECOND': pad(date.getSeconds()),
            'ORIGINAL_NAME': originalName,
            'ORIGINAL_NAME_FIRST': originalName.split('_').at(0),
            'INDEX': '0',
            'UID': '25025320',
            'MEDIA_ID': '3456789012345678901'
        };
    }

    /**
     * showRenameFormatEditor
     * @description Show a modal that lets the user build the AUTO_RENAME file name format
     *              by dragging parameter chips into a format builder.
     *
     * @return {void}
     */
    function showRenameFormatEditor() {
        $('.IG_RENAME_DIG').remove();
        $(document).off('.IG_RENAME_DIG');

        const descriptions = getRenameFormatDescriptions();
        const samples = getRenameFormatSamples();
        const invalidChars = /[\\/:*?"<>|]/g;

        let tokens = parseRenameFormat(state.fileRenameFormat);
        let dragPayload = null;
        let dropIndex = null;

        const $dialog = $(`
            <div class="IG_RENAME_DIG">
                <div class="IG_RENAME_DIG_BG"></div>
                <div class="IG_RENAME_DIG_MAIN" role="dialog" aria-modal="true">
                    <div class="IG_RENAME_DIG_HEAD">
                        <div class="ih-rf-title"></div>
                        <div class="IG_RENAME_DIG_CLOSE" role="button"></div>
                    </div>

                    <div class="ih-rf-section" data-key="RENAME_FORMAT_BUILDER"></div>
                    <div class="ih-rf-builder">
                        <span class="ih-rf-empty"></span>
                        <span class="ih-rf-caret"></span>
                    </div>

                    <div class="ih-rf-palettes">
                        <div class="ih-rf-section" data-key="RENAME_FORMAT_PARAMS"></div>
                        <div class="ih-rf-palette ih-rf-palette-params"></div>

                        <div class="ih-rf-section" data-key="RENAME_FORMAT_SEPARATORS"></div>
                        <div class="ih-rf-palette ih-rf-palette-text"></div>
                    </div>

                    <div class="ih-rf-section" data-key="RENAME_FORMAT_PREVIEW"></div>
                    <div class="ih-rf-preview"></div>

                    <details class="ih-rf-advanced">
                        <summary></summary>
                        <input type="text" class="ih-rf-raw" spellcheck="false" autocomplete="off" />
                    </details>

                    <div class="ih-rf-actions">
                        <button type="button" class="ih-rf-btn ih-rf-reset"></button>
                        <button type="button" class="ih-rf-btn ih-rf-cancel"></button>
                        <button type="button" class="ih-rf-btn is-primary ih-rf-save"></button>
                    </div>
                </div>
            </div>
        `);

        // Static texts
        $dialog.find('.ih-rf-title').text(_i18n('RENAME_FORMAT_TITLE'));
        $dialog.find('.IG_RENAME_DIG_CLOSE').html(SVG.CLOSE).attr('title', _i18n('CLOSE')).attr('aria-label', _i18n('CLOSE'));
        $dialog.find('.ih-rf-section').each(function () {
            $(this).text(_i18n($(this).data('key')));
        });
        $dialog.find('.ih-rf-empty').text(_i18n('RENAME_FORMAT_EMPTY'));
        $dialog.find('.ih-rf-advanced > summary').text(_i18n('RENAME_FORMAT_RAW'));
        $dialog.find('.ih-rf-reset').text(_i18n('RENAME_FORMAT_RESET'));
        $dialog.find('.ih-rf-cancel').text(_i18n('RENAME_FORMAT_CANCEL'));
        $dialog.find('.ih-rf-save').text(_i18n('RENAME_FORMAT_SAVE'));

        const $builder = $dialog.find('.ih-rf-builder');
        const $caret = $builder.find('.ih-rf-caret');
        const $raw = $dialog.find('.ih-rf-raw');
        const $preview = $dialog.find('.ih-rf-preview');
        const $save = $dialog.find('.ih-rf-save');

        // Palette: parameters
        const $paramPalette = $dialog.find('.ih-rf-palette-params');
        RENAME_FORMAT_KEYS.forEach((key) => {
            $paramPalette.append(
                $('<span class="ih-rf-chip is-param" draggable="true"></span>')
                    .attr('data-key', key)
                    .attr('title', descriptions[key] || key)
                    .append($('<span class="ih-rf-label"></span>').text(key))
                    .append($('<span class="ih-rf-sample"></span>').text(samples[key]))
            );
        });

        // Palette: separators & custom text
        const $textPalette = $dialog.find('.ih-rf-palette-text');
        RENAME_FORMAT_SEPARATORS.forEach((text) => {
            $textPalette.append(
                $('<span class="ih-rf-chip is-text" draggable="true"></span>')
                    .attr('data-text', text)
                    .append($('<span class="ih-rf-label"></span>').text(visualizeText(text)))
            );
        });
        $textPalette.append(
            $('<span class="ih-rf-chip is-text is-custom" draggable="true"></span>')
                .attr('data-custom', 'true')
                .append($('<span class="ih-rf-label"></span>').text('＋ ' + _i18n('RENAME_FORMAT_CUSTOM_TEXT')))
        );

        $body.append($dialog);
        refresh();

        /* ---------- rendering ---------- */

        function visualizeText(text) {
            return text.replace(/ /g, '␣');
        }

        function createTokenChip(token, index) {
            const $chip = $('<span class="ih-rf-token" draggable="true"></span>').attr('data-index', index);

            if (token.type === 'param') {
                $chip.addClass('is-param')
                    .attr('title', descriptions[token.key] || token.key)
                    .append($('<span class="ih-rf-label"></span>').text(token.key));
            }
            else {
                $chip.addClass('is-text')
                    .attr('title', _i18n('RENAME_FORMAT_EDIT_TEXT'))
                    .append($('<span class="ih-rf-label"></span>').text(visualizeText(token.value)));
            }

            $chip.append(
                $('<button type="button" class="ih-rf-remove">×</button>')
                    .attr('title', _i18n('RENAME_FORMAT_REMOVE'))
                    .attr('aria-label', _i18n('RENAME_FORMAT_REMOVE'))
            );

            return $chip;
        }

        function renderPreview() {
            $preview.empty();
            tokens.forEach((token) => {
                if (token.type === 'param') {
                    $preview.append($('<span class="is-param"></span>').text(samples[token.key]));
                }
                else {
                    $preview.append(document.createTextNode(token.value));
                }
            });
            $preview.append($('<span class="ih-rf-ext"></span>').text('.jpg'));
        }

        function refresh(options = {}) {
            $builder.children('.ih-rf-token').remove();
            tokens.forEach((token, index) => {
                createTokenChip(token, index).insertBefore($caret);
            });
            $builder.toggleClass('is-empty', tokens.length === 0);

            if (!options.fromRaw) {
                $raw.val(serializeRenameFormat(tokens));
            }

            renderPreview();
            $save.prop('disabled', tokens.length === 0);
        }

        /* ---------- token operations ---------- */

        function insertToken(token, index) {
            tokens.splice(index, 0, { ...token });
            refresh();
        }

        function moveToken(from, to) {
            if (to === from || to === from + 1) return;
            const [token] = tokens.splice(from, 1);
            tokens.splice((from < to) ? to - 1 : to, 0, token);
            refresh();
        }

        function removeToken(index) {
            tokens.splice(index, 1);
            refresh();
        }

        function getPaletteToken($chip) {
            if ($chip.attr('data-key')) {
                return { type: 'param', key: $chip.attr('data-key') };
            }
            if ($chip.attr('data-custom')) {
                return { type: 'text', value: '', custom: true };
            }
            return { type: 'text', value: $chip.attr('data-text') };
        }

        function addFromPalette(token, index) {
            const isCustom = token.custom === true;
            delete token.custom;
            insertToken(token, index);
            if (isCustom) {
                startTextEdit(index);
            }
        }

        function startTextEdit(index) {
            const token = tokens[index];
            if (!token || token.type !== 'text') return;

            const $chip = $builder.children(`.ih-rf-token[data-index="${index}"]`);
            const $input = $('<input type="text" class="ih-rf-text-input" spellcheck="false" />')
                .val(token.value)
                .attr('size', Math.max(token.value.length, 3));

            $chip.attr('draggable', 'false').addClass('is-editing').find('.ih-rf-label').replaceWith($input);
            $input.trigger('focus').trigger('select');

            let finished = false;
            const commit = (cancel) => {
                if (finished) return;
                finished = true;

                if (!cancel) {
                    token.value = $input.val().replace(invalidChars, '');
                }
                if (!token.value) {
                    tokens.splice(tokens.indexOf(token), 1);
                }
                refresh();
            };

            $input.on('input', function () {
                $input.attr('size', Math.max($input.val().length, 3));
            });
            $input.on('keydown', function (e) {
                e.stopPropagation();
                if (e.key === 'Enter') {
                    e.preventDefault();
                    commit(false);
                }
                else if (e.key === 'Escape') {
                    e.preventDefault();
                    commit(true);
                }
            });
            $input.on('blur', () => commit(false));
        }

        /* ---------- drag & drop ---------- */

        function getInsertIndex(clientX, clientY) {
            const chips = $builder.children('.ih-rf-token').toArray();
            for (let i = 0; i < chips.length; i++) {
                const rect = chips[i].getBoundingClientRect();
                if (clientY < rect.top) return i;
                if (clientY <= rect.bottom && clientX < rect.left + rect.width / 2) return i;
            }
            return chips.length;
        }

        function showCaret(index) {
            const chips = $builder.children('.ih-rf-token').toArray();
            const base = $builder[0].getBoundingClientRect();
            let left = 10, top = 9, height = 28;

            if (chips.length > 0) {
                const isEnd = index >= chips.length;
                const rect = chips[isEnd ? chips.length - 1 : index].getBoundingClientRect();
                left = (isEnd ? rect.right + 2 : rect.left - 4) - base.left;
                top = rect.top - base.top;
                height = rect.height;
            }

            $caret.css({ left: left + 'px', top: top + 'px', height: height + 'px' }).addClass('is-visible');
        }

        function endDrag() {
            dragPayload = null;
            dropIndex = null;
            $caret.removeClass('is-visible');
            $builder.removeClass('is-over');
            $dialog.find('.is-dragging, .will-remove').removeClass('is-dragging will-remove');
        }

        $dialog.on('dragstart', '.ih-rf-palette .ih-rf-chip', function (e) {
            const token = getPaletteToken($(this));
            dragPayload = { source: 'palette', token };

            const dt = e.originalEvent.dataTransfer;
            dt.effectAllowed = 'copy';
            dt.setData('text/plain', serializeRenameFormat([token]));
        });

        $builder.on('dragstart', '.ih-rf-token', function (e) {
            const $chip = $(this);
            if ($chip.hasClass('is-editing')) {
                e.preventDefault();
                return;
            }

            dragPayload = { source: 'builder', index: parseInt($chip.attr('data-index'), 10) };
            $chip.addClass('is-dragging');

            const dt = e.originalEvent.dataTransfer;
            dt.effectAllowed = 'move';
            dt.setData('text/plain', serializeRenameFormat([tokens[dragPayload.index]]));
        });

        $dialog.on('dragover', function (e) {
            if (!dragPayload) return;

            const dt = e.originalEvent.dataTransfer;
            const inBuilder = $(e.target).closest('.ih-rf-builder').length > 0;

            if (inBuilder) {
                e.preventDefault();
                dt.dropEffect = (dragPayload.source === 'palette') ? 'copy' : 'move';
                dropIndex = getInsertIndex(e.originalEvent.clientX, e.originalEvent.clientY);
                showCaret(dropIndex);
                $builder.addClass('is-over');
                $builder.find('.will-remove').removeClass('will-remove');
            }
            else {
                dropIndex = null;
                $caret.removeClass('is-visible');
                $builder.removeClass('is-over');

                // Dragging a token out of the builder removes it on drop.
                if (dragPayload.source === 'builder') {
                    e.preventDefault();
                    dt.dropEffect = 'move';
                    $builder.find('.is-dragging').addClass('will-remove');
                }
            }
        });

        $dialog.on('drop', function (e) {
            if (!dragPayload) return;
            e.preventDefault();

            const payload = dragPayload;
            const index = dropIndex;
            endDrag();

            if (index !== null) {
                if (payload.source === 'palette') {
                    addFromPalette(payload.token, index);
                }
                else {
                    moveToken(payload.index, index);
                }
            }
            else if (payload.source === 'builder') {
                removeToken(payload.index);
            }
        });

        $dialog.on('dragend', endDrag);

        /* ---------- clicks & inputs ---------- */

        // Click a palette chip to append it (also the fallback for touch devices).
        $dialog.on('click', '.ih-rf-palette .ih-rf-chip', function () {
            addFromPalette(getPaletteToken($(this)), tokens.length);
        });

        $builder.on('click', '.ih-rf-remove', function (e) {
            e.stopPropagation();
            removeToken(parseInt($(this).closest('.ih-rf-token').attr('data-index'), 10));
        });

        $builder.on('click', '.ih-rf-token.is-text:not(.is-editing)', function () {
            startTextEdit(parseInt($(this).attr('data-index'), 10));
        });

        $raw.on('input', function () {
            tokens = parseRenameFormat($raw.val());
            refresh({ fromRaw: true });
        });

        $raw.on('keydown', function (e) {
            e.stopPropagation();
            if (e.key === 'Enter') {
                e.preventDefault();
                save();
            }
            else if (e.key === 'Escape') {
                e.preventDefault();
                closeEditor();
            }
        });

        $dialog.on('click', '.IG_RENAME_DIG_CLOSE, .IG_RENAME_DIG_BG, .ih-rf-cancel', closeEditor);

        $dialog.on('click', '.ih-rf-reset', function () {
            tokens = parseRenameFormat(DEFAULT_RENAME_FORMAT);
            refresh();
        });

        $save.on('click', save);

        $(document).on('keydown.IG_RENAME_DIG', function (e) {
            // [Esc] or [Alt+Q] closes the editor
            if (e.key === 'Escape' || (e.altKey && e.which == 81)) {
                closeEditor();
            }
        });

        function save() {
            const format = serializeRenameFormat(tokens);
            if (!format) return;

            GM_setValue('G_RENAME_FORMAT', format);
            state.fileRenameFormat = format;
            logger('Rename format saved:', format);
            closeEditor();
        }

        function closeEditor() {
            $(document).off('.IG_RENAME_DIG');
            $dialog.remove();
        }
    }

    var detectMovingViewerTimer = null;

    function openImageViewer(imageUrl) {
        removeImageViewer();
        state.imageViewerPageKey = getPageKey();

        $body.append(
            `<div id="imageViewer">
        <div id="iv_header">
        <div style="flex:1;">Image Viewer</div>
        <div style="display: flex;filter: invert(1);gap: 8px;margin-right: 8px;">
                <div id="rotate_left" style="cursor: pointer;">${SVG.TURN_DEG}</div>
                <div id="rotate_right" style="transform: scaleX(-1);cursor: pointer;">${SVG.TURN_DEG}</div>
            </div>
        <div id="iv_close" style="display: flex; filter: invert(1); cursor: pointer;">${SVG.CLOSE.replace('fill="#ffffff"', 'fill="#1f1f1f"')}</div>
        </div>
        <section>
            <div id="iv_transform">
                <div id="iv_rotate">
                    <img id="iv_image" src="" />
                </div>
            </div>
        </section>
    </div>`);

        const $container = $('#imageViewer');
        const $section = $('#imageViewer > section');
        const $wrapT = $('#iv_transform');
        const $wrapR = $('#iv_rotate');
        const $header = $('#iv_header');
        const $closeIcon = $('#iv_close');
        const $image = $('#iv_image');
        const $rotateLeft = $('#rotate_left');
        const $rotateRight = $('#rotate_right');

        $image.attr('src', imageUrl);
        $container.css('display', 'flex');
        $wrapT.css('transform-origin', '0 0');
        $wrapT.css('transition', `transform 0.15s ease`);
        $wrapR.css('transform-origin', 'center');
        $wrapR.css('transition', `transform 0.15s ease`);
        $wrapT.css('will-change', 'transform');
        $wrapR.css('will-change', 'transform');

        let rotate = 0;
        let scale = 1;
        let posX = 0, posY = 0;
        let isDragging = false;
        let isMovingPhoto = false;
        let startX, startY;
        var previousPosition = {
            x: 0,
            y: 0
        };

        detectMovingViewerTimer = setInterval(() => {
            const currentPosition = {
                x: posX,
                y: posY
            };
            if (currentPosition.x !== previousPosition.x || currentPosition.y !== previousPosition.y) {
                isMovingPhoto = true;
            } else {
                isMovingPhoto = false;
            }
            previousPosition = currentPosition;
        }, 100);


        $image.on('load', () => {
            posX = 0;
            posY = 0;
            updateImageStyle();
        });

        $image.on('dragstart drop', (e) => {
            e.preventDefault();
        });

        $image.on('click', (e) => {
            e.preventDefault();
            e.stopPropagation();

            if (!isMovingPhoto) {
                if (scale <= 1) {
                    makeZoomAction(e, Math.min(Math.max(1, scale + 1.25), 5));
                }
                else {
                    scale = 1;
                    posX = 0;
                    posY = 0;
                }

                updateImageStyle();
            }
        });

        $section.on('wheel', (e) => {
            e.preventDefault();
            makeZoomAction(e);
        });

        $container.on('wheel', (e) => {
            e.preventDefault();
        });

        $image.on('mousedown', (e) => {
            if (scale == 1) return;

            isDragging = true;

            startX = e.pageX - posX;
            startY = e.pageY - posY;
            $image.css('cursor', 'grabbing');
        });

        $image.on('mouseup', () => {
            if (scale == 1) return;

            isDragging = false;
            $image.css('cursor', 'grab');
        });

        $rotateLeft.on('click', function () {
            rotate -= 90;
            updateImageStyle();
        });

        $rotateRight.on('click', function () {
            rotate += 90;
            updateImageStyle();
        });

        $(document).on('mousemove.igHelper', (e) => {
            if (!isDragging) return;
            e.preventDefault();

            posX = e.pageX - startX;
            posY = e.pageY - startY;

            updateImageStyle();
        });

        $container.on('click', () => {
            removeImageViewer();
        });

        $closeIcon.on('click', () => {
            removeImageViewer();
        });

        $header.on('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
        });

        function updateImageStyle() {
            $wrapT.css('transition', isMovingPhoto ? "none" : `transform 0.15s ease`);
            $wrapT.css('transform', `translate(${posX}px, ${posY}px) scale(${scale})`);
            $wrapR.css('transform', `rotate(${rotate}deg)`);

            if (scale == 1) {
                $image.css('cursor', 'zoom-in');
            }
            else {
                $image.css('cursor', 'grabbing');
            }
        }


        function makeZoomAction(e, newScale) {
            e.preventDefault();

            let prevScale = scale;

            // newScale should be null when passing by wheel event
            if (newScale == null) {
                let factor = 0.1;
                let delta = e.originalEvent.deltaY < 0 ? 1 : -1;
                scale = Math.min(5, Math.max(1, scale + delta * factor * scale));
            }
            else {
                scale = newScale;
            }


            let rect = $section[0].getBoundingClientRect();
            let mx = e.clientX - rect.left;
            let my = e.clientY - rect.top;

            let zoomTargetX = (mx - posX) / prevScale;
            let zoomTargetY = (my - posY) / prevScale;

            posX = -zoomTargetX * scale + mx;
            posY = -zoomTargetY * scale + my;

            updateImageStyle();
        }
    }

    function removeImageViewer() {
        clearInterval(detectMovingViewerTimer);
        detectMovingViewerTimer = null;
        state.imageViewerPageKey = null;
        $('#imageViewer').remove();
        $(document).off('mousemove.igHelper');
    }

    /**
     * purgeCache
     * @description Purge image cache entries older than 12 hours.
     *
     * @return {void}
     */
    function purgeCache() {
        const now = Date.now();
        let changed = false;

        for (const id in state.GL_imageCache) {
            if ((now - state.GL_imageCache[id].ts) > IMAGE_CACHE_MAX_AGE) {
                delete state.GL_imageCache[id];
                changed = true;
            }
        }

        for (const [id, entry] of mediaCache) {
            if ((now - entry.ts) > IMAGE_CACHE_MAX_AGE) {
                mediaCache.delete(id);
            }
        }

        if (changed) {
            setPersistentCache(IMAGE_CACHE_KEY, state.GL_imageCache);
        }
    }


    /**
     * mediaIdFromURL
     * @description Decode mediaId from the ig_cache_key parameter that Instagram
     *              embeds in image resource URLs.
     *
     *              The base64-encoded key decodes to either:
     *                a) a single media pk (stories/highlights/profile items) — e.g.
     *                   "3670776772828545770" (19 digits);
     *                b) TWO concatenated ids for feed posts / reels — the media pk
     *                   followed by an internal image upload id, e.g.
     *                   "3953597008038636195" + "18015836522857835".
     *
     *              For the two-id form, only the first (media pk) part is returned
     *              so it matches the id the userscript queries the cache with
     *              (mda.pk / mediaItem.id / resource.pk).
     *
     *              IG media pks are globally unique across all media types (post,
     *              reel, story, highlight item) so the sliced 19-digit prefix
     *              cannot collide with a story id.
     *
     * @param  {string}  url
     * @return {?string}
     */
    function mediaIdFromURL(url) {
        if (!url || typeof url !== 'string') return null;
        try {
            const u = new URL(url);
            const key = u.searchParams.get('ig_cache_key');
            if (key) {
                const decoded = atob(key.split('.')[0]);   // Part before “.3-ccb7…”
                if (/^\d+$/.test(decoded)) {
                    if (decoded.length > 19) return decoded.slice(0, 19);
                    return decoded;
                }
                return decoded;
            }

            // Fallback: extract numeric media pk from filename in pathname
            // e.g. .../482025345_18037192348572835_3953597008038636195_n.jpg
            const filename = u.pathname.split('/').filter(Boolean).at(-1) || '';
            const nameNoExt = filename.split('.')[0] || '';
            const parts = nameNoExt.split('_');

            for (let i = parts.length - 1; i >= 0; i--) {
                if (/^3\d{18}$/.test(parts[i])) {
                    return parts[i];
                }
            }
            for (let i = parts.length - 1; i >= 0; i--) {
                if (/^\d{17,20}$/.test(parts[i])) {
                    return parts[i];
                }
            }
            return null;
        } catch { return null; }
    }

    /**
     * putInCache
     * @description Save URL to image cache.
     *
     * @param  {string}  mediaId
     * @param  {string}  url
     * @return {void}
     */
    function putInCache(mediaId, url) {
        if (!mediaId || !url) return;

        const entry = { url, ts: Date.now() };
        const isNewPersistentEntry = !state.GL_imageCache[mediaId];

        // Keep the current session's hot cache independent from persistent storage.
        mediaCache.set(mediaId, entry);

        if (mediaCache.size > IMAGE_MAX_CACHE_ITEMS) {
            const oldestKey = mediaCache.keys().next().value;
            mediaCache.delete(oldestKey);
        }

        const keys = Object.keys(state.GL_imageCache);
        if (isNewPersistentEntry && keys.length >= IMAGE_MAX_CACHE_ITEMS) {
            // Linear scan for the oldest entry (no need to sort the whole list)
            let oldestId = keys[0];
            let oldestTs = state.GL_imageCache[oldestId]?.ts ?? 0;
            for (let i = 1; i < keys.length; i++) {
                const ts = state.GL_imageCache[keys[i]]?.ts ?? 0;
                if (ts < oldestTs) {
                    oldestTs = ts;
                    oldestId = keys[i];
                }
            }
            delete state.GL_imageCache[oldestId];
            mediaCache.delete(oldestId);
        }

        state.GL_imageCache[mediaId] = entry;
        setPersistentCache(IMAGE_CACHE_KEY, state.GL_imageCache);
    }

    /**
     * getImageFromCache
     * @description Read image URL from cache; returns null if not found or expired.
     *
     * @param  {string}  mediaId
     * @return {?string}
     */
    function getImageFromCache(mediaId) {
        if (!mediaId) return null;

        let entry = mediaCache.get(mediaId);

        if (!entry) {
            entry = state.GL_imageCache[mediaId];
        }

        if (!entry) return null;

        if ((Date.now() - entry.ts) > IMAGE_CACHE_MAX_AGE) {
            mediaCache.delete(mediaId);
            if (state.GL_imageCache[mediaId]) {
                delete state.GL_imageCache[mediaId];
                setPersistentCache(IMAGE_CACHE_KEY, state.GL_imageCache);
            }
            return null;
        }

        return entry.url;
    }

    /**
     * registerPerformanceObserver
     * @description Register performance observer to document, captures any loaded image resource.
     *
     * @return {void}
     */
    function registerPerformanceObserver() {
        const perfObs = new PerformanceObserver(list => {
            if (!USER_SETTING.CAPTURE_IMAGE_VIA_MEDIA_CACHE) return;

            list.getEntries().forEach(entry => {
                if (entry.initiatorType === 'img') {
                    const u = entry.name;

                    if (
                        !(u.includes('_e35') || u.includes('_e15') || u.includes('.webp?')) ||
                        u.includes('_e35_s') ||
                        // Ignore images that are ads
                        u.includes('_nc_ad') ||
                        u.match(/_[sp](\d+)x\1(?!\d)/)
                    ) {
                        return;
                    }

                    const id = mediaIdFromURL(u);
                    if (id && !mediaCache.has(id)) putInCache(id, u);
                }
            });
        });
        perfObs.observe({ entryTypes: ['resource'] });
    }


    /**
     * translateText
     * @description i18n translation text.
     *
     * @return {void}
     */
    function translateText() {
        if (state.translationCache) {
            return state.translationCache;
        }

        var eLocale = {
            "en-US": {
                "NOTICE_UPDATE_TITLE": "Wololo! New version released.",
                "NOTICE_UPDATE_CONTENT": "IG-Helper has released a new version, click here to update.",
                "CHECK_FOR_UPDATE": "Check for Script Updates",
                "RELOAD_SCRIPT": "Reload Script",
                "DONATE": "Donate",
                "FEEDBACK": "Feedback",
                "IMAGE_VIEWER": "Open Image In Viewer",
                "NEW_TAB": "Open in New Tab",
                "SHOW_DOM_TREE": "Show DOM Tree",
                "SELECT_AND_COPY": "Select All and Copy from the Input Box",
                "DOWNLOAD_DOM_TREE": "Download DOM Tree as a Text File",
                "REPORT_GITHUB": "Report an Issue on GitHub",
                "REPORT_DISCORD": "Report an Issue on Discord Support Server",
                "REPORT_FORK": "Report an Issue on Greasy Fork",
                "DEBUG": "Debug Window",
                "CLOSE": "Close",
                "ALL_CHECK": "Select All",
                "ITEM_COUNT_SINGULAR": "%COUNT% item",
                "ITEM_COUNT_PLURAL": "%COUNT% items",
                "ITEM_POSITION": "Item %CURRENT% of %TOTAL%",
                "SELECTED_COUNT_SINGULAR": "%COUNT% selected",
                "SELECTED_COUNT_PLURAL": "%COUNT% selected",
                "BATCH_DOWNLOAD_SELECTED": "Download Selected Resources",
                "BATCH_DOWNLOAD_DIRECT": "Download All Resources",
                "BATCH_DOWNLOAD_THUMBNAIL": "Download All Video Thumbnails",
                "IMG": "Image",
                "VID": "Video",
                "DW": "Download",
                "DW_ALL": "Download All Resources",
                "TAGGED_PROFILES": "Tagged Profiles",
                "NO_TAGGED_PROFILES": "No tagged profiles found.",
                "TAGGED_PROFILES_LOAD_FAILED": "Unable to load tagged profiles.",
                "MEDIA_ID": "Media ID",
                "VIDEO_THUMBNAIL": "Download Video Thumbnail",
                "LOAD_BLOB_ONE": "Loading Blob Media...",
                "LOAD_BLOB_MULTIPLE": "Loading Blob Media and Others...",
                "LOAD_BLOB_RELOAD": "Detecting Blob Media, reloading...",
                "NO_CHECK_RESOURCE": "You need to select a resource to download.",
                "NO_VID_URL": "Cannot find video URL.",
                "SETTING": "Settings",
                "FORCE_JPG_EXTENSION": "Always Save Images with .jpg Extension",
                "AUTO_RENAME": "Automatically Rename Files (Right-Click to Set)",
                "MATCH_VIDEO_FILENAME_TO_THUMBNAIL": "Match Video Filename to Its Thumbnail",
                "RENAME_PUBLISH_DATE": "Set Renamed File Timestamp to Resource Publish Date",
                "RENAME_LOCATE_DATE": "Modify Renamed File Timestamp Date Format (Right-Click to Set)",
                "DISABLE_VIDEO_LOOPING": "Disable Video Auto-looping",
                "HTML5_VIDEO_CONTROL": "Display HTML5 Video Controller",
                "REDIRECT_CLICK_USER_STORY_PICTURE": "Redirect When Clicking on User's Story Picture",
                "FORCE_FETCH_ALL_RESOURCES": "Force Fetch All Resources in the Post",
                "DIRECT_DOWNLOAD_VISIBLE_RESOURCE": "Directly Download the Visible Resources in the Post",
                "DIRECT_DOWNLOAD_ALL": "Directly Download All Resources in the Post",
                "DIRECT_DOWNLOAD_STORY": "Directly Download All Resources in the Story/Highlight",
                "MODIFY_VIDEO_VOLUME": "Modify Video Volume (Right-Click to Set)",
                "AUTO_UNMUTE": "Auto-unmute Videos",
                "MODIFY_RESOURCE_EXIF": "Modify Resource EXIF Properties",
                "SCROLL_BUTTON": "Enable Scroll Buttons for Reels Page",
                "PREFER_DASH_MANIFEST": "Prefer DASH Manifest for Higher-Quality Video",
                "NEW_TAB_OPEN_HIGHEST_VIDEO": "Open the Highest-Quality Video in New Tab (May Have No Audio)",
                "DASH_MANIFEST_STORIES_AND_HIGHLIGHTS_ONLY": "Apply DASH Manifest Only to Story/Highlight Videos",
                "SKIP_VIEW_STORY_CONFIRM": "Skip the Confirmation Page for Viewing a Story/Highlight",
                "SKIP_SHARED_WITH_YOU_DIALOG": "Skip \"shared this with you\" dialog on shared profile links",
                "CAPTURE_IMAGE_VIA_MEDIA_CACHE": "Capture Image Resource Using Media Cache",
                "AUTO_RENAME_INTRO": [
                    "Auto rename file to custom format:",
                    "Custom Format List:",
                    "%USERNAME% - Username",
                    "%SOURCE_TYPE% - Download Source",
                    "%SHORTCODE% - Post Shortcode",
                    "%YEAR% - Year when downloaded/published",
                    "%2-YEAR% - Year (last two digits) when downloaded/published",
                    "%MONTH% - Month when downloaded/published",
                    "%DAY% - Day when downloaded/published",
                    "%HOUR% - Hour when downloaded/published",
                    "%MINUTE% - Minute when downloaded/published",
                    "%SECOND% - Second when downloaded/published",
                    "%ORIGINAL_NAME% - Original name of downloaded file",
                    "%ORIGINAL_NAME_FIRST% - Original name of downloaded file (first part of name)",
                    "%INDEX% - Resource index",
                    "%UID% - User account unique ID",
                    "%MEDIA_ID% - Resource media ID",
                    "",
                    "If set to false, the file name will remain unchanged.",
                    "Example: instagram_321565527_679025940443063_4318007696887450953_n.jpg"
                ],
                "FORCE_JPG_EXTENSION_INTRO": "Downloaded images always get the .jpg extension, even when Instagram serves WEBP, PNG or another format. Only the file name and type label change, the image is not converted.",
                "MATCH_VIDEO_FILENAME_TO_THUMBNAIL_INTRO": "For downloaded videos (stories, highlights, reels, posts), use the video's own thumbnail original filename (the part before the file extension). The video's username is kept as a prefix and the extension is forced to match the saved file (.mp4 for the video, or .m4a for the separate audio track saved when DASH muxing fails).\n\nExample: instagram_793678102_1796531621502252_4676558487041098231_n.jpg -> instagram_793678102_1796531621502252_4676558487041098231_n.mp4\n\nTakes priority over [Automatically Rename Files] / [Set Renamed File Timestamp to Resource Publish Date] for video files, and also applies when [Prefer DASH Manifest for Higher-Quality Video] downloads video and audio separately.",
                "RENAME_PUBLISH_DATE_INTRO": "Sets the timestamp in the file rename format to the resource publish date (browser time zone).\n\nThis feature only works when [Automatically Rename Files] is set to TRUE.",
                "RENAME_LOCATE_DATE_INTRO": "Modify the renamed file timestamp date format to the browser's local time, and format it to your preferred regional date format.\n\nThis feature only works when [Automatically Rename Files] is set to TRUE.",
                "DISABLE_VIDEO_LOOPING_INTRO": "Disable video auto-looping in Reels and posts.",
                "HTML5_VIDEO_CONTROL_INTRO": "Display the HTML5 video controller in video resource.\n\nThis will hide the custom video volume slider and replace it with the HTML5 controller. The HTML5 controller can be hidden by right-clicking on the video to reveal the original details.",
                "REDIRECT_CLICK_USER_STORY_PICTURE_INTRO": "Redirect to a user's profile page when right-clicking on their avatar in the story area on the homepage.\nIf you use the middle mouse button to click, it will open in a new tab.",
                "FORCE_FETCH_ALL_RESOURCES_INTRO": "Force fetching of all resources (photos and videos) in a post via the Instagram API to remove the limit of three resources per post.",
                "DIRECT_DOWNLOAD_VISIBLE_RESOURCE_INTRO": "Directly download the current resources available in the post.",
                "DIRECT_DOWNLOAD_ALL_INTRO": "When you click the download button, all resources in the post will be forcibly fetched and downloaded.",
                "MODIFY_VIDEO_VOLUME_INTRO": "Modify the video playback volume in Reels and posts (right-click to open the volume setting slider).",
                "AUTO_UNMUTE_INTRO": "Automatically unmute videos that start muted (posts, Reels, stories and highlights).\n\nIf you mute a video manually, videos stay muted until you unmute manually or refresh the page.\n\nNote: browsers may block unmuted playback until you have clicked or pressed a key on the page at least once.",
                "SCROLL_BUTTON_INTRO": "Enable scroll buttons for the lower right corner of the Reels page.",
                "PREFER_DASH_MANIFEST_INTRO": "When Instagram returns a DASH manifest for a video (posts, Reels, Stories and Highlights), its resolution is compared with the regular video file and the higher one is downloaded; if both have the same resolution, the DASH manifest is used. The DASH video and audio tracks are downloaded separately and muxed into one MP4. If no manifest is available, the regular video file is downloaded instead.",
                "NEW_TAB_OPEN_HIGHEST_VIDEO_INTRO": "When opening a video in a new tab (posts, Reels, Stories and Highlights), the highest-quality video-only track from the DASH manifest is compared with the regular video file and the one with the higher resolution is opened; if both are the same, the DASH track is used. A DASH video track has no audio.\n\nThis feature only works when [Prefer DASH Manifest for Higher-Quality Video] is set to TRUE.",
                "DASH_MANIFEST_STORIES_AND_HIGHLIGHTS_ONLY_INTRO": "Only Story and Highlight videos follow the DASH manifest rules above (including opening in a new tab); posts and Reels always use the regular video file.\n\nThis feature only works when [Prefer DASH Manifest for Higher-Quality Video] is set to TRUE.",
                "CHECK_FOR_UPDATE_INTRO": "Check for updates when the script is triggered (check every 300 seconds).\nUpdate notifications will be sent as desktop notifications through the browser.",
                "SKIP_VIEW_STORY_CONFIRM_INTRO": "Automatically skip when confirmation page is shown in story or highlight.",
                "SKIP_SHARED_WITH_YOU_DIALOG_INTRO": "Automatically click \"Not now\" on the \"X shared this with you\" dialog when opening any ?igsh= links.",
                "MODIFY_RESOURCE_EXIF_INTRO": "Modify the EXIF attribute of the image resource to include metadata such as post link, shooting date, and author.",
                "DIRECT_DOWNLOAD_STORY_INTRO": "When you click [Download All Resources], all stories/highlights are downloaded directly, without showing the image selection dialog.",
                "CAPTURE_IMAGE_VIA_MEDIA_CACHE_INTRO": "Cache images loaded by Instagram for later reuse. When a cached image is available, this can avoid unnecessary requests to the Stories/Highlights API.",
                "HOTKEY_DEBUG_KEY": "Debug Window",
                "HOTKEY_SETTINGS_KEY": "Preference Settings",
                "HOTKEY_KEY_SETTINGS_KEY": "Hotkey Settings",
                "HOTKEY_DOWNLOAD_STORY_KEY": "Download Story",
                "HOTKEY_RELOAD_SCRIPT_KEY": "Reload Script",
                "HOTKEY_CONFLICT_WARNING": "This hotkey may conflict with other settings.",
                "HOTKEY_RESET": "Reset",
                "RENAME_FORMAT_TITLE": "File Rename Format",
                "RENAME_FORMAT_BUILDER": "Format (drag to reorder, drag out to remove)",
                "RENAME_FORMAT_EMPTY": "Drag parameters here",
                "RENAME_FORMAT_PARAMS": "Parameters (drag or click to add)",
                "RENAME_FORMAT_SEPARATORS": "Separators & Text",
                "RENAME_FORMAT_CUSTOM_TEXT": "Custom text",
                "RENAME_FORMAT_PREVIEW": "Preview",
                "RENAME_FORMAT_RAW": "Edit raw format",
                "RENAME_FORMAT_EDIT_TEXT": "Click to edit",
                "RENAME_FORMAT_REMOVE": "Remove",
                "RENAME_FORMAT_RESET": "Restore Default",
                "RENAME_FORMAT_CANCEL": "Cancel",
                "RENAME_FORMAT_SAVE": "Save",
                "USE_EXTERNAL_DOWNLOAD_MODE": "Use External Download Mode",
                "USE_EXTERNAL_DOWNLOAD_MODE_INTRO": "Enabling this feature will cause the script to use extended download functions (such as GM_download) to download files, resolving the issue of missing files when download multiple files.\n\nPlease note: Enabling this feature may cause the file renaming function to malfunction. Please ensure that the download mode in your extended feature settings is set to Native."
            }
        };

        var resultUnsorted = Object.assign({}, eLocale, state.locale);
        var resultSorted = Object.keys(resultUnsorted).sort().reduce(
            (obj, key) => {
                obj[key] = resultUnsorted[key];
                return obj;
            }, {}
        );

        var result = Object.assign({}, resultSorted);
        for (const lang in result) {
            const translations = result[lang];
            if (!translations || typeof translations !== "object") {
                continue;
            }

            Object.keys(translations).forEach((key) => {
                const value = translations[key];
                if (Array.isArray(value)) {
                    translations[key] = value.join("\n");
                }
            });
        }

        state.translationCache = result;
        return result;
    }

    /**
     * getTranslationText
     * @description i18n translation text.
     *
     * @param  {String}  lang
     * @return {Object}
     */
    async function getTranslationText(lang) {
        return new Promise((resolve, reject) => {
            GM_xmlhttpRequest({
                method: "GET",
                url: `https://cdn.jsdelivr.net/gh/SN-Koarashi/ig-helper@master/locale/translations/${lang}.json?v${GM_info.script.version}`,
                onload: function (response) {
                    try {
                        let obj = JSON.parse(response.response);
                        resolve(obj);
                    }
                    catch (err) {
                        reject(err);
                    }
                },
                onerror: function (err) {
                    logger('getTranslationText()', 'reject', err);
                    reject(err);
                }
            });
        });
    }

    /**
     * _i18n
     * @description Perform i18n translation.
     *
     * @param  {String}  text
     * @return {void}
     */
    function _i18n(text) {
        const translate = translateText();

        if (translate[state.lang] != undefined && translate[state.lang][text] != undefined) {
            return translate[state.lang][text];
        }
        else {
            return translate["en-US"][text];
        }
    }

    /**
     * repaintingTranslations
     * @description Perform i18n translation.
     *
     * @return {void}
     */
    function repaintingTranslations() {
        $('[data-ih-locale]').each(function () {
            const $this = $(this);
            $this.text(_i18n($this.data('ih-locale')));
        });
        $('[data-ih-locale-title]').each(function () {
            const $this = $(this);
            $this.attr('title', _i18n($this.data('ih-locale-title')));
        });
    }

    /* register all events */

    // Running if document is ready
    $(function () {
        function ConvertDOM(domEl) {
            var obj = [];
            for (var ele of domEl) {
                obj.push({
                    tagName: ele.tagName,
                    id: ele.id,
                    className: ele.className
                });
            }

            return obj;
        }

        function setDOMTreeContent() {
            let text = $('div[id^="mount"]')[0];
            var loggerStr = "";
            state.GL_logger.forEach(log => {
                var jsonData = JSON.stringify(log.content, function (key, value) {
                    if (Array.isArray(this)) {
                        if (typeof value === "object" && value instanceof jQuery) {
                            return ConvertDOM(value);
                        }
                        return value;
                    }
                    else {
                        return value;
                    }
                }, "\t");
                loggerStr += `${new Date(log.time).toISOString()}: ${jsonData}\n`
            });
            $('.IG_POPUP_DIG .IG_POPUP_DIG_BODY textarea').text("User Settings:\n" + JSON.stringify(USER_SETTING, null, "\t") + "\nLogger:\n" + loggerStr + "\n-----\n\nLocation: " + location.pathname + "\nDOM Tree with div#mount:\n" + text.innerHTML);
        }

        $body.on('click', '.IG_POPUP_DIG .IG_POPUP_DIG_BODY .IG_DISPLAY_DOM_TREE', function () {
            setDOMTreeContent();
        });

        // OPTIMIZATION: replace deprecated document.execCommand('copy') with modern
        // navigator.clipboard.writeText() API. Falls back to execCommand on browsers
        // that don't support it (unlikely on Chrome/Firefox/Edge >= 100).
        $body.on('click', '.IG_POPUP_DIG .IG_POPUP_DIG_BODY .IG_SELECT_DOM_TREE', function () {
            const $textarea = $('.IG_POPUP_DIG .IG_POPUP_DIG_BODY textarea');
            const textContent = $textarea.val() || $textarea.text();
            $textarea.trigger('select');

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(textContent).catch(err => {
                    logger('Clipboard API failed, falling back to execCommand:', err);
                    try { document.execCommand('copy'); } catch (e) { logger('execCommand fallback failed:', e); }
                });
            }
            else {
                try { document.execCommand('copy'); } catch (e) { logger('execCommand failed:', e); }
            }
        });

        $body.on('click', '.IG_POPUP_DIG .IG_POPUP_DIG_BODY .IG_DOWNLOAD_DOM_TREE', function () {
            const $textarea = $('.IG_POPUP_DIG .IG_POPUP_DIG_BODY textarea');
            if ($textarea.text().length === 0) {
                setDOMTreeContent();
            }

            var text = $textarea.text();
            var a = document.createElement("a");
            var file = new Blob([text], { type: "text/plain" });
            a.href = URL.createObjectURL(file);
            a.download = "DOMTree-" + new Date().getTime() + ".txt";

            document.body.appendChild(a);
            a.click();
            a.remove();
        });

        // Close the download dialog if user click the close icon
        $body.on('click', '.IG_POPUP_DIG_BTN, .IG_POPUP_DIG_BG', function () {
            const $this = $(this);
            if ($this.parent('#tempWrapper').length > 0) {
                $this.parent('#tempWrapper').fadeOut(250, function () {
                    $(this).remove();
                });
            }
            else {
                $('.IG_POPUP_DIG').remove();
            }
        });

        $(window).on('keydown', function (e) {
            // Hot key [Alt+Q] to close the download dialog - fixed
            if (e.altKey && e.which == 81) {
                $('.IG_POPUP_DIG').remove();
                e.preventDefault();
            }
            // Hot key [Alt+W] to open/close the settings dialog - use custom keycode if enabled, fallback to default Alt+W(87)
            let settingsKeyCode = state.settingsHotkeyKeyCode || 87;
            if (e.altKey && e.which == settingsKeyCode) {
                const $popup = $('.IG_POPUP_DIG');
                if ($popup.length > 0 && $popup.find('#post_info').text() === 'Preference Settings') {
                    $popup.remove();
                } else {
                    showSetting();
                }
                e.preventDefault();
            }

            // Hot key [Alt+C] to open/close the hotkey settings dialog - use custom keycode if enabled, fallback to default Alt+C(67)
            let keySettingsHotkeyKeyCode = state.keySettingsHotkeyKeyCode || 67;
            if (e.altKey && e.which == keySettingsHotkeyKeyCode) {
                const $popup = $('.IG_POPUP_DIG');
                if ($popup.length > 0 && $popup.find('#post_info').text() === 'Hotkey Settings') {
                    $popup.remove();
                } else {
                    showHotkeySetting();
                }
                e.preventDefault();
            }

            // Hot key [Alt+Z] to open the debug DOM - use custom keycode if enabled, fallback to default Alt+Z(90)
            let debugKeyCode = state.debugHotkeyKeyCode || 90;
            if (e.altKey && e.which == debugKeyCode) {
                showDebugDOM();
                e.preventDefault();
            }

            // Hot key [Alt+R] to reload script - use custom keycode if enabled, fallback to default Alt+R(82)
            let reloadScriptKeyCode = state.reloadScriptHotkeyKeyCode || 82;
            if (e.altKey && e.which == reloadScriptKeyCode) {
                reloadScript();
                e.preventDefault();
            }

            // Hot key [Alt+S] to download story/highlights resource - use custom keycode if enabled, fallback to default Alt+S(83)
            let downloadStoryKeyCode = state.downloadStoryHotkeyKeyCode || 83;
            if (e.altKey && e.which == downloadStoryKeyCode) {
                if (location.href.match(/^(https:\/\/www\.instagram\.com\/stories\/)/ig) && $('.IG_DWSTORY').length > 0) {
                    $('.IG_DWSTORY')?.trigger("click");
                }
                if (location.href.match(/^(https:\/\/www\.instagram\.com\/stories\/highlights\/)/ig) && $('.IG_DWHISTORY').length > 0) {
                    $('.IG_DWHISTORY')?.trigger("click");
                }
                e.preventDefault();
            }
        });

        $body.on('change', '.IG_POPUP_DIG input', function () {
            const $this = $(this);
            var name = $this.attr('id');

            if (name && USER_SETTING[name] !== undefined) {
                let isChecked = $this.prop('checked');
                GM_setValue(name, isChecked);
                USER_SETTING[name] = isChecked;

                if (isChecked) {
                    for (const [parent, children] of Object.entries(PARENT_CHILD_MAPPING)) {
                        if (children.includes(name) && USER_SETTING[parent] !== true) {
                            USER_SETTING[parent] = true;
                            GM_setValue(parent, true);
                            $(`.IG_POPUP_DIG input#${parent}`).prop('checked', true);
                        }
                    }
                }
                else {
                    // Disabling a parent setting also disables all of its children.
                    for (const child of (PARENT_CHILD_MAPPING[name] || [])) {
                        USER_SETTING[child] = false;
                        GM_setValue(child, false);
                        $(`.IG_POPUP_DIG input#${child}`).prop('checked', false);
                    }
                }

                if (name === 'AUTO_UNMUTE') {
                    state.GL_unmuteManual = false;
                    autoUnmuteAll();
                }

                console.log('user settings', name, isChecked);
            }
        });

        $body.on('click', '.IG_POPUP_DIG .globalSettings', function (e) {
            if ($(this).find('#tempWrapper').length > 0) {
                e.preventDefault();
            }
        });

        $body.on('change', '.IG_POPUP_DIG #tempWrapper input:not(#date_format)', function () {
            const $this = $(this);
            let value = $this.val();

            if ($this.attr('type') == 'range') {
                $this.next().val(value);
            }
            else {
                $this.prev().val(value);
            }

            if (value >= 0 && value <= 1) {
                state.videoVolume = value;
                GM_setValue('G_VIDEO_VOLUME', value);
            }
        });

        $body.on('input', '.IG_POPUP_DIG #tempWrapper input:not(#date_format)', function () {
            const $this = $(this);
            if ($this.attr('type') == 'range') {
                let value = $this.val();
                $this.next().val(value);
            }
            else {
                let value = $this.val();
                if (value >= 0 && value <= 1) {
                    $this.prev().val(value);
                }
                else {
                    if (value < 0) {
                        $this.val(0);
                    }
                    else {
                        $this.val(1);
                    }
                }
            }
        });

        $body.on('click', 'a[data-needed="direct"]', function (e) {
            e.preventDefault();
            triggerLinkElement($(this), false);
        });

        $body.on('click', '.IG_POPUP_DIG_BODY .newTab', async function () {
            const $this = $(this);
            const $linkA = $this.parent().children('a');
            const mediaId = $linkA.attr('media-id');
            const postPath = $linkA.data('path');
            const isVideo = $linkA.data('name') === 'video' || $linkA.data('type') === 'mp4';

            if (USER_SETTING.CAPTURE_IMAGE_VIA_MEDIA_CACHE && !isVideo) {
                const cached = (mediaId ? getImageFromCache(mediaId) : null) || (postPath ? getImageFromCache(shortcodeToId(postPath)) : null);
                if (cached) {
                    openNewTab(cached);
                    return;
                }
            }

            if (isVideo && await tryOpenRegisteredVideoInNewTab(mediaId, $linkA.data('name'))) {
                return;
            }

            openNewTab(replaceSameOriginHost($linkA.data('href')));
        });

        /**
         * downloadPopupVideoThumbnail
         * @description Download the thumbnail of a video resource in the popup dialog.
         *
         * @param  {JQuery}  $linkA - The resource link element (a[data-needed="direct"])
         * @return {Promise}
         */
        function downloadPopupVideoThumbnail($linkA) {
            let timestamp = new Date().getTime();

            if (USER_SETTING.RENAME_PUBLISH_DATE && $linkA.attr('datetime')) {
                timestamp = $linkA.attr('datetime');
            }

            let postPath = $linkA.data('path') ?? $('#article-id').text();
            const mediaId = $linkA.first().attr('media-id') || null;

            if (USER_SETTING.CAPTURE_IMAGE_VIA_MEDIA_CACHE) {
                const cached = (mediaId ? getImageFromCache(mediaId) : null) || (postPath ? getImageFromCache(shortcodeToId(postPath)) : null);

                if (cached) {
                    logger("[Restore Cached postThumbnail]", mediaId || postPath);
                    return saveFiles(cached, {
                        username: $linkA.data('username'),
                        sourceType: 'thumbnail',
                        timestamp,
                        filetype: 'jpg',
                        shortcode: postPath,
                        mediaId
                    });
                }
            }

            return saveFiles(
                $linkA.find('img').first().attr('src'),
                {
                    username: $linkA.data('username'),
                    sourceType: 'thumbnail',
                    timestamp,
                    filetype: 'jpg',
                    shortcode: postPath,
                    mediaId
                });
        }

        $body.on('click', '.IG_POPUP_DIG_BODY .videoThumbnail', function () {
            downloadPopupVideoThumbnail($(this).parent().children('a'));
        });

        // Running if user left-click download icon in stories
        $body.on('click', '.IG_DWSTORY', function () {
            onStory(true);
        });

        // Running if user left-click all download icon in stories
        $body.on('click', '.IG_DWSTORY_ALL', function () {
            onStoryAll();
        });

        // Running if user left-click 'open in new tab' icon in stories
        $body.on('click', '.IG_DWNEWTAB', function (e) {
            e.preventDefault();
            onStory(true, true, true);
        });

        // Prevent story navigation when pressing the tagged-profiles control
        $body.on('pointerdown', '.IG_DWSTORY_TAGGED_PROFILES', function (e) {
            e.stopPropagation();
        });

        $body.on('click', '.IG_DWSTORY_TAGGED_PROFILES', function (e) {
            e.preventDefault();
            e.stopPropagation();
            onStoryTaggedProfiles(this);
        });

        // Running if user left-click download thumbnail icon in stories
        $body.on('click', '.IG_DWSTORY_THUMBNAIL', function () {
            onStoryThumbnail(true);
        });

        // Running if user left-click download icon in profile
        $body.on('click', '.IG_DWPROFILE', function (e) {
            e.stopPropagation();
            onProfileAvatar(true);
        });

        // Running if user left-click download icon in highlight stories
        $body.on('click', '.IG_DWHISTORY', function () {
            onHighlightsStory(true);
        });

        // Running if user left-click all download icon in highlight stories
        $body.on('click', '.IG_DWHISTORY_ALL', function () {
            onHighlightsStoryAll();
        });

        // Running if user left-click 'open in new tab' icon in highlight stories
        $body.on('click', '.IG_DWHINEWTAB', function (e) {
            e.preventDefault();
            onHighlightsStory(true, true);
        });

        // Running if user left-click thumbnail download icon in highlight stories
        $body.on('click', '.IG_DWHISTORY_THUMBNAIL', function () {
            onHighlightsStoryThumbnail(true);
        });

        // Running if user left-click download icon in reels
        $body.on('click', '.IG_REELS', function () {
            onReels(true, true);
        });

        // Running if user left-click newtab icon in reels
        $body.on('click', '.IG_REELS_NEWTAB', function () {
            onReels(true, true, true);
        });

        // Running if user left-click download icon in reels
        $body.on('click', '.IG_REELS_THUMBNAIL', function () {
            onReels(true, false, false, this);
        });

        // Running if user right-click profile picture in stories area
        $body.on('mousedown', 'button[role="menuitem"], div[role="menuitem"], ul > li[tabindex="-1"] > div[role="button"]', function (e) {
            // Right-Click || Middle-Click
            if (e.which === 3 || e.which === 2) {
                if (location.href === 'https://www.instagram.com/' && USER_SETTING.REDIRECT_CLICK_USER_STORY_PICTURE) {
                    e.preventDefault();

                    const $this = $(this);
                    $this.find('img').each(function () {
                        const $img = $(this);
                        if (!$img.data('contextmenu')) {
                            $img.data('contextmenu', true);
                            $img.on('contextmenu', function (e) {
                                e.preventDefault();
                            });
                        }
                    });

                    if ($this.find('canvas._aarh, canvas + span > img').length > 0) {
                        const targetUrl = 'https://www.instagram.com/' + $this.children('div').last().text();
                        if (e.which === 2) {
                            GM_openInTab(targetUrl);
                        }
                        else {
                            location.href = targetUrl;
                        }
                    }
                }
            }
        });

        $body.on('change', '.IG_POPUP_DIG_TITLE .checkbox', function () {
            const isChecked = $(this).find('input').prop('checked');
            $('.IG_POPUP_DIG_BODY .inner_box').each(function () {
                $(this).prop('checked', isChecked);
            });
            updatePopupSelectionSummary();
        });

        $body.on('change', '.IG_POPUP_DIG_BODY .inner_box', function () {
            updatePopupSelectionSummary();
        });

        $body.on('click', '.IG_POPUP_DIG_TITLE #batch_download_selected', function () {
            if ($('.IG_POPUP_DIG #_SNLOAD').length > 0) return;

            let index = 0;
            let links = [];
            $('.IG_POPUP_DIG_BODY a[data-needed="direct"]').each(function () {
                let $link = $(this);
                if ($link.prev().children('input').prop('checked')) {
                    links.push($link);
                    index++;
                }
            });

            if (index == 0) {
                alert(_i18n('NO_CHECK_RESOURCE'));
            }
            else {
                batchDownloadPostFiles(links);
            }
        });

        $body.on('change', '.IG_POPUP_DIG_TITLE #langSelect', function () {
            const $this = $(this);
            const val = $this.val();
            GM_setValue('UI_LANGUAGE', val);
            state.lang = val;

            if (state.lang?.startsWith('en') || state.locale[state.lang] != null) {
                repaintingTranslations();
                registerMenuCommand();
            }
            else {
                getTranslationText(state.lang).then((res) => {
                    state.locale[state.lang] = res;
                    state.translationCache = null;
                    repaintingTranslations();
                    registerMenuCommand();
                }).catch((err) => {
                    console.error('getTranslationText catch error:', err);
                });
            }
        });

        $body.on('click', '.IG_POPUP_DIG_TITLE #batch_download_direct', function () {
            if ($('.IG_POPUP_DIG #_SNLOAD').length > 0) return;

            let links = [];
            $('.IG_POPUP_DIG_BODY a[data-needed="direct"]').each(function () {
                links.push($(this));
            });

            batchDownloadPostFiles(links);
        });

        // Auto-unmute (video events do not bubble, hence capture)
        document.addEventListener('playing', (e) => {
            if (e.target.tagName === 'VIDEO') tryAutoUnmute(e.target);
        }, true);

        // First user gesture: videos that were waiting for it can be unmuted now
        ['pointerup', 'keydown'].forEach((type) => {
            document.addEventListener(type, () => setTimeout(autoUnmuteAll, 50), { capture: true, once: true });
        });

        // Manual mute/unmute (trusted events only, so the script's own clicks are ignored).
        // The capture listener runs before Instagram's, so the icon/video still show the state BEFORE the change.
        document.addEventListener('click', (e) => {
            const button = e.isTrusted && e.target.closest?.('[role="button"], button');

            if (!button || button.offsetWidth > AUTO_UNMUTE.MAX_BUTTON_SIZE || button.offsetHeight > AUTO_UNMUTE.MAX_BUTTON_SIZE) return;

            if (button.querySelector(AUTO_UNMUTE.MUTED_ICON)) state.GL_unmuteManual = false;
            else if (button.querySelector(AUTO_UNMUTE.UNMUTED_ICON)) state.GL_unmuteManual = true;
        }, true);

        // "M" key toggles the sound of the playing video
        document.addEventListener('keydown', (e) => {
            if (!e.isTrusted || e.key?.toLowerCase() !== 'm' || e.ctrlKey || e.metaKey || e.altKey) return;
            if (e.target.closest?.('input, textarea, select, [contenteditable]')) return;

            const video = Array.from(document.querySelectorAll('video')).find((v) => !v.paused);
            if (video) state.GL_unmuteManual = !video.muted;
        }, true);
        $body.on('click', '.IG_POPUP_DIG_TITLE #batch_download_thumbnail', async function () {
            if ($('.IG_POPUP_DIG #_SNLOAD').length > 0) return;

            const $button = $(this);
            const $videoLinks = getPopupVideoLinks();
            const totalLen = $videoLinks.length;
            if (totalLen === 0) return;

            $button.prop('disabled', true);
            setDownloadProgress(0, totalLen);

            try {
                let index = 0;
                for (const element of $videoLinks) {
                    try {
                        await downloadPopupVideoThumbnail($(element));
                    } catch (err) {
                        console.error('batch_download_thumbnail failed:', err, element?.dataset?.href);
                    }

                    index++;
                    setDownloadProgress(index, totalLen);
                    await new Promise(resolve => setTimeout(resolve, 1000));
                }
            }
            finally {
                updatePopupSelectionSummary();
            }
        });

        registerPerformanceObserver();
    });
})(jQuery, Mediabunny);
