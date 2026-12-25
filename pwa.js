// Install support. Works only when the app is served over https (or localhost).
(function () {
    'use strict';
    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
        navigator.serviceWorker.register('sw.js').catch(err => console.warn('Offline support unavailable:', err));
    }

    let prompt = null, button = null;
    const remove = () => { button?.remove(); button = null; };

    window.addEventListener('beforeinstallprompt', e => {
        e.preventDefault();
        prompt = e;
        if (button) return;
        button = document.createElement('button');
        button.type = 'button';
        button.textContent = 'Install app';
        button.style.cssText = 'position:fixed;left:14px;bottom:14px;z-index:60;padding:10px 18px;border:0;border-radius:999px;background:#1B3B2B;color:#fff;font:600 13px Inter,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.3);cursor:pointer';
        button.addEventListener('click', async () => {
            remove();
            prompt.prompt();
            await prompt.userChoice;
            prompt = null;
        });
        document.body.appendChild(button);
    });
    window.addEventListener('appinstalled', remove);
})();
