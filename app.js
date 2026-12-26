(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  let me = JSON.parse(localStorage.getItem('acxw') || 'null');
  let msgs = new Map(), open = null, since = null, creating = false, busy = false;

  async function rpc(fn, args) {
    const res = await fetch(window.__SUPA_URL__ + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: { apikey: window.__SUPA_KEY__, Authorization: 'Bearer ' + window.__SUPA_KEY__, 'Content-Type': 'application/json' },
      body: JSON.stringify(args)
    });
    const t = await res.text(), data = t ? JSON.parse(t) : null;
    if (!res.ok) throw new Error(data?.message || 'Could not connect');
    return data;
  }
  const el = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls; e.textContent = text; return e; };
  const time = d => new Date(d).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const screen = id => ['auth', 'home', 'chat'].forEach(s => $(s).hidden = s !== id);
  function signOut() { localStorage.removeItem('acxw'); location.reload(); }

  function draw() {
    const all = [...msgs.values()].sort((a, b) => a.id - b.id);
    const last = new Map(), unread = {};
    all.forEach(m => { last.set(m.phone, m); if (!m.mine && !m.read_at) unread[m.phone] = (unread[m.phone] || 0) + 1; });
    $('chats').replaceChildren(...[...last.values()].sort((a, b) => b.id - a.id).map(m => {
      const b = el('button', 'row', m.name + (unread[m.phone] ? ' (' + unread[m.phone] + ' new)' : ''));
      b.append(el('small', '', m.body));
      b.onclick = () => show({ phone: m.phone, name: m.name });
      return b;
    }));
    if (!last.size) $('chats').append(el('p', 'row', 'No chats yet. Tap New chat.'));
    if (!open) return;
    const box = $('msgs'), atEnd = box.scrollHeight - box.scrollTop - box.clientHeight < 60;
    box.replaceChildren(...all.filter(m => m.phone === open.phone).map(m => {
      const d = el('div', 'm' + (m.mine ? ' mine' : ''), m.body);
      d.append(el('small', m.read_at && m.mine ? 'read' : '', time(m.sent_at) + (m.mine ? (m.delivered_at ? ' ✓✓' : ' ✓') : '')));
      return d;
    }));
    if (atEnd) box.scrollTop = box.scrollHeight;
  }
  function show(c) { open = c; $('who').textContent = c.name; screen('chat'); draw(); $('msgs').scrollTop = $('msgs').scrollHeight; sync(); }

  async function sync() {
    if (!me || busy) return;
    busy = true;
    try {
      const rows = await rpc('acxw_sync', { p_token: me.token, p_since: since, p_read: open && !document.hidden ? open.phone : null });
      let changed = false;
      rows.forEach(m => {
        if (msgs.get(m.id)?.changed_at !== m.changed_at) { msgs.set(m.id, m); changed = true; }
        if (!since || new Date(m.changed_at) > new Date(since)) since = m.changed_at;
      });
      if (changed) draw();
    } catch (e) { if (e.message === 'SIGNED_OUT') signOut(); }
    busy = false;
  }
  function start() { $('me').textContent = me.name; screen('home'); draw(); sync(); setInterval(sync, 3000); }

  $('swap').onclick = () => {
    creating = !creating;
    $('name').hidden = $('phone').hidden = !creating;
    $('name').required = $('phone').required = creating;
    $('email').placeholder = creating ? 'Email' : 'Phone number or email';
    $('email').type = creating ? 'email' : 'text';
    $('pass').placeholder = creating ? 'Password (8+ characters)' : 'Password';
    $('go').textContent = creating ? 'Create account' : 'Sign in';
    $('swap').textContent = creating ? 'I have an account' : 'Create account';
    $('err').textContent = '';
  };
  $('authForm').onsubmit = async e => {
    e.preventDefault();
    try {
      const r = creating
        ? await rpc('acxw_register', { p_name: $('name').value, p_phone: $('phone').value, p_email: $('email').value, p_password: $('pass').value })
        : await rpc('acxw_login', { p_login: $('email').value, p_password: $('pass').value });
      if (r.error) return void ($('err').textContent = r.error);
      me = r;
      localStorage.setItem('acxw', JSON.stringify(me));
      start();
    } catch (x) { $('err').textContent = x.message; }
  };
  $('add').onclick = async () => {
    const phone = prompt('Phone number of the person');
    if (!phone) return;
    try {
      const c = await rpc('acxw_find', { p_token: me.token, p_phone: phone });
      if (c && c.phone !== me.phone) show(c); else alert('No other user has that number. Ask them to create an account.');
    } catch (x) { alert(x.message); }
  };
  $('send').onsubmit = async e => {
    e.preventDefault();
    const body = $('text').value.trim();
    if (!body) return;
    $('text').value = '';
    try { await rpc('acxw_send', { p_token: me.token, p_to: open.phone, p_body: body }); sync(); }
    catch (x) { $('text').value = body; alert('Not sent: ' + x.message); }
  };
  $('back').onclick = () => { open = null; screen('home'); draw(); };
  $('out').onclick = signOut;
  if (me) start();
})();
