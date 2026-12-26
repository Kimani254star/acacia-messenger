/* ===== pwa.js ===== */
;// Install support. Works only when the app is served over https (or localhost).
(function () {
    'use strict';
    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
        navigator.serviceWorker.register('sw.js').catch(err => console.warn('Offline support unavailable:', err));
    }

    // Floating "Install app" pill with a close button, the same as in Acacia POS.
    // It sits 140px up so it does not cover Send, Help or "Talk to us".
    let prompt = null, button = null;
    const KEY = 'acx_install_hidden';
    const standalone = () => window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true;
    const remove = () => { button?.remove(); button = null; };
    const hidden = () => { try { return !!sessionStorage.getItem(KEY); } catch (e) { return false; } };

    const show = () => {
        if (button || !document.body || standalone() || hidden()) return;
        button = document.createElement('div');
        button.style.cssText = 'position:fixed;right:16px;bottom:140px;z-index:2147483000;display:flex;align-items:center;gap:6px;background:#1B3B2B;color:#fff;border-radius:999px;padding:5px 6px;font:600 13px system-ui,Segoe UI,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.28)';
        button.innerHTML = '<button type="button" style="border:0;background:none;color:inherit;font:inherit;padding:4px 4px 4px 10px;cursor:pointer">Install app</button>' +
            '<button type="button" data-x aria-label="Hide install button" style="border:0;background:none;color:inherit;font-size:16px;line-height:1;padding:4px 8px;opacity:.85;cursor:pointer">&times;</button>';
        button.addEventListener('click', async e => {
            if (e.target.hasAttribute('data-x')) {
                try { sessionStorage.setItem(KEY, '1'); } catch (x) {}
                remove();
                return;
            }
            if (!prompt) {
                // iPhone and some browsers have no install prompt, so say how to do it by hand
                const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
                alert(ios ? 'To install: tap Share, then "Add to Home Screen".'
                          : 'To install: open the browser menu, then choose "Install app" or "Add to Home screen".');
                return;
            }
            const p = prompt;
            prompt = null;
            remove();
            p.prompt();
            await p.userChoice;
        });
        document.body.appendChild(button);
    };

    window.addEventListener('beforeinstallprompt', e => {
        e.preventDefault();
        prompt = e;
        if (document.body) show();
        else document.addEventListener('DOMContentLoaded', show, { once: true });
    });
    // show the button even if the browser never offers its own prompt
    window.addEventListener('load', () => setTimeout(show, 3000));
    window.addEventListener('appinstalled', remove);
})();

/* ===== config.js ===== */
;// Same Supabase project as Acacia Books and Acacia Team (public "publishable" key, safe in the browser)
window.__SUPA_URL__ = "https://xglsampckermarjpczdf.supabase.co";
window.__SUPA_KEY__ = "sb_publishable_x-dPR7pzhvJgag9soW0I8w_yfKTmi6A";

