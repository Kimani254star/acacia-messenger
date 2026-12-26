/* Real chat: messages to a contact with a phone number are delivered to that person's Messenger. */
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

    async function deliver(contact, msg) {
        try {
            await rpc('acxm_send', { p_token: token(), p_to: contact.phone, p_client_id: msg.id, p_body: msg.text });
            delete msg.pending;
            msg.read = true;
            saveState();
            renderMessages();
        } catch (e) {
            if (e.message === 'NOT_ON_ACACIA') {
                delete msg.pending;
                saveState();
                showToast(contact.name + " hasn't turned on chat yet. Not delivered.");
            } else fail(e); // stays pending and is retried
        }
    }

    // called by script.js after a message is added to a chat
    function send(contact, msg) {
        if (contact.isGroup || msg.type !== 'text') return showToast('Only one-to-one text messages are delivered for now');
        if (!contact.phone) return showToast('Add a phone number to deliver messages');
        if (!token()) return showToast('Turn on chat first');
        msg.pending = true;
        msg.read = false;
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
        c.messages.push({ id: 'r_' + m.id, sender: 'them', senderName: m.name, type: 'text', text: m.body, read: true, starred: false, reactions: [],
                          time: new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) });
        if (c.id !== state.activeContactId) c.unread = (c.unread || 0) + 1;
        return true;
    }

    let busy = false;
    async function poll() {
        banner();
        if (busy || !token() || document.hidden) return;
        busy = true;
        try {
            const rows = await rpc('acxm_inbox', { p_token: token(), p_after: Number(localStorage.getItem(key('after')) || 0) });
            let fresh = false;
            rows.forEach(m => { fresh = receive(m) || fresh; });
            if (rows.length) localStorage.setItem(key('after'), rows[rows.length - 1].id);
            if (fresh) { playTone('receive'); saveState(); renderContactList(); renderMessages(); }
            for (const c of state.contacts) for (const m of c.messages) if (m.pending) await deliver(c, m);
        } catch (e) { fail(e); }
        busy = false;
    }

    function banner() {
        let b = document.getElementById('acxm-on');
        if (!who() || token()) { b?.remove(); return; }
        if (b) return;
        b = document.createElement('form');
        b.id = 'acxm-on';
        b.style.cssText = 'position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:60;width:min(340px,92vw);background:#1B3B2B;color:#fff;border-radius:14px;padding:12px;font:13px system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.3)';
        const f = 'width:100%;box-sizing:border-box;margin-top:6px;padding:8px;border-radius:8px;border:0;color:#111';
        b.innerHTML = '<b>Turn on chat</b><div>People will find you by this number.</div>' +
            // hidden email field, then password, then phone: autofill then leaves the phone box alone
            '<input type="email" autocomplete="username" data-user readonly tabindex="-1" aria-hidden="true" style="display:none">' +
            `<input name="pass" type="password" required aria-label="Acacia password" placeholder="Your Acacia password" autocomplete="current-password" style="${f}">` +
            `<input name="phone" type="tel" required aria-label="Your phone number" placeholder="Your phone, e.g. 0712 345 678" autocomplete="tel" style="${f}">` +
            '<button style="margin-top:8px;border:0;border-radius:8px;padding:8px 14px;background:#D99B26;color:#fff;font-weight:700">Turn on</button><div data-err role="alert"></div>';
        b.querySelector('[data-user]').value = who().email;
        b.addEventListener('submit', async e => {
            e.preventDefault();
            const u = who();
            try {
                const t = await rpc('acxm_join', { p_email: u.email, p_password: b.pass.value, p_company: u.companyName,
                    p_phone: b.phone.value, p_name: state.profile.name === 'You' ? '' : state.profile.name });
                localStorage.setItem(key('token'), t);
                state.profile.phone = b.phone.value.trim();
                saveState();
                b.remove();
                showToast('Chat is on');
            } catch (x) { b.querySelector('[data-err]').textContent = x.message; }
        });
        document.body.appendChild(b);
    }

    window.acxChat = { send };
    setInterval(poll, 4000);
})();
