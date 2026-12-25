/* Acacia Messenger: Supabase sign-in and sync.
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
            // never show one person's chats to the next person on a shared device
            [STORAGE_KEY, PENDING_KEY, SEEN_KEY].forEach(del);
            apply(getDefaultState());
        }
        put(OWNER_KEY, owner);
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

    window.acaciaSync = { login, logout };

    const saved = readJson(USER_KEY, null);
    if (saved && saved.email && readJson(SESS_KEY, []).length) {
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => start(saved));
        else start(saved);
    }
    window.addEventListener('focus', sync);
    window.addEventListener('online', sync);
    setInterval(sync, 20000);
    setInterval(beat, 60000);
})();
