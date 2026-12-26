/* =========================================================
   VICENTE PEDRO — Dynamic Official Site Script
   Configure o teu email profissional aqui!
   ========================================================= */

const SITE_CONFIG = {
  contactEmail: '',
  defaultEmailPlaceholderPT: 'Adiciona o teu email em assets/js/main.js',
  defaultEmailPlaceholderEN: 'Set your email in assets/js/main.js'
};

/* ---------- Dynamic Rotating Roles (Hero) ---------- */
const HERO_ROLES = {
  pt: [
    'Cantor-Compositor & Produtor',
    'Escritor & Roteirista',
    'Ator & Criador Audiovisual',
    'Fundador da Sun Drive Pictures',
    'Técnico de Informática (16/20)'
  ],
  en: [
    'Singer-Songwriter & Producer',
    'Author & Screenwriter',
    'Actor & Audiovisual Creator',
    'Founder of Sun Drive Pictures',
    'IT Technical Student (16/20)'
  ]
};

/* ---------- Interactive ORIGINAL (2027) 6-Act Explorer ---------- */
const ORIGINAL_ACTS = {
  pt: [
    {
      kicker: 'Ato I · Narrativa em sigilo',
      heading: 'Prólogo & Origem',
      text: 'A abertura cinematográfica do álbum-filme: identidade, raízes e o despertar artístico — título oficial e alinhamento revelados no lançamento em 2027.',
      tags: ['Acústico', 'Gospel', 'Pop']
    },
    {
      kicker: 'Ato II · Narrativa em sigilo',
      heading: 'Infância & Consciência',
      text: 'A dimensão social e afetiva que ecoa composições como “EU SOU, CRIANÇA” — um olhar sincero sobre o tempo, a memória e o futuro.',
      tags: ['R&B / Soul', 'Blues', 'Soft-Rock']
    },
    {
      kicker: 'Ato III · Narrativa em sigilo',
      heading: 'Ritmo & Identidade Angolana',
      text: 'Energia de rua, celebração cultural e fusão lusófona que liga Angola ao mundo com batidas marcantes e identidade própria.',
      tags: ['Semba', 'Kuduro', 'Afrobeats']
    },
    {
      kicker: 'Ato IV · Narrativa em sigilo',
      heading: 'Homenagem, Amor & Emoção',
      text: 'Canções íntimas e emocionais — onde se enquadra a nova leitura de “ELA” — explorando afeto, força e beleza humana.',
      tags: ['Zouk', 'Love', 'Reggaeton']
    },
    {
      kicker: 'Ato V · Narrativa em sigilo',
      heading: 'Visão, Poder & Ambição',
      text: 'A viragem sonora de alta intensidade: rimas afiadas, produção eletrónica arrojada e determinação criativa rumo ao palco global.',
      tags: ['Rap / Trap', 'Hip-Hop', 'AfroHouse', 'EDM']
    },
    {
      kicker: 'Ato VI · Narrativa em sigilo',
      heading: 'Apoteose & Futuro',
      text: 'O encerramento épico de 20 faixas e 20 videoclipes: grandiosidade lírica, maturidade musical e o início de um novo capítulo.',
      tags: ['Ópera / Lírico', 'Jazz', 'Afrocountry']
    }
  ],
  en: [
    {
      kicker: 'Act I · Storyline Under Wraps',
      heading: 'Prologue & Origin',
      text: 'The cinematic opening of the album-film: identity, roots, and artistic awakening — official title and tracklist revealed at the 2027 premiere.',
      tags: ['Acoustic', 'Gospel', 'Pop']
    },
    {
      kicker: 'Act II · Storyline Under Wraps',
      heading: 'Childhood & Conscience',
      text: 'The emotional and social lens echoing songs like “EU SOU, CRIANÇA” — an honest reflection on memory, empathy, and the future.',
      tags: ['R&B / Soul', 'Blues', 'Soft-Rock']
    },
    {
      kicker: 'Act III · Storyline Under Wraps',
      heading: 'Rhythm & Angolan Identity',
      text: 'Pulse, heritage, and Lusophone fusion connecting Angola to global dancefloors with signature grooves.',
      tags: ['Semba', 'Kuduro', 'Afrobeats']
    },
    {
      kicker: 'Act IV · Storyline Under Wraps',
      heading: 'Tribute, Love & Emotion',
      text: 'Intimate, heartfelt moments — home to the reworked version of “ELA” — celebrating affection, resilience, and humanity.',
      tags: ['Zouk', 'Love', 'Reggaeton']
    },
    {
      kicker: 'Act V · Storyline Under Wraps',
      heading: 'Vision, Power & Ambition',
      text: 'High-intensity turning point: sharp lyricism, bold electronic production, and relentless creative drive toward the world stage.',
      tags: ['Rap / Trap', 'Hip-Hop', 'AfroHouse', 'EDM']
    },
    {
      kicker: 'Act VI · Storyline Under Wraps',
      heading: 'Finale & Future',
      text: 'The sweeping conclusion of 20 tracks and 20 music videos: lyrical grandeur, maturity, and the dawn of a new chapter.',
      tags: ['Opera / Lyric', 'Jazz', 'Afrocountry']
    }
  ]
};