/* ===== script.js ===== */
;        window.tailwind = window.tailwind || {}; // don't crash if the CDN is offline
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                    },
                    colors: {
                        acacia: {
                            gold: '#D99B26',
                            amber: '#F59E0B',
                            lightGold: '#FDF3D7',
                            forest: '#1B3B2B',
                            forestLight: '#28523E',
                            forestDark: '#10241A',
                            cream: '#FAF7F2',
                            creamDark: '#F0EBE1',
                            bark: '#3E3229'
                        }
                    }
                }
            }
        }
    
        // ================= CONSTANTS & DEFAULTS =================
        const STORAGE_KEY = 'acacia_messenger_v2';

        // Comprehensive Font Catalog (A–Y) with web fonts & desktop fallback stacks
        const FONT_GROUPS = [
            { letter: 'A', fonts: [
                { name: 'Aptos', stack: "'Aptos', 'Segoe UI', system-ui, sans-serif", type: 'System' },
                { name: 'Arial', stack: "'Arial', 'Helvetica Neue', Helvetica, sans-serif", type: 'System' },
                { name: 'Arial Black', stack: "'Arial Black', 'Arial Bold', Gadget, sans-serif", type: 'System' }
            ]},
            { letter: 'B', fonts: [
                { name: 'Bahnschrift', stack: "'Bahnschrift', 'DIN Alternate', system-ui, sans-serif", type: 'System' },
                { name: 'Baskerville', stack: "'Baskerville', 'Baskerville Old Face', 'Hoefler Text', Georgia, serif", type: 'System' },
                { name: 'Book Antiqua', stack: "'Book Antiqua', Palatino, 'Palatino Linotype', serif", type: 'System' }
            ]},
            { letter: 'C', fonts: [
                { name: 'Calibri', stack: "'Calibri', 'Candara', 'Segoe UI', sans-serif", type: 'System' },
                { name: 'Cambria', stack: "'Cambria', Georgia, serif", type: 'System' },
                { name: 'Century Gothic', stack: "'Century Gothic', CenturyGothic, AppleGothic, sans-serif", type: 'System' }
            ]},
            { letter: 'D', fonts: [
                { name: 'Dubai', stack: "'Dubai', 'Segoe UI', sans-serif", type: 'System' }
            ]},
            { letter: 'E', fonts: [
                { name: 'Ebrima', stack: "'Ebrima', 'Segoe UI', sans-serif", type: 'System' },
                { name: 'Elephant', stack: "'Elephant', Georgia, serif", type: 'System' },
                { name: 'Engravers MT', stack: "'Engravers MT', 'Times New Roman', serif", type: 'System' }
            ]},
            { letter: 'F', fonts: [
                { name: 'Forte', stack: "'Forte', cursive, sans-serif", type: 'System' },
                { name: 'Franklin Gothic', stack: "'Franklin Gothic Medium', 'Franklin Gothic', 'Arial Narrow', Arial, sans-serif", type: 'System' },
                { name: 'Freestyle Script', stack: "'Freestyle Script', cursive", type: 'System' }
            ]},
            { letter: 'G', fonts: [
                { name: 'Garamond', stack: "'Garamond', 'EB Garamond', Georgia, serif", type: 'System' },
                { name: 'Georgia', stack: "'Georgia', Times, 'Times New Roman', serif", type: 'System' },
                { name: 'Gill Sans MT', stack: "'Gill Sans MT', 'Gill Sans', 'Gill Sans Nova', sans-serif", type: 'System' }
            ]},
            { letter: 'H', fonts: [
                { name: 'Haettenschweiler', stack: "'Haettenschweiler', Impact, sans-serif", type: 'System' },
                { name: 'Helvetica', stack: "'Helvetica', 'Helvetica Neue', Arial, sans-serif", type: 'System' },
                { name: 'High Tower Text', stack: "'High Tower Text', Georgia, serif", type: 'System' }
            ]},
            { letter: 'I', fonts: [
                { name: 'Impact', stack: "'Impact', Haettenschweiler, 'Arial Narrow Bold', sans-serif", type: 'System' },
                { name: 'Ink Free', stack: "'Ink Free', 'Comic Sans MS', cursive", type: 'System' },
                { name: 'Inter', stack: "'Inter', system-ui, -apple-system, sans-serif", type: 'Google' }
            ]},
            { letter: 'J', fonts: [
                { name: 'Javanese Text', stack: "'Javanese Text', 'Segoe UI', serif", type: 'System' },
                { name: 'Jokerman', stack: "'Jokerman', fantasy, sans-serif", type: 'System' },
                { name: 'Juice ITC', stack: "'Juice ITC', cursive, sans-serif", type: 'System' }
            ]},
            { letter: 'K', fonts: [
                { name: 'Kristen ITC', stack: "'Kristen ITC', 'Comic Sans MS', cursive", type: 'System' },
                { name: 'Kunstler Script', stack: "'Kunstler Script', cursive", type: 'System' }
            ]},
            { letter: 'L', fonts: [
                { name: 'Lato', stack: "'Lato', system-ui, sans-serif", type: 'Google' },
                { name: 'Lucida Console', stack: "'Lucida Console', 'Lucida Sans Typewriter', monaco, monospace", type: 'System' },
                { name: 'Lucida Sans', stack: "'Lucida Sans', 'Lucida Grande', 'Lucida Sans Unicode', sans-serif", type: 'System' }
            ]},
            { letter: 'M', fonts: [
                { name: 'Merriweather', stack: "'Merriweather', Georgia, serif", type: 'Google' },
                { name: 'Microsoft Sans Serif', stack: "'Microsoft Sans Serif', Arial, sans-serif", type: 'System' },
                { name: 'Montserrat', stack: "'Montserrat', system-ui, sans-serif", type: 'Google' }
            ]},
            { letter: 'N', fonts: [
                { name: 'Noto Sans', stack: "'Noto Sans', system-ui, sans-serif", type: 'Google' },
                { name: 'Noto Serif', stack: "'Noto Serif', Georgia, serif", type: 'Google' },
                { name: 'Nunito', stack: "'Nunito', system-ui, sans-serif", type: 'Google' }
            ]},
            { letter: 'O', fonts: [
                { name: 'OCR A Extended', stack: "'OCR A Extended', 'Courier New', monospace", type: 'System' },
                { name: 'Old English Text MT', stack: "'Old English Text MT', 'Times New Roman', serif", type: 'System' },
                { name: 'Open Sans', stack: "'Open Sans', system-ui, sans-serif", type: 'Google' }
            ]},
            { letter: 'P', fonts: [
                { name: 'Palatino Linotype', stack: "'Palatino Linotype', 'Book Antiqua', Palatino, serif", type: 'System' },
                { name: 'Playfair Display', stack: "'Playfair Display', Georgia, serif", type: 'Google' },
                { name: 'Poppins', stack: "'Poppins', system-ui, sans-serif", type: 'Google' }
            ]},
            { letter: 'Q', fonts: [
                { name: 'Quicksand', stack: "'Quicksand', system-ui, sans-serif", type: 'Google' }
            ]},
            { letter: 'R', fonts: [
                { name: 'Roboto', stack: "'Roboto', system-ui, sans-serif", type: 'Google' },
                { name: 'Roboto Mono', stack: "'Roboto Mono', ui-monospace, monospace", type: 'Google' },
                { name: 'Rockwell', stack: "'Rockwell', 'Courier Bold', Georgia, serif", type: 'System' }
            ]},
            { letter: 'S', fonts: [
                { name: 'Segoe UI', stack: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", type: 'System' },
                { name: 'Sitka', stack: "'Sitka Text', 'Sitka', Georgia, serif", type: 'System' },
                { name: 'Stencil', stack: "'Stencil', Impact, fantasy, sans-serif", type: 'System' }
            ]},
            { letter: 'T', fonts: [
                { name: 'Tahoma', stack: "'Tahoma', Verdana, Segoe, sans-serif", type: 'System' },
                { name: 'Times New Roman', stack: "'Times New Roman', Times, serif", type: 'System' },
                { name: 'Trebuchet MS', stack: "'Trebuchet MS', 'Lucida Grande', sans-serif", type: 'System' }
            ]},
            { letter: 'V', fonts: [
                { name: 'Verdana', stack: "'Verdana', Geneva, sans-serif", type: 'System' },
                { name: 'Viner Hand ITC', stack: "'Viner Hand ITC', cursive", type: 'System' },
                { name: 'Vivaldi', stack: "'Vivaldi', cursive", type: 'System' }
            ]},
            { letter: 'W', fonts: [
                { name: 'Wide Latin', stack: "'Wide Latin', Georgia, serif", type: 'System' },
                { name: 'Wingdings', stack: "'Wingdings', 'Zapf Dingbats', sans-serif", type: 'System' }
            ]},
            { letter: 'Y', fonts: [
                { name: 'Yu Gothic', stack: "'Yu Gothic', 'YuGothic', 'Meiryo', sans-serif", type: 'System' }
            ]}
        ];

        const ALL_FONTS_MAP = {};
        FONT_GROUPS.forEach(g => g.fonts.forEach(f => { ALL_FONTS_MAP[f.name] = f; }));

        const EMOJI_CATEGORIES = {
            'Smileys': ['😊','😂','😍','🥰','😎','🤔','😅','😇','🤩','😭','😴','🙌','👍','👎','🙏','👋','👌','🤝','💪','👏'],
            'Nature': ['🌿','🍃','🌻','🌳','🌞','🌙','✨','🔥','💧','🌈','🌸','🍀','🌾','🪵','☕','🍵','🍯','🌍'],
            'Celebration': ['❤️','💛','💚','🎉','🚀','💡','📌','⭐','💬','🎵','📸','🎨','🏆','💎','✅','⚡']
        };

        const REACTION_OPTIONS = ['❤️', '👍', '😂', '🌿', '🔥'];

        const STORIES_DATA = [];

        function getDefaultState() {
            return {
                activeContactId: null,
                filterTab: 'all',
                searchQuery: '',
                theme: 'light',
                wallpaper: 'acacia',
                fontFamily: 'Inter',
                soundEnabled: true,
                quickReplies: ['On my way!', 'Thanks! 🙏', 'Got it, will check.', 'Can we jump on a quick call?'],
                profile: { name: 'You', bio: 'Available on Acacia Messenger' },
                contacts: []
            };
        }

        let state = loadState();
        let composerMode = null; // { type: 'reply' | 'edit', messageId, text, senderLabel }
        let contextMenuContactId = null;
        let stagedFiles = []; // [{ kind: 'image'|'video'|'file', url, fileName, fileSize, fileObj }]
        let activeStagingIdx = 0;
        let activeDrawerTab = 'media';
        let lightboxItems = []; // [{ kind, url, caption, fileName }]
        let lightboxIdx = 0;
        let lightboxZoomed = false;
        let cameraStream = null;
        let mediaRecorder = null;
        let recordedChunks = [];
        let cameraRecInterval = null;
        let cameraRecSeconds = 0;
        let voiceRecordInterval = null;
        let voiceRecordSeconds = 0;
        let callInterval = null;
        let callSeconds = 0;
        let storyTimer = null;
        let activeStoryContactId = null;
        let inChatMatches = [];
        let inChatMatchIdx = -1;
        let newChatMode = 'direct';
        let authMode = 'signup';
        let forwardingMsgId = null;
        let selectedStoryBg = 'linear-gradient(135deg, #1B3B2B, #28523E)';

        function switchAuthMode(mode) {
            authMode = mode;
            const isSignup = mode === 'signup';
            document.getElementById('auth-heading').textContent = isSignup ? 'Create account' : 'Sign in';
            document.getElementById('auth-submit-btn').textContent = isSignup ? 'Create account' : 'Login';
            document.getElementById('auth-switch-label').textContent = isSignup ? 'Already have an account?' : "Don't have an account?";
            document.getElementById('auth-switch-link').textContent = isSignup ? 'Login' : 'Create account';
            document.querySelectorAll('.auth-signup-only').forEach(el => el.classList.toggle('hidden', !isSignup));
            document.getElementById('auth-tab-login').className = !isSignup
                ? 'px-3 py-1 rounded-lg text-xs font-semibold bg-white dark:bg-acacia-forest text-acacia-forest dark:text-acacia-gold shadow-sm transition-colors'
                : 'px-3 py-1 rounded-lg text-xs font-semibold text-stone-600 dark:text-stone-300 transition-colors';
            document.getElementById('auth-tab-signup').className = isSignup
                ? 'px-3 py-1 rounded-lg text-xs font-semibold bg-white dark:bg-acacia-forest text-acacia-forest dark:text-acacia-gold shadow-sm transition-colors'
                : 'px-3 py-1 rounded-lg text-xs font-semibold text-stone-600 dark:text-stone-300 transition-colors';
        }

        const AUTH_KEY = 'loggedInUser';

        async function handleAuthSubmit(e) {
            e.preventDefault();
            const val = id => document.getElementById(id).value.trim();
            const button = document.getElementById('auth-submit-btn');
            const signup = authMode === 'signup';
            if (signup && val('auth-password') !== val('auth-confirm-password')) return showToast('Passwords do not match');
            if (signup || !val('auth-org')) {
                // a Messenger account: made and checked here, no Books needed
                button.disabled = true;
                const error = await window.acxChat.account(signup
                    ? ['acxm_register', { p_name: val('auth-fullname'), p_phone: val('auth-phone'), p_email: val('auth-email'), p_password: val('auth-password') }]
                    : ['acxm_signin', { p_email: val('auth-email'), p_password: val('auth-password') }]);
                button.disabled = false;
                if (error) return showToast(error);
                document.getElementById('auth-password').value = '';
                dismissAuthModal();
                return hideLanding();
            }
            if (val('auth-phone').replace(/\D/g, '').length < 9) return showToast('Enter your phone number');
            button.disabled = true;
            button.textContent = 'Signing in…';
            const result = await window.acaciaSync.login(val('auth-org'), val('auth-email').toLowerCase(), val('auth-password'));
            button.disabled = false;
            button.textContent = 'Login';
            if (!result.ok) return showToast(result.error);
            window.acxChat.join(val('auth-password'), val('auth-phone'));
            document.getElementById('auth-password').value = '';
            dismissAuthModal();
            hideLanding();
        }

        document.getElementById('auth-form').addEventListener('submit', handleAuthSubmit);

        // ----- Landing page (shared Acacia home page) -----
        function isSignedIn() {
            try { return !!localStorage.getItem(AUTH_KEY) && !!localStorage.getItem('acx_sessions'); } catch (e) { return false; }
        }

        function showLanding() {
            const frame = document.getElementById('acacia-landing');
            frame.classList.remove('hidden');
            try { frame.contentWindow.refreshSignInLabel?.(); } catch (e) { /* opened from a file */ }
        }

        function hideLanding() {
            document.getElementById('acacia-landing').classList.add('hidden');
        }

        function openAuth(mode) {
            if (isSignedIn()) return hideLanding();
            switchAuthMode(mode);
            document.getElementById('auth-modal').classList.remove('hidden');
        }

        // Hooks the landing page calls
        window.showRegisterForm = () => openAuth('signup');
        window.acaciaHideLanding = hideLanding;
        window.openLogin = () => openAuth('login');
        window.showRegisterForm = () => openAuth('signup');
        window.choosePlan = () => openAuth('signup');
        window.addEventListener('message', e => {
            if (e.source !== document.getElementById('acacia-landing').contentWindow) return;
            if (e.data?.acx === 'login') openAuth('login');
            if (e.data?.acx === 'register') openAuth('signup');
        });

        if (!isSignedIn()) showLanding();

        function dismissAuthModal() {
            document.getElementById('auth-modal')?.classList.add('hidden');
        }

        // ================= PERSISTENCE & AUDIO =================
        function loadState() {
            try {
                const raw = localStorage.getItem(STORAGE_KEY);
                if (raw) {
                    const parsed = JSON.parse(raw);
                    if (parsed && Array.isArray(parsed.contacts)) {
                        return parsed;
                    }
                }
            } catch (e) { /* fallback to default */ }
            return getDefaultState();
        }

        function saveState() {
            try {
                // Strip ephemeral blob: URLs / oversized video data URLs before persisting to avoid quota crashes
                const safeCopy = JSON.parse(JSON.stringify(state));
                safeCopy.contacts.forEach(c => {
                    c.messages.forEach(m => {
                        if (m.mediaUrl && (m.mediaUrl.startsWith('blob:') || (m.type === 'video' && m.mediaUrl.length > 500000))) {
                            m.mediaUrl = '';
                        }
                        if (m.mediaItems) {
                            m.mediaItems = m.mediaItems.map(it => ({
                                ...it,
                                url: (it.url && it.url.startsWith('blob:')) ? '' : it.url
                            }));
                        }
                    });
                });
                localStorage.setItem(STORAGE_KEY, JSON.stringify(safeCopy));
            } catch (e) {
                showToast('Media kept for this session (storage quota reached).');
            }
        }

        function formatFileSize(bytes) {
            if (!bytes && bytes !== 0) return '';
            if (bytes < 1024) return bytes + ' B';
            if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
            return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
        }

        function playTone(type) {
            if (!state.soundEnabled) return;
            try {
                const ctx = new (window.AudioContext || window.webkitAudioContext)();
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.type = 'sine';
                osc.frequency.value = type === 'send' ? 520 : 680;
                gain.gain.setValueAtTime(0.06, ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);
                osc.start();
                osc.stop(ctx.currentTime + 0.15);
            } catch (e) {}
        }

        // ================= HELPERS =================
        function activeContact() {
            return state.contacts.find(c => c.id === state.activeContactId) || state.contacts[0];
        }

        function formatTimeNow() {
            return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        }

        function formatDuration(sec) {
            const m = Math.floor(sec / 60);
            const s = sec % 60;
            return `${m}:${s.toString().padStart(2, '0')}`;
        }

        function escapeHtml(str) {
            const d = document.createElement('div');
            d.textContent = str;
            return d.innerHTML;
        }

        // Safe rich text formatter: clickable URLs, *bold*, _italic_, and `code`
        function formatMessageText(raw) {
            if (!raw) return '';
            let safe = escapeHtml(raw);
            safe = safe.replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer" class="underline underline-offset-2 opacity-95 hover:opacity-100">$1</a>');
            safe = safe.replace(/`([^`\n]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-black/15 font-mono text-[12px]">$1</code>');
            safe = safe.replace(/\*([^*\n]+)\*/g, '<strong class="font-semibold">$1</strong>');
            safe = safe.replace(/\b_([^_\n]+)_\b/g, '<em class="italic">$1</em>');
            return safe;
        }

        // Export the active conversation as a clean .txt transcript
        function exportActiveChat() {
            const c = activeContact();
            if (!c) { showToast('No active chat to export'); return; }
            const lines = [
                `Acacia Messenger — Chat Transcript: ${c.name}`,
                `Exported: ${new Date().toLocaleString()}`,
                '------------------------------------------------------------',
                ''
            ];
            c.messages.forEach(m => {
                const who = m.sender === 'me' ? (state.profile.name || 'You') : (m.senderName || c.name);
                const body = m.text || (m.type === 'file' ? `[File: ${m.fileName}]` : `[${m.type}]`);
                lines.push(`[${m.time}] ${who}: ${body}`);
            });
            const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `acacia-chat-${c.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
            a.click();
            URL.revokeObjectURL(url);
            showToast('Chat transcript exported');
        }

        let toastTimeout;
        function showToast(msg) {
            const el = document.getElementById('toast');
            document.getElementById('toast-text').textContent = msg;
            el.classList.remove('opacity-0');
            el.classList.add('opacity-100');
            clearTimeout(toastTimeout);
            toastTimeout = setTimeout(() => {
                el.classList.remove('opacity-100');
                el.classList.add('opacity-0');
            }, 2500);
        }

        function closeModal(id) {
            document.getElementById(id).classList.add('hidden');
        }

        function applyThemeAndWallpaper() {
            if (state.theme === 'dark') {
                document.documentElement.classList.add('dark');
            } else {
                document.documentElement.classList.remove('dark');
            }
            const chatArea = document.getElementById('chat-area');
            chatArea.classList.remove('wallpaper-cream', 'wallpaper-acacia', 'wallpaper-forest', 'wallpaper-pure');
            chatArea.classList.add(`wallpaper-${state.wallpaper || 'acacia'}`);
            applyFontFamily(state.fontFamily || 'Inter');
        }

        function applyFontFamily(fontName) {
            const fontObj = ALL_FONTS_MAP[fontName] || ALL_FONTS_MAP['Inter'];
            document.body.style.fontFamily = fontObj.stack;
            const previewEl = document.getElementById('font-preview-text');
            const previewName = document.getElementById('font-preview-name');
            if (previewEl) previewEl.style.fontFamily = fontObj.stack;
            if (previewName) previewName.textContent = fontObj.name;
        }

        function selectFont(fontName) {
            if (!ALL_FONTS_MAP[fontName]) return;
            state.fontFamily = fontName;
            applyFontFamily(fontName);
            renderFontSelector(document.getElementById('font-search-input')?.value || '');
            saveState();
        }

        function renderFontSelector(query = '') {
            const container = document.getElementById('font-list-container');
            if (!container) return;
            const q = query.trim().toLowerCase();
            const current = state.fontFamily || 'Inter';

            const html = FONT_GROUPS.map(group => {
                const matched = group.fonts.filter(f => !q || f.name.toLowerCase().includes(q));
                if (matched.length === 0) return '';
                return `
                    <div>
                        <p class="text-[10px] font-bold uppercase tracking-wider text-stone-400 px-1 mb-1">${group.letter}</p>
                        <div class="grid grid-cols-1 gap-1">
                            ${matched.map(f => {
                                const isSel = f.name === current;
                                return `
                                    <button type="button" onclick="selectFont('${f.name.replace(/'/g, "\\'")}')"
                                        class="w-full px-3 py-2 rounded-xl border text-left flex items-center justify-between transition-all ${
                                            isSel
                                            ? 'bg-acacia-lightGold dark:bg-acacia-forestLight border-acacia-gold ring-1 ring-acacia-gold'
                                            : 'bg-white dark:bg-acacia-forestDark/60 border-stone-200 dark:border-acacia-forestLight hover:border-acacia-gold/60'
                                        }">
                                        <span class="text-sm truncate text-stone-800 dark:text-stone-100" style="font-family: ${f.stack}">${f.name}</span>
                                        <span class="text-[9px] font-semibold px-1.5 py-0.5 rounded-full ml-2 flex-shrink-0 ${
                                            f.type === 'Google'
                                            ? 'bg-acacia-forest/10 dark:bg-acacia-gold/20 text-acacia-forest dark:text-acacia-amber'
                                            : 'bg-stone-100 dark:bg-stone-700/50 text-stone-500 dark:text-stone-300'
                                        }">${f.type}</span>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;
            }).join('');

            container.innerHTML = html || `<p class="text-xs text-stone-400 text-center py-4">No fonts found for "${escapeHtml(query)}"</p>`;
        }

        // ================= RENDER: STORIES, SIDEBAR, HEADER =================
        function renderStories() {
            const strip = document.getElementById('stories-strip');
            const addBtn = `
                <button onclick="openCreateStoryModal()" class="flex flex-col items-center gap-1 flex-shrink-0 group">
                    <div class="w-12 h-12 rounded-full bg-acacia-cream dark:bg-acacia-forestDark border-2 border-dashed border-acacia-gold/70 group-hover:border-acacia-gold flex items-center justify-center text-acacia-gold transition-colors">
                        <i data-lucide="plus" class="w-5 h-5"></i>
                    </div>
                    <span class="text-[10px] font-medium text-stone-600 dark:text-stone-300 truncate w-12 text-center">My Status</span>
                </button>
            `;
            const items = STORIES_DATA.map(s => `
                <button onclick="openStory('${s.id}')" class="flex flex-col items-center gap-1 flex-shrink-0 group">
                    <div class="p-0.5 rounded-full bg-gradient-to-tr from-acacia-gold to-acacia-amber group-hover:scale-105 transition-transform">
                        <img src="${s.avatar}" alt="${escapeHtml(s.name)}" class="w-11 h-11 rounded-full object-cover border-2 border-white dark:border-acacia-forest">
                    </div>
                    <span class="text-[10px] font-medium text-stone-600 dark:text-stone-300 truncate w-12 text-center">${escapeHtml(s.name)}</span>
                </button>
            `).join('');
            strip.innerHTML = addBtn + (items || `<p class="text-[11px] text-stone-400 pl-1">Tap + to share a status update</p>`);
            lucide.createIcons();
        }

        function openCreateStoryModal() {
            document.getElementById('story-compose-input').value = '';
            document.getElementById('story-compose-text-preview').textContent = "Share what's on your mind...";
            document.getElementById('create-story-modal').classList.remove('hidden');
        }

        function renderContactList() {
            const container = document.getElementById('contact-list');
            const q = state.searchQuery.toLowerCase();

            // Update live counts on filter tabs
            const unreadTotal = state.contacts.filter(c => c.unread > 0).length;
            const starredTotal = state.contacts.filter(c => c.messages.some(m => m.starred)).length;
            const unreadBtn = document.querySelector('.tab-btn[data-tab="unread"]');
            const starredBtn = document.querySelector('.tab-btn[data-tab="starred"]');
            if (unreadBtn) unreadBtn.textContent = unreadTotal > 0 ? `Unread (${unreadTotal})` : 'Unread';
            if (starredBtn) starredBtn.textContent = starredTotal > 0 ? `Starred (${starredTotal})` : 'Starred';

            if (state.contacts.length === 0) {
                container.innerHTML = `<div class="p-8 text-center text-xs text-stone-400">No conversations yet. Click the <span class="font-semibold text-acacia-gold">+</span> button above to start a chat.</div>`;
                return;
            }

            let list = state.contacts.filter(c => {
                const matchesSearch = !q ||
                    c.name.toLowerCase().includes(q) ||
                    c.messages.some(m => (m.text || '').toLowerCase().includes(q));
                if (!matchesSearch) return false;
                if (state.filterTab === 'unread') return c.unread > 0;
                if (state.filterTab === 'groups') return c.isGroup;
                if (state.filterTab === 'starred') return c.messages.some(m => m.starred);
                return true;
            });

            // Sort pinned chats to top
            list.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

            if (list.length === 0) {
                container.innerHTML = `<div class="p-8 text-center text-xs text-stone-400">No conversations match this filter.</div>`;
                return;
            }

            container.innerHTML = list.map(contact => {
                const isActive = contact.id === state.activeContactId;
                const lastMsg = contact.messages[contact.messages.length - 1];
                let previewText = 'No messages yet';
                if (lastMsg) {
                    const prefix = lastMsg.sender === 'me' ? 'You: ' : '';
                    if (lastMsg.type === 'image') previewText = prefix + '📷 Photo';
                    else if (lastMsg.type === 'video') previewText = prefix + '🎬 Video';
                    else if (lastMsg.type === 'gallery') previewText = prefix + `🖼️ ${lastMsg.mediaItems?.length || 2} media items`;
                    else if (lastMsg.type === 'file') previewText = prefix + `📄 ${lastMsg.fileName || 'Document'}`;
                    else if (lastMsg.type === 'voice') previewText = prefix + `🎤 Voice (${lastMsg.duration})`;
                    else if (lastMsg.type === 'poll') previewText = prefix + `📊 Poll: ${lastMsg.poll?.question || ''}`;
                    else if (lastMsg.type === 'location') previewText = prefix + `📍 Location shared`;
                    else previewText = prefix + (lastMsg.text || '');
                }

                return `
                    <div onclick="selectContact('${contact.id}')" oncontextmenu="openContextMenu(event, '${contact.id}')"
                        class="flex items-center gap-3 p-2.5 rounded-2xl cursor-pointer transition-all group ${
                            isActive
                            ? 'bg-acacia-lightGold/80 dark:bg-acacia-forestLight border border-acacia-gold/40 shadow-sm'
                            : 'hover:bg-acacia-cream dark:hover:bg-acacia-forestDark/60 border border-transparent'
                        }">
                        <div class="relative flex-shrink-0">
                            <img src="${contact.avatar}" alt="${escapeHtml(contact.name)}" class="w-11 h-11 rounded-full object-cover ring-2 ${isActive ? 'ring-acacia-gold' : 'ring-transparent'}">
                            ${contact.online ? `<span class="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-acacia-forest"></span>` : ''}
                        </div>
                        <div class="flex-1 min-w-0">
                            <div class="flex items-center justify-between gap-2">
                                <div class="flex items-center gap-1 min-w-0">
                                    ${contact.pinned ? `<i data-lucide="pin" class="w-3 h-3 text-acacia-gold flex-shrink-0"></i>` : ''}
                                    <h3 class="font-semibold text-sm text-stone-900 dark:text-acacia-cream truncate">${escapeHtml(contact.name)}</h3>
                                    ${contact.muted ? `<i data-lucide="bell-off" class="w-3 h-3 text-stone-400 flex-shrink-0"></i>` : ''}
                                </div>
                                <span class="text-[10px] text-stone-400 flex-shrink-0">${lastMsg ? lastMsg.time : ''}</span>
                            </div>
                            <div class="flex items-center justify-between gap-2 mt-0.5">
                                <p class="text-xs text-stone-500 dark:text-stone-400 truncate">${escapeHtml(previewText)}</p>
                                ${contact.unread > 0 ? `<span class="px-1.5 py-0.5 min-w-[18px] text-center rounded-full bg-acacia-gold text-white text-[10px] font-bold flex-shrink-0">${contact.unread}</span>` : ''}
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
            lucide.createIcons();
        }

        function renderHeaderAndDrawer() {
            const c = activeContact();
            if (!c) return;

            document.getElementById('active-avatar').src = c.avatar;
            document.getElementById('active-name').textContent = c.name;
            document.getElementById('active-muted-icon').classList.toggle('hidden', !c.muted);
            document.getElementById('active-status-text').textContent = c.isGroup ? `${(c.members || []).length} members` : (c.online ? 'Online' : 'Offline');
            document.getElementById('active-status-text').className = (c.online || c.isGroup)
                ? 'text-xs text-emerald-600 dark:text-emerald-400 font-medium truncate'
                : 'text-xs text-stone-400 font-medium truncate';
            document.getElementById('active-status-dot').className = c.online
                ? 'absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-acacia-forest'
                : 'hidden';

            // Pinned Message Banner
            const pinnedBanner = document.getElementById('pinned-banner');
            const pinnedMsg = c.pinnedMessageId ? c.messages.find(m => m.id === c.pinnedMessageId) : null;
            if (pinnedMsg) {
                document.getElementById('pinned-banner-text').textContent = pinnedMsg.type === 'image' ? '📷 Photo' : (pinnedMsg.type === 'voice' ? '🎤 Voice message' : pinnedMsg.text);
                pinnedBanner.classList.remove('hidden');
            } else {
                pinnedBanner.classList.add('hidden');
            }

            // Right Info Drawer
            document.getElementById('drawer-avatar').src = c.avatar;
            document.getElementById('drawer-name').textContent = c.name;
            document.getElementById('drawer-role').textContent = c.role || '';
            document.getElementById('drawer-status').textContent = c.isGroup ? 'Group conversation' : (c.online ? 'Active now' : 'Last seen recently');
            document.getElementById('drawer-bio').textContent = c.bio || 'No bio available.';
            document.getElementById('drawer-pin-label').textContent = c.pinned ? 'Unpin' : 'Pin';
            document.getElementById('drawer-mute-label').textContent = c.muted ? 'Unmute' : 'Mute';

            // Group Members
            const memSection = document.getElementById('drawer-members-section');
            if (c.isGroup && c.members) {
                memSection.classList.remove('hidden');
                document.getElementById('drawer-members-list').innerHTML = c.members.map(m => `
                    <div class="flex items-center gap-2 p-1.5 rounded-lg bg-acacia-cream dark:bg-acacia-forestDark">
                        <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                        <span class="text-stone-700 dark:text-stone-200 font-medium">${escapeHtml(m)}</span>
                    </div>
                `).join('');
            } else {
                memSection.classList.add('hidden');
            }

            // Shared Media Grid
            const images = c.messages.filter(m => m.type === 'image' && m.mediaUrl);
            document.getElementById('drawer-media-count').textContent = images.length;
            const mediaGrid = document.getElementById('drawer-media-grid');
            if (images.length === 0) {
                mediaGrid.innerHTML = `<div class="col-span-3 text-center py-4 text-[11px] text-stone-400 bg-acacia-cream/50 dark:bg-acacia-forestDark/50 rounded-xl">No shared images yet</div>`;
            } else {
                mediaGrid.innerHTML = images.map(img => `
                    <img src="${img.mediaUrl}" onclick="openLightbox('${img.mediaUrl}')" class="aspect-square w-full object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity shadow-sm">
                `).join('');
            }

            // Shared Files List
            const files = c.messages.filter(m => m.type === 'file');
            document.getElementById('drawer-files-count').textContent = files.length;
            const filesList = document.getElementById('drawer-files-list');
            if (files.length === 0) {
                filesList.innerHTML = `<p class="text-[11px] text-stone-400 text-center py-3">No shared files yet</p>`;
            } else {
                filesList.innerHTML = files.map(f => `
                    <a href="${f.fileUrl || '#'}" download="${escapeHtml(f.fileName || 'file')}" class="flex items-center gap-2.5 p-2 rounded-xl bg-acacia-cream dark:bg-acacia-forestDark hover:bg-acacia-lightGold/70 transition-colors">
                        <span class="w-8 h-8 rounded-lg bg-acacia-forest text-acacia-gold flex items-center justify-center flex-shrink-0"><i data-lucide="file-text" class="w-4 h-4"></i></span>
                        <div class="min-w-0 flex-1">
                            <p class="text-xs font-semibold truncate text-stone-800 dark:text-stone-100">${escapeHtml(f.fileName || 'Document')}</p>
                            <p class="text-[10px] text-stone-400">${escapeHtml(f.fileSize || 'File')} • ${f.time}</p>
                        </div>
                    </a>
                `).join('');
            }

            // Shared Links List
            const urlRegex = /(https?:\/\/[^\s]+)/g;
            const links = [];
            c.messages.forEach(m => {
                if (m.text) {
                    const found = m.text.match(urlRegex);
                    if (found) found.forEach(u => links.push({ url: u, time: m.time }));
                }
            });
            document.getElementById('drawer-links-count').textContent = links.length;
            const linksList = document.getElementById('drawer-links-list');
            if (links.length === 0) {
                linksList.innerHTML = `<p class="text-[11px] text-stone-400 text-center py-3">No shared links yet</p>`;
            } else {
                linksList.innerHTML = links.map(l => `
                    <a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2.5 p-2 rounded-xl bg-acacia-cream dark:bg-acacia-forestDark hover:bg-acacia-lightGold/70 transition-colors">
                        <span class="w-8 h-8 rounded-lg bg-acacia-gold/20 text-acacia-gold flex items-center justify-center flex-shrink-0"><i data-lucide="link" class="w-4 h-4"></i></span>
                        <div class="min-w-0 flex-1">
                            <p class="text-xs font-medium truncate text-acacia-forest dark:text-acacia-amber">${escapeHtml(l.url)}</p>
                            <p class="text-[10px] text-stone-400">${l.time}</p>
                        </div>
                    </a>
                `).join('');
            }

            // Starred Messages
            const starred = c.messages.filter(m => m.starred);
            document.getElementById('drawer-starred-count').textContent = starred.length;
            const starredList = document.getElementById('drawer-starred-list');
            if (starred.length === 0) {
                starredList.innerHTML = `<p class="text-[11px] text-stone-400 text-center py-2">No starred messages yet</p>`;
            } else {
                starredList.innerHTML = starred.map(s => `
                    <button onclick="jumpToMessage('${s.id}')" class="w-full text-left p-2 rounded-xl bg-acacia-cream dark:bg-acacia-forestDark hover:bg-acacia-lightGold dark:hover:bg-acacia-forestLight transition-colors">
                        <p class="text-xs text-stone-700 dark:text-stone-200 truncate">${escapeHtml(s.text || 'Media message')}</p>
                        <p class="text-[10px] text-acacia-gold mt-0.5">${s.time}</p>
                    </button>
                `).join('');
            }
        }

        function renderMessages() {
            const c = activeContact();
            const container = document.getElementById('message-thread');

            if (!c) {
                container.innerHTML = `
                    <div class="h-full flex flex-col items-center justify-center text-center p-8 text-stone-400">
                        <div class="w-16 h-16 rounded-2xl bg-acacia-lightGold dark:bg-acacia-forest flex items-center justify-center text-acacia-gold mb-3 shadow-sm">
                            <i data-lucide="message-circle" class="w-8 h-8"></i>
                        </div>
                        <p class="font-semibold text-stone-600 dark:text-stone-300">Welcome to Acacia Messenger</p>
                        <p class="text-xs mt-1">Click the new chat button in the sidebar to start a conversation.</p>
                    </div>
                `;
                lucide.createIcons();
                return;
            }

            if (c.messages.length === 0) {
                container.innerHTML = `
                    <div class="h-full flex flex-col items-center justify-center text-center p-8 text-stone-400">
                        <div class="w-16 h-16 rounded-2xl bg-acacia-lightGold dark:bg-acacia-forest flex items-center justify-center text-acacia-gold mb-3 shadow-sm">
                            <i data-lucide="message-square" class="w-8 h-8"></i>
                        </div>
                        <p class="font-semibold text-stone-600 dark:text-stone-300">No messages yet</p>
                        <p class="text-xs mt-1">Say hello to ${escapeHtml(c.name)} to start the conversation.</p>
                    </div>
                `;
                lucide.createIcons();
                return;
            }

            const searchVal = (document.getElementById('inchat-search-input')?.value || '').trim().toLowerCase();

            container.innerHTML = c.messages.map(msg => {
                const isMe = msg.sender === 'me';
                const isMatch = searchVal && (msg.text || '').toLowerCase().includes(searchVal);

                // Reply quote HTML
                let replyHtml = '';
                if (msg.replyTo) {
                    replyHtml = `
                        <div onclick="jumpToMessage('${msg.replyTo.id}')" class="mb-1.5 px-2.5 py-1.5 rounded-lg text-[11px] border-l-2 cursor-pointer ${
                            isMe ? 'bg-black/15 dark:bg-black/15 border-acacia-amber text-white/90 dark:text-acacia-forestDark' : 'bg-acacia-cream dark:bg-acacia-forestDark border-acacia-gold text-stone-600 dark:text-stone-300'
                        }">
                            <p class="font-bold opacity-80">${escapeHtml(msg.replyTo.senderLabel)}</p>
                            <p class="truncate opacity-75">${escapeHtml(msg.replyTo.text)}</p>
                        </div>
                    `;
                }

                // Body content by type
                let contentHtml = '';
                if (msg.type === 'image') {
                    contentHtml = msg.mediaUrl
                        ? `<img src="${msg.mediaUrl}" onclick="openLightboxByUrl('${msg.mediaUrl}')" class="rounded-xl max-w-[260px] w-full object-cover cursor-zoom-in mb-1 shadow-sm">`
                        : `<div class="rounded-xl p-4 bg-black/10 text-xs italic">📷 Photo (session expired)</div>`;
                    if (msg.text) contentHtml += `<p class="whitespace-pre-wrap break-words mt-1">${escapeHtml(msg.text)}</p>`;
                } else if (msg.type === 'video') {
                    contentHtml = msg.mediaUrl
                        ? `<div class="relative rounded-xl overflow-hidden bg-black max-w-[280px] shadow-sm mb-1 group/vid">
                            <video src="${msg.mediaUrl}" controls class="w-full max-h-60 object-contain"></video>
                            <button type="button" onclick="openLightboxByUrl('${msg.mediaUrl}')" title="Expand Video" class="absolute top-2 right-2 p-1.5 rounded-lg bg-black/60 hover:bg-black/80 text-white opacity-0 group-hover/vid:opacity-100 transition-opacity">
                                <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>
                            </button>
                        </div>`
                        : `<div class="rounded-xl p-4 bg-black/10 text-xs italic">🎬 Video (session expired)</div>`;
                    if (msg.text) contentHtml += `<p class="whitespace-pre-wrap break-words mt-1">${escapeHtml(msg.text)}</p>`;
                } else if (msg.type === 'gallery' && Array.isArray(msg.mediaItems)) {
                    const cols = msg.mediaItems.length === 1 ? 'grid-cols-1' : 'grid-cols-2';
                    contentHtml = `<div class="grid ${cols} gap-1.5 max-w-[300px] mb-1">
                        ${msg.mediaItems.map(it => it.kind === 'video'
                            ? `<button type="button" onclick="openLightboxByUrl('${it.url}')" class="relative aspect-square rounded-lg overflow-hidden bg-black">
                                <video src="${it.url}" class="w-full h-full object-cover opacity-80"></video>
                                <span class="absolute inset-0 flex items-center justify-center bg-black/30"><i data-lucide="play" class="w-6 h-6 text-white fill-current"></i></span>
                            </button>`
                            : `<img src="${it.url}" onclick="openLightboxByUrl('${it.url}')" class="aspect-square w-full object-cover rounded-lg cursor-zoom-in">`
                        ).join('')}
                    </div>`;
                    if (msg.text) contentHtml += `<p class="whitespace-pre-wrap break-words mt-1">${escapeHtml(msg.text)}</p>`;
                } else if (msg.type === 'file') {
                    contentHtml = `
                        <div class="flex items-center gap-3 p-2.5 rounded-xl min-w-[210px] ${isMe ? 'bg-black/15' : 'bg-acacia-cream dark:bg-acacia-forestDark'}">
                            <div class="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${isMe ? 'bg-acacia-gold text-acacia-forestDark' : 'bg-acacia-forest text-acacia-gold'}">
                                <i data-lucide="file-text" class="w-5 h-5"></i>
                            </div>
                            <div class="flex-1 min-w-0">
                                <p class="text-xs font-semibold truncate">${escapeHtml(msg.fileName || 'Document')}</p>
                                <p class="text-[10px] opacity-75">${escapeHtml(msg.fileSize || 'File')}</p>
                            </div>
                            <a href="${msg.fileUrl || '#'}" download="${escapeHtml(msg.fileName || 'file')}" class="p-2 rounded-lg hover:bg-black/10 transition-colors" title="Download">
                                <i data-lucide="download" class="w-4 h-4"></i>
                            </a>
                        </div>
                        ${msg.text ? `<p class="whitespace-pre-wrap break-words mt-1.5">${escapeHtml(msg.text)}</p>` : ''}
                    `;
                } else if (msg.type === 'voice') {
                    contentHtml = `
                        <div class="flex items-center gap-3 min-w-[190px] py-0.5">
                            <button onclick="playVoiceNote(this, '${msg.id}')" class="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${isMe ? 'bg-acacia-gold text-acacia-forestDark' : 'bg-acacia-forest text-acacia-gold'}">
                                <i data-lucide="play" class="w-4 h-4 fill-current"></i>
                            </button>
                            <div class="flex-1 space-y-1">
                                <div class="flex items-center gap-0.5 h-5">
                                    ${[40,75,55,90,60,35,80,65,50,85,45,70].map(h => `<span class="w-1 rounded-full ${isMe ? 'bg-acacia-lightGold/70 dark:bg-acacia-forestDark/50' : 'bg-acacia-gold/70'}" style="height:${h}%"></span>`).join('')}
                                </div>
                                <div class="w-full h-1 bg-black/15 rounded-full overflow-hidden">
                                    <div id="vp-${msg.id}" class="h-full w-0 bg-acacia-amber transition-all duration-150"></div>
                                </div>
                            </div>
                            <span class="text-[11px] font-mono opacity-80">${msg.duration || '0:05'}</span>
                        </div>
                    `;
                } else if (msg.type === 'poll' && msg.poll) {
                    const totalVotes = msg.poll.options.reduce((sum, o) => sum + (o.votes || 0), 0);
                    contentHtml = `
                        <div class="min-w-[230px] max-w-[280px] space-y-2">
                            <p class="font-semibold text-sm flex items-center gap-1.5">
                                <i data-lucide="bar-chart-2" class="w-4 h-4 text-acacia-amber flex-shrink-0"></i>
                                <span>${escapeHtml(msg.poll.question)}</span>
                            </p>
                            <div class="space-y-1.5">
                                ${msg.poll.options.map((opt, idx) => {
                                    const pct = totalVotes > 0 ? Math.round(((opt.votes || 0) / totalVotes) * 100) : 0;
                                    const isVoted = msg.poll.myVote === idx;
                                    return `
                                        <button type="button" onclick="votePoll('${msg.id}', ${idx})" class="relative w-full text-left px-3 py-2 rounded-xl overflow-hidden border transition-all ${
                                            isVoted ? 'border-acacia-amber ring-1 ring-acacia-amber' : 'border-black/15 dark:border-white/15'
                                        } ${isMe ? 'bg-black/15' : 'bg-acacia-cream dark:bg-acacia-forestDark'}">
                                            <span class="absolute inset-y-0 left-0 bg-acacia-gold/30 transition-all duration-300" style="width:${pct}%"></span>
                                            <span class="relative flex items-center justify-between text-xs gap-2">
                                                <span class="font-medium truncate">${isVoted ? '✓ ' : ''}${escapeHtml(opt.label)}</span>
                                                <span class="font-mono text-[10px] opacity-80 flex-shrink-0">${pct}% (${opt.votes || 0})</span>
                                            </span>
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                            <p class="text-[10px] opacity-75">${totalVotes} vote${totalVotes === 1 ? '' : 's'}</p>
                        </div>
                    `;
                } else if (msg.type === 'location' && msg.location) {
                    const mapsUrl = `https://www.google.com/maps?q=${msg.location.lat},${msg.location.lng}`;
                    contentHtml = `
                        <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" class="block min-w-[220px] rounded-xl overflow-hidden border ${isMe ? 'border-white/15 bg-black/15' : 'border-stone-200 dark:border-acacia-forestLight bg-acacia-cream dark:bg-acacia-forestDark'} hover:opacity-95 transition-opacity">
                            <div class="h-24 bg-gradient-to-br from-emerald-800 via-acacia-forest to-acacia-forestDark flex items-center justify-center relative">
                                <div class="w-10 h-10 rounded-full bg-acacia-amber/25 flex items-center justify-center">
                                    <i data-lucide="map-pin" class="w-6 h-6 text-acacia-amber"></i>
                                </div>
                            </div>
                            <div class="p-2.5">
                                <p class="text-xs font-semibold truncate">${escapeHtml(msg.location.label || 'Shared Location')}</p>
                                <p class="text-[10px] opacity-75 font-mono">${msg.location.lat.toFixed(4)}, ${msg.location.lng.toFixed(4)}</p>
                            </div>
                        </a>
                    `;
                } else {
                    contentHtml = `<p class="whitespace-pre-wrap break-words">${formatMessageText(msg.text)}</p>`;
                }

                // Reactions
                const reactionsHtml = (msg.reactions && msg.reactions.length > 0) ? `
                    <div class="flex flex-wrap gap-1 mt-1 ${isMe ? 'justify-end' : 'justify-start'}">
                        ${msg.reactions.map(r => `<button onclick="toggleReaction('${msg.id}','${r}')" class="text-xs bg-white dark:bg-acacia-forest border border-stone-200 dark:border-acacia-forestLight px-1.5 py-0.5 rounded-full shadow-sm hover:scale-110 transition-transform">${r}</button>`).join('')}
                    </div>
                ` : '';

                // Action Toolbar on Hover
                const actionsHtml = `
                    <div class="opacity-0 group-hover:opacity-100 transition-opacity flex items-center bg-white dark:bg-acacia-forest border border-stone-200 dark:border-acacia-forestLight rounded-full px-1 py-0.5 shadow-md gap-0.5 flex-shrink-0 z-10">
                        ${REACTION_OPTIONS.slice(0,3).map(e => `<button onclick="toggleReaction('${msg.id}','${e}')" class="hover:scale-125 transition-transform text-xs px-1">${e}</button>`).join('')}
                        <span class="w-px h-3 bg-stone-200 dark:bg-acacia-forestLight mx-0.5"></span>
                        <button onclick="startReply('${msg.id}')" title="Reply" class="p-1 rounded-full hover:bg-stone-100 dark:hover:bg-acacia-forestLight text-stone-500"><i data-lucide="reply" class="w-3.5 h-3.5"></i></button>
                        <button onclick="openForwardModal('${msg.id}')" title="Forward" class="p-1 rounded-full hover:bg-stone-100 dark:hover:bg-acacia-forestLight text-stone-500"><i data-lucide="forward" class="w-3.5 h-3.5"></i></button>
                        <button onclick="toggleStar('${msg.id}')" title="Star" class="p-1 rounded-full hover:bg-stone-100 dark:hover:bg-acacia-forestLight ${msg.starred ? 'text-acacia-gold' : 'text-stone-500'}"><i data-lucide="star" class="w-3.5 h-3.5 ${msg.starred ? 'fill-current' : ''}"></i></button>
                        <button onclick="pinMessage('${msg.id}')" title="Pin" class="p-1 rounded-full hover:bg-stone-100 dark:hover:bg-acacia-forestLight text-stone-500"><i data-lucide="pin" class="w-3.5 h-3.5"></i></button>
                        <button onclick="copyMessage('${msg.id}')" title="Copy" class="p-1 rounded-full hover:bg-stone-100 dark:hover:bg-acacia-forestLight text-stone-500"><i data-lucide="copy" class="w-3.5 h-3.5"></i></button>
                        ${isMe && msg.type !== 'voice' && msg.type !== 'image' ? `<button onclick="startEdit('${msg.id}')" title="Edit" class="p-1 rounded-full hover:bg-stone-100 dark:hover:bg-acacia-forestLight text-stone-500"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>` : ''}
                        <button onclick="deleteMessage('${msg.id}')" title="Delete" class="p-1 rounded-full hover:bg-rose-50 dark:hover:bg-rose-900/30 text-rose-500"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                    </div>
                `;

                return `
                    <div id="msg-${msg.id}" class="flex flex-col ${isMe ? 'items-end' : 'items-start'} group p-0.5 transition-colors ${isMatch ? 'bg-acacia-amber/20 rounded-2xl' : ''}">
                        <div class="flex items-end gap-1.5 max-w-[92%] sm:max-w-[78%] ${isMe ? 'flex-row-reverse' : 'flex-row'}">
                            <div class="relative px-3.5 py-2.5 rounded-2xl shadow-sm text-sm leading-relaxed ${
                                isMe 
                                ? 'bg-acacia-forest dark:bg-acacia-gold text-acacia-cream dark:text-acacia-forestDark rounded-br-sm' 
                                : 'bg-white dark:bg-acacia-forest text-stone-800 dark:text-stone-100 rounded-bl-sm border border-stone-100 dark:border-acacia-forestLight'
                            }">
                                ${(!isMe && c.isGroup && msg.senderName) ? `<p class="text-[11px] font-bold text-acacia-gold mb-0.5">${escapeHtml(msg.senderName)}</p>` : ''}
                                ${replyHtml}
                                ${contentHtml}
                                <div class="flex items-center justify-end gap-1 mt-1 text-[10px] ${isMe ? 'text-acacia-lightGold/80 dark:text-acacia-forestDark/70' : 'text-stone-400'}">
                                    ${msg.starred ? `<i data-lucide="star" class="w-2.5 h-2.5 text-acacia-amber fill-current"></i>` : ''}
                                    ${msg.edited ? `<span class="italic">edited</span>` : ''}
                                    <span>${msg.time}</span>
                                    ${isMe ? (msg.ack === undefined ? `<i data-lucide="${msg.failed ? 'alert-circle' : 'check-check'}" class="w-3.5 h-3.5 opacity-60"></i>` : `<i data-lucide="${msg.failed ? 'alert-circle' : msg.ack < 0 ? 'clock' : msg.ack === 0 ? 'check' : 'check-check'}" class="w-3.5 h-3.5 ${msg.ack === 2 ? 'text-sky-400' : 'opacity-60'}"></i>`) : ''}
                                </div>
                            </div>
                            ${actionsHtml}
                        </div>
                        ${reactionsHtml}
                    </div>
                `;
            }).join('');

            lucide.createIcons();
            if (!searchVal) scrollToBottom();
        }

        function scrollToBottom() {
            const thread = document.getElementById('message-thread');
            thread.scrollTop = thread.scrollHeight;
        }

        // ================= MESSAGE ACTIONS =================
        function selectContact(id) {
            state.activeContactId = id;
            const c = activeContact();
            if (c) c.unread = 0;
            cancelComposerMode();
            saveState();
            renderContactList();
            renderHeaderAndDrawer();
            renderMessages();
            if (window.innerWidth < 768) {
                document.getElementById('sidebar').classList.add('-translate-x-full');
            }
        }

        function sendMessagePayload(payload) {
            const c = activeContact();
            if (!c) return;

            if (composerMode && composerMode.type === 'edit' && payload.type === 'text') {
                const target = c.messages.find(m => m.id === composerMode.messageId);
                if (target) {
                    target.text = payload.text;
                    target.edited = true;
                    showToast('Message updated');
                }
                cancelComposerMode();
                saveState();
                renderMessages();
                renderContactList();
                return;
            }

            const newMsg = {
                id: 'm_' + Date.now(),
                sender: 'me',
                type: payload.type || 'text',
                text: payload.text || '',
                mediaUrl: payload.mediaUrl || null,
                mediaItems: payload.mediaItems || null,
                fileName: payload.fileName || null,
                fileSize: payload.fileSize || null,
                fileUrl: payload.fileUrl || null,
                duration: payload.duration || null,
                poll: payload.poll || null,
                location: payload.location || null,
                time: formatTimeNow(),
                read: true,
                starred: false,
                reactions: [],
                replyTo: (composerMode && composerMode.type === 'reply') ? {
                    id: composerMode.messageId,
                    senderLabel: composerMode.senderLabel,
                    text: composerMode.text
                } : null
            };

            c.messages.push(newMsg);
            window.acxChat?.send(c, newMsg);
            cancelComposerMode();
            playTone('send');
            saveState();
            renderMessages();
            renderContactList();
            renderHeaderAndDrawer();
        }
        // ================= ENHANCED LIGHTBOX (IMAGES & VIDEOS) =================
        function buildLightboxItems() {
            const items = [];
            activeContact().messages.forEach(m => {
                if (m.type === 'image' && m.mediaUrl) {
                    items.push({ kind: 'image', url: m.mediaUrl, caption: m.text || '', fileName: 'acacia-photo.png' });
                } else if (m.type === 'video' && m.mediaUrl) {
                    items.push({ kind: 'video', url: m.mediaUrl, caption: m.text || '', fileName: 'acacia-video.webm' });
                } else if (m.type === 'gallery' && Array.isArray(m.mediaItems)) {
                    m.mediaItems.forEach(it => {
                        if (it.url) items.push({ kind: it.kind, url: it.url, caption: m.text || '', fileName: it.fileName || 'acacia-media' });
                    });
                }
            });
            return items;
        }

        function openLightbox(src) {
            openLightboxByUrl(src);
        }

        function openLightboxByUrl(url) {
            lightboxItems = buildLightboxItems();
            const foundIdx = lightboxItems.findIndex(i => i.url === url);
            lightboxIdx = foundIdx >= 0 ? foundIdx : 0;
            lightboxZoomed = false;
            renderLightboxItem();
            document.getElementById('lightbox-modal').classList.remove('hidden');
        }

        function renderLightboxItem() {
            const item = lightboxItems[lightboxIdx];
            if (!item) return;
            const imgEl = document.getElementById('lightbox-img');
            const vidEl = document.getElementById('lightbox-video');
            const zoomBtn = document.getElementById('lightbox-zoom-btn');

            if (item.kind === 'video') {
                imgEl.classList.add('hidden');
                vidEl.classList.remove('hidden');
                vidEl.src = item.url;
                zoomBtn.classList.add('hidden');
            } else {
                vidEl.pause();
                vidEl.classList.add('hidden');
                imgEl.classList.remove('hidden');
                imgEl.src = item.url;
                imgEl.style.transform = lightboxZoomed ? 'scale(1.85)' : 'scale(1)';
                zoomBtn.classList.remove('hidden');
            }

            document.getElementById('lightbox-counter').textContent = `${lightboxIdx + 1} / ${lightboxItems.length}`;
            document.getElementById('lightbox-caption').textContent = item.caption || '';
            const dl = document.getElementById('lightbox-download-btn');
            dl.href = item.url;
            dl.download = item.fileName || 'acacia-media';

            const showNav = lightboxItems.length > 1;
            document.getElementById('lightbox-prev-btn').classList.toggle('hidden', !showNav);
            document.getElementById('lightbox-next-btn').classList.toggle('hidden', !showNav);
        }

        function navigateLightbox(dir) {
            if (lightboxItems.length <= 1) return;
            lightboxZoomed = false;
            lightboxIdx = (lightboxIdx + dir + lightboxItems.length) % lightboxItems.length;
            renderLightboxItem();
        }

        function toggleLightboxZoom() {
            const imgEl = document.getElementById('lightbox-img');
            if (imgEl.classList.contains('hidden')) return;
            lightboxZoomed = !lightboxZoomed;
            imgEl.style.transform = lightboxZoomed ? 'scale(1.85)' : 'scale(1)';
            imgEl.classList.toggle('cursor-zoom-out', lightboxZoomed);
            imgEl.classList.toggle('cursor-zoom-in', !lightboxZoomed);
        }

        // ================= STAGING TRAY (MULTI-FILE PREVIEW) =================
        function stageFiles(fileList) {
            const files = Array.from(fileList || []);
            if (files.length === 0) return;

            files.forEach(file => {
                const isImage = file.type.startsWith('image/');
                const isVideo = file.type.startsWith('video/');
                const url = URL.createObjectURL(file);
                stagedFiles.push({
                    kind: isImage ? 'image' : (isVideo ? 'video' : 'file'),
                    url,
                    fileName: file.name || 'attachment',
                    fileSize: formatFileSize(file.size)
                });
            });

            activeStagingIdx = 0;
            renderStagingModal();
            document.getElementById('image-preview-modal').classList.remove('hidden');
        }

        function renderStagingModal() {
            if (stagedFiles.length === 0) {
                cancelStaging();
                return;
            }
            if (activeStagingIdx >= stagedFiles.length) activeStagingIdx = stagedFiles.length - 1;
            const current = stagedFiles[activeStagingIdx];
            document.getElementById('staging-title').textContent = `Send Media (${stagedFiles.length})`;

            const mainPrev = document.getElementById('staging-main-preview');
            if (current.kind === 'image') {
                mainPrev.innerHTML = `<img src="${current.url}" class="max-h-64 rounded-lg object-contain">`;
            } else if (current.kind === 'video') {
                mainPrev.innerHTML = `<video src="${current.url}" controls class="max-h-64 rounded-lg"></video>`;
            } else {
                mainPrev.innerHTML = `
                    <div class="text-center text-white space-y-2 p-6">
                        <div class="w-16 h-16 mx-auto rounded-2xl bg-acacia-gold/30 text-acacia-amber flex items-center justify-center">
                            <i data-lucide="file-text" class="w-8 h-8"></i>
                        </div>
                        <p class="text-sm font-semibold">${escapeHtml(current.fileName)}</p>
                        <p class="text-xs text-stone-400">${escapeHtml(current.fileSize)}</p>
                    </div>`;
            }

            const tray = document.getElementById('staging-thumb-tray');
            tray.innerHTML = stagedFiles.map((f, idx) => `
                <div class="relative flex-shrink-0 group">
                    <button type="button" onclick="activeStagingIdx=${idx}; renderStagingModal();" class="w-14 h-14 rounded-xl overflow-hidden border-2 transition-all flex items-center justify-center bg-stone-800 ${idx === activeStagingIdx ? 'border-acacia-gold scale-105' : 'border-transparent opacity-70 hover:opacity-100'}">
                        ${f.kind === 'image' ? `<img src="${f.url}" class="w-full h-full object-cover">` :
                          f.kind === 'video' ? `<i data-lucide="video" class="w-5 h-5 text-acacia-amber"></i>` :
                          `<i data-lucide="file-text" class="w-5 h-5 text-emerald-400"></i>`}
                    </button>
                    <button type="button" onclick="removeStagedItem(${idx})" class="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-rose-600 text-white text-[10px] flex items-center justify-center shadow">×</button>
                </div>
            `).join('');
            lucide.createIcons();
        }

        function removeStagedItem(idx) {
            stagedFiles.splice(idx, 1);
            renderStagingModal();
        }

        function cancelStaging() {
            stagedFiles = [];
            activeStagingIdx = 0;
            document.getElementById('image-caption-input').value = '';
            closeModal('image-preview-modal');
        }

        // ================= CAMERA / VIDEO CAPTURE =================
        async function openCameraModal() {
            document.getElementById('camera-modal').classList.remove('hidden');
            const vid = document.getElementById('camera-video');
            const fallback = document.getElementById('camera-fallback');
            const controls = document.getElementById('camera-controls');
            try {
                cameraStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
                vid.srcObject = cameraStream;
                vid.classList.remove('hidden');
                fallback.classList.add('hidden');
                controls.classList.remove('hidden');
            } catch (e) {
                vid.classList.add('hidden');
                fallback.classList.remove('hidden');
                controls.classList.add('hidden');
            }
            lucide.createIcons();
        }

        function closeCameraModal() {
            if (mediaRecorder && mediaRecorder.state === 'recording') mediaRecorder.stop();
            clearInterval(cameraRecInterval);
            document.getElementById('camera-rec-badge').classList.add('hidden');
            if (cameraStream) {
                cameraStream.getTracks().forEach(t => t.stop());
                cameraStream = null;
            }
            closeModal('camera-modal');
        }

        function toggleReaction(msgId, emoji) {
            const msg = activeContact().messages.find(m => m.id === msgId);
            if (!msg) return;
            msg.reactions = msg.reactions || [];
            const idx = msg.reactions.indexOf(emoji);
            if (idx > -1) msg.reactions.splice(idx, 1);
            else msg.reactions.push(emoji);
            saveState();
            renderMessages();
        }

        function toggleStar(msgId) {
            const msg = activeContact().messages.find(m => m.id === msgId);
            if (!msg) return;
            msg.starred = !msg.starred;
            showToast(msg.starred ? 'Message starred' : 'Star removed');
            saveState();
            renderMessages();
            renderHeaderAndDrawer();
        }

        function pinMessage(msgId) {
            const c = activeContact();
            c.pinnedMessageId = msgId;
            showToast('Message pinned to top');
            saveState();
            renderHeaderAndDrawer();
        }

        function unpinMessage(e) {
            e.stopPropagation();
            activeContact().pinnedMessageId = null;
            saveState();
            renderHeaderAndDrawer();
        }

        function jumpToPinnedMessage() {
            const pid = activeContact().pinnedMessageId;
            if (pid) jumpToMessage(pid);
        }

        function jumpToMessage(msgId) {
            const el = document.getElementById('msg-' + msgId);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                el.classList.remove('msg-highlight');
                void el.offsetWidth;
                el.classList.add('msg-highlight');
            }
        }

        function copyMessage(msgId) {
            const msg = activeContact().messages.find(m => m.id === msgId);
            if (!msg || !msg.text) return;
            const ta = document.createElement('textarea');
            ta.value = msg.text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
            showToast('Copied to clipboard');
        }

        function startReply(msgId) {
            const c = activeContact();
            const msg = c.messages.find(m => m.id === msgId);
            if (!msg) return;
            composerMode = {
                type: 'reply',
                messageId: msgId,
                senderLabel: msg.sender === 'me' ? 'You' : c.name.split(' ')[0],
                text: msg.type === 'image' ? '📷 Photo' : (msg.type === 'voice' ? '🎤 Voice message' : msg.text)
            };
            document.getElementById('composer-preview-label').textContent = `Replying to ${composerMode.senderLabel}`;
            document.getElementById('composer-preview-text').textContent = composerMode.text;
            document.getElementById('composer-preview').classList.remove('hidden');
            document.getElementById('message-input').focus();
        }

        function startEdit(msgId) {
            const msg = activeContact().messages.find(m => m.id === msgId);
            if (!msg) return;
            composerMode = { type: 'edit', messageId: msgId };
            document.getElementById('composer-preview-label').textContent = 'Editing message';
            document.getElementById('composer-preview-text').textContent = msg.text;
            document.getElementById('composer-preview').classList.remove('hidden');
            const input = document.getElementById('message-input');
            input.value = msg.text;
            input.focus();
            updateSendMicVisibility();
        }

        function cancelComposerMode() {
            composerMode = null;
            document.getElementById('composer-preview').classList.add('hidden');
        }

        function deleteMessage(msgId) {
            const c = activeContact();
            c.messages = c.messages.filter(m => m.id !== msgId);
            if (c.pinnedMessageId === msgId) c.pinnedMessageId = null;
            showToast('Message deleted');
            saveState();
            renderMessages();
            renderContactList();
            renderHeaderAndDrawer();
        }

        // Forward Message Modal
        function openForwardModal(msgId) {
            const c = activeContact();
            const msg = c && c.messages.find(m => m.id === msgId);
            if (!msg) return;
            forwardingMsgId = msgId;
            document.getElementById('forward-preview').textContent = msg.text || (msg.type === 'file' ? `📄 ${msg.fileName}` : `📎 ${msg.type} message`);
            const listEl = document.getElementById('forward-contacts-list');
            const others = state.contacts.filter(x => x.id !== c.id);
            if (others.length === 0) {
                listEl.innerHTML = `<p class="text-xs text-stone-400 text-center py-4">Create another chat to forward messages.</p>`;
            } else {
                listEl.innerHTML = others.map(t => `
                    <button type="button" onclick="confirmForward('${t.id}')" class="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-acacia-cream dark:hover:bg-acacia-forestDark transition-colors text-left">
                        <img src="${t.avatar}" class="w-9 h-9 rounded-full object-cover">
                        <span class="text-sm font-semibold text-stone-800 dark:text-stone-100 truncate flex-1">${escapeHtml(t.name)}</span>
                        <i data-lucide="send" class="w-4 h-4 text-acacia-gold"></i>
                    </button>
                `).join('');
            }
            document.getElementById('forward-modal').classList.remove('hidden');
            lucide.createIcons();
        }

        function confirmForward(targetContactId) {
            const src = activeContact();
            const target = state.contacts.find(x => x.id === targetContactId);
            const msg = src && src.messages.find(m => m.id === forwardingMsgId);
            if (!target || !msg) return;
            const copy = JSON.parse(JSON.stringify(msg));
            copy.id = 'm_' + Date.now();
            copy.sender = 'me';
            copy.time = formatTimeNow();
            copy.starred = false;
            copy.replyTo = null;
            copy.reactions = [];
            target.messages.push(copy);
            closeModal('forward-modal');
            saveState();
            renderContactList();
            showToast(`Forwarded to ${target.name}`);
        }

        // Voice Note Playback Simulation
        function playVoiceNote(btn, msgId) {
            const note = activeContact()?.messages.find(m => m.id === msgId);
            if (note?.fileUrl) { new Audio(note.fileUrl).play().catch(() => showToast('Could not play this voice message')); }
            const bar = document.getElementById('vp-' + msgId);
            if (!bar) return;
            let pct = 0;
            btn.innerHTML = `<i data-lucide="pause" class="w-4 h-4 fill-current"></i>`;
            lucide.createIcons();
            const iv = setInterval(() => {
                pct += 10;
                bar.style.width = pct + '%';
                if (pct >= 100) {
                    clearInterval(iv);
                    setTimeout(() => {
                        bar.style.width = '0%';
                        btn.innerHTML = `<i data-lucide="play" class="w-4 h-4 fill-current"></i>`;
                        lucide.createIcons();
                    }, 300);
                }
            }, 220);
        }

        // Lightbox
        function openLightbox(src) {
            document.getElementById('lightbox-img').src = src;
            document.getElementById('lightbox-modal').classList.remove('hidden');
        }

        // ================= MISSING UI HELPERS (COMPOSER, DRAWER, STORIES, CALLS, SETTINGS) =================
        function updateSendMicVisibility() {
            const msgInput = document.getElementById('message-input');
            const sendBtn = document.getElementById('send-btn');
            const micBtn = document.getElementById('voice-record-btn');
            const hasText = msgInput && msgInput.value.trim().length > 0;
            if (sendBtn) sendBtn.classList.toggle('hidden', !hasText);
            if (micBtn) micBtn.classList.toggle('hidden', hasText);
        }

        function toggleInfoDrawer(force) {
            const drawer = document.getElementById('info-drawer');
            if (!drawer) return;
            const shouldOpen = typeof force === 'boolean' ? force : drawer.classList.contains('hidden');
            if (shouldOpen) {
                drawer.classList.remove('hidden');
                requestAnimationFrame(() => drawer.classList.remove('translate-x-full'));
            } else {
                drawer.classList.add('translate-x-full');
                setTimeout(() => drawer.classList.add('hidden'), 260);
            }
        }

        function renderEmojiPicker() {
            const catsEl = document.getElementById('emoji-categories');
            const gridEl = document.getElementById('emoji-grid');
            if (!catsEl || !gridEl) return;
            const catNames = Object.keys(EMOJI_CATEGORIES);
            let activeCat = catNames[0];

            function draw() {
                catsEl.innerHTML = catNames.map(name => `
                    <button type="button" data-ecat="${name}" class="px-2 py-1 rounded-lg transition-colors ${name === activeCat ? 'bg-acacia-lightGold dark:bg-acacia-forestLight text-acacia-forest dark:text-acacia-amber font-semibold' : 'text-stone-500 hover:bg-stone-100 dark:hover:bg-acacia-forestLight'}">${name}</button>
                `).join('');
                gridEl.innerHTML = EMOJI_CATEGORIES[activeCat].map(em => `
                    <button type="button" class="p-1 rounded-lg hover:bg-acacia-cream dark:hover:bg-acacia-forestLight transition-transform hover:scale-125" data-emoji="${em}">${em}</button>
                `).join('');
                catsEl.querySelectorAll('button').forEach(b => {
                    b.onclick = () => { activeCat = b.dataset.ecat; draw(); };
                });
                gridEl.querySelectorAll('button').forEach(b => {
                    b.onclick = () => {
                        const input = document.getElementById('message-input');
                        input.value += b.dataset.emoji;
                        input.focus();
                        updateSendMicVisibility();
                    };
                });
            }
            draw();
        }

        function openStory(storyId) {
            const s = STORIES_DATA.find(x => x.id === storyId);
            if (!s) return;
            activeStoryContactId = s.contactId;
            document.getElementById('story-avatar').src = s.avatar;
            document.getElementById('story-name').textContent = s.name;
            document.getElementById('story-time').textContent = s.time;
            document.getElementById('story-emoji').textContent = s.emoji;
            document.getElementById('story-text').textContent = s.text;
            document.getElementById('story-bg').style.background = s.bg;
            document.getElementById('story-modal').classList.remove('hidden');

            const bar = document.getElementById('story-progress-bar');
            bar.classList.remove('story-progress-active');
            void bar.offsetWidth;
            bar.classList.add('story-progress-active');
            clearTimeout(storyTimer);
            storyTimer = setTimeout(closeStory, 5000);
        }

        function closeStory() {
            clearTimeout(storyTimer);
            document.getElementById('story-modal').classList.add('hidden');
        }

        function startCall(type) {
            const c = activeContact();
            if (!c) return;
            document.getElementById('call-type-label').textContent = type === 'video' ? 'Acacia Video Call' : 'Acacia Voice Call';
            document.getElementById('call-contact-name').textContent = c.name;
            document.getElementById('call-avatar').src = c.avatar;
            document.getElementById('call-status-timer').textContent = 'Connecting...';
            document.getElementById('call-modal').classList.remove('hidden');
            callSeconds = 0;
            clearInterval(callInterval);
            setTimeout(() => {
                if (document.getElementById('call-modal').classList.contains('hidden')) return;
                document.getElementById('call-status-timer').textContent = '0:00';
                callInterval = setInterval(() => {
                    callSeconds++;
                    document.getElementById('call-status-timer').textContent = formatDuration(callSeconds);
                }, 1000);
            }, 1200);
        }

        function endCall() {
            clearInterval(callInterval);
            document.getElementById('call-modal').classList.add('hidden');
            showToast('Call ended');
        }

        function toggleCallBtn(btn, offIcon, onIcon) {
            const isOff = btn.dataset.off === '1';
            btn.dataset.off = isOff ? '0' : '1';
            btn.classList.toggle('bg-rose-600', !isOff);
            btn.classList.toggle('bg-white/10', isOff);
            btn.innerHTML = `<i data-lucide="${isOff ? onIcon : offIcon}" class="w-6 h-6"></i>`;
            lucide.createIcons();
        }

        function saveSettings() {
            state.profile.name = document.getElementById('settings-name').value.trim() || 'You';
            state.profile.bio = document.getElementById('settings-bio').value.trim() || 'Available on Acacia Messenger';
            state.profile.phone = document.getElementById('settings-phone').value.trim();
            state.soundEnabled = document.getElementById('settings-sound-toggle').checked;
            saveState();
            closeModal('settings-modal');
            showToast('Settings saved');
        }

        // Quick Reply, Poll Voting & Location Sharing Helpers
        function renderQuickReplies() {
            const bar = document.getElementById('quick-replies-bar');
            if (!bar) return;
            const list = state.quickReplies || ['On my way!', 'Thanks! 🙏', 'Got it, will check.', 'Can we call?'];
            bar.innerHTML = list.map(t => `
                <button type="button" onclick="sendQuickReply('${t.replace(/'/g, "\\'")}')" class="px-3 py-1 rounded-full bg-acacia-cream dark:bg-acacia-forestDark border border-stone-200 dark:border-acacia-forestLight hover:border-acacia-gold text-[11px] font-medium text-stone-700 dark:text-stone-200 flex-shrink-0 transition-colors">${escapeHtml(t)}</button>
            `).join('') + `
                <button type="button" onclick="openTemplatesModal()" title="Manage Quick Replies" class="px-2.5 py-1 rounded-full bg-acacia-lightGold/70 dark:bg-acacia-forestLight text-acacia-gold hover:bg-acacia-lightGold text-[11px] font-bold flex-shrink-0 transition-colors flex items-center gap-1">
                    <i data-lucide="plus" class="w-3 h-3"></i> Edit
                </button>
            `;
            lucide.createIcons();
        }

        function openTemplatesModal() {
            renderTemplatesManageList();
            document.getElementById('templates-modal').classList.remove('hidden');
        }

        function renderTemplatesManageList() {
            const listEl = document.getElementById('templates-manage-list');
            if (!listEl) return;
            const list = state.quickReplies || [];
            if (list.length === 0) {
                listEl.innerHTML = `<p class="text-xs text-stone-400 text-center py-3">No templates saved yet.</p>`;
                return;
            }
            listEl.innerHTML = list.map((t, idx) => `
                <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-acacia-cream dark:bg-acacia-forestDark text-xs">
                    <span class="truncate text-stone-800 dark:text-stone-100">${escapeHtml(t)}</span>
                    <button type="button" onclick="deleteQuickReply(${idx})" class="text-rose-500 hover:text-rose-600 p-1 rounded"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                </div>
            `).join('');
            lucide.createIcons();
        }

        function deleteQuickReply(idx) {
            state.quickReplies.splice(idx, 1);
            saveState();
            renderQuickReplies();
            renderTemplatesManageList();
        }

        function sendQuickReply(text) {
            if (!activeContact()) {
                showToast('Start or select a chat first');
                return;
            }
            sendMessagePayload({ type: 'text', text });
        }

        function votePoll(msgId, optIdx) {
            const c = activeContact();
            const msg = c && c.messages.find(m => m.id === msgId);
            if (!msg || !msg.poll) return;
            const prev = msg.poll.myVote;
            if (prev === optIdx) {
                msg.poll.options[optIdx].votes = Math.max(0, (msg.poll.options[optIdx].votes || 0) - 1);
                msg.poll.myVote = null;
            } else {
                if (typeof prev === 'number' && msg.poll.options[prev]) {
                    msg.poll.options[prev].votes = Math.max(0, (msg.poll.options[prev].votes || 0) - 1);
                }
                msg.poll.options[optIdx].votes = (msg.poll.options[optIdx].votes || 0) + 1;
                msg.poll.myVote = optIdx;
            }
            saveState();
            renderMessages();
        }

        function shareCurrentLocation() {
            if (!activeContact()) {
                showToast('Start or select a chat first');
                return;
            }
            if (!navigator.geolocation) {
                sendMessagePayload({
                    type: 'location',
                    location: { lat: -1.2921, lng: 36.8219, label: 'Nairobi, Kenya' }
                });
                return;
            }
            showToast('Getting your location...');
            navigator.geolocation.getCurrentPosition(
                pos => {
                    sendMessagePayload({
                        type: 'location',
                        location: {
                            lat: pos.coords.latitude,
                            lng: pos.coords.longitude,
                            label: 'My Current Location'
                        }
                    });
                },
                () => {
                    sendMessagePayload({
                        type: 'location',
                        location: { lat: -1.2921, lng: 36.8219, label: 'Pinned Location (Nairobi)' }
                    });
                },
                { timeout: 5000 }
            );
        }

        // ================= CONTEXT MENU =================
        function openContextMenu(e, contactId) {
            e.preventDefault();
            e.stopPropagation();
            contextMenuContactId = contactId;
            const c = state.contacts.find(x => x.id === contactId);
            if (!c) return;
            const menu = document.getElementById('chat-context-menu');
            menu.style.left = Math.min(e.clientX, window.innerWidth - 190) + 'px';
            menu.style.top = Math.min(e.clientY, window.innerHeight - 170) + 'px';
            menu.classList.remove('hidden');
        }

        document.addEventListener('DOMContentLoaded', () => {
            // Initial Render
            applyThemeAndWallpaper();
            renderStories();
            renderContactList();
            renderHeaderAndDrawer();
            renderMessages();
            renderEmojiPicker();
            renderFontSelector('');
            renderQuickReplies();
            lucide.createIcons();

            // Custom Quick Reply Template Form
            document.getElementById('add-template-form')?.addEventListener('submit', e => {
                e.preventDefault();
                const input = document.getElementById('new-template-input');
                const val = input.value.trim();
                if (!val) return;
                state.quickReplies = state.quickReplies || [];
                state.quickReplies.push(val);
                input.value = '';
                saveState();
                renderQuickReplies();
                renderTemplatesManageList();
                showToast('Template saved');
            });

            // Theme Toggle
            document.getElementById('theme-toggle').addEventListener('click', () => {
                state.theme = state.theme === 'dark' ? 'light' : 'dark';
                applyThemeAndWallpaper();
                saveState();
            });

            // Settings Modal Open & Bindings
            document.getElementById('settings-btn').addEventListener('click', () => {
                document.getElementById('settings-name').value = state.profile.name || 'You';
                document.getElementById('settings-bio').value = state.profile.bio || '';
                document.getElementById('settings-phone').value = state.profile.phone || '';
                document.getElementById('settings-sound-toggle').checked = !!state.soundEnabled;
                document.querySelectorAll('.wp-btn').forEach(b => {
                    const active = b.dataset.wp === (state.wallpaper || 'acacia');
                    b.classList.toggle('border-acacia-gold', active);
                    b.classList.toggle('bg-acacia-lightGold/60', active);
                });
                renderFontSelector(document.getElementById('font-search-input').value || '');
                document.getElementById('settings-modal').classList.remove('hidden');
            });

            document.querySelectorAll('.wp-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    state.wallpaper = btn.dataset.wp;
                    applyThemeAndWallpaper();
                    saveState();
                    document.querySelectorAll('.wp-btn').forEach(b => {
                        const active = b.dataset.wp === state.wallpaper;
                        b.classList.toggle('border-acacia-gold', active);
                        b.classList.toggle('bg-acacia-lightGold/60', active);
                    });
                });
            });

            document.getElementById('font-search-input').addEventListener('input', e => {
                renderFontSelector(e.target.value);
            });
            document.getElementById('reset-font-btn').addEventListener('click', () => {
                selectFont('Inter');
                showToast('Font reset to Inter');
            });

            // Emoji Picker & Attachment Menu Toggles
            document.getElementById('emoji-btn').addEventListener('click', e => {
                e.stopPropagation();
                document.getElementById('attach-menu').classList.add('hidden');
                document.getElementById('emoji-picker').classList.toggle('hidden');
            });

            document.getElementById('attach-btn').addEventListener('click', e => {
                e.stopPropagation();
                document.getElementById('emoji-picker').classList.add('hidden');
                document.getElementById('attach-menu').classList.toggle('hidden');
            });

            // Attachment Popover Options
            const fileInput = document.getElementById('image-file-input');
            const docInput = document.getElementById('doc-file-input');

            document.getElementById('attach-media-opt').addEventListener('click', () => {
                document.getElementById('attach-menu').classList.add('hidden');
                fileInput.click();
            });
            document.getElementById('attach-doc-opt').addEventListener('click', () => {
                document.getElementById('attach-menu').classList.add('hidden');
                docInput.click();
            });
            document.getElementById('attach-camera-opt').addEventListener('click', () => {
                document.getElementById('attach-menu').classList.add('hidden');
                openCameraModal();
            });
            document.getElementById('attach-poll-opt')?.addEventListener('click', () => {
                document.getElementById('attach-menu').classList.add('hidden');
                document.getElementById('poll-modal').classList.remove('hidden');
            });
            document.getElementById('attach-location-opt')?.addEventListener('click', () => {
                document.getElementById('attach-menu').classList.add('hidden');
                shareCurrentLocation();
            });

            // Poll Form Submission
            document.getElementById('poll-form')?.addEventListener('submit', e => {
                e.preventDefault();
                const question = document.getElementById('poll-question').value.trim();
                const options = Array.from(document.querySelectorAll('.poll-option-input'))
                    .map(i => i.value.trim())
                    .filter(Boolean)
                    .map(label => ({ label, votes: 0 }));
                if (!question || options.length < 2) {
                    showToast('Add a question and at least 2 options');
                    return;
                }
                sendMessagePayload({
                    type: 'poll',
                    poll: { question, options, myVote: null }
                });
                e.target.reset();
                closeModal('poll-modal');
            });

            // Voice-to-Text Dictation (SpeechRecognition API)
            document.getElementById('dictate-btn')?.addEventListener('click', () => {
                const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
                if (!SpeechRec) {
                    showToast('Speech dictation is not supported in this browser.');
                    return;
                }
                const rec = new SpeechRec();
                rec.lang = 'en-US';
                rec.interimResults = false;
                const btn = document.getElementById('dictate-btn');
                btn.classList.add('text-rose-500', 'animate-pulse');
                showToast('Listening... speak now');
                rec.onresult = ev => {
                    const transcript = ev.results[0][0].transcript;
                    const input = document.getElementById('message-input');
                    input.value = (input.value ? input.value + ' ' : '') + transcript;
                    updateSendMicVisibility();
                };
                rec.onerror = () => showToast('Could not capture speech.');
                rec.onend = () => btn.classList.remove('text-rose-500', 'animate-pulse');
                rec.start();
            });

            fileInput.addEventListener('change', e => {
                stageFiles(e.target.files);
                fileInput.value = '';
            });
            docInput.addEventListener('change', e => {
                stageFiles(e.target.files);
                docInput.value = '';
            });

            // Send Staged Media/Files
            document.getElementById('image-caption-form').addEventListener('submit', e => {
                e.preventDefault();
                if (stagedFiles.length === 0) return;
                const caption = document.getElementById('image-caption-input').value.trim();
                const mediaOnly = stagedFiles.filter(f => f.kind === 'image' || f.kind === 'video');
                const docsOnly = stagedFiles.filter(f => f.kind === 'file');

                if (mediaOnly.length === 1) {
                    sendMessagePayload({
                        type: mediaOnly[0].kind,
                        mediaUrl: mediaOnly[0].url,
                        text: caption
                    });
                } else if (mediaOnly.length > 1) {
                    sendMessagePayload({
                        type: 'gallery',
                        mediaItems: mediaOnly.map(m => ({ kind: m.kind, url: m.url, fileName: m.fileName })),
                        text: caption
                    });
                }

                docsOnly.forEach((d, i) => {
                    sendMessagePayload({
                        type: 'file',
                        fileName: d.fileName,
                        fileSize: d.fileSize,
                        fileUrl: d.url,
                        text: (mediaOnly.length === 0 && i === 0) ? caption : ''
                    });
                });

                cancelStaging();
            });

            // Camera Snap & Record Handlers
            document.getElementById('camera-snap-btn').addEventListener('click', () => {
                const vid = document.getElementById('camera-video');
                if (!cameraStream) return;
                const canvas = document.createElement('canvas');
                canvas.width = vid.videoWidth || 640;
                canvas.height = vid.videoHeight || 480;
                canvas.getContext('2d').drawImage(vid, 0, 0, canvas.width, canvas.height);
                const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
                stagedFiles.push({ kind: 'image', url: dataUrl, fileName: 'camera-photo.jpg', fileSize: '' });
                activeStagingIdx = stagedFiles.length - 1;
                closeCameraModal();
                renderStagingModal();
                document.getElementById('image-preview-modal').classList.remove('hidden');
            });

            document.getElementById('camera-record-btn').addEventListener('click', () => {
                if (!cameraStream) return;
                if (mediaRecorder && mediaRecorder.state === 'recording') {
                    mediaRecorder.stop();
                    return;
                }
                recordedChunks = [];
                try {
                    mediaRecorder = new MediaRecorder(cameraStream);
                } catch (e) {
                    showToast('Video recording not supported in this browser.');
                    return;
                }
                mediaRecorder.ondataavailable = ev => { if (ev.data.size > 0) recordedChunks.push(ev.data); };
                mediaRecorder.onstop = () => {
                    clearInterval(cameraRecInterval);
                    document.getElementById('camera-rec-badge').classList.add('hidden');
                    const blob = new Blob(recordedChunks, { type: 'video/webm' });
                    const url = URL.createObjectURL(blob);
                    stagedFiles.push({ kind: 'video', url, fileName: 'camera-video.webm', fileSize: formatFileSize(blob.size) });
                    activeStagingIdx = stagedFiles.length - 1;
                    closeCameraModal();
                    renderStagingModal();
                    document.getElementById('image-preview-modal').classList.remove('hidden');
                };
                mediaRecorder.start();
                cameraRecSeconds = 0;
                document.getElementById('camera-rec-timer').textContent = '0:00';
                document.getElementById('camera-rec-badge').classList.remove('hidden');
                cameraRecInterval = setInterval(() => {
                    cameraRecSeconds++;
                    document.getElementById('camera-rec-timer').textContent = formatDuration(cameraRecSeconds);
                }, 1000);
            });

            // Drag & Drop over Chat Area
            const chatArea = document.getElementById('chat-area');
            const dropOverlay = document.getElementById('drop-overlay');
            let dragCounter = 0;
            chatArea.addEventListener('dragenter', e => {
                e.preventDefault();
                dragCounter++;
                dropOverlay.classList.remove('hidden');
            });
            chatArea.addEventListener('dragover', e => e.preventDefault());
            chatArea.addEventListener('dragleave', e => {
                e.preventDefault();
                dragCounter--;
                if (dragCounter <= 0) {
                    dragCounter = 0;
                    dropOverlay.classList.add('hidden');
                }
            });
            chatArea.addEventListener('drop', e => {
                e.preventDefault();
                dragCounter = 0;
                dropOverlay.classList.add('hidden');
                if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                    stageFiles(e.dataTransfer.files);
                }
            });

            // Clipboard Paste (Ctrl+V / Cmd+V) for images
            document.addEventListener('paste', e => {
                const items = e.clipboardData && e.clipboardData.items;
                if (!items) return;
                const pastedFiles = [];
                for (let i = 0; i < items.length; i++) {
                    if (items[i].kind === 'file' && items[i].type.startsWith('image/')) {
                        const f = items[i].getAsFile();
                        if (f) pastedFiles.push(f);
                    }
                }
                if (pastedFiles.length > 0) {
                    e.preventDefault();
                    stageFiles(pastedFiles);
                }
            });

            // Right Drawer Tabs: Media / Files / Links
            document.querySelectorAll('.drawer-tab-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    activeDrawerTab = btn.dataset.dtab;
                    document.querySelectorAll('.drawer-tab-btn').forEach(b => {
                        const active = b.dataset.dtab === activeDrawerTab;
                        b.className = active
                            ? 'drawer-tab-btn flex-1 py-1.5 rounded-lg text-[11px] font-semibold bg-white dark:bg-acacia-forest text-acacia-forest dark:text-acacia-gold shadow-sm transition-colors'
                            : 'drawer-tab-btn flex-1 py-1.5 rounded-lg text-[11px] font-medium text-stone-500 dark:text-stone-400 hover:text-stone-800 transition-colors';
                    });
                    document.getElementById('drawer-media-grid').classList.toggle('hidden', activeDrawerTab !== 'media');
                    document.getElementById('drawer-files-list').classList.toggle('hidden', activeDrawerTab !== 'files');
                    document.getElementById('drawer-links-list').classList.toggle('hidden', activeDrawerTab !== 'links');
                });
            });
            document.getElementById('reset-demo-btn').addEventListener('click', () => {
                localStorage.removeItem(STORAGE_KEY);
                state = getDefaultState();
                applyThemeAndWallpaper();
                renderContactList();
                renderHeaderAndDrawer();
                renderMessages();
                closeModal('settings-modal');
                showToast('All data cleared');
            });

            document.getElementById('signout-btn')?.addEventListener('click', () => window.acaciaSync.logout());

            // Create Story / Status Modal Handlers
            document.getElementById('story-compose-input')?.addEventListener('input', e => {
                document.getElementById('story-compose-text-preview').textContent = e.target.value || "Share what's on your mind...";
            });
            document.getElementById('story-emoji-select')?.addEventListener('change', e => {
                document.getElementById('story-compose-emoji').textContent = e.target.value;
            });
            document.querySelectorAll('#story-bg-swatches button').forEach(btn => {
                btn.addEventListener('click', () => {
                    selectedStoryBg = btn.dataset.bg;
                    document.getElementById('story-compose-preview').style.background = selectedStoryBg;
                    document.querySelectorAll('#story-bg-swatches button').forEach(b => b.classList.remove('ring-2', 'ring-acacia-gold'));
                    btn.classList.add('ring-2', 'ring-acacia-gold');
                });
            });
            document.getElementById('create-story-form')?.addEventListener('submit', e => {
                e.preventDefault();
                const text = document.getElementById('story-compose-input').value.trim();
                if (!text) return;
                const emoji = document.getElementById('story-emoji-select').value;
                const name = state.profile.name || 'You';
                const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
                STORIES_DATA.unshift({
                    id: 'st_' + Date.now(),
                    contactId: state.activeContactId || '',
                    name,
                    time: 'Just now',
                    avatar: `https://placehold.co/100x100/1B3B2B/D99B26?text=${initials}`,
                    emoji,
                    text,
                    bg: selectedStoryBg
                });
                closeModal('create-story-modal');
                renderStories();
                showToast('Status posted!');
            });

            // Filter Tabs
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    state.filterTab = btn.dataset.tab;
                    document.querySelectorAll('.tab-btn').forEach(b => {
                        b.className = b.dataset.tab === state.filterTab
                            ? 'tab-btn px-3 py-1 rounded-full text-xs font-semibold transition-colors bg-acacia-forest dark:bg-acacia-gold text-acacia-cream dark:text-acacia-forestDark'
                            : 'tab-btn px-3 py-1 rounded-full text-xs font-medium transition-colors text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-acacia-forestLight';
                    });
                    renderContactList();
                });
            });

            // Sidebar Search
            document.getElementById('search-input').addEventListener('input', e => {
                state.searchQuery = e.target.value;
                renderContactList();
            });

            // Mobile back button
            document.getElementById('back-to-list-btn').addEventListener('click', () => {
                document.getElementById('sidebar').classList.remove('-translate-x-full');
            });

            // Info Drawer & Actions
            document.getElementById('toggle-info-btn').addEventListener('click', () => toggleInfoDrawer());
            document.getElementById('header-contact-trigger').addEventListener('click', () => toggleInfoDrawer(true));
            document.getElementById('close-info-btn').addEventListener('click', () => toggleInfoDrawer(false));

            // Show floating Scroll-to-Bottom button when scrolled up
            const msgThreadEl = document.getElementById('message-thread');
            const scrollBottomBtn = document.getElementById('scroll-bottom-btn');
            if (msgThreadEl && scrollBottomBtn) {
                msgThreadEl.addEventListener('scroll', () => {
                    const distFromBottom = msgThreadEl.scrollHeight - msgThreadEl.scrollTop - msgThreadEl.clientHeight;
                    scrollBottomBtn.classList.toggle('hidden', distFromBottom < 140);
                });
            }

            const msgInput = document.getElementById('message-input');
            msgInput?.addEventListener('input', updateSendMicVisibility);
            document.getElementById('message-form').addEventListener('submit', e => {
                e.preventDefault();
                const text = msgInput.value.trim();
                if (!text) return;
                sendMessagePayload({ type: 'text', text });
                msgInput.value = '';
                msgInput.style.height = 'auto';
                updateSendMicVisibility();
                document.getElementById('emoji-picker').classList.add('hidden');
            });
            document.getElementById('cancel-preview-btn').addEventListener('click', cancelComposerMode);

            // Voice Note Recording Simulation
            let voiceRec = null, voiceChunks = [];
            const stopVoice = () => new Promise(done => {
                const rec = voiceRec;
                voiceRec = null;
                if (!rec) return done(null);
                rec.onstop = () => { rec.stream.getTracks().forEach(t => t.stop()); done(new Blob(voiceChunks, { type: rec.mimeType })); };
                rec.stop();
            });
            document.getElementById('voice-record-btn').addEventListener('click', async () => {
                try {
                    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                    voiceChunks = [];
                    voiceRec = new MediaRecorder(stream);
                    voiceRec.ondataavailable = e => voiceChunks.push(e.data);
                    voiceRec.start();
                } catch (e) { return showToast('Allow the microphone to record a voice message'); }
                voiceRecordSeconds = 0;
                document.getElementById('voice-timer').textContent = '0:00';
                document.getElementById('message-form').classList.add('hidden');
                document.getElementById('voice-recording-bar').classList.remove('hidden');
                voiceRecordInterval = setInterval(() => {
                    voiceRecordSeconds++;
                    document.getElementById('voice-timer').textContent = formatDuration(voiceRecordSeconds);
                }, 1000);
            });
            document.getElementById('cancel-voice-btn').addEventListener('click', () => {
                stopVoice();
                clearInterval(voiceRecordInterval);
                document.getElementById('voice-recording-bar').classList.add('hidden');
                document.getElementById('message-form').classList.remove('hidden');
            });
            document.getElementById('send-voice-btn').addEventListener('click', async () => {
                clearInterval(voiceRecordInterval);
                document.getElementById('voice-recording-bar').classList.add('hidden');
                document.getElementById('message-form').classList.remove('hidden');
                const blob = await stopVoice();
                if (blob) sendMessagePayload({ type: 'voice', fileUrl: URL.createObjectURL(blob), duration: formatDuration(Math.max(voiceRecordSeconds, 1)) });
            });

            // Story Reply
            document.getElementById('story-reply-form').addEventListener('submit', e => {
                e.preventDefault();
                const val = document.getElementById('story-reply-input').value.trim();
                if (!val || !activeStoryContactId) return;
                selectContact(activeStoryContactId);
                sendMessagePayload({ type: 'text', text: `Replied to status: "${val}"` });
                document.getElementById('story-reply-input').value = '';
                closeStory();
            });

            // New Chat / Group Modal
            document.getElementById('new-chat-btn').addEventListener('click', () => {
                document.getElementById('group-member-checkboxes').innerHTML = state.contacts
                    .filter(c => !c.isGroup)
                    .map(c => `
                        <label class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-acacia-cream dark:hover:bg-acacia-forestDark cursor-pointer text-sm">
                            <input type="checkbox" value="${escapeHtml(c.name)}" class="accent-acacia-gold rounded">
                            <span>${escapeHtml(c.name)}</span>
                        </label>
                    `).join('');
                document.getElementById('new-chat-modal').classList.remove('hidden');
            });
            document.getElementById('mode-direct-btn').addEventListener('click', () => {
                newChatMode = 'direct';
                document.getElementById('mode-direct-btn').className = 'flex-1 py-2 rounded-xl text-xs font-semibold bg-acacia-forest dark:bg-acacia-gold text-acacia-cream dark:text-acacia-forestDark transition-colors';
                document.getElementById('mode-group-btn').className = 'flex-1 py-2 rounded-xl text-xs font-semibold bg-stone-100 dark:bg-acacia-forestDark text-stone-600 dark:text-stone-300 transition-colors';
                document.getElementById('new-name-label').textContent = 'Contact Name';
                document.getElementById('direct-role-field').classList.remove('hidden');
                document.getElementById('group-members-field').classList.add('hidden');
            });
            document.getElementById('mode-group-btn').addEventListener('click', () => {
                newChatMode = 'group';
                document.getElementById('mode-group-btn').className = 'flex-1 py-2 rounded-xl text-xs font-semibold bg-acacia-forest dark:bg-acacia-gold text-acacia-cream dark:text-acacia-forestDark transition-colors';
                document.getElementById('mode-direct-btn').className = 'flex-1 py-2 rounded-xl text-xs font-semibold bg-stone-100 dark:bg-acacia-forestDark text-stone-600 dark:text-stone-300 transition-colors';
                document.getElementById('new-name-label').textContent = 'Group Name';
                document.getElementById('direct-role-field').classList.add('hidden');
                document.getElementById('group-members-field').classList.remove('hidden');
            });
            document.getElementById('new-chat-form').addEventListener('submit', e => {
                e.preventDefault();
                const name = document.getElementById('new-contact-name').value.trim();
                if (!name) return;
                const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2);

                if (newChatMode === 'group') {
                    const selected = Array.from(document.querySelectorAll('#group-member-checkboxes input:checked')).map(i => i.value);
                    selected.push(state.profile.name || 'You');
                    const newGroup = {
                        id: 'g_' + Date.now(),
                        name,
                        role: `Group • ${selected.length} Members`,
                        bio: 'Created in Acacia Messenger.',
                        avatar: `https://placehold.co/100x100/3E3229/F59E0B?text=${initials}`,
                        online: true,
                        isGroup: true,
                        members: selected,
                        pinned: false,
                        muted: false,
                        unread: 0,
                        messages: []
                    };
                    state.contacts.unshift(newGroup);
                    selectContact(newGroup.id);
                    showToast(`Group "${name}" created`);
                } else {
                    const role = document.getElementById('new-contact-role').value.trim() || 'Acacia Member';
                    const newContact = {
                        id: 'c_' + Date.now(),
                        name,
                        role,
                        bio: 'Connected on Acacia Messenger.',
                        avatar: `https://placehold.co/100x100/1B3B2B/D99B26?text=${initials}`,
                        online: true,
                        isGroup: false,
                        phone: document.getElementById('new-contact-phone').value.trim(),
                        pinned: false,
                        muted: false,
                        unread: 0,
                        messages: []
                    };
                    state.contacts.unshift(newContact);
                    selectContact(newContact.id);
                    showToast(`Started chat with ${name}`);
                }
                e.target.reset();
                closeModal('new-chat-modal');
            });

            // Global Clicks & Keyboard Shortcuts
            document.addEventListener('click', () => {
                document.getElementById('chat-context-menu').classList.add('hidden');
                document.getElementById('emoji-picker').classList.add('hidden');
                document.getElementById('attach-menu').classList.add('hidden');
            });
            document.getElementById('emoji-picker').addEventListener('click', e => e.stopPropagation());
            document.getElementById('attach-menu').addEventListener('click', e => e.stopPropagation());

            document.addEventListener('keydown', e => {
                if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                    e.preventDefault();
                    document.getElementById('search-input').focus();
                } else if (e.key === 'Escape') {
                    ['new-chat-modal','image-preview-modal','lightbox-modal','settings-modal','forward-modal','create-story-modal'].forEach(closeModal);
                    closeCameraModal();
                    closeStory();
                    cancelComposerMode();
                    document.getElementById('emoji-picker').classList.add('hidden');
                    document.getElementById('attach-menu').classList.add('hidden');
                    document.getElementById('chat-context-menu').classList.add('hidden');
                }
            });
        });

