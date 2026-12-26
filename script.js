        window.tailwind = window.tailwind || {}; // don't crash if the CDN is offline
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
            if (authMode === 'signup') {
                if (val('auth-password') !== val('auth-confirm-password')) return showToast('Passwords do not match');
                showToast('Finish creating your account in Acacia Books, then log in here.');
                window.open('https://acacia-books.vercel.app/', '_blank', 'noopener');
                return switchAuthMode('login');
            }
            if (!val('auth-org')) return showToast('Enter your company name');
            button.disabled = true;
            button.textContent = 'Signing in…';
            const result = await window.acaciaSync.login(val('auth-org'), val('auth-email').toLowerCase(), val('auth-password'));
            button.disabled = false;
            button.textContent = 'Login';
            if (!result.ok) return showToast(result.error);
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

        // WhatsApp / SMS / Call links for the open chat: these really reach the other person.
        function renderPhoneBar() {
            let bar = document.getElementById('phone-bar');
            const c = activeContact();
            if (!c || c.isGroup) { bar?.remove(); return; }
            if (!bar) {
                const input = document.getElementById('message-input');
                const form = input?.closest('form') || input?.parentElement;
                if (!form) return;
                bar = document.createElement('div');
                bar.id = 'phone-bar';
                bar.className = 'flex flex-wrap items-center gap-2 px-3 py-1.5 text-xs font-semibold';
                form.parentElement.insertBefore(bar, form);
                bar.addEventListener('click', e => {
                    const action = e.target.dataset.phone;
                    const who = activeContact();
                    if (!action || !who) return;
                    if (action === 'edit') {
                        const value = prompt('Phone number for ' + who.name, who.phone || '');
                        if (value === null) return;
                        who.phone = value.trim();
                        saveState();
                        renderPhoneBar();
                        return;
                    }
                    let n = (who.phone || '').replace(/[^\d+]/g, '');
                    if (/^0\d{9}$/.test(n)) n = '+254' + n.slice(1); // Kenyan numbers typed as 07.. / 01..
                    const text = encodeURIComponent(document.getElementById('message-input')?.value.trim() || '');
                    if (action === 'wa') window.open('https://wa.me/' + n.replace('+', '') + (text ? '?text=' + text : ''), '_blank', 'noopener');
                    else location.href = action === 'sms' ? 'sms:' + n + (text ? '?body=' + text : '') : 'tel:' + n;
                });
            }
            const btn = (action, label) => `<button type="button" data-phone="${action}" class="px-3 py-1 rounded-full border border-acacia-gold text-acacia-gold">${label}</button>`;
            bar.innerHTML = c.phone
                ? '<span class="text-stone-500">Send by:</span>' + btn('wa', 'WhatsApp') + btn('sms', 'SMS') + btn('call', 'Call') + btn('edit', 'Edit number')
                : btn('edit', '+ Add phone number to reach ' + escapeHtml(c.name));
        }

        function renderHeaderAndDrawer() {
            renderPhoneBar();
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
                                    ${isMe ? `<i data-lucide="check-check" class="w-3.5 h-3.5 ${msg.read ? 'text-acacia-amber dark:text-acacia-forest' : 'opacity-60'}"></i>` : ''}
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
            document.getElementById('voice-record-btn').addEventListener('click', () => {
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
                clearInterval(voiceRecordInterval);
                document.getElementById('voice-recording-bar').classList.add('hidden');
                document.getElementById('message-form').classList.remove('hidden');
            });
            document.getElementById('send-voice-btn').addEventListener('click', () => {
                clearInterval(voiceRecordInterval);
                document.getElementById('voice-recording-bar').classList.add('hidden');
                document.getElementById('message-form').classList.remove('hidden');
                sendMessagePayload({ type: 'voice', duration: formatDuration(Math.max(voiceRecordSeconds, 1)) });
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