/* ---------- Bilingual Dictionary (PT / EN) ---------- */
const TRANSLATIONS = {
  en: {
    'nav.menu': 'Menu',
    'menu.eyebrow': 'Official Archive · Vicente Pedro',
    'menu.home': 'Home',
    'menu.about': 'About me',
    'menu.music': 'Music & ORIGINAL',
    'menu.literature': 'Literature & Cinema',
    'menu.business': 'Business & Ventures',
    'menu.academic': 'Academic Journey',
    'menu.timeline': 'Timeline',
    'menu.contact': 'Contact',
    'menu.slogan': 'Sun Drive Pictures · Luanda, Angola',

    'hero.badge': 'Luanda, Angola · ORIGINAL 2027 Era',
    'hero.desc': 'Independent Angolan artist and visionary crafting sound, literature, and visual worlds — uniting art, technology, and business through <strong>Sun Drive Pictures</strong>.',
    'hero.ctaPrimary': 'Enter the Universe',
    'hero.ctaListen': 'Listen to ANHERC',
    'hero.follow': 'Platforms & Socials',
    'hero.mBooks': 'Published books',
    'hero.mAvg': 'Top Student 25/26',
    'hero.mAlbum': 'Album-Film ORIGINAL',
    'hero.mCompany': 'Sun Drive founded',
    'hero.latestTag': 'Official Single · Oct 2026',
    'hero.anhercSub': 'The Art of Teaching & Learning · Sun Drive Music Record',

    'about.kicker': 'I · Identity & Vision',
    'about.title': 'About me',
    'about.lead': '<strong>Vicente N. António Pedro</strong>, born on January 13, 2009 in Luanda, Angola, is an independent multi-talented artist, writer, actor, entrepreneur, and honor-roll Computer Engineering (IT) student.',
    'about.p1': 'His artistic journey began early in the choir of the New Apostolic Church, where he sharpened his melodic and harmonic ear. In 2019, at age 10, he began writing stories and daily observations in a small notebook — sparking future books, screenplays, and original songs.',
    'about.p2': 'Working autonomously and strategically, he blends creative innovation, technology, and Angolan cultural identity. Founder of <strong>Sun Drive Pictures</strong> (part of <strong>Sun Drive Group Entertainment</strong>), he unites music, literature, film, and business in one ecosystem.',
    'about.factNameLabel': 'Full name',
    'about.factOriginLabel': 'Origin',
    'about.factBirthLabel': 'Born',
    'about.factBirthVal': 'January 13, 2009',
    'about.factLabelTitle': 'Label & Distribution',
    'about.factMissionLabel': 'My mission',
    'about.factMission': '“Turning creativity, art, and technology into memorable experiences that connect millions of people and elevate Lusophone entertainment worldwide.”',

    'pillars.music': 'Music & Production',
    'pillars.musicDesc': 'Songwriting, performance, creative direction, and independent music production.',
    'pillars.lit': 'Literature & Screenwriting',
    'pillars.litDesc': 'Three published books, national recognition (KTA · TPA), and original film/TV scripts.',
    'pillars.biz': 'Entrepreneurship',
    'pillars.bizDesc': 'Founder of Sun Drive Pictures, digital marketing, and fashion/design partnerships.',
    'pillars.tech': 'Academic & Tech',
    'pillars.techDesc': 'IT Technical student, #1 student 2025/26 (16/20 average), focused on programming & cybersecurity.',

    'music.kicker': 'II · Artistic Portfolio — Audio & Visual',
    'music.title': 'Music & Discography',
    'music.subtitle': 'Original works spanning social commentary, heartfelt tributes, and the debut audiovisual era <strong>ORIGINAL</strong>.',

    'orig.badge': 'In Production · Expected 2027',
    'orig.format': 'Audiovisual Album-Film',
    'orig.desc': 'Vicente Pedro’s debut solo studio album: a conceptual project structured into <strong>6 narrative acts</strong> telling his own story across <strong>20 tracks</strong> and <strong>20 music videos</strong>.',
    'orig.tracks': 'Tracks',
    'orig.videos': 'Videos',
    'orig.acts': 'Acts',
    'orig.genresCount': 'Genres',
    'orig.coverNote': 'Official ORIGINAL artwork · Send me your cover image to feature it here',

    'stream.title': 'Available & Distributed Worldwide via NueMeta, LLC',
    'stream.sub': 'Rights & Royalties: Vicente Pedro · Sun Drive Music Record',

    'disco.anhercType': 'Official Single · Distributed',
    'disco.anhercDesc': 'Tribute to Instituto Médio Politécnico Privado Anherc (<em>“A Arte do Ensinar e Aprender”</em>). Lyric video released May 2025, performed live at the end-of-year event and the 2024/2025 Finalists Gala.',
    'disco.amigaoType': 'Single · Lyric Video',
    'disco.amigaoDesc': 'Surprise YouTube release in late 2024 honoring Colégio Amigão — celebrating memories from childhood into adolescence.',
    'disco.youtube': 'YouTube',
    'disco.tribute': 'School Tribute',
    'disco.elaType': 'Single · Moving to ORIGINAL',
    'disco.elaDesc': 'Released on YouTube honoring women during <em>Março Mulher</em>. Later reworked and reserved for the official narrative of the album-film <strong>ORIGINAL</strong>.',
    'disco.statusRework': 'Reworked for 2027',
    'disco.criancaType': 'Composition · In Production',
    'disco.criancaDesc': 'Written during the COVID-19 pandemic, offering a poignant social reflection on children’s futures and fading empathy in the world. In production for <strong>ORIGINAL</strong>.',
    'disco.firstComp': 'Signature early song',
    'disco.albumTrack': 'ORIGINAL album',
    'disco.catalogLabel': 'Official Databases & Lyrics',

    'lit.kicker': 'III · Artistic Portfolio — Word & Screen',
    'lit.title': 'Literature, Scripts & Acting',
    'lit.subtitle': 'Literary works exploring deep human emotion and African roots, alongside original screenplays and acting.',
    'lit.tabAll': 'All',
    'lit.tabBooks': 'Published Books',
    'lit.tabCinema': 'Cinema & Acting',
    'lit.tabScripts': 'Original Scripts',
    'lit.ktaBadge': 'Finalist · 2nd Place KTA / TPA',
    'lit.bookTag': 'Book',
    'lit.book3Desc': 'A moving story celebrating African roots and culture about twin brothers separated at birth. Nominated for <strong>Book of the Year</strong> at the <em>Kids Talent Awards — KTA: 50 Years of Independence</em> (TPA, Royal Plaza Hotel Gala, Dec 6, 2025).',
    'lit.bookCoauthor': 'Book · Co-authored',
    'lit.book2Desc': 'Co-authored with writer <strong>Josias Samuel</strong>. Follows Jovy, a young Angolan man who loses his wife and daughter in a car accident and finds strength to heal through kindness in his village.',
    'lit.bookDebut': 'Debut Book',
    'lit.book1Desc': 'His first officially published book, sensitively portraying a child enduring domestic abuse — marking his debut on the Angolan literary scene.',
    'lit.filmTag': 'Short Film · Acting',
    'lit.filmDesc': 'Vicente Pedro’s acting debut alongside Maria Pedro and Gabriel Vicente, born from one of his earliest audiovisual screenplays.',
    'lit.scriptsTag': 'Screenplay Archive',
    'lit.scriptsTitle': 'Stories for Film, Series & Novelas',
    'lit.scriptsDesc': 'Original worlds and treatments developed since 2022 — most with written scripts ready for future screen and literary adaptations:',

    'biz.kicker': 'IV · Professional & Business Portfolio',
    'biz.title': 'Companies, Brands & Partnerships',
    'biz.sdBadge': 'Founded 2020 · Formalized Jan 2025',
    'biz.sdSlogan': '“Live Your Life in Just One Place, Connected with Millions of People!”',
    'biz.sdDesc': 'Innovative audiovisual production and distribution company founded by Vicente Pedro. Symbolized by a global Wi-Fi connection mark, it unites books, music (via <strong>Sun Drive Music Record</strong>), video, ad campaigns, and brand partnerships. Since Oct 2025, its free <strong>Android/iOS app and website</strong> are in active development.',
    'biz.tag1': 'Audiovisual Production',
    'biz.tag2': 'Sun Drive Music Record',
    'biz.tag3': 'Books & Publishing',
    'biz.tag4': 'Advertising & Marketing',
    'biz.tag5': 'Android / iOS App (soon)',
    'biz.nuemetaYear': 'Early 2026',
    'biz.nuemetaDesc': 'International artistic distribution agreement with the US-based distributor, bringing his music catalog to Spotify, Apple Music, Deezer, SoundCloud, TIDAL, and YouTube Music while keeping 100% ownership & royalties with Vicente Pedro & Sun Drive Pictures.',
    'biz.essenceYear': 'July 2025',
    'biz.essenceDesc': 'Strategic partnership signed with entrepreneur <strong>Sabina Mengui</strong> to build and scale a brand celebrating fashion, glamour, and lifestyle.',
    'biz.hosyraYear': 'Business Partnership',
    'biz.hosyraDesc': 'Collaboration with entrepreneur <strong>Marivaldo Hossi</strong> to elevate and strategically grow the Design brand <em>Hosyra</em>.',
    'biz.mktYear': 'Since Feb 2025',
    'biz.mktTitle': 'Digital Marketing',
    'biz.mktDesc': 'Hands-on digital strategy, brand positioning, and social media growth powering both his artistic career and Sun Drive Pictures releases.',

    'acad.kicker': 'V · Education, Languages & Social Impact',
    'acad.title': 'Academic Journey & Skills',
    'acad.scoreUnit': 'out of 20',
    'acad.awardTag': 'Certified · August 2026',
    'acad.bestStudent': 'Best Student of the 2025/2026 Academic Year',
    'acad.schoolDesc': '<strong>Instituto Médio Politécnico Privado Anherc</strong> — <strong>IT Technical Program</strong>. Awarded for top academic distinction while balancing demanding technical studies with his artistic and entrepreneurial career.',
    'acad.langTitle': 'Certified Languages (Alison)',
    'acad.langDesc': 'Completed online certified courses in <strong>English</strong>, <strong>French</strong>, and <strong>Spanish</strong> — alongside native <strong>Portuguese</strong>.',
    'acad.techTitle': 'Programming, Hacking & Cybersecurity',
    'acad.techDesc': 'Active participant in specialized programming, digital security, and ethical hacking forums strengthening his technical IT foundation.',
    'acad.socialTitle': 'Social Impact · Pink October (2026)',
    'acad.socialDesc': 'Participated in the non-profit awareness talk on <strong>Breast Cancer (Pink October)</strong> at the New Apostolic Church in October 2026.',

    'tl.kicker': 'VI · Key Milestones',
    'tl.title': 'Timeline (2019 — 2027)',
    'tl.y2019t': 'First Notebooks & Choir',
    'tl.y2019d': 'At age 10, began writing stories and daily observations while honing vocal skills in the New Apostolic Church choir.',
    'tl.y2020t': 'Sun Drive Founded & “EU SOU, CRIANÇA”',
    'tl.y2020d': 'Created the <strong>Sun Drive Pictures</strong> brand and wrote the social-commentary song <em>“EU SOU, CRIANÇA”</em> during the pandemic.',
    'tl.y2022t': 'Screenplays & Film Debut',
    'tl.y2022d': 'Began writing scripts for film, series, and novelas, making his acting debut in the short film <em>“A Sombra do Medo”</em>.',
    'tl.y2024t': 'First Book & “AMIGÃO” Single',
    'tl.y2024d': 'Published <em>“O Desespero de Uma Criança”</em> (April) and surprise-dropped the <em>“AMIGÃO”</em> lyric video on YouTube.',
    'tl.y2025t': 'Breakthrough Year & National Recognition',
    'tl.y2025d': 'Formalized <strong>Sun Drive Pictures</strong> (Jan), started Digital Marketing (Feb), released <em>“ELA”</em> (Mar) and <em>“Entre a Dor e a Esperança”</em> (Apr), performed <em>“ANHERC”</em> live (Jun/Aug), signed <strong>ESSENCE ET CHARME</strong> (Jul), published <em>“Nzola ye Nduku”</em> (Sep), announced <strong>ORIGINAL</strong> (Nov), and won 2nd place at <strong>KTA · TPA</strong> (Dec).',
    'tl.y2026t': 'Global Distribution, Academic Honor & ANHERC',
    'tl.y2026d': 'Signed with US distributor <strong>NueMeta, LLC</strong>, honored as <strong>Best Student 2025/2026 (16/20)</strong>, joined the <strong>Pink October</strong> talk, and officially released <em>“ANHERC”</em> worldwide on streaming platforms (Oct 11).',
    'tl.y2027t': 'ORIGINAL Release',
    'tl.y2027d': 'Anticipated premiere of the ambitious audiovisual album-film featuring 20 tracks, 20 music videos, and 6 narrative acts.',

    'contact.kicker': 'VII · Contact & Partnerships',
    'contact.title': 'Let’s create something memorable',
    'contact.desc': 'Open to artistic bookings, live performances, publishing & audiovisual projects, business partnerships, digital marketing, and press.',
    'contact.emailLabel': 'Business Email',
    'contact.copy': 'Copy',
    'contact.baseLabel': 'Based in',

    'form.name': 'Your name',
    'form.email': 'Your email',
    'form.topic': 'Subject',
    'form.opt1': 'Booking / Live Performance',
    'form.opt2': 'Business Partnership / Sun Drive',
    'form.opt3': 'Literature / Press / Interview',
    'form.opt4': 'Digital Marketing / Tech',
    'form.opt5': 'Other',
    'form.message': 'Message',
    'form.submit': 'Send Message',
    'footer.tag': 'Sun Drive Pictures · Sun Drive Group Entertainment',
    'footer.rights': 'All rights reserved.',
    'footer.top': 'Top ↑'
  }
};