/* ===== chat.js ===== */
;/* Real chat: messages to a contact with a phone number are delivered to that person's Messenger. */
(function () {
    'use strict';
    const who = () => { try { return JSON.parse(localStorage.getItem('loggedInUser') || 'null'); } catch (e) { return null; } };
    const key = k => 'acxm_' + k + ':' + who()?.companyId + ':' + who()?.email;
    const token = () => who() && localStorage.getItem(key('token'));
    const norm = p => (p || '').replace(/\D/g, '').replace(/^0(\d{9})$/, '254$1');

    async function rpc(fn, args) {
        const res = await fetch(window.__SUPA_URL__ + '/rest/v1/rpc/' + fn, {
            method: 'POST',
            headers: { apikey: window.__SUPA_KEY__, Authorization: 'Bearer ' + window.__SUPA_KEY__, 'Content-Type': 'application/json' },
            body: JSON.stringify(args)
        });
        const text = await res.text();
        const data = text ? JSON.parse(text) : null;
        if (!res.ok) throw new Error(data?.message || 'HTTP ' + res.status);
        return data;
    }

    function fail(e) {
        if (/turn on chat/i.test(e.message)) localStorage.removeItem(key('token'));
        console.warn('Chat:', e.message);
    }

    const field = m => (m.type === 'image' || m.type === 'video') ? 'mediaUrl' : (m.type === 'voice' || m.type === 'file') ? 'fileUrl' : null;
    const outbox = new Map(), files = new Map(); // waiting uploads; opened attachments
    const toData = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(blob); });

    // Photos are shrunk before sending; other files must be under 2 MB.
    async function pack(type, blob) {
        if (type === 'image') {
            const img = await createImageBitmap(blob), k = Math.min(1, 1280 / Math.max(img.width, img.height));
            const cv = document.createElement('canvas');
            cv.width = img.width * k; cv.height = img.height * k;
            cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
            return cv.toDataURL('image/jpeg', 0.75);
        }
        if (blob.size > 2000000) throw new Error('TOO_BIG');
        return toData(blob);
    }

    async function deliver(contact, msg) {
        const job = outbox.get(msg.id);
        try {
            if (field(msg) && !job) throw new Error('LOST');
            const data = job ? await job : null;
            const extra = { type: msg.type, fileName: msg.fileName, fileSize: msg.fileSize, duration: msg.duration, poll: msg.poll, location: msg.location };
            await rpc('acxm_send2', { p_token: token(), p_to: contact.phone, p_client_id: msg.id, p_body: msg.text || '', p_extra: extra, p_data: data });
            delete msg.pending;
            outbox.delete(msg.id);
            msg.ack = 0;
        } catch (e) {
            const why = { NOT_ON_ACACIA: contact.name + " hasn't signed in with that number yet. Not delivered.",
                TOO_BIG: 'That file is over 2 MB. Not delivered.', LOST: 'Attachment not sent. Please send it again.' }[e.message];
            if (!why) return fail(e); // stays pending and is retried
            delete msg.pending;
            msg.failed = true;
            showToast(why);
        }
        saveState();
        renderMessages();
    }

    // called by script.js after a message is added to a chat
    function send(contact, msg) {
        if (contact.isGroup) return showToast('Group delivery is not available yet');
        if (!contact.phone) return showToast('Add a phone number to deliver messages');
        if (!token()) return showToast('Sign out, then sign in with your phone number');
        if (msg.type === 'gallery') { // send a set of photos one by one
            contact.messages.splice(contact.messages.indexOf(msg), 1);
            msg.mediaItems.forEach((item, i) => {
                const one = { ...msg, id: msg.id + '_' + i, type: item.kind, mediaUrl: item.url, mediaItems: null, fileName: item.fileName, text: i ? '' : msg.text, reactions: [] };
                contact.messages.push(one);
                send(contact, one);
            });
            return;
        }
        const f = field(msg);
        if (f) {
            if (!msg[f]) return;
            files.set(msg.id, msg[f]);
            const job = fetch(msg[f]).then(r => r.blob()).then(blob => pack(msg.type, blob));
            job.catch(() => {});
            outbox.set(msg.id, job);
        }
        msg.pending = true;
        msg.read = false;
        msg.ack = -1;
        deliver(contact, msg);
    }

    function receive(m) {
        let c = state.contacts.find(x => !x.isGroup && norm(x.phone) === m.phone);
        if (!c) {
            c = { id: 'c_' + m.phone, name: m.name, phone: m.phone, role: m.company, bio: '', isGroup: false, online: false,
                  pinned: false, muted: false, unread: 0, messages: [],
                  avatar: 'https://placehold.co/100x100/1B3B2B/D99B26?text=' + encodeURIComponent(m.name.slice(0, 2).toUpperCase()) };
            state.contacts.unshift(c);
        }
        if (c.messages.some(x => x.id === 'r_' + m.id)) return false;
        c.messages.push({ ...m.extra, id: 'r_' + m.id, att: String(m.id), sender: 'them', senderName: m.name, type: m.extra.type || 'text', text: m.body,
                          read: true, starred: false, reactions: [], time: new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) });
        if (c.id !== state.activeContactId) c.unread = (c.unread || 0) + 1;
        return true;
    }

    // Attachments stay on the server and are opened for the chat on screen, so phone storage does not fill up.
    async function openFiles() {
        let changed = false;
        for (const m of activeContact()?.messages || []) {
            const f = field(m), id = m.att || (m.ack >= 0 ? m.id : null);
            if (!f || !id) continue;
            if (!files.has(m.id)) {
                const data = await rpc('acxm_file', { p_token: token(), p_id: id });
                files.set(m.id, data ? URL.createObjectURL(await (await fetch(data)).blob()) : null);
            }
            if (files.get(m.id) && m[f] !== files.get(m.id)) { m[f] = files.get(m.id); changed = true; }
        }
        return changed;
    }

    let busy = false;
    async function poll() {
        if (busy || !token() || document.hidden) return;
        busy = true;
        try {
            const sent = state.contacts.flatMap(c => c.messages.filter(m => m.ack === 0 || m.ack === 1).map(m => m.id));
            const open = activeContact();
            const r = await rpc('acxm_sync', { p_token: token(), p_after: Number(localStorage.getItem(key('after')) || 0),
                p_read: open && !open.isGroup ? norm(open.phone) : null, p_sent: sent });
            let fresh = false, changed = false;
            r.inbox.forEach(m => { fresh = receive(m) || fresh; });
            const ticks = new Map(r.ticks.map(t => [t.id, t.ack]));
            state.contacts.forEach(c => c.messages.forEach(m => {
                if (ticks.has(m.id) && ticks.get(m.id) !== m.ack) { m.ack = ticks.get(m.id); changed = true; }
            }));
            if (r.inbox.length) localStorage.setItem(key('after'), r.inbox[r.inbox.length - 1].id);
            if (fresh) playTone('receive');
            const opened = await openFiles();
            if (fresh || changed) { saveState(); renderContactList(); }
            if (fresh || changed || opened) renderMessages();
            for (const c of state.contacts) for (const m of c.messages) if (m.pending) await deliver(c, m);
        } catch (e) { fail(e); }
        busy = false;
    }

    // Called by the sign-in form, so there is no separate step to turn chat on.
    async function join(password, phone) {
        const u = who();
        try {
            const t = await rpc('acxm_join', { p_email: u.email, p_password: password, p_company: u.companyName,
                p_phone: phone, p_name: state.profile.name === 'You' ? '' : state.profile.name });
            localStorage.setItem(key('token'), t);
            state.profile.phone = phone;
            saveState();
        } catch (e) { showToast('Messaging is off: ' + e.message); }
    }

    async function account([fn, args]) {
        try {
            const r = await rpc(fn, args);
            if (r.error) return r.error;
            const user = { email: args.p_email.trim().toLowerCase(), local: true, name: r.name, phone: r.phone };
            localStorage.setItem('loggedInUser', JSON.stringify(user));
            localStorage.setItem('acx_sessions', '[]');
            localStorage.setItem(key('token'), r.token);
            window.acaciaSync.local(user);
            state.profile.name = r.name;
            state.profile.phone = r.phone;
            saveState();
        } catch (e) { return e.message; }
    }

    window.acxChat = { send, join, account };
    setInterval(poll, 4000);
})();

