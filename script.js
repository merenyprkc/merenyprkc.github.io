document.addEventListener('DOMContentLoaded', () => {

    // Language switcher
    const langBtns = document.querySelectorAll('.lang');
    let lang = 'en';

    function setLang(next) {
        lang = next;
        const texts = translations[lang];
        document.documentElement.lang = lang;

        langBtns.forEach(btn => btn.setAttribute('aria-pressed', btn.dataset.lang === lang));
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const text = texts[el.dataset.i18n];
            if (text) el.innerHTML = text;
        });
        document.querySelectorAll('[data-i18n-label]').forEach(el => {
            const text = texts[el.dataset.i18nLabel];
            if (text) el.setAttribute('aria-label', text);
        });
    }

    langBtns.forEach(btn => btn.addEventListener('click', () => setLang(btn.dataset.lang)));

    // Project details
    document.querySelectorAll('.project').forEach(card => {
        const dialog = document.getElementById(card.dataset.dialog);

        function open() {
            dialog.showModal();
            dialog.querySelector('.sheet').scrollTop = 0;
            document.documentElement.style.overflow = 'hidden';
        }

        card.querySelector('.text-btn').addEventListener('click', open);

        // The whole card opens the details, except its links and buttons or while selecting text
        card.addEventListener('click', e => {
            if (e.target.closest('a, button') || String(window.getSelection())) return;
            open();
        });

        dialog.querySelector('.close').addEventListener('click', () => dialog.close());
        dialog.addEventListener('click', e => {
            if (e.target === dialog) dialog.close();
        });
        dialog.addEventListener('close', () => {
            document.documentElement.style.overflow = '';
        });
    });

    // Copy email
    const mail = document.getElementById('mail');
    const copyBtn = document.getElementById('copy-mail');
    const copyText = copyBtn.querySelector('span');
    let copyTimer;

    function setCopyText(key) {
        copyText.dataset.i18n = key;
        copyText.textContent = translations[lang][key];
    }

    copyBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(mail.textContent);
            setCopyText('copy-done');
        } catch (e) {
            window.getSelection().selectAllChildren(mail);
            setCopyText('copy-select');
        }
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => setCopyText('copy-email'), 3000);
    });

});