// Capture default Portuguese strings
const ptDefaults = {};
document.querySelectorAll('[data-i18n]').forEach((el) => {
  ptDefaults[el.dataset.i18n] = el.innerHTML;
});
const ptPlaceholders = {};
document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
  ptPlaceholders[el.dataset.i18nPlaceholder] = el.getAttribute('placeholder');
});

let currentLang = 'pt';
let currentActIndex = 0;
let roleIndex = 0;

/* ---------- Dynamic Rotating Role ---------- */
const dynamicRoleEl = document.getElementById('dynamicRole');

function rotateRole() {
  const list = HERO_ROLES[currentLang];
  roleIndex = (roleIndex + 1) % list.length;
  dynamicRoleEl.classList.add('fading');
  setTimeout(() => {
    dynamicRoleEl.textContent = list[roleIndex];
    dynamicRoleEl.classList.remove('fading');
  }, 300);
}

setInterval(rotateRole, 3200);

/* ---------- Interactive ORIGINAL 6-Act Switcher ---------- */
const actButtons = document.querySelectorAll('.act-btn');
const actPanel = document.getElementById('actPanel');
const actKicker = document.getElementById('actKicker');
const actHeading = document.getElementById('actHeading');
const actText = document.getElementById('actText');
const actTags = document.getElementById('actTags');