/* ===== sync.js ===== */
;/* Acacia Messenger: Supabase sign-in and sync.
   Same login as Acacia Books, same company_state table, one row per signed-in user. */
(function () {
    'use strict';

    const BASE = window.__SUPA_URL__ + '/rest/v1/';
    const ANON = window.__SUPA_KEY__;
    const SESS_KEY = 'acx_sessions';
    const USER_KEY = 'loggedInUser';
    const OWNER_KEY = 'acacia_messenger_owner';     // whose chats are stored on this device
    const PENDING_KEY = 'acacia_messenger_pending'; // changes not yet uploaded
    const SEEN_KEY = 'acacia_messenger_updated_at'; // cloud version this device has
    const SYNCED = ['contacts', 'quickReplies', 'profile'];

    const nativeSet = Storage.prototype.setItem;
    const get = k => localStorage.getItem(k);
    const put = (k, v) => nativeSet.call(localStorage, k, v);
    const del = k => localStorage.removeItem(k);

    let user = null, ready = false, busy = false, timer = null;

    function readJson(k, fallback) {
        try { return JSON.parse(get(k)) ?? fallback; } catch (e) { return fallback; }
    }

    function headers(extra) {
        return {
            apikey: ANON, Authorization: 'Bearer ' + ANON, 'Content-Type': 'application/json',
            'x-acx-session': readJson(SESS_KEY, []).join(','), ...extra
        };
    }

    async function request(path, options = {}) {
        const res = await fetch(BASE + path, { ...options, headers: headers(options.headers) });
        if (res.status === 401 || res.status === 403) throw Object.assign(new Error('auth'), { auth: true });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
    }

    const rowKey = () => 'messenger_state:' + user.email;
    const rowPath = () => 'company_state?company_id=eq.' + encodeURIComponent(user.companyId) +
        '&key=eq.' + encodeURIComponent(rowKey());

    const snapshot = () => Object.fromEntries(SYNCED.map(k => [k, state[k]]));

    // combine two copies by id so messages from both devices are kept
    function mergeById(remote = [], local = []) {
        const map = new Map(remote.map(x => [x.id, x]));
        local.forEach(x => {
            const old = map.get(x.id);
            map.set(x.id, old && x.messages ? { ...old, ...x, messages: mergeById(old.messages, x.messages) } : x);
        });
        return [...map.values()];
    }

    function apply(data) {
        SYNCED.forEach(k => { if (data[k] !== undefined) state[k] = data[k]; });
        if (!state.contacts.some(c => c.id === state.activeContactId)) state.activeContactId = null;
        put(STORAGE_KEY, JSON.stringify(state));
        renderStories();
        renderContactList();
        renderHeaderAndDrawer();
        renderMessages();
        renderQuickReplies();
    }

    function fail(e) {
        if (e.auth) {
            del(SESS_KEY);
            del(USER_KEY);
            showToast('Your session expired. Sign in again.');
            setTimeout(() => location.reload(), 1500);
        } else {
            console.warn('Sync failed:', e);
            showToast('Not synced. Your changes are saved on this device.');
        }
    }

    // download the cloud copy, merge in anything unsent, then upload
    async function sync() {
        if (!user || busy) return;
        busy = true;
        try {
            const [row] = await request(rowPath() + '&select=value,updated_at');
            const pending = get(PENDING_KEY);
            if (row && row.updated_at !== get(SEEN_KEY)) {
                const data = typeof row.value === 'string' ? JSON.parse(row.value) : row.value;
                if (pending) data.contacts = mergeById(data.contacts, state.contacts);
                apply(pending ? { ...snapshot(), contacts: data.contacts } : data);
                put(SEEN_KEY, row.updated_at);
            }
            if (pending || !row) {
                del(PENDING_KEY);
                const body = { value: JSON.stringify(snapshot()), updated_at: new Date().toISOString() };
                const saved = await request(row ? rowPath() : 'company_state', {
                    method: row ? 'PATCH' : 'POST',
                    headers: { Prefer: 'return=representation' },
                    body: JSON.stringify(row ? body : { company_id: user.companyId, key: rowKey(), ...body })
                });
                if (!saved.length) throw new Error('The server did not save the data');
                put(SEEN_KEY, saved[0].updated_at);
            }
            ready = true;
        } catch (e) {
            if (ready) put(PENDING_KEY, '1');
            fail(e);
        } finally {
            busy = false;
        }
    }

    // upload shortly after the app saves
    Storage.prototype.setItem = function (k, v) {
        nativeSet.call(this, k, v);
        if (this === localStorage && k === STORAGE_KEY && user) {
            const now = JSON.stringify(snapshot());
            if (now === lastSaved) return;
            lastSaved = now;
            put(PENDING_KEY, '1');
            clearTimeout(timer);
            timer = setTimeout(sync, 1000);
        }
    };
    let lastSaved = JSON.stringify(snapshot());

    // Tells Support this user is active in Messenger (at most once every 5 minutes).
    let lastBeat = 0;
    function beat() {
        if (!user || document.hidden || Date.now() - lastBeat < 300000) return;
        lastBeat = Date.now();
        fetch(BASE + 'rpc/acx_heartbeat', {
            method: 'POST', headers: headers(),
            body: JSON.stringify({ p_company: user.companyId, p_app: 'Messenger', p_user: user.email, p_role: String(user.role || '') })
        }).catch(() => {});
    }

    function start(signedIn) {
        user = signedIn;
        const owner = user.companyId + '|' + user.email;
        if (get(OWNER_KEY) && get(OWNER_KEY) !== owner) {
            user = null; // do not upload while clearing
            // never show one person's chats to the next person on a shared device
            [STORAGE_KEY, PENDING_KEY, SEEN_KEY].forEach(del);
            apply(getDefaultState());
        }
        put(OWNER_KEY, owner);
        user = signedIn;
        if (user.local) { user = null; return; } // Messenger accounts keep chats on this device
        lastSaved = JSON.stringify(snapshot());
        sync();
        beat();
    }

    async function login(company, email, password) {
        try {
            const res = await fetch(BASE + 'rpc/acx_login', {
                method: 'POST',
                headers: { apikey: ANON, Authorization: 'Bearer ' + ANON, 'Content-Type': 'application/json' },
                body: JSON.stringify({ p_email: email, p_password: password, p_company: company })
            });
            if (!res.ok) return { ok: false, error: 'Could not sign in. Please try again.' };
            const rows = await res.json();
            if (!rows.length) return { ok: false, error: 'Wrong email, company name or password' };
            const data = rows[0].data || {};
            const signedIn = { email, role: data.role || '', companyId: data.companyId || rows[0].company_id, companyName: data.companyName || company };
            put(SESS_KEY, JSON.stringify(rows.map(r => r.session).filter(Boolean)));
            put(USER_KEY, JSON.stringify(signedIn));
            start(signedIn);
            return { ok: true };
        } catch (e) {
            return { ok: false, error: 'No internet connection. Try again.' };
        }
    }

    async function logout() {
        if (readJson(USER_KEY, {}).local) {
            del(SESS_KEY);
            del(USER_KEY);
            return location.reload();
        }
        clearTimeout(timer);
        await sync();
        readJson(SESS_KEY, []).forEach(t => fetch(BASE + 'rpc/acx_logout', {
            method: 'POST', keepalive: true, headers: headers(), body: JSON.stringify({ p_token: t })
        }).catch(() => {}));
        // keep the chats on this device only if they have not reached the cloud yet
        if (!get(PENDING_KEY)) [STORAGE_KEY, SEEN_KEY, OWNER_KEY].forEach(del);
        del(SESS_KEY);
        del(USER_KEY);
        location.reload();
    }

    window.acaciaSync = { login, logout, local: start };

    const saved = readJson(USER_KEY, null);
    if (saved && saved.email && (saved.local || readJson(SESS_KEY, []).length)) {
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => start(saved));
        else start(saved);
    }
    window.addEventListener('focus', sync);
    window.addEventListener('online', sync);
    setInterval(sync, 20000);
    setInterval(beat, 60000);
})();

