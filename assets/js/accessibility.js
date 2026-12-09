// Shared keyboard behavior; no analytics, dependencies, or visual redesign.
document.addEventListener('DOMContentLoaded', () => {
    const menu = document.getElementById('dynamic-nav');
    const opener = document.querySelector('.hamburger-btn');
    const closeMenu = document.querySelector('.close-btn');
    let previousFocus;
    const dialogs = [...document.querySelectorAll('[role="dialog"]')];
    const isOpen = node => node.classList.contains('active') || node.classList.contains('open');
    function syncMenu() {
        if (menu) menu.inert = window.innerWidth <= 900 && !isOpen(menu);
    }
    if (menu) {
        new MutationObserver(() => {
            syncMenu();
            if (isOpen(menu)) closeMenu?.focus();
        }).observe(menu, { attributes: true, attributeFilter: ['class'] });
        syncMenu();
        window.addEventListener('resize', syncMenu);
    }
    for (const dialog of dialogs) {
        dialog.inert = !isOpen(dialog);
        const containFocus = () => {
            if (isOpen(dialog) && !dialog.contains(document.activeElement)) {
                dialog.querySelector('button, a[href], iframe')?.focus();
            }
        };
        dialog.addEventListener('transitionend', containFocus);
        new MutationObserver(() => {
            dialog.inert = !isOpen(dialog);
            if (isOpen(dialog)) {
                previousFocus = document.activeElement;
                requestAnimationFrame(() => requestAnimationFrame(() => {
                    if (isOpen(dialog)) dialog.querySelector('button, a[href], iframe')?.focus();
                }));
                // Some browsers finish pointer focus after the opening animation starts.
                setTimeout(containFocus, 400);
            } else if (previousFocus?.isConnected) previousFocus.focus();
        }).observe(dialog, { attributes: true, attributeFilter: ['class'] });
    }
    closeMenu?.addEventListener('click', () => opener?.focus());
    document.addEventListener('focusin', event => {
        const dialog = dialogs.find(isOpen);
        if (dialog && !dialog.contains(event.target)) dialog.querySelector('button, a[href], iframe')?.focus();
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && menu && isOpen(menu)) closeMenu?.click();
        const active = dialogs.find(isOpen) || (menu && isOpen(menu) && window.innerWidth <= 900 ? menu : null);
        if (event.key !== 'Tab' || !active) return;
        const focusable = [...active.querySelectorAll('a[href], button, iframe, [tabindex="0"]')]
            .filter(el => !el.disabled && el.getClientRects().length);
        const first=focusable[0], last=focusable[focusable.length-1];
        if (!first) return;
        if (!active.contains(document.activeElement)) { event.preventDefault(); first.focus(); return; }
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
});