function renderAct(index) {
  currentActIndex = index;
  const data = ORIGINAL_ACTS[currentLang][index];
  actButtons.forEach((b, i) => {
    b.classList.toggle('active', i === index);
    b.setAttribute('aria-selected', i === index ? 'true' : 'false');
  });

  actPanel.classList.add('switching');
  setTimeout(() => {
    actKicker.textContent = data.kicker;
    actHeading.textContent = data.heading;
    actText.textContent = data.text;
    actTags.innerHTML = data.tags.map((t) => `<span>${t}</span>`).join('');
    actPanel.classList.remove('switching');
  }, 160);
}

actButtons.forEach((btn) => {
  btn.addEventListener('click', () => renderAct(Number(btn.dataset.act)));
});

/* ---------- Language Switcher ---------- */
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (lang === 'en' && TRANSLATIONS.en[key]) {
      el.innerHTML = TRANSLATIONS.en[key];
    } else if (lang === 'pt' && ptDefaults[key]) {
      el.innerHTML = ptDefaults[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (lang === 'en') {
      el.setAttribute('placeholder', key === 'form.namePh' ? 'e.g. Alex Silva' : 'Tell me briefly about your project or inquiry...');
    } else if (ptPlaceholders[key]) {
      el.setAttribute('placeholder', ptPlaceholders[key]);
    }
  });

  dynamicRoleEl.textContent = HERO_ROLES[lang][roleIndex % HERO_ROLES[lang].length];
  renderAct(currentActIndex);
  renderContactEmail();
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