/* ===== app name for Support ===== */
window.ACX_APP = 'Messenger';

/* ===== acacia-support.js ===== */
;/* acacia-support.js - customer-side live chat with the Acacia developer panel (Support Hub).
   Upload this file in the SAME folder as each app's index.html (Books, CRM, Sell, Expenses, Payroll, Projects).
   Defines window.acxOpenSupportPanel(). Messages are stored in Supabase (acacia_tickets / acacia_ticket_messages)
   through the acx_ticket_* functions from acacia_support_chat.sql, and appear in the panel under Support. */
(function () {
  'use strict';
  if (window.__acxSupport) return;
  window.__acxSupport = true;

  var root = null, view = 'list', current = null, timer = null, lastCount = -1, sending = false;
  var tickets = [], msgs = [];

  function cfg() {
    var A = window.AcaciaCloud || {};
    return { url: window.__SUPA_URL__ || A.URL, key: window.__SUPA_KEY__ || A.KEY };
  }
  function session() {
    var s = null;
    try { s = window.acxSession && window.acxSession(); } catch (e) {}
    if (!s || !s.companyId) return null;
    var o = s.obj || {};
    var email = String(o.email || o.username || o.user || o.login || '').trim().toLowerCase();
    return {
      companyId: String(s.companyId),
      companyName: String(o.companyName || o.company || o.companyname || ''),
      name: String(o.name || o.fullName || o.fullname || o.displayName || o.username || email || 'Customer'),
      email: email,
      app: String(window.ACX_APP || 'Books')
    };
  }
  function rpc(fn, args) {
    var c = cfg();
    if (!c.url || !c.key) return Promise.reject(new Error('Support is not connected to the cloud yet.'));
    return fetch(c.url + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: { apikey: c.key, Authorization: 'Bearer ' + c.key, 'Content-Type': 'application/json' },
      body: JSON.stringify(args)
    }).then(function (r) {
      return r.text().then(function (t) {
        var j = null; try { j = t ? JSON.parse(t) : null; } catch (e) {}
        if (!r.ok) throw new Error((j && (j.message || j.hint)) || ('Request failed (' + r.status + ')'));
        return j;
      });
    });
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function ago(d) {
    var m = Math.round((Date.now() - new Date(d).getTime()) / 60000);
    if (m < 2) return 'just now'; if (m < 90) return m + ' min ago';
    var h = Math.round(m / 60); if (h < 36) return h + ' h ago';
    return Math.round(h / 24) + ' d ago';
  }

  function css() {
    if (document.getElementById('acxsCss')) return;
    var st = document.createElement('style'); st.id = 'acxsCss';
    st.textContent =
      '#acxsRoot{position:fixed;right:18px;bottom:18px;width:370px;max-width:calc(100vw - 24px);height:540px;max-height:calc(100vh - 36px);z-index:2147483200;background:#fff;color:#111;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.28);display:flex;flex-direction:column;overflow:hidden;font:14px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;border:1px solid #e5e7eb}' +
      '#acxsRoot *{box-sizing:border-box}' +
      '.acxs-h{background:#22615D;color:#fff;padding:12px 14px;display:flex;align-items:center;gap:10px}' +
      '.acxs-h b{flex:1;font-size:15px}.acxs-h small{display:block;opacity:.8;font-weight:400;font-size:11px}' +
      '.acxs-h button{background:transparent;border:0;color:#fff;font-size:18px;cursor:pointer;padding:2px 6px;border-radius:6px}' +
      '.acxs-h button:hover{background:rgba(255,255,255,.18)}' +
      '.acxs-b{flex:1;overflow:auto;padding:12px;background:#f7f7f5}' +
      '.acxs-new{width:100%;padding:11px;border:0;border-radius:10px;background:#22615D;color:#fff;font-weight:600;cursor:pointer;margin-bottom:10px}' +
      '.acxs-item{background:#fff;border:1px solid #e5e7eb;border-radius:10px;padding:10px 12px;margin-bottom:8px;cursor:pointer}' +
      '.acxs-item:hover{border-color:#22615D}.acxs-item .t{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.acxs-item .m{font-size:12px;color:#6b7280;margin-top:2px;display:flex;gap:8px;align-items:center}' +
      '.acxs-pill{font-size:11px;padding:1px 8px;border-radius:999px;background:#e5e7eb;color:#374151}' +
      '.acxs-pill.open{background:#dcfce7;color:#166534}.acxs-pill.reply{background:#fee2e2;color:#991b1b}' +
      '.acxs-row{display:flex;margin:6px 0}.acxs-row.me{justify-content:flex-end}' +
      '.acxs-msg{max-width:82%;padding:8px 12px;border-radius:14px;white-space:pre-wrap;word-wrap:break-word;background:#fff;border:1px solid #e5e7eb}' +
      '.acxs-row.me .acxs-msg{background:#22615D;color:#fff;border-color:#22615D}' +
      '.acxs-msg small{display:block;font-size:10px;opacity:.65;margin-top:3px}' +
      '.acxs-empty{color:#6b7280;text-align:center;padding:22px 10px;font-size:13px}' +
      '.acxs-f{padding:10px;border-top:1px solid #e5e7eb;background:#fff;display:flex;gap:8px;align-items:flex-end}' +
      '.acxs-f textarea{flex:1;resize:none;border:1px solid #d1d5db;border-radius:10px;padding:8px 10px;font:inherit;max-height:100px;outline:none}' +
      '.acxs-f textarea:focus{border-color:#22615D}' +
      '.acxs-f button{border:0;background:#22615D;color:#fff;border-radius:10px;padding:9px 14px;font-weight:600;cursor:pointer}' +
      '.acxs-f button:disabled{opacity:.5;cursor:default}' +
      '.acxs-err{color:#b91c1c;font-size:12px;padding:6px 12px;background:#fef2f2}';
    document.head.appendChild(st);
  }

  function build() {
    css();
    if (root) root.remove();
    root = document.createElement('div'); root.id = 'acxsRoot';
    document.body.appendChild(root);
  }
  function close() {
    stopPoll();
    if (root) { root.remove(); root = null; }
  }
  function stopPoll() { if (timer) { clearInterval(timer); timer = null; } }
  function startPoll(fn, ms) { stopPoll(); timer = setInterval(fn, ms); }
  function setErr(t) {
    var e = root && root.querySelector('.acxs-err');
    if (e) { e.textContent = t || ''; e.style.display = t ? 'block' : 'none'; }
  }

  /* ---------- list view ---------- */
  function showList() {
    view = 'list'; current = null; lastCount = -1;
    var s = session();
    root.innerHTML =
      '<div class="acxs-h"><b>Acacia Support<small>Chat with the developer team</small></b><button id="acxsX" title="Close">&times;</button></div>' +
      '<div class="acxs-b" id="acxsBody"><div class="acxs-empty">Loading your conversations...</div></div><div class="acxs-err" style="display:none"></div>';
    root.querySelector('#acxsX').onclick = close;
    var load = function () {
      rpc('acx_ticket_list', { p_company: s.companyId, p_email: s.email }).then(function (rows) {
        tickets = rows || [];
        if (view !== 'list') return;
        if (!tickets.length && lastCount === -1) { lastCount = 0; return openThread(null); }
        lastCount = tickets.length; drawList();
      }).catch(function (e) {
        if (view !== 'list') return;
        var b = root.querySelector('#acxsBody');
        if (b && lastCount === -1) b.innerHTML = '<div class="acxs-empty">Could not load conversations.<br><small>' + esc(e.message) + '</small><br><br>Ask the developer to run <b>acacia_support_chat.sql</b> in Supabase.</div>';
      });
    };
    load(); startPoll(load, 8000);
  }
  function drawList() {
    var b = root.querySelector('#acxsBody'); if (!b) return;
    b.innerHTML = '<button class="acxs-new" id="acxsNew">+ New conversation</button>' +
      tickets.map(function (t) {
        var reply = t.status !== 'resolved' && t.last_sender === 'support';
        return '<div class="acxs-item" data-id="' + esc(t.id) + '"><div class="t">' + esc(t.subject || 'Support request') + '</div>' +
          '<div class="m"><span class="acxs-pill ' + (reply ? 'reply' : (t.status === 'resolved' ? '' : 'open')) + '">' +
          (reply ? 'New reply' : (t.status === 'resolved' ? 'Resolved' : 'Open')) + '</span><span>' + ago(t.updated_at) + '</span></div></div>';
      }).join('');
    b.querySelector('#acxsNew').onclick = function () { openThread(null); };
    [].forEach.call(b.querySelectorAll('.acxs-item'), function (el) {
      el.onclick = function () {
        var id = el.getAttribute('data-id');
        openThread(tickets.filter(function (t) { return String(t.id) === id; })[0]);
      };
    });
  }

  /* ---------- thread view ---------- */
  function openThread(t) {
    view = 'thread'; current = t || null; msgs = []; lastCount = -1;
    var s = session(), hasList = tickets.length > 0;
    root.innerHTML =
      '<div class="acxs-h">' + (hasList ? '<button id="acxsBack" title="Back">&larr;</button>' : '') +
      '<b>' + esc(t ? (t.subject || 'Support request') : 'New conversation') + '<small>' + esc(s.app) + ' &middot; ' + esc(s.email) + '</small></b><button id="acxsX" title="Close">&times;</button></div>' +
      '<div class="acxs-b" id="acxsBody"></div><div class="acxs-err" style="display:none"></div>' +
      '<div class="acxs-f"><textarea id="acxsIn" rows="1" placeholder="Type your message..."></textarea><button id="acxsSend">Send</button></div>';
    root.querySelector('#acxsX').onclick = close;
    var back = root.querySelector('#acxsBack'); if (back) back.onclick = showList;
    var ta = root.querySelector('#acxsIn');
    ta.onkeydown = function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } };
    root.querySelector('#acxsSend').onclick = send;
    drawThread();
    if (t) { pull(); startPoll(pull, 4000); } else stopPoll();
    setTimeout(function () { ta.focus(); }, 50);
  }
  function drawThread() {
    var b = root && root.querySelector('#acxsBody'); if (!b) return;
    if (!msgs.length) {
      b.innerHTML = '<div class="acxs-empty">' + (current ? 'No messages yet.' : 'Hi! Tell us what you need help with and a developer will reply here.') + '</div>';
      return;
    }
    b.innerHTML = msgs.map(function (m) {
      var me = m.sender === 'customer';
      return '<div class="acxs-row ' + (me ? 'me' : '') + '"><div class="acxs-msg">' + esc(m.body) +
        '<small>' + (me ? 'You' : 'Support') + ' &middot; ' + ago(m.created_at) + '</small></div></div>';
    }).join('');
    b.scrollTop = b.scrollHeight;
  }
  function pull() {
    if (!current || view !== 'thread') return;
    var s = session(); if (!s) return;
    rpc('acx_ticket_messages', { p_ticket: current.id, p_email: s.email }).then(function (rows) {
      rows = rows || [];
      if (view !== 'thread' || rows.length === lastCount) return;
      lastCount = rows.length; msgs = rows; drawThread();
    }).catch(function () {});
  }
  function send() {
    if (sending) return;
    var ta = root.querySelector('#acxsIn'), btn = root.querySelector('#acxsSend');
    var text = (ta.value || '').trim(); if (!text) return;
    var s = session();
    if (!s || !s.email) { setErr('Please sign in again, then reopen support.'); return; }
    sending = true; btn.disabled = true; setErr('');
    var p;
    if (current) {
      p = rpc('acx_ticket_post', { p_ticket: current.id, p_email: s.email, p_body: text });
    } else {
      var subject = text.replace(/\s+/g, ' ').slice(0, 70);
      p = rpc('acx_ticket_create', {
        p_company: s.companyId, p_company_name: s.companyName, p_app: s.app,
        p_name: s.name, p_email: s.email, p_subject: subject, p_body: text
      }).then(function (id) { current = { id: id, subject: subject, status: 'open' }; });
    }
    p.then(function () {
      ta.value = ''; sending = false; btn.disabled = false;
      msgs.push({ sender: 'customer', body: text, created_at: new Date().toISOString() });
      lastCount = msgs.length; drawThread();
      var h = root.querySelector('.acxs-h b'); if (h && current) h.firstChild.nodeValue = current.subject || 'Support request';
      startPoll(pull, 4000);
    }).catch(function (e) {
      sending = false; btn.disabled = false;
      setErr('Could not send: ' + e.message);
    });
  }

  /* ---------- public entry ---------- */
  window.acxOpenSupportPanel = function () {
    var s = session();
    build();
    if (!s || !s.email) {
      root.innerHTML = '<div class="acxs-h"><b>Acacia Support</b><button id="acxsX">&times;</button></div>' +
        '<div class="acxs-b"><div class="acxs-empty">Please sign in to chat with support.</div></div>';
      root.querySelector('#acxsX').onclick = close;
      return;
    }
    showList();
  };
  window.acxCloseSupportPanel = close;
})();

