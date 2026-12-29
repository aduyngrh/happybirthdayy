const pages = [
    { title: 'Book History Ceritanya', text: 'Ada ranting, ada kayu… yuk buka lagi cerita-cerita random yang masih keinget.', symbol: '✦' },
    { title: 'Tragedi Cupray', text: 'Ini Cupray bersejarah. Kabar terakhir, dia sudah dikebumikan. Tapi Cupray yang tersisa masih hidup nggak ya?', image: 'cupray.jpg', alt: 'Cupray bersejarah' },
    { title: 'Glowfish dan Nasibnya', text: 'Kalau nggak salah, ini dibeli barengan sama Cupray. Dan ya… nasibnya sama seperti tragedi sebelumnya. 😁', image: 'glowfish.jpg', alt: 'Glowfish' },
    { title: 'Ada Ranting, Ada Kayu…', text: 'Katanya tato Jarjit ini mahal banget. Tapi wajar sih, Jarjit punya peran penting: pantun!', image: 'otatray.jpg', alt: 'Tato bergambar Jarjit' },
    { title: 'Rindu Voice Worii', text: 'Ubur-ubur ikan lele, rindu voice Worii lee. Ini sebelum atau sesudah review gambar kanjeng ndoroyy?', video: 'worii.mp4' },
    { title: 'Misteri Cupray Jilid 2', text: 'Cupray di wadah pink itu sama nggak sih sama yang dibeli bareng Glowfish? Dan baru sadar, nama makanannya ada tulisan TIARA. Wkwkwk!', video: 'cuprat.v2.mp4' },
    { title: 'Satu Pesan Buat Rayy', text: 'Sebelum albumnya ditutup, ada surat kecil buat kamu.', symbol: '♡' }
];
const get = (id) => document.getElementById(id);
const media = get('page-media');
const prev = get('prev');
const next = get('next');
const letter = get('letter');
const letterButton = get('letter-button');
let current = 0;
let letterOpened = false;

let pageAnimations = [];

function turnPage(direction) {
    const target = current + direction;
    if (target < 0 || target >= pages.length) return;
    pageAnimations.forEach((animation) => animation.cancel());
    current = target;
    renderPage();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !media.animate) return;
    const offset = direction * 16;
    pageAnimations = [media, document.querySelector('.chapter')].map((panel, index) =>
        panel.animate([
            { opacity: .35, transform: `translateX(${offset}px)` },
            { opacity: 1, transform: 'translateX(0)' }
        ], { duration: 340, delay: index * 35, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'backwards' })
    );
}

function renderPage() {
    const page = pages[current];
    media.querySelector('video')?.pause();
    media.replaceChildren();
    if (page.image) {
        const img = document.createElement('img');
        img.src = `assets/${page.image}`;
        img.alt = page.alt;
        media.append(img);
    } else if (page.video) {
        const video = document.createElement('video');
        video.src = `assets/${page.video}`;
        video.controls = true;
        video.playsInline = true;
        video.preload = 'metadata';
        video.setAttribute('aria-label', page.title);
        media.append(video);
    } else {
        const symbol = document.createElement('span');
        symbol.className = 'page-symbol';
        symbol.setAttribute('aria-hidden', 'true');
        symbol.textContent = page.symbol;
        media.append(symbol);
    }
    get('page-title').textContent = page.title;
    get('page-text').textContent = page.text;
    get('page-count').textContent = `HALAMAN ${current + 1} DARI ${pages.length}`;
    const progress = get('book-progress');
    progress.max = pages.length;
    progress.value = current + 1;
    const last = current === pages.length - 1;
    prev.disabled = current === 0;
    next.disabled = last;
    letterButton.hidden = !last || letterOpened;
    letter.hidden = !last || !letterOpened;
}

get('open').addEventListener('click', () => {
    get('intro').hidden = true;
    renderPage();
    get('scrapbook').hidden = false;
    get('birthday').focus();
});
prev.addEventListener('click', () => {
    if (current > 0) {
        turnPage(-1);
        if (prev.disabled) next.focus();
    }
});
next.addEventListener('click', () => {
    if (current < pages.length - 1) {
        turnPage(1);
        if (next.disabled) (letterOpened ? prev : letterButton).focus();
    }
});

letterButton.addEventListener('click', () => {
    if (letterOpened) return;
    letterOpened = true;
    letterButton.setAttribute('aria-expanded', 'true');
    letterButton.hidden = true;
    letter.hidden = false;
    letter.focus();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const confetti = get('confetti');
    const colors = ['#86274d', '#ed7798', '#edbc62', '#ae789a'];
    for (let i = 0; i < 32; i++) {
        const piece = document.createElement('span');
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.backgroundColor = colors[i % colors.length];
        piece.style.animationDelay = `${Math.random() * 400}ms`;
        piece.style.setProperty('--drift', `${Math.random() * 180 - 90}px`);
        confetti.append(piece);
    }
    setTimeout(() => confetti.replaceChildren(), 2000);
});