/* ---------- Fullscreen Menu Overlay ---------- */
const menu = document.getElementById('fullscreenMenu');
const menuOpenBtn = document.getElementById('menuOpenBtn');
const menuCloseBtn = document.getElementById('menuCloseBtn');

function openMenu() {
  menu.classList.add('open');
  menu.setAttribute('aria-hidden', 'false');
  menuOpenBtn.setAttribute('aria-expanded', 'true');
  document.body.classList.add('menu-open');
  setTimeout(() => menuCloseBtn.focus(), 100);
}

function closeMenu() {
  menu.classList.remove('open');
  menu.setAttribute('aria-hidden', 'true');
  menuOpenBtn.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-open');
}

menuOpenBtn.addEventListener('click', openMenu);
menuCloseBtn.addEventListener('click', closeMenu);
document.querySelectorAll('.menu-link').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('open')) closeMenu();
});

/* ---------- Header Scroll State, Progress & Hero Parallax ---------- */
const header = document.getElementById('siteHeader');
const progressBar = document.getElementById('scrollProgress');
const heroTitleParallax = document.getElementById('heroTitleParallax');

function handleScroll() {
  const scrollTop = window.scrollY;
  header.classList.toggle('scrolled', scrollTop > 40);

  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
  progressBar.style.width = `${pct}%`;

  if (heroTitleParallax && scrollTop < window.innerHeight) {
    heroTitleParallax.style.transform = `translateY(${scrollTop * 0.14}px)`;
  }
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

/* ---------- Subtle Dynamic Cursor Light & Card Spotlights ---------- */
const cursorGlow = document.getElementById('cursorGlow');
const prefersPointer = window.matchMedia('(pointer: fine)').matches;

if (prefersPointer) {
  document.addEventListener('mousemove', (e) => {
    document.body.classList.add('has-pointer');
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
  }, { passive: true });

  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  // Subtle 3D tilt on Hero ANHERC Release Card
  const releaseCard = document.getElementById('heroReleaseCard');
  if (releaseCard) {
    releaseCard.addEventListener('mousemove', (e) => {
      const rect = releaseCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      releaseCard.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
    });
    releaseCard.addEventListener('mouseleave', () => {
      releaseCard.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
    });
  }
}

/* ---------- Animated Number Counters ---------- */
function animateCounter(el) {
  const target = Number(el.dataset.count);
  if (!Number.isFinite(target)) return;
  const start = target > 100 ? target - 18 : 0;
  const duration = 900;
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(start + (target - start) * eased);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4 }
);