/* ===== acacia-help.js ===== */
;/* Acacia Support popup (Acacia Messenger) - same look and help options as Acacia Books: a "Support" button, then Navigate, AI Assistant, Chat, Email.
   Self-contained: injects its own styles and button. The Navigate list is read from this app's own left sidebar, so it always matches the menu. */
(function () {
  'use strict';
  if (window.__acxHelp) return; window.__acxHelp = true;
  var CFG = {
    app: "Messenger", title: "Acacia Messenger", email: "developeracaciabooks@gmail.com,adminacaciabooks@gmail.com",
    nav: "#new-chat-btn, #settings-btn, #theme-toggle, [data-tab], #inchat-search-toggle, #voice-call-btn, #video-call-btn, #toggle-info-btn", skip: "", active: ".on",
    general: [{"module": "Sign in & data sync", "keywords": ["sync", "login", "sign in", "another device", "phone", "data missing", "password"], "answer": "Log in with your Acacia Books email, company name and password. Use the same login on each device; changes sync when you are online."}, {"module": "Messages between people", "keywords": ["send", "colleague", "not received", "receive", "deliver"], "answer": "Messenger currently syncs your own chats across your devices. Messages are not yet delivered to other people."}, {"module": "Install the app", "keywords": ["install", "home screen", "download app"], "answer": "Tap Install app when it appears, or use your browser menu. On iPhone: Share, then Add to Home Screen."}]
  };
  CFG.screens = [];
  var KB = [], NAVEL = {}, history = [];
  function $(id) { return document.getElementById(id); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  if (!window.acxSession) window.acxSession = function () { try { var u = JSON.parse(localStorage.getItem('loggedInUser') || 'null'); return u && u.companyId ? { companyId: String(u.companyId), obj: u } : null; } catch (e) { return null; } };


  /* ---------- app hooks ---------- */
  function loggedIn() { try { var u = JSON.parse(localStorage.getItem('loggedInUser') || 'null'); return !!(u && u.companyId); } catch (e) { return false; } }
  function navItems() {
    var out = [], seen = {};
    Array.prototype.forEach.call(document.querySelectorAll(CFG.nav), function (el) {
      if (CFG.skip && el.matches(CFG.skip)) return;
      var t = (el.textContent.trim() || el.title || '').replace(/\s+/g, ' ').trim().replace(/\s*\d+$/, '').trim();
      if (!t || t.length > 40 || seen[t]) return; seen[t] = 1;
      out.push({ el: el, label: t });
    });
    return out;
  }
  function refreshKB() {
    NAVEL = {};
    var rows = navItems();
    CFG.screens = rows.map(function (r, i) { var id = 'n' + i; NAVEL[id] = r.el; return { id: id, module: r.label, el: r.el }; });
    KB = CFG.screens.map(function (s) {
      var m = s.module.toLowerCase();
      return { module: s.module, tab: s.id, keywords: [m, 'navigate ' + m, 'open ' + m, 'where is ' + m],
        answer: '\ud83d\udccd <b>' + esc(s.module) + '</b>\n\nHow to get there:\nClick <b>' + esc(s.module) + '</b>.' };
    }).concat(CFG.general || []);
  }
  function currentScreen() {
    for (var i = 0; i < CFG.screens.length; i++) { var el = CFG.screens[i].el; if (el && el.matches && el.matches(CFG.active)) return CFG.screens[i]; }
    return null;
  }
  function go(id) {
    try { var el = NAVEL[id]; if (el) el.click(); } catch (e) { console.error(e); }
    $('acxhPop').classList.remove('open');
  }
  refreshKB();

  /* ---------- styles + markup ---------- */
  var css = '' +
    '#acxhFab{position:fixed;right:16px;bottom:96px;z-index:45;padding:6px 14px;border-radius:9999px;border:0;background:#1e3a8a;color:#fff;font:600 14px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;cursor:pointer;box-shadow:0 25px 50px -12px rgba(0,0,0,.25);display:none;transition:transform .15s,background .15s}' +
    '#acxhFab:hover{background:#1e40af;transform:scale(1.05)}' +
    '#acxhPop{position:fixed;right:16px;bottom:140px;z-index:46;width:384px;max-width:calc(100vw - 24px);background:#fff;color:#0f172a;border:1px solid #e5e7eb;border-radius:12px;box-shadow:0 25px 50px -12px rgba(0,0,0,.25);overflow:hidden;display:none;flex-direction:column;font:14px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}' +
    '#acxhPop.open{display:flex}' +
    '#acxhPop *{box-sizing:border-box}' +
    '.acxh-head{display:flex;align-items:center;justify-content:space-between;padding:12px;background:#fff;border-bottom:1px solid #e5e7eb;box-shadow:0 4px 6px -1px rgba(0,0,0,.1)}' +
    '.acxh-who{display:flex;align-items:center;gap:10px}.acxh-av{position:relative;width:32px;height:32px;border-radius:50%;background:#f3f4f6;border:1px solid #d1d5db;display:flex;align-items:center;justify-content:center;font-size:14px}' +
    '.acxh-av i{position:absolute;right:0;bottom:0;width:10px;height:10px;background:#34d399;border:2px solid #fff;border-radius:50%}' +
    '.acxh-head b{display:block;font-size:14px;font-weight:700;letter-spacing:.025em;line-height:1;color:#000}.acxh-head small{display:block;color:#6b7280;font-size:12px;line-height:1.2;margin-top:2px}' +
    '.acxh-x{border:0;background:none;color:#64748b;font-size:16px;cursor:pointer;width:28px;height:28px;border-radius:8px}.acxh-x:hover{background:#f1f5f9;color:#000}' +
    '.acxh-ctx{display:none;justify-content:space-between;gap:8px;background:#eff6ff;border-bottom:1px solid #dbeafe;color:#1e3a8a;padding:6px 12px;font-size:12.5px}' +
    '.acxh-ctx.show{display:flex}.acxh-ctx button{border:0;background:none;color:#1e3a8a;font-weight:600;text-decoration:underline;cursor:pointer;font-size:12.5px}' +
    '.acxh-pane{display:none;flex-direction:column}.acxh-pane.show{display:flex}' +
    '.acxh-menu{padding:12px;background:#f8fafc}.acxh-menu p{margin:0 0 8px;color:#64748b;font-size:13px}' +
    '.acxh-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}' +
    '.acxh-card{display:flex;flex-direction:column;gap:2px;text-align:left;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:12px;cursor:pointer;font:inherit;box-shadow:0 1px 2px rgba(0,0,0,.05)}' +
    '.acxh-card:hover{background:#eff6ff;border-color:#93c5fd}.acxh-card b{font-size:13.5px}.acxh-card span{color:#64748b;font-size:12px}' +
    '.acxh-bar{display:flex;gap:8px;align-items:center;padding:8px;border-bottom:1px solid #e2e8f0;background:#fff}' +
    '.acxh-back{border:0;background:none;color:#475569;font-weight:600;cursor:pointer;padding:4px 6px;border-radius:6px;font-size:13px}.acxh-back:hover{background:#f1f5f9}' +
    '.acxh-bar input,.acxh-send input{flex:1;border:1px solid #cbd5e1;border-radius:8px;padding:7px 10px;font:inherit;font-size:13.5px;min-width:0;background:#f8fafc;color:#0f172a}' +
    '.acxh-bar input:focus,.acxh-send input:focus{outline:2px solid #2563eb;background:#fff}' +
    '.acxh-list{height:300px;overflow-y:auto;padding:8px;background:#f8fafc;display:flex;flex-direction:column;gap:6px}' +
    '.acxh-item{display:flex;justify-content:space-between;align-items:center;width:100%;text-align:left;background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:9px 10px;cursor:pointer;font:inherit;font-weight:600;color:#0f172a}' +
    '.acxh-item:hover{background:#eff6ff;border-color:#93c5fd}.acxh-item i{color:#94a3b8;font-style:normal}' +
    '.acxh-box{background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:10px;line-height:1.5}' +
    '.acxh-go{display:block;width:100%;margin-top:8px;background:#1e3a8a;color:#fff;border:0;border-radius:8px;padding:8px 10px;font:inherit;font-weight:600;cursor:pointer}.acxh-go:hover{background:#1d4ed8}' +
    '.acxh-msgs{height:260px;overflow-y:auto;padding:10px;background:#f8fafc;display:flex;flex-direction:column;gap:8px}' +
    '.acxh-me{align-self:flex-end;background:#1e3a8a;color:#fff;border-radius:10px;padding:8px 10px;max-width:85%}' +
    '.acxh-bot{align-self:flex-start;background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;max-width:90%;line-height:1.5}' +
    '.acxh-send{display:flex;gap:6px;padding:8px;border-top:1px solid #e2e8f0;background:#fff}' +
    '.acxh-send button{border:0;background:#1e3a8a;color:#fff;border-radius:8px;padding:0 14px;font:inherit;font-weight:600;cursor:pointer}' +
    '.acxh-esc{display:none;gap:6px;padding:0 8px 8px;background:#fff}.acxh-esc.show{display:flex}' +
    '.acxh-esc button{flex:1;border:1px solid #cbd5e1;background:#fff;border-radius:8px;padding:6px;font:inherit;font-size:12.5px;cursor:pointer}.acxh-esc button:hover{background:#f1f5f9}';

  function build() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var fab = document.createElement('button');
    fab.id = 'acxhFab'; fab.type = 'button'; fab.title = 'Help & Support'; fab.textContent = 'Support';
    var pop = document.createElement('div'); pop.id = 'acxhPop';
    pop.innerHTML =
      '<div class="acxh-head"><div class="acxh-who"><div class="acxh-av">🤖<i></i></div><div><b>Acacia Support</b><small>How can we help?</small></div></div><button class="acxh-x" data-a="close" type="button">✕</button></div>' +
      '<div class="acxh-ctx" id="acxhCtx"></div>' +
      '<div class="acxh-pane acxh-menu show" id="acxhMenu"><p>Pick how you\'d like help:</p><div class="acxh-grid">' +
        '<button class="acxh-card" data-a="nav" type="button"><span>🧭</span><b>Navigate</b><span>Find any module & how to get there</span></button>' +
        '<button class="acxh-card" data-a="ai" type="button"><span>🤖</span><b>AI Assistant</b><span>Ask a question, get an instant answer</span></button>' +
        '<button class="acxh-card" data-a="chat" type="button"><span>💬</span><b>Chat</b><span>Live chat with our team</span></button>' +
        '<button class="acxh-card" data-a="email" type="button"><span>✉️</span><b>Email</b><span>Send us an email about this screen</span></button>' +
      '</div></div>' +
      '<div class="acxh-pane" id="acxhNav"><div class="acxh-bar"><button class="acxh-back" data-a="menu" type="button">← Back</button><input id="acxhSearch" placeholder="Search modules…" autocomplete="off"></div><div class="acxh-list" id="acxhRes"></div></div>' +
      '<div class="acxh-pane" id="acxhAI"><div class="acxh-bar"><button class="acxh-back" data-a="menu" type="button">← Back</button><b style="font-size:13px">🤖 AI Assistant</b></div><div class="acxh-msgs" id="acxhMsgs"></div>' +
        '<div class="acxh-esc" id="acxhEsc"><button data-a="email" type="button">✉️ Email support</button><button data-a="chat" type="button">💬 Chat with us</button></div>' +
        '<form class="acxh-send" id="acxhForm"><input id="acxhQ" placeholder="Ask about ' + esc(CFG.title) + '…" autocomplete="off"><button type="submit">Send</button></form></div>';
    document.body.appendChild(fab); document.body.appendChild(pop);

    fab.addEventListener('click', toggle);
    pop.addEventListener('click', function (e) {
      var t = e.target.closest('[data-a],[data-m],[data-go]'); if (!t) return;
      if (t.dataset.go) return go(t.dataset.go);
      if (t.dataset.m) return showDetail(t.dataset.m);
      var a = t.dataset.a;
      if (a === 'close') pop.classList.remove('open');
      else if (a === 'menu') show('menu');
      else if (a === 'nav') show('nav');
      else if (a === 'ai') show('ai');
      else if (a === 'chat') openChat();
      else if (a === 'email') openEmail();
      else if (a === 'ctx') { show('nav'); showDetail(t.dataset.name); }
    });
    $('acxhSearch').addEventListener('input', function () { renderList(this.value); });
    $('acxhForm').addEventListener('submit', function (e) { e.preventDefault(); ask(); });
    setInterval(function () { fab.style.display = loggedIn() ? 'block' : 'none'; if (!loggedIn()) pop.classList.remove('open'); }, 1000);
  }

  function show(mode) {
    ['Menu', 'Nav', 'AI'].forEach(function (n) { $('acxh' + n).classList.remove('show'); });
    if (mode === 'nav') { $('acxhNav').classList.add('show'); $('acxhSearch').value = ''; renderList(''); $('acxhSearch').focus(); }
    else if (mode === 'ai') { $('acxhAI').classList.add('show'); initAI(); $('acxhQ').focus(); }
    else $('acxhMenu').classList.add('show');
  }
  function toggle() {
    var pop = $('acxhPop'), opening = !pop.classList.contains('open');
    pop.classList.toggle('open');
    if (opening) { updateCtx(); show('menu'); }
  }
  function updateCtx() { refreshKB();
    var bar = $('acxhCtx'), s = currentScreen();
    if (!s) { bar.className = 'acxh-ctx'; bar.innerHTML = ''; return; }
    bar.className = 'acxh-ctx show';
    bar.innerHTML = '<span>📍 You\'re in <b>' + esc(s.module) + '</b></span><button data-a="ctx" data-name="' + esc(s.module) + '" type="button">Get help with this</button>';
  }

  /* ---------- navigate ---------- */
  function renderList(q) {
    var t = (q || '').toLowerCase().trim(), box = $('acxhRes');
    var rows = KB.filter(function (e) { return e.tab && (!t || e.module.toLowerCase().indexOf(t) > -1 || e.keywords.some(function (k) { return k.toLowerCase().indexOf(t) > -1; })); });
    box.innerHTML = rows.length ? rows.map(function (e) { return '<button class="acxh-item" data-m="' + esc(e.module) + '" type="button"><span>' + esc(e.module) + '</span><i>›</i></button>'; }).join('')
      : '<div style="text-align:center;color:#94a3b8;padding:30px 0">No matching screens. Try a shorter keyword.</div>';
  }
  function showDetail(name) {
    var e = KB.filter(function (x) { return x.module === name; })[0]; if (!e) return;
    $('acxhRes').innerHTML = '<div class="acxh-box"><button class="acxh-back" data-a="nav" type="button" style="padding:0 0 6px">← All screens</button><div>' + e.answer.replace(/\n/g, '<br>') + '</div>' +
      (e.tab ? '<button class="acxh-go" data-go="' + esc(e.tab) + '" type="button">Take me there →</button>' : '') + '</div>';
  }

  /* ---------- AI assistant ---------- */
  function initAI() {
    var m = $('acxhMsgs'); if (m.childNodes.length) return;
    m.innerHTML = '<div class="acxh-bot">👋 <b>Hello!</b> I\'m Acacia AI Support. Ask me how to do something in ' + esc(CFG.title) + ', or where to find a screen.</div>';
  }
  function say(who, html, tab) {
    var m = $('acxhMsgs'), d = document.createElement('div');
    d.className = who === 'me' ? 'acxh-me' : 'acxh-bot';
    d.innerHTML = html + (tab ? '<button class="acxh-go" data-go="' + esc(tab) + '" type="button">📍 Take me there</button>' : '');
    m.appendChild(d); m.scrollTop = m.scrollHeight; return d;
  }
  function search(q) {
    var n = (q || '').toLowerCase(), best = null, score = 0;
    KB.forEach(function (e) {
      var s = 0;
      e.keywords.forEach(function (k) { k = k.toLowerCase(); if (n.indexOf(k) > -1) s += k.indexOf(' ') > -1 ? 2 : 1; });
      if (s > score) { score = s; best = e; }
    });
    return best;
  }
  async function ask() {
    var inp = $('acxhQ'), q = inp.value.trim(); if (!q) return;
    inp.value = ''; say('me', esc(q)); history.push({ role: 'user', text: q });
    var hit = search(q), esc_ = $('acxhEsc');
    if (hit) { history.push({ role: 'assistant', text: hit.answer }); say('bot', hit.answer.replace(/\n/g, '<br>'), hit.tab); esc_.classList.remove('show'); return; }
    var typing = say('bot', '…');
    try {
      var ctl = new AbortController(), t = setTimeout(function () { ctl.abort(); }, 5000);
      var r = await fetch('/api/support', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question: q, history: history, app: CFG.app }), signal: ctl.signal });
      clearTimeout(t);
      if (!r.ok) throw new Error('bad');
      var j = await r.json();
      if (j.supportRequired || !j.answer) throw new Error('none');
      history.push({ role: 'assistant', text: j.answer });
      typing.innerHTML = esc(j.answer).replace(/\n/g, '<br>'); esc_.classList.remove('show');
    } catch (e) {
      typing.innerHTML = 'I couldn\'t find an exact answer for that.<br><br>Please contact our support team below.';
      esc_.classList.add('show');
    }
    $('acxhMsgs').scrollTop = $('acxhMsgs').scrollHeight;
  }

  /* ---------- email + live chat ---------- */
  function openEmail() {
    var s = currentScreen(), n = s ? CFG.title + ' – ' + s.module : CFG.title;
    var subj = encodeURIComponent('Support request - ' + n);
    var body = encodeURIComponent('Hi Acacia support team,\n\nI need help with: ' + n + '\n\n(Describe your issue here)\n');
    window.location.href = 'mailto:' + CFG.email + '?subject=' + subj + '&body=' + body;
  }
  function openChat() {
    var start = function () { $('acxhPop').classList.remove('open'); window.acxOpenSupportPanel(); };
    if (window.acxOpenSupportPanel) return start();
    try {
      var A = window.AcaciaCloud;
      window.ACX_APP = CFG.app;
      if (A && A.URL && !window.__SUPA_URL__) { window.__SUPA_URL__ = A.URL; window.__SUPA_KEY__ = A.KEY; }
      window.acxSession = window.acxSession || function () { try { return CURRENT_USER && CURRENT_USER.companyId ? { companyId: String(CURRENT_USER.companyId), obj: CURRENT_USER } : null; } catch (e) { return null; } };
    } catch (e) {}
    var s = document.createElement('script'); s.src = 'acacia-support.js';
    s.onload = function () { if (window.acxOpenSupportPanel) start(); else alert('Support chat loaded but did not start correctly. Please refresh and try again, or use Email.'); };
    s.onerror = function () { alert('Live chat is not available in this app yet. Please use Email, or ask the AI Assistant.'); };
    document.head.appendChild(s);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();

/* ===== contacts: add and edit name and number ===== */
;(function () {
    const inp = 'width:100%;box-sizing:border-box;padding:10px;margin-top:8px;border:1px solid #ccc;border-radius:10px;font:inherit;color:#111;background:#fff';
    const btn = 'border:0;border-radius:999px;padding:8px 14px;font:600 13px system-ui,sans-serif;cursor:pointer;';
    const digits = p => (p || '').replace(/\D/g, '').replace(/^0(\d{9})$/, '254$1');
    let editing = null;

    const box = document.createElement('dialog');
    box.style.cssText = 'border:0;border-radius:16px;padding:16px;width:min(380px,94vw);max-height:85vh;font:14px system-ui,sans-serif';
    box.innerHTML = '<form><b></b><input name="who" required aria-label="Name" placeholder="Name" style="' + inp + '">' +
        '<input name="num" type="tel" required aria-label="Phone number" placeholder="Phone number, e.g. 0712 345 678" style="' + inp + '">' +
        '<div style="display:flex;gap:8px;margin-top:10px"><button style="' + btn + 'background:#1B3B2B;color:#fff">Save</button>' +
        '<button type="button" data-close style="' + btn + '">Close</button></div></form><div data-list style="margin-top:12px"></div>';
    document.body.appendChild(box);
    const form = box.querySelector('form'), list = box.querySelector('[data-list]');

    function draw() {
        form.querySelector('b').textContent = editing ? 'Edit contact' : 'Add contact';
        list.innerHTML = state.contacts.filter(c => !c.isGroup).map(c =>
            '<div style="display:flex;gap:6px;align-items:center;border-top:1px solid #eee;padding:8px 0"><div style="flex:1;min-width:0"><b>' + escapeHtml(c.name) +
            '</b><div style="color:#666">' + escapeHtml(c.phone || 'No number') + '</div></div>' +
            '<button type="button" data-edit="' + escapeHtml(c.id) + '" style="' + btn + '">Edit</button>' +
            '<button type="button" data-chat="' + escapeHtml(c.id) + '" style="' + btn + 'background:#D99B26;color:#fff">Chat</button></div>').join('');
    }

    box.addEventListener('click', e => {
        if (e.target.matches('[data-close]')) return box.close();
        const c = state.contacts.find(x => x.id === (e.target.dataset.edit || e.target.dataset.chat));
        if (!c) return;
        if (e.target.dataset.chat) { box.close(); return selectContact(c.id); }
        editing = c.id;
        form.who.value = c.name;
        form.num.value = c.phone || '';
        draw();
        form.who.focus();
    });

    form.addEventListener('submit', e => {
        e.preventDefault();
        const name = form.who.value.trim(), phone = form.num.value.trim(), n = digits(phone);
        if (!name || n.length < 10) return showToast('Enter a name and a full phone number');
        if (state.contacts.some(c => !c.isGroup && c.id !== editing && digits(c.phone) === n)) return showToast('That number is already in your contacts');
        let c = state.contacts.find(x => x.id === editing);
        if (!c) {
            c = { id: 'c_' + Date.now(), role: 'Contact', bio: '', isGroup: false, online: false, pinned: false, muted: false, unread: 0, messages: [],
                  avatar: 'https://placehold.co/100x100/1B3B2B/D99B26?text=' + encodeURIComponent(name.slice(0, 2).toUpperCase()) };
            state.contacts.unshift(c);
        }
        c.name = name;
        c.phone = phone;
        editing = null;
        form.reset();
        saveState();
        renderContactList();
        renderHeaderAndDrawer();
        draw();
        showToast('Contact saved');
    });

    const add = document.createElement('button');
    add.type = 'button';
    add.textContent = '+ Add contact';
    add.className = 'px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap bg-acacia-gold text-white';
    add.addEventListener('click', () => { editing = null; form.reset(); draw(); box.showModal(); });
    document.getElementById('filter-tabs')?.appendChild(add);
})();
