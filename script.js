const menuIcon = document.querySelector('#menu');
const navi = document.querySelector('.navLinks');

if (menuIcon && navi) {
    menuIcon.onclick = () => {
        const isOpen = navi.classList.toggle('active');
        menuIcon.setAttribute('aria-expanded', String(isOpen));
        menuIcon.setAttribute('aria-label', isOpen ? 'Tutup menu' : 'Buka menu');
        menuIcon.querySelector('i')?.classList.toggle('fa-bars', !isOpen);
        menuIcon.querySelector('i')?.classList.toggle('fa-xmark', isOpen);
    };
}
document.querySelectorAll('.navLinks a').forEach(link => {
    link.onclick = () => {
        navi.classList.remove('active');
        if (menuIcon) {
            menuIcon.setAttribute('aria-expanded', 'false');
            menuIcon.setAttribute('aria-label', 'Buka menu');
            menuIcon.querySelector('i')?.classList.add('fa-bars');
            menuIcon.querySelector('i')?.classList.remove('fa-xmark');
        }
    };
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 850) {
        navi?.classList.remove('active');
        menuIcon?.setAttribute('aria-expanded', 'false');
        menuIcon?.setAttribute('aria-label', 'Buka menu');
        menuIcon?.querySelector('i')?.classList.add('fa-bars');
        menuIcon?.querySelector('i')?.classList.remove('fa-xmark');
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navi?.classList.contains('active')) {
        navi.classList.remove('active');
        menuIcon?.setAttribute('aria-expanded', 'false');
        menuIcon?.setAttribute('aria-label', 'Buka menu');
        menuIcon?.querySelector('i')?.classList.add('fa-bars');
        menuIcon?.querySelector('i')?.classList.remove('fa-xmark');
        menuIcon?.focus();
    }
});