document.querySelectorAll('[data-count]').forEach((el) => counterObserver.observe(el));

/* ---------- Scroll Reveal Observer ---------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -28px 0px' }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* ---------- Literature / Cinema Filter Tabs ---------- */
const tabBtns = document.querySelectorAll('.tab-btn');
const mediaCards = document.querySelectorAll('#litGrid .media-card');

tabBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    tabBtns.forEach((b) => {
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
    });

    mediaCards.forEach((card) => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden-item', !show);
      if (show) card.classList.add('visible');
    });
  });
});

/* ---------- Contact Email Display, Copy & Form ---------- */
const emailLink = document.getElementById('contactEmailLink');
const copyBtn = document.getElementById('copyEmailBtn');
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

function renderContactEmail() {
  if (SITE_CONFIG.contactEmail) {
    emailLink.textContent = SITE_CONFIG.contactEmail;
    emailLink.href = `mailto:${SITE_CONFIG.contactEmail}`;
    copyBtn.style.display = 'inline-block';
  } else {
    emailLink.textContent = currentLang === 'en'
      ? SITE_CONFIG.defaultEmailPlaceholderEN
      : SITE_CONFIG.defaultEmailPlaceholderPT;
    emailLink.removeAttribute('href');
    copyBtn.style.display = 'none';
  }
}

renderContactEmail();

copyBtn.addEventListener('click', async () => {
  if (!SITE_CONFIG.contactEmail) return;
  try {
    await navigator.clipboard.writeText(SITE_CONFIG.contactEmail);
    copyBtn.textContent = currentLang === 'en' ? 'Copied!' : 'Copiado!';
    setTimeout(() => {
      copyBtn.textContent = currentLang === 'en' ? 'Copy' : 'Copiar';
    }, 2000);
  } catch {
    copyBtn.textContent = SITE_CONFIG.contactEmail;
  }
});

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('senderName').value.trim();
  const email = document.getElementById('senderEmail').value.trim();
  const topic = document.getElementById('senderTopic').value;
  const message = document.getElementById('senderMessage').value.trim();

  if (!name || !email || !message) {
    formFeedback.textContent = currentLang === 'en'
      ? 'Please fill in your name, email, and message.'
      : 'Por favor, preenche o nome, email e mensagem.';
    return;
  }

  if (SITE_CONFIG.contactEmail) {
    const subject = encodeURIComponent(`[Site Oficial] ${topic} — ${name}`);
    const body = encodeURIComponent(`Nome: ${name}\nEmail: ${email}\nAssunto: ${topic}\n\n${message}`);
    window.location.href = `mailto:${SITE_CONFIG.contactEmail}?subject=${subject}&body=${body}`;
    formFeedback.textContent = currentLang === 'en'
      ? 'Opening your email app with the message ready!'
      : 'A abrir a tua aplicação de email com a mensagem pronta!';
  } else {
    formFeedback.textContent = currentLang === 'en'
      ? 'Message validated! Add your real email in assets/js/main.js to receive submissions directly.'
      : 'Mensagem validada! Adiciona o teu email real em assets/js/main.js para receberes os contactos diretamente.';
  }
});

/* ---------- Footer Year ---------- */
document.getElementById('currentYear').textContent = new Date().getFullYear();
