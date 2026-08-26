/* ==========================================================================
   PORTFOLIO LANDING — Main JavaScript
   Marquee stream, kinetic grid, Matrix scrambler, modal overlay
   ========================================================================== */

// ─── Works Data Template ────────────────────────────────────────────────────
// TEMPLATE FOR ADDING NEW PROJECTS:
// 1. Copy an object below.
// 2. Add your photos and/or videos to assets/Portf/ or assets/images/works/.
// 3. Set media type: "image" or "video".
// 4. Fill in title, subtitle, category, date, description, and software tools.
// 5. Add external link to the "link" field (e.g. "https://behance.net/..." or leave empty "").
const works = [
  {
    id: 1,
    title: "PETERHOF REVIVAL",
    badge: "[ 01 ]",
    subtitle: "PETERHOF REVIVAL // 2025",
    category: "AI GENERATED & VFX",
    date: "SEPTEMBER // 2025",
    link: "https://www.behance.net/gallery/242705125/Peterhof-Revival-2025", // Add your project link here (e.g. "https://...")
    description: `A spectacular multimedia performance brought the facade of the Grand Peterhof Palace to life through a captivating mapping show, telling the story of Peterhof as a reflection of the nation's fate, from the era of Peter the Great to the present day.

Within this large-scale project, my role was focused on crafting a key visual scene — the majestic revival of the Peterhof fountains. The task was to seamlessly project a dynamic water veil across the facade, accompanied by graceful fountain cascades and voluminous water streams flowing along the slopes.

Due to the extreme complexity of achieving high-quality water simulations within tight deadlines, the decision was made to leverage an AI pipeline. Using this approach, the required visual footage for the water curtains, fountain jets, and slope cascades was generated and subsequently integrated, layered, and composited into a cohesive, high-impact final sequence during post-production.`,
    // Media gallery: Add multiple photos and/or videos!
    media: [
      {
        type: "image",
        src: "assets/Portf/1_1.jpg",
        alt: "PETERHOF REVIVAL"
      },
      {
        type: "video",
        src: "assets/Portf/1_2.mp4",
        poster: "assets/Portf/1_2(preview).jpg"
      },
      {
        type: "video",
        src: "assets/Portf/1_3.mp4",
        poster: "assets/Portf/1_3(preview).jpg"
      }
    ],
    // Software stack used in this project
    software: [
      "BLENDER 4.2",
      "AFTER EFFECTS",
      "MIDJOURNEY",
      "VISCOM",
      "KLING",
      "PHOTOSHOP"
    ]
  },
  {
    id: 2,
    title: "YANDEX EDA",
    badge: "[ 02 ]",
    subtitle: "YANDEX EDA // 2026",
    category: "AI GENERATED & VFX",
    date: "MARCH // 2026",
    link: "https://www.instagram.com/p/DXu0lu9jOuP/?utm_source=ig_web_copy_link&igsi=NTc4MTIwNjQ2YQ==", // Add your project link here (e.g. "https://...")
    description: `Yandex Eats is evolving beyond a conventional delivery service into a space for fulfilling every desire, helping users express their true identity.

To introduce this new brand positioning, we developed a collaborative interactive installation designed to genuinely engage with visitors about their inner needs. Rather than running a traditional ad campaign, the experience creates an emotional scenario where people come for entertainment, stay for personal insight, and share the experience because it reflects their own individuality. In this context, Yandex Eats positions itself as an intuitive companion that recognizes exactly what you crave at the right moment.

Within this project, my role was to collaborate closely with the graphic design team to produce personalized promo code screens tailored to user preferences. For each designated product category, I was tasked with translating thematic concepts into dynamic, volumetric 3D motion graphics. I developed unique visual assets for every category and seamlessly integrated them into the final screen layouts through advanced compositing.`,
    media: [
      {
        type: "image",
        src: "assets/Portf/2_1(2).png",
        alt: "YANDEX EDA"
      },
      {
        type: "video",
        src: "assets/Portf/2_2.mp4",
        poster: "assets/Portf/2_2(preview).jpg"
      },
      {
        type: "video",
        src: "assets/Portf/2_3.mp4",
        poster: "assets/Portf/2_3(preview).jpg"
      },
      {
        type: "video",
        src: "assets/Portf/2_4.mp4",
        poster: "assets/Portf/2_4(preview).jpg"
      }
    ],
    software: [
      "PHOTOSHOP",
      "NANO BANANA",
      "KLING",
      "AFTER EFFECTS"
    ]
  },
  {
    id: 3,
    title: "MAIN. STREET DAY",
    badge: "[ 03 ]",
    subtitle: "MAIN // 2026",
    category: "CGI & VFX",
    date: "APRIL // 2026",
    link: "https://www.instagram.com/reel/DZKuaDQofnP/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==", // Add your project link here (e.g. "https://...")
    description: `MAIN is one of the most prominent party series in Nizhny Novgorod, widely known for hosting massive, energetic events in unconventional locations.

For an edition themed around night racing and street culture inspired by the Fast & Furious aesthetic, I joined the team to lead the visual screen experience. Stepping into a partial art direction role, I shaped the creative concept and established a hybrid production pipeline combining 3D graphics and AI generation. Joining the project in its later stages demanded rapid, efficient execution. By blending high-fidelity 3D assets with AI-generated visuals, I delivered the event’s entire screen package, crafting multiple variations of high-octane racing content that set the atmosphere for the night.`,
    media: [
      {
        type: "image",
        src: "assets/Portf/3_1.jpg",
        alt: "MAIN. STREET DAY"
      },
      {
        type: "video",
        src: "assets/Portf/3_2.mp4",
        poster: "assets/Portf/3_2(preview).jpg"
      },
      {
        type: "video",
        src: "assets/Portf/3_3.mp4",
        poster: "assets/Portf/3_3(preview).jpg"
      },
      {
        type: "video",
        src: "assets/Portf/3_4.mp4",
        poster: "assets/Portf/3_4(preview).jpg"
      }
    ],
    software: [
      "BLENDER",
      "PHOTOSHOP",
      "KLING",
      "SEEDANCE 1.5",
      "AFTER EFFECTS"
    ]
  },
  {
    id: 4,
    title: "OFFF 2026",
    badge: "[ 04 ]",
    subtitle: "OFFF // 2026",
    category: "AI GENERATED",
    date: "APRIL // 2026",
    link: "https://www.offf.barcelona/opencall", // Add your project link here (e.g. "https://...")
    description: `OFFF is one of the world's most influential creative festivals, held annually in Barcelona to unite global design, motion, and digital art communities. Through its open call, studios and artists gain a platform to showcase visionary work to an international audience.

Participating as an AI Designer within our team, I contributed to developing two distinct concepts centered on the theme of reflecting the inner life, routine, and hidden beauty of an urban space.

Selected Concept: A visual narrative exploring lightweight plastic bags soaring effortlessly through the architectural layers of the city. The piece touches on environmental awareness while highlighting the graceful soul and movement of urban reality. I developed several stylistic iterations of this concept, which was approved by the jury and showcased at the festival in Barcelona.

Alternative Concept: An introspective piece reflecting the routine of an office worker, trapped inside a conceptual "box." It featured a faceless, masked character, allowing viewers to project themselves into the scene. To deliver within tight deadlines without lengthy character rigging, I collaborated with a CG artist: they built a hardware-blocked 3D scene, which I used as a structural base for AI generation, refined in Photoshop, and brought to life through animation.`,
    media: [
      {
        type: "image",
        src: "assets/Portf/4_1.png",
        alt: "OFFF 2026"
      },
      {
        type: "video",
        src: "assets/Portf/4_2.mp4",
        poster: "assets/Portf/4_2(preview).jpg"
      },
      {
        type: "video",
        src: "assets/Portf/4_3.mp4",
        poster: "assets/Portf/4_3(preview).jpg"
      },
      {
        type: "image",
        src: "assets/Portf/4_4.jpg",
        alt: "OFFF 2026"
      },
      {
        type: "video",
        src: "assets/Portf/4_5.mp4",
        poster: "assets/Portf/4_5(preview).jpg"
      }
    ],
    software: [
      "PHOTOSHOP",
      "AFTER EFFECTS",
      "KLING",
      "MIDJOURNEY"
    ]
  },
  {
    id: 5,
    title: "NIKKLO: EP",
    badge: "[ 05 ]",
    subtitle: "NIKKLO // 2025",
    category: "CGI & VFX",
    date: "OCTOBER // 2025",
    link: "https://www.instagram.com/p/DQd6YEAjEcC/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==", // Add your project link here (e.g. "https://...")
    description: `For a 3-track dynamic EP by electronic music producer NIKKLO, I led the complete visual identity and artwork production with full creative freedom.

To translate the distinct energy of each track into visual form, I analyzed the EP's soundscape and collaborated with the artist to define core emotional anchors and keywords. The primary requirement was to feature an accurate 3D stylized avatar of NIKKLO.

Using AI-driven tools, I generated a faithful 3D character based on reference photos of the artist. I then built three unique 3D environments, sourced and staged relevant visual assets, and unified the entire package through compositing, color grading, and final touches in After Effects. The result is a cohesive series of three dynamic visual scenes tied together by a shared conceptual universe.`,
    media: [
      {
        type: "image",
        src: "assets/Portf/5_4(preview).jpg",
        alt: "NIKKLO: EP"
      },
      {
        type: "image",
        src: "assets/Portf/5_1.jpeg",
        alt: "NIKKLO: EP"
      },
      {
        type: "image",
        src: "assets/Portf/5_2.jpeg",
        alt: "NIKKLO: EP"
      },
      {
        type: "image",
        src: "assets/Portf/5_3.jpeg",
        alt: "NIKKLO: EP"
      },
      {
        type: "video",
        src: "assets/Portf/5_5.mp4",
        poster: "assets/Portf/5_5(preview).jpg"
      },
      {
        type: "video",
        src: "assets/Portf/5_6.mp4",
        poster: "assets/Portf/5_6(preview).jpg"
      }
    ],
    software: [
      "BLENDER",
      "PHOTOSHOP",
      "AFTER EFFECTS",
      "MIXAMO",
      "C4D"
    ]
  },
  {
    id: 6,
    title: "Opening of the ALFA HUMAN Arts Festival",
    badge: "[ 06 ]",
    subtitle: "ALPHA HUMAN // 2026",
    category: "AI GENERATED & VFX",
    date: "MAY // 2026",
    link: "https://www.instagram.com/p/DbDoQdwDA1I/?utm_source=ig_web_copy_link&igsi=NTc4MTIwNjQ2YQ==", // Add your project link here (e.g. "https://...")
    description: `At the grand opening of the ALFA HUMAN Arts Festival in Nizhny Novgorod — held at the peak of the launch of the city's signature annual summer festival, Capital of Sunsets (Stolitsa Zakatov) — our company served as the general contractor. We fully brought to life an ambitious, large-scale operatic multimedia installation inspired by Dante Alighieri’s Divine Comedy. To transform the open-air environment into a theatrical canvas, the technical production integrated over 160 lighting fixtures, 30 strobes, 25 fog generators, and 15 high-power projectors.

Within this multifaceted production, my responsibility was the conceptualization and production of the projection content displayed across the natural slopes of the landscape.

Atmospheric Alignment: I engineered the visual pacing and aesthetic tone to synchronize with the opera's live musical score, building a cohesive narrative arc that complemented the physical staging.

Complex Landscape Mapping: Designing for an uneven, organic terrain required precise visual adaptation, ensuring that perspective, scale, and lighting dynamics worked seamlessly across the hillside without distorting the imagery.

Theatrical Integration: The content was tailored to interact directly with the physical light beams, atmospheric fog, and live performance, turning the entire natural relief into an immersive, monumental backdrop for the audience.`,
    media: [
      {
        type: "image",
        src: "assets/Portf/6_1.jpg",
        alt: "ALPHA HUMAN"
      },
      {
        type: "image",
        src: "assets/Portf/6_2.jpg",
        alt: "ALPHA HUMAN"
      },
      {
        type: "image",
        src: "assets/Portf/6_3.jpg",
        alt: "ALPHA HUMAN"
      }
    ],
    software: [
      "PHOTOSHOP",
      "AFTER EFFECTS",
      "KLING"
    ]
  },
  {
    id: 7,
    title: "СТРАНИЦА НА ЛИЦЕ",
    badge: "[ 07 ]",
    subtitle: "СТРАНИЦА НА ЛИЦЕ // 2025",
    category: "AI GENERATED & VFX",
    date: "ALL TIME // 2025",
    link: "https://www.instagram.com/pageonface/", // Add your project link here (e.g. "https://...")
    description: `Page on Face (Страница на лице) is an ongoing personal visual experiment where I act as the author, director, and editor. Capturing travels, urban walks, and cultural events directly on my phone, I craft short-form cinematic videos that freeze meaningful moments in time while serving as a testing ground for advancing my technical and creative toolkit.

A core focus of the project is blending raw mobile footage with generative AI photos and video assets. I aim for subtle, seamless integration, using AI not as a gimmick, but as a deliberate tool to bring internal visions and abstract narratives into reality.

The project's name stems from my long-time alias, @pageonface. It originated as a metaphor for personal evolution: turning life stages like pages in a book, combined with the Russian idiom that thoughts and feelings are "written on one's face." It reflects an open, authentic perspective—capturing how I perceive and experience the world in any given moment.`,
    media: [
      {
        type: "image",
        src: "assets/Portf/7_1.jpg",
        alt: "СТРАНИЦА НА ЛИЦЕ"
      },
      {
        type: "video",
        src: "assets/Portf/7_2.mp4",
        poster: "assets/Portf/7_2(preview).jpg"
      },
      {
        type: "image",
        src: "assets/Portf/7_3.jpg",
        alt: "СТРАНИЦА НА ЛИЦЕ"
      },
      {
        type: "image",
        src: "assets/Portf/7_4.jpg",
        alt: "СТРАНИЦА НА ЛИЦЕ"
      }
    ],
    software: [
      "PHOTOSHOP",
      "AFTER EFFECTS",
      "KLING",
      "SEEDANCE",
      "DAVINCI RESOLVE"
    ]
  },
  {
    id: 8,
    title: "DEEP UNDERWATER ",
    badge: "[ 08 ]",
    subtitle: "DEEP UNDERWATER // 2026",
    category: "AI GENERATED & CGI/VFX",
    date: "AUGUST // 2026",
    link: "https://www.instagram.com/pageonface/", // Add your project link here (e.g. "https://...")
    description: `Page on Face (Страница на лице) is an ongoing personal visual experiment where I act as the author, director, and editor. Capturing travels, urban walks, and cultural events directly on my phone, I craft short-form cinematic videos that freeze meaningful moments in time while serving as a testing ground for advancing my technical and creative toolkit.

A core focus of the project is blending raw mobile footage with generative AI photos and video assets. I aim for subtle, seamless integration, using AI not as a gimmick, but as a deliberate tool to bring internal visions and abstract narratives into reality.

The project's name stems from my long-time alias, @pageonface. It originated as a metaphor for personal evolution: turning life stages like pages in a book, combined with the Russian idiom that thoughts and feelings are "written on one's face." It reflects an open, authentic perspective—capturing how I perceive and experience the world in any given moment.`,
    media: [
      {
        type: "image",
        src: "assets/Portf/8_1.jpeg",
        alt: "DEEP UNDERWATER"
      },
      {
        type: "video",
        src: "assets/Portf/8_2.mp4",
        poster: "assets/Portf/8_2(prewiew).jpg"
      },
      {
        type: "video",
        src: "assets/Portf/8_3.mp4",
        poster: "assets/Portf/8_3(prewiew).jpg"
      },
      {
        type: "video",
        src: "assets/Portf/8_4.mp4",
        poster: "assets/Portf/8_4(prewiew).jpg"
      },
      {
        type: "video",
        src: "assets/Portf/8_5.mp4",
        poster: "assets/Portf/8_5(prewiew).jpg"
      },
      {
        type: "image",
        src: "assets/Portf/8_6.jpg",
        alt: "DEEP UNDERWATER"
      },
      {
        type: "image",
        src: "assets/Portf/8_7.jpg",
        alt: "DEEP UNDERWATER"
      },
      {
        type: "video",
        src: "assets/Portf/8_8.mp4",
        poster: "assets/Portf/8_8(preview).jpg"
      }
    ],
    software: [
      "PHOTOSHOP",
      "AFTER EFFECTS",
      "KLING",
      "SEEDANCE",
      "DAVINCI RESOLVE"
    ]
  }
];

// ─── Skills & Software Competency Matrix (Row 2 Marquee) ─────────────────────
// INSTRUCTIONS:
// You can adjust your proficiency/confidence percentage (0 - 100) for each skill below.
// The progress bar, percentage numbers, and titles will update automatically!
const skills = [
  {
    name: "AFTER EFFECTS",
    level: 65,            // Set your skill level (0 - 100)%
    icon: "⚡",
    subtitle: "MOTION & COMPOSITING"
  },
  {
    name: "PHOTOSHOP",
    level: 85,            // Set your skill level (0 - 100)%
    icon: "◧",
    subtitle: "ART DIRECTION & RETOUCH"
  },
  {
    name: "BLENDER",
    level: 60,            // Set your skill level (0 - 100)%
    icon: "⎔",
    subtitle: "3D MODELING & SHADERS"
  },
  {
    name: "AI-GENERATING",
    level: 80,            // Set your skill level (0 - 100)%
    icon: "⊛",
    subtitle: "KLING / NANO BANANA / GPT IMAGE"
  }
];

// ─── Global State for Marquee Interaction ───────────────────────────────────
let marqueeDragDistance = 0;

// ─── DOM Ready ──────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderMarqueeCards();  // Row 1: Works Stream
  renderSkillsTiles();   // Row 2: Software Skills Stream
  initKineticGrid();
  initMatrixEffects();
  initHeroAnimation();
  initHeroQrModal();
  initNavigation();
  initWorksMarquee();
  initProjectModal();
  initScrollAnimations();
  initStickyNav();
});

// ─── Scrambler Utility Engine ────────────────────────────────────────────────
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!#%&*+-=<>?/01';

function scrambleElement(el, customDuration = 600) {
  if (!el) return;
  if (el.dataset.scrambling === 'true') return;
  el.dataset.scrambling = 'true';

  const originalText = el.dataset.original || el.textContent.trim();
  el.dataset.original = originalText;

  const length = originalText.length;
  const startTime = performance.now();

  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / customDuration);
    const revealedCount = Math.floor(progress * length);

    let scrambled = '';
    for (let i = 0; i < length; i++) {
      if (originalText[i] === ' ' || originalText[i] === '\n') {
        scrambled += originalText[i];
      } else if (i < revealedCount) {
        scrambled += originalText[i];
      } else {
        scrambled += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
    }

    el.textContent = scrambled;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = originalText;
      el.dataset.scrambling = 'false';
    }
  }

  requestAnimationFrame(update);
}

// ─── Dynamic Works Marquee Generator (Row 1) ─────────────────────────────────
function renderMarqueeCards() {
  const rowLeft = document.querySelector('.marquee-row--left');
  const trackLeft = rowLeft ? rowLeft.querySelector('.marquee-track') : null;
  const counter = document.querySelector('.works__counter');

  if (counter && works && works.length > 0) {
    counter.textContent = `< STREAM // ${String(works.length).padStart(2, '0')} PROJECTS >`;
  }

  if (!trackLeft || !works || works.length === 0) return;

  function createCardHTML(work, isDuplicate = false) {
    const cover = (work.media && work.media[0] ? work.media[0].src : work.image) || 'assets/images/works/work-01.jpg';
    const badge = work.badge || `[ 0${work.id} ]`;
    const subtitle = work.subtitle || (work.category ? `${work.category} // ${work.date || '2026'}` : '3D CGI & VFX');
    const dur = work.durability || 95;
    const isAria = isDuplicate ? 'aria-hidden="true"' : '';

    return `
      <div class="work-card glass" data-work-id="${work.id}" role="button" tabindex="0" ${isAria}>
        <div class="work-card__image">
          <img src="${cover}" alt="${work.title}" draggable="false">
          <div class="work-card__badge">${badge}</div>
        </div>
        <div class="work-card__info">
          <h3 class="work-card__title" data-scramble>${work.title}</h3>
          <p class="work-card__specs">${subtitle}</p>
          <div class="work-card__meta">
            <span class="meta-text">DURABILITY: ${dur}%</span>
            <span class="meta-text">STATUS: DEPLOYED</span>
          </div>
        </div>
      </div>
    `;
  }

  // Double the set for seamless, uninterrupted infinite RAF marquee loop
  const primaryHTML = works.map(w => createCardHTML(w, false)).join('');
  const duplicateHTML = works.map(w => createCardHTML(w, true)).join('');
  trackLeft.innerHTML = primaryHTML + duplicateHTML;
}

// ─── Dynamic Skills Marquee Generator (Row 2) ────────────────────────────────
function renderSkillsTiles() {
  const rowRight = document.querySelector('.marquee-row--right');
  const trackRight = rowRight ? rowRight.querySelector('.marquee-track') : null;
  if (!trackRight || !skills || skills.length === 0) return;

  function createTileHTML(skill, isDuplicate = false) {
    const isAria = isDuplicate ? 'aria-hidden="true"' : '';
    const progress = Math.min(100, Math.max(0, skill.level != null ? skill.level : 90));
    return `
      <div class="spec-tile glass" ${isAria}>
        <div class="spec-tile__header">
          <span class="matrix-icon">${skill.icon || '⊞'}</span>
          <span class="meta-label" data-scramble>${skill.name}</span>
        </div>
        <div class="spec-tile__body">
          <div class="spec-tile__bar">
            <div class="spec-tile__bar-fill" style="transform: scaleX(${progress / 100})"></div>
          </div>
          <div class="spec-tile__footer">
            <span class="meta-text">${skill.subtitle || 'COMPETENCY'}</span>
            <span class="meta-label">${progress}% PROFICIENCY</span>
          </div>
        </div>
      </div>
    `;
  }

  // Double the set for seamless, uninterrupted infinite RAF marquee loop
  const primaryHTML = skills.map(s => createTileHTML(s, false)).join('');
  const duplicateHTML = skills.map(s => createTileHTML(s, true)).join('');
  trackRight.innerHTML = primaryHTML + duplicateHTML;
}

// ─── Navigation ─────────────────────────────────────────────────────────────
function initNavigation() {
  const burger = document.querySelector('.nav__burger');
  const links = document.querySelector('.nav__links');
  const navLinks = document.querySelectorAll('.nav__link');

  // Burger toggle
  if (burger) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('nav__burger--open');
      links.classList.toggle('nav__links--open');
      document.body.style.overflow = links.classList.contains('nav__links--open') ? 'hidden' : '';
    });
  }

  // Smooth scroll
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const target = document.querySelector(targetId);

      if (burger && links.classList.contains('nav__links--open')) {
        burger.classList.remove('nav__burger--open');
        links.classList.remove('nav__links--open');
        document.body.style.overflow = '';
      }

      if (target) {
        const navEl = document.querySelector('.nav');
        const navHeight = (navEl && window.getComputedStyle(navEl).display !== 'none') ? navEl.offsetHeight : 0;
        const targetPosition = target.offsetTop - navHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

  // Hero Scroll Down Square Button
  const heroScrollDown = document.getElementById('heroScrollDown');
  if (heroScrollDown) {
    heroScrollDown.addEventListener('click', (e) => {
      e.preventDefault();
      const aboutSection = document.getElementById('about');
      if (aboutSection) {
        aboutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  // Active link on scroll
  const sections = document.querySelectorAll('section[id], footer[id]');
  window.addEventListener('scroll', () => {
    // Check if scrolled near bottom of page (reliably highlight CONTACT)
    const isAtBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 70);
    if (isAtBottom) {
      const footerLink = document.querySelector('.nav__link[href="#footer"]');
      if (footerLink) {
        navLinks.forEach(l => l.classList.remove('nav__link--active'));
        footerLink.classList.add('nav__link--active');
        return;
      }
    }

    const scrollPos = window.scrollY + 180;
    sections.forEach(section => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav__link[href="#${id}"]`);

      if (link && scrollPos >= top && scrollPos < bottom) {
        navLinks.forEach(l => l.classList.remove('nav__link--active'));
        link.classList.add('nav__link--active');
      }
    });
  }, { passive: true });
}

// ─── Sticky Nav ─────────────────────────────────────────────────────────────
function initStickyNav() {
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  });
}

// ─── Works Marquee Engine with Wheel & Drag Scrolling + Inertial Damping ──────
function initWorksMarquee() {
  const rowLeft = document.querySelector('.marquee-row--left');
  const rowRight = document.querySelector('.marquee-row--right');
  const trackLeft = rowLeft ? rowLeft.querySelector('.marquee-track') : null;
  const trackRight = rowRight ? rowRight.querySelector('.marquee-track') : null;

  if (!trackLeft || !trackRight) return;

  // Track positions
  let leftPos = 0;
  let rightPos = 0;

  // Speeds & auto-target velocities
  let leftVel = 1.0;
  let rightVel = 1.0;
  let leftTargetVel = 1.0;
  let rightTargetVel = 1.0;

  const baseSpeedLeft = 0.85;
  const baseSpeedRight = 0.75;
  const LERP_FACTOR = 0.08;

  // Pointer drag state for Row 1
  let isDraggingLeft = false;
  let startXLeft = 0;
  let lastXLeft = 0;
  let dragVelLeft = 0;

  // Pointer drag state for Row 2
  let isDraggingRight = false;
  let startXRight = 0;
  let lastXRight = 0;
  let dragVelRight = 0;

  // Navigation Arrow Controls [ ← ] and [ → ]
  const scrollPrevBtn = document.getElementById('worksScrollPrev');
  const scrollNextBtn = document.getElementById('worksScrollNext');
  const CARD_STEP = 344; // 320px width + 24px gap
  let stepTargetOffset = 0;

  if (scrollPrevBtn) {
    scrollPrevBtn.addEventListener('click', function () {
      stepTargetOffset += CARD_STEP;
      this.blur();
    });
    scrollPrevBtn.addEventListener('touchend', function () {
      const btn = this;
      setTimeout(() => btn.blur(), 50);
    });
  }

  if (scrollNextBtn) {
    scrollNextBtn.addEventListener('click', function () {
      stepTargetOffset -= CARD_STEP;
      this.blur();
    });
    scrollNextBtn.addEventListener('touchend', function () {
      const btn = this;
      setTimeout(() => btn.blur(), 50);
    });
  }

  // 1. Hover deceleration listeners
  rowLeft.addEventListener('mouseenter', () => { if (!isDraggingLeft) leftTargetVel = 0; });
  rowLeft.addEventListener('mouseleave', () => { if (!isDraggingLeft) leftTargetVel = 1.0; });

  rowRight.addEventListener('mouseenter', () => { rightTargetVel = 0; });
  rowRight.addEventListener('mouseleave', () => { rightTargetVel = 1.0; });

  // 2. Touchpad horizontal swipe ONLY (deltaX). Vertical wheel (deltaY) is 100% untouched and scrolls page naturally!
  rowLeft.addEventListener('wheel', (e) => {
    // Only intercept when user is intentionally performing a 2-finger horizontal swipe on a touchpad
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 0.5) {
      e.preventDefault();
      leftPos -= e.deltaX * 1.1;
      leftVel = 0;
    }
  }, { passive: false });

  // 3. Pointer Drag for Row 1 (Grab to slide on images)
  let lastDragX = 0;

  rowLeft.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const isOverImage = !!(e.target && e.target.closest && e.target.closest('.work-card__image'));
    if (!isOverImage && e.pointerType === 'mouse') return;

    isDraggingLeft = true;
    lastDragX = e.clientX;
    dragVelLeft = 0;
    rowLeft.classList.add('marquee-row--dragging');
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDraggingLeft) return;
    const deltaX = e.clientX - lastDragX;
    lastDragX = e.clientX;
    leftPos += deltaX;
    dragVelLeft = deltaX;
  });

  function endDragLeft() {
    if (!isDraggingLeft) return;
    isDraggingLeft = false;
    rowLeft.classList.remove('marquee-row--dragging');
    leftVel = -dragVelLeft * 0.2;
  }

  window.addEventListener('pointerup', endDragLeft);
  window.addEventListener('pointercancel', endDragLeft);

  // 4. Seamless Continuous Marquee Animation Loop
  function marqueeStep() {
    const halfWidthLeft = trackLeft.scrollWidth / 2;
    if (halfWidthLeft > 0) {
      if (!isDraggingLeft) {
        // Apply smooth arrow button step animation
        if (Math.abs(stepTargetOffset) > 0.5) {
          const stepDelta = stepTargetOffset * 0.14;
          leftPos += stepDelta;
          stepTargetOffset -= stepDelta;
        } else {
          stepTargetOffset = 0;
        }

        leftVel += (leftTargetVel - leftVel) * LERP_FACTOR;
        leftPos -= leftVel * baseSpeedLeft;
      }
      leftPos = ((leftPos % halfWidthLeft) - halfWidthLeft) % halfWidthLeft;
      trackLeft.style.transform = `translate3d(${leftPos}px, 0, 0)`;
    }

    const halfWidthRight = trackRight.scrollWidth / 2;
    if (halfWidthRight > 0) {
      rightVel += (rightTargetVel - rightVel) * LERP_FACTOR;
      rightPos += rightVel * baseSpeedRight;
      rightPos = ((rightPos % halfWidthRight) - halfWidthRight) % halfWidthRight;
      trackRight.style.transform = `translate3d(${rightPos}px, 0, 0)`;
    }

    requestAnimationFrame(marqueeStep);
  }

  requestAnimationFrame(marqueeStep);

  // Matrix Scrambles on hover
  document.addEventListener('mouseover', (e) => {
    const card = e.target.closest('.work-card');
    if (card && e.target.classList.contains('work-card__title')) {
      scrambleElement(e.target, 400);
    }
  });

  const tiles = document.querySelectorAll('.spec-tile');
  tiles.forEach(tile => {
    tile.addEventListener('mouseenter', () => {
      const label = tile.querySelector('.meta-label');
      if (label) scrambleElement(label, 400);
    });
  });
}

// ─── Project Details Expanded Modal Overlay (Multi-Media & Navigation) ────────
function initProjectModal() {
  const modal = document.getElementById('projectModal');
  const closeBtn = document.getElementById('modalClose');
  const backdrop = document.getElementById('modalBackdrop');
  if (!modal) return;

  const modalTitle = document.getElementById('modalTitle');
  const modalBadge = document.getElementById('modalBadge');
  const modalCategory = document.getElementById('modalCategory');
  const modalDate = document.getElementById('modalDate');
  const modalDesc = document.getElementById('modalDesc');
  const modalSoftware = document.getElementById('modalSoftware');
  const modalSpecs = document.getElementById('modalSpecs');
  const modalMediaWrap = document.getElementById('modalMediaWrap');
  const modalMediaCounter = document.getElementById('modalMediaCounter');
  const modalThumbnails = document.getElementById('modalThumbnails');
  const modalProjectCounter = document.getElementById('modalProjectCounter');
  const modalCta = document.getElementById('modalCta');
  const prevProjectBtn = document.getElementById('modalPrevProject');
  const nextProjectBtn = document.getElementById('modalNextProject');
  const prevMediaBtn = document.getElementById('modalMediaPrev');
  const nextMediaBtn = document.getElementById('modalMediaNext');

  let currentProjectIdx = 0;
  let currentMediaIdx = 0;
  let activeProjectExternalLink = '';
  let modalOpenedTimestamp = 0;
  let savedPageScrollY = 0;

  function renderMedia(idx) {
    const currentWork = works[currentProjectIdx] || works[0];
    const mediaList = currentWork.media && currentWork.media.length > 0
      ? currentWork.media
      : [{ type: "image", src: currentWork.image, alt: currentWork.title }];

    currentMediaIdx = (idx + mediaList.length) % mediaList.length;
    const mediaItem = mediaList[currentMediaIdx];

    // Counter
    if (modalMediaCounter) {
      modalMediaCounter.textContent = `MEDIA: ${String(currentMediaIdx + 1).padStart(2, '0')} / ${String(mediaList.length).padStart(2, '0')}`;
    }

    // Media Display (Image or Video)
    if (modalMediaWrap) {
      if (mediaItem.type === 'video') {
        modalMediaWrap.innerHTML = `
          <video src="${mediaItem.src}" poster="${mediaItem.poster || ''}" autoplay muted loop playsinline disablePictureInPicture></video>
        `;
      } else {
        modalMediaWrap.innerHTML = `
          <img src="${mediaItem.src}" alt="${mediaItem.alt || currentWork.title}" id="modalImage">
        `;
      }
    }

    // Render Thumbnails
    if (modalThumbnails) {
      if (mediaList.length > 1) {
        modalThumbnails.style.display = 'flex';
        modalThumbnails.innerHTML = mediaList.map((m, i) => `
          <div class="modal-thumbnail ${i === currentMediaIdx ? 'modal-thumbnail--active' : ''}" data-media-idx="${i}" title="${m.type === 'video' ? 'Video item' : 'Photo item'}">
            <img src="${m.type === 'video' ? (m.poster || currentWork.image || m.src) : m.src}" alt="">
            <span class="modal-thumbnail__type">${m.type === 'video' ? 'VID' : 'IMG'}</span>
          </div>
        `).join('');

        modalThumbnails.querySelectorAll('.modal-thumbnail').forEach(thumb => {
          thumb.addEventListener('click', () => {
            const mIdx = parseInt(thumb.getAttribute('data-media-idx'), 10);
            renderMedia(mIdx);
          });
        });
      } else {
        modalThumbnails.style.display = 'none';
      }
    }
  }

  let isNavigating = false;
  const modalBody = modal.querySelector('.project-modal__body');
  const dialog = modal.querySelector('.project-modal__dialog');

  function renderProjectData(idx) {
    currentProjectIdx = (idx + works.length) % works.length;
    const work = works[currentProjectIdx];
    if (!work) return;

    if (modalTitle) {
      modalTitle.textContent = work.title;
      modalTitle.dataset.original = work.title;
    }
    if (modalBadge) modalBadge.textContent = work.badge || `[ 0${work.id} ]`;
    if (modalProjectCounter) {
      modalProjectCounter.textContent = `PROJECT ${String(currentProjectIdx + 1).padStart(2, '0')} / ${String(works.length).padStart(2, '0')}`;
    }
    if (modalCategory) modalCategory.textContent = work.category;
    if (modalDate) modalDate.textContent = work.date || "ARCHIVE // 2024";
    if (modalDesc) modalDesc.textContent = work.description;

    // Software Stack Tags
    if (modalSoftware) {
      if (work.software && work.software.length > 0) {
        modalSoftware.innerHTML = work.software.map(s => `
          <span class="modal-software-tag">${s}</span>
        `).join('');
      } else {
        modalSoftware.innerHTML = '<span class="modal-software-tag">BLENDER</span><span class="modal-software-tag">AFTER EFFECTS</span>';
      }
    }

    // Specifications
    const modalSubDivider = modal.querySelector('.modal-sub-divider');
    if (modalSpecs) {
      if (work.specs && work.specs.length > 0) {
        modalSpecs.style.display = 'flex';
        modalSpecs.innerHTML = work.specs.map(spec => `
          <div class="modal-spec-item">${spec}</div>
        `).join('');
        if (modalSubDivider) modalSubDivider.style.display = 'block';
      } else {
        modalSpecs.style.display = 'none';
        if (modalSubDivider) modalSubDivider.style.display = 'none';
      }
    }

    // Store active external link for the modal CTA button
    activeProjectExternalLink = (work.link && work.link.trim().length > 0) ? work.link.trim() : '';

    // Reset description scroll position to top
    const descWrap = document.querySelector('.project-modal__desc-wrap');
    if (descWrap) descWrap.scrollTop = 0;

    renderMedia(0);

    if (modalTitle) scrambleElement(modalTitle, 450);
  }

  function navigateProject(direction) {
    if (isNavigating) return;
    const targetIdx = direction === 'next'
      ? (currentProjectIdx + 1) % works.length
      : (currentProjectIdx - 1 + works.length) % works.length;

    if (!modalBody) {
      renderProjectData(targetIdx);
      return;
    }

    isNavigating = true;
    const outClass = direction === 'next' ? 'modal-slide-out-left' : 'modal-slide-out-right';
    const inClass = direction === 'next' ? 'modal-slide-in-right' : 'modal-slide-in-left';

    modalBody.classList.remove('modal-slide-out-left', 'modal-slide-out-right', 'modal-slide-in-right', 'modal-slide-in-left');
    modalBody.classList.add(outClass);

    setTimeout(() => {
      renderProjectData(targetIdx);
      if (dialog) dialog.scrollTop = 0;
      if (modal) modal.scrollTop = 0;

      modalBody.classList.remove(outClass);
      modalBody.classList.add(inClass);

      setTimeout(() => {
        modalBody.classList.remove(inClass);
        isNavigating = false;
      }, 250);
    }, 150);
  }

  function renderProject(idx) {
    renderProjectData(idx);
  }

  function openModal(workId) {
    modalOpenedTimestamp = Date.now();
    const foundIdx = works.findIndex(w => w.id === parseInt(workId, 10));
    renderProjectData(foundIdx !== -1 ? foundIdx : 0);

    // Disable pointer-events temporarily on modal CTA button to prevent touch bleed-through
    if (modalCta) {
      modalCta.style.pointerEvents = 'none';
      setTimeout(() => {
        if (modalCta) modalCta.style.pointerEvents = 'auto';
      }, 350);
    }

    if (dialog) dialog.scrollTop = 0;
    if (modal) modal.scrollTop = 0;

    modal.classList.add('project-modal--open');
    modal.setAttribute('aria-hidden', 'false');

    document.documentElement.classList.add('modal-active');
    document.body.classList.add('modal-active');
  }

  function closeModal(animateDown = false) {
    if (!modal.classList.contains('project-modal--open')) return;

    if (animateDown) {
      modal.classList.add('modal-dismiss-down');
      setTimeout(() => {
        modal.classList.remove('modal-dismiss-down');
        modal.classList.remove('project-modal--open');
        modal.setAttribute('aria-hidden', 'true');

        document.documentElement.classList.remove('modal-active');
        document.body.classList.remove('modal-active');

        if (modalMediaWrap) {
          const vid = modalMediaWrap.querySelector('video');
          if (vid) vid.pause();
        }
      }, 280);
      return;
    }

    modal.classList.remove('project-modal--open');
    modal.setAttribute('aria-hidden', 'true');

    document.documentElement.classList.remove('modal-active');
    document.body.classList.remove('modal-active');

    // Pause any playing video
    if (modalMediaWrap) {
      const vid = modalMediaWrap.querySelector('video');
      if (vid) vid.pause();
    }
  }

  // Project External Link CTA Click Handler
  if (modalCta) {
    modalCta.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      // Guard against tap bleed-through / ghost clicks immediately after opening
      if (Date.now() - modalOpenedTimestamp < 350) {
        return;
      }

      if (activeProjectExternalLink && activeProjectExternalLink.length > 0 && activeProjectExternalLink !== '#contact') {
        window.open(activeProjectExternalLink, '_blank', 'noopener,noreferrer');
      } else {
        closeModal();
        const footer = document.getElementById('footer');
        if (footer) footer.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Next / Previous Project Handlers with Animation
  if (prevProjectBtn) {
    prevProjectBtn.addEventListener('click', () => {
      navigateProject('prev');
    });
  }
  if (nextProjectBtn) {
    nextProjectBtn.addEventListener('click', () => {
      navigateProject('next');
    });
  }

  // Next / Previous Media Gallery Handlers
  if (prevMediaBtn) {
    prevMediaBtn.addEventListener('click', () => {
      renderMedia(currentMediaIdx - 1);
    });
  }
  if (nextMediaBtn) {
    nextMediaBtn.addEventListener('click', () => {
      renderMedia(currentMediaIdx + 1);
    });
  }

  // Robust Work Card Click Handling via Event Delegation
  let cardPointerStartPos = { x: 0, y: 0 };
  let cardDidDrag = false;

  document.addEventListener('pointerdown', (e) => {
    // Ignore any pointer events originating from inside the modal
    if (e.target.closest('.project-modal')) return;

    const card = e.target.closest('.work-card');
    if (card) {
      cardPointerStartPos = { x: e.clientX, y: e.clientY };
      cardDidDrag = false;
    }
  });

  document.addEventListener('pointermove', (e) => {
    if (Math.hypot(e.clientX - cardPointerStartPos.x, e.clientY - cardPointerStartPos.y) > 8) {
      cardDidDrag = true;
    }
  });

  document.addEventListener('click', (e) => {
    // If click happened inside the modal, never process as card click
    if (e.target.closest('.project-modal')) return;

    const card = e.target.closest('.work-card');
    if (!card) return;

    if (cardDidDrag) {
      cardDidDrag = false;
      return;
    }

    e.preventDefault();
    e.stopPropagation();
    const workId = card.getAttribute('data-work-id') || 1;
    openModal(workId);
  });

  document.addEventListener('keydown', (e) => {
    if (e.target.closest('.project-modal')) return;

    const card = e.target.closest('.work-card');
    if (card && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      const workId = card.getAttribute('data-work-id') || 1;
      openModal(workId);
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', function () {
      this.blur();
      closeModal();
    });
  }
  if (backdrop) backdrop.addEventListener('click', closeModal);

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('project-modal--open')) return;

    if (e.key === 'Escape') {
      closeModal();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      navigateProject('prev');
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      navigateProject('next');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      renderMedia(currentMediaIdx - 1);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      renderMedia(currentMediaIdx + 1);
    }
  });

  // ── Mobile Touch Gestures (Swipe Project Horizontally & Pull-Down to Close) ──
  let touchStartX = 0;
  let touchStartY = 0;
  let touchStartTime = 0;
  let isTouching = false;
  let isPullingDown = false;
  let initialScrollTop = 0;

  modal.addEventListener('touchstart', (e) => {
    if (!modal.classList.contains('project-modal--open')) return;
    const touch = e.touches[0];
    touchStartX = touch.clientX;
    touchStartY = touch.clientY;
    touchStartTime = Date.now();
    isTouching = true;

    // Check scroll position at the exact instant touch begins
    initialScrollTop = modal.scrollTop || (dialog ? dialog.scrollTop : 0) || 0;
  }, { passive: true });

  modal.addEventListener('touchmove', (e) => {
    // Keep modal frame completely static - do not translate dialog
  }, { passive: true });

  modal.addEventListener('touchend', (e) => {
    if (!isTouching) return;
    isTouching = false;
    const touch = e.changedTouches[0];
    const diffX = touch.clientX - touchStartX;
    const diffY = touch.clientY - touchStartY;
    const duration = Date.now() - touchStartTime;

    // 1. Pull down to close: ONLY when touch starts at the very top and drags down cleanly
    if (initialScrollTop <= 0 && diffY > 80 && diffY > Math.abs(diffX) * 1.5 && duration < 550) {
      closeModal(true);
      return;
    }

    // 2. Horizontal Project Switching: only if horizontal swipe dominates and movement > 40px
    if (Math.abs(diffY) < 40 && Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY) * 1.4 && duration < 550) {
      if (diffX < 0) {
        navigateProject('next');
      } else {
        navigateProject('prev');
      }
    }
  }, { passive: true });
}

// ─── Scroll Animations ──────────────────────────────────────────────────────
function initScrollAnimations() {
  const fadeElements = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in--visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    fadeElements.forEach(el => observer.observe(el));
  } else {
    // Fallback: just show everything
    fadeElements.forEach(el => el.classList.add('fade-in--visible'));
  }
}

// ─── Interactive Kinetic Grid Engine ─────────────────────────────────────────
// Ported from kinetic-grid.tsx for high-performance full-page background
function initKineticGrid() {
  const canvas = document.getElementById('kineticGridCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const CELL_SIZE = 55;
  const INFLUENCE_RADIUS = 260;
  const MAX_WARP = 24;
  const DOT_SPACING = 28;
  const LERP_SPEED = 0.08;

  const LINE_BASE = { r: 0, g: 0, b: 0, a: 0.06 };
  const NODE_BASE_RADIUS = 1.8;
  const NODE_ACTIVE_RADIUS = 3.2;

  const theme = {
    bg: '#F9F9F9',
    lineActive: { r: 0, g: 0, b: 0, a: 0.6 },
    nodeActive: { r: 0, g: 0, b: 0, a: 0.9 },
    glow: '0, 0, 0',
    ripple: '0, 0, 0'
  };

  const mouse = { x: -9999, y: -9999 };
  const targetMouse = { x: -9999, y: -9999 };
  const ripples = [];
  let size = { w: window.innerWidth, h: window.innerHeight };

  function lerpN(a, b, t) {
    return a + (b - a) * t;
  }

  function lerpColor(base, active, t) {
    const r = Math.round(lerpN(base.r, active.r, t));
    const g = Math.round(lerpN(base.g, active.g, t));
    const b = Math.round(lerpN(base.b, active.b, t));
    const a = lerpN(base.a, active.a, t);
    return `rgba(${r},${g},${b},${a.toFixed(3)})`;
  }

  function setSize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;
    size = { w, h };
  }

  setSize();
  window.addEventListener('resize', setSize);

  window.addEventListener('mousemove', (e) => {
    targetMouse.x = e.clientX;
    targetMouse.y = e.clientY;
  });

  window.addEventListener('click', (e) => {
    ripples.push({
      x: e.clientX,
      y: e.clientY,
      radius: 0,
      opacity: 1,
      born: performance.now()
    });
  });

  function getWarpedPoint(gx, gy, col, row, m, rips, cols, rows) {
    const edgeMargin = 1.5;
    const colPin = Math.min(col / edgeMargin, (cols - 1 - col) / edgeMargin, 1);
    const rowPin = Math.min(row / edgeMargin, (rows - 1 - row) / edgeMargin, 1);
    const pinFactor = colPin * colPin * rowPin * rowPin;

    const dx = gx - m.x;
    const dy = gy - m.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const proximity = Math.max(0, 1 - dist / INFLUENCE_RADIUS) * pinFactor;

    let rx = 0, ry = 0;
    for (const r of rips) {
      const rdx = gx - r.x;
      const rdy = gy - r.y;
      const rdist = Math.sqrt(rdx * rdx + rdy * rdy);
      const waveWidth = 55;
      const diff = rdist - r.radius;
      if (Math.abs(diff) < waveWidth) {
        const strength = (1 - Math.abs(diff) / waveWidth) * r.opacity * 18 * pinFactor;
        const angle = Math.atan2(rdy, rdx);
        const sign = diff < 0 ? -1 : 1;
        rx += Math.cos(angle) * strength * sign * -1;
        ry += Math.sin(angle) * strength * sign * -1;
      }
    }

    if (dist < INFLUENCE_RADIUS && dist > 0 && pinFactor > 0) {
      const t = dist / INFLUENCE_RADIUS;
      const eased = t < 0.01 ? 0 : (1 - t) * (1 - t) * Math.min(1, dist / 60);
      const warpAmt = eased * MAX_WARP * pinFactor;
      const angle = Math.atan2(dy, dx);
      return {
        pt: {
          x: gx - Math.cos(angle) * warpAmt + rx,
          y: gy - Math.sin(angle) * warpAmt + ry
        },
        proximity
      };
    }

    return { pt: { x: gx + rx, y: gy + ry }, proximity };
  }

  function draw(now) {
    const { w: W, h: H } = size;

    ctx.clearRect(0, 0, W, H);

    // Background
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, W, H);

    // Static background dot texture
    ctx.fillStyle = 'rgba(0, 0, 0, 0.035)';
    for (let x = DOT_SPACING / 2; x < W; x += DOT_SPACING) {
      for (let y = DOT_SPACING / 2; y < H; y += DOT_SPACING) {
        ctx.beginPath();
        ctx.arc(x, y, 0.7, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Update ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      const age = (now - r.born) / 1000;
      r.radius = Math.max(0, age * 400);
      r.opacity = Math.max(0, 1 - age * 1.2);
      if (r.opacity <= 0) ripples.splice(i, 1);
    }

    // Build warped grid
    const cols = Math.max(2, Math.ceil(W / CELL_SIZE)) + 1;
    const rows = Math.max(2, Math.ceil(H / CELL_SIZE)) + 1;
    const cellW = W / (cols - 1);
    const cellH = H / (rows - 1);

    const pts = [];
    const prox = [];

    for (let row = 0; row < rows; row++) {
      pts[row] = [];
      prox[row] = [];
      for (let col = 0; col < cols; col++) {
        const { pt, proximity } = getWarpedPoint(
          col * cellW,
          row * cellH,
          col,
          row,
          mouse,
          ripples,
          cols,
          rows
        );
        pts[row][col] = pt;
        prox[row][col] = proximity;
      }
    }

    // Grid lines
    function drawSeg(p1, p2, pr1, pr2) {
      const avg = (pr1 + pr2) / 2;
      const t = avg * avg * (3 - 2 * avg);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.strokeStyle = lerpColor(LINE_BASE, theme.lineActive, t);
      ctx.lineWidth = lerpN(0.8, 1.5, t);
      ctx.stroke();
    }

    ctx.lineCap = 'butt';

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols - 1; col++) {
        drawSeg(pts[row][col], pts[row][col + 1], prox[row][col], prox[row][col + 1]);
      }
    }

    for (let col = 0; col < cols; col++) {
      for (let row = 0; row < rows - 1; row++) {
        drawSeg(pts[row][col], pts[row + 1][col], prox[row][col], prox[row + 1][col]);
      }
    }

    // Intersection nodes
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const p = pts[row][col];
        const pr = prox[row][col];
        const t = pr * pr * (3 - 2 * pr);
        const r = lerpN(NODE_BASE_RADIUS, NODE_ACTIVE_RADIUS, t);

        if (t > 0.3) {
          const glowR = r + lerpN(0, 6, (t - 0.3) / 0.7);
          const grd = ctx.createRadialGradient(p.x, p.y, r * 0.5, p.x, p.y, glowR);
          grd.addColorStop(0, `rgba(${theme.glow},${(t * 0.18).toFixed(3)})`);
          grd.addColorStop(1, `rgba(${theme.glow},0)`);
          ctx.beginPath();
          ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2);
          ctx.fillStyle = grd;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = lerpColor({ r: 0, g: 0, b: 0, a: 0.15 }, theme.nodeActive, t);
        ctx.fill();
      }
    }

    // Ripple rings
    for (const r of ripples) {
      const safeRadius = Math.max(0, r.radius);
      ctx.beginPath();
      ctx.arc(r.x, r.y, safeRadius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${theme.ripple},${(r.opacity * 0.22).toFixed(3)})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  function animate(now) {
    mouse.x = lerpN(mouse.x, targetMouse.x, LERP_SPEED);
    mouse.y = lerpN(mouse.y, targetMouse.y, LERP_SPEED);

    draw(now);
    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}

// ─── Interactive Matrix & Technical Effects Engine ──────────────────────────
function initMatrixEffects() {
  // 1. Attach hover and click/tap listeners to all elements with data-scramble
  const scrambleElements = document.querySelectorAll('[data-scramble]');
  scrambleElements.forEach(el => {
    el.dataset.original = el.textContent.trim();
    el.addEventListener('mouseenter', () => scrambleElement(el, 500));
    el.addEventListener('click', () => scrambleElement(el, 500));
  });

  // 3. Periodic ambient glitch/matrix effect across random technical tags
  setInterval(() => {
    if (scrambleElements.length === 0) return;
    const randomIndex = Math.floor(Math.random() * scrambleElements.length);
    const target = scrambleElements[randomIndex];
    if (target && Math.random() > 0.3) {
      scrambleElement(target, 450);
    }
  }, 2800);

  // 4. Live GPS Coordinates tracker based on cursor position
  const latEl = document.getElementById('heroCoordLat');
  const lngEl = document.getElementById('heroCoordLng');

  if (latEl && lngEl) {
    window.addEventListener('mousemove', (e) => {
      const normX = e.clientX / window.innerWidth;
      const normY = e.clientY / window.innerHeight;

      const lat = (45.7600 + normY * 0.0080).toFixed(4);
      const lng = (4.8320 + normX * 0.0075).toFixed(4);

      latEl.textContent = `${lat}° N,`;
      lngEl.textContent = `${lng}° E`;
    });
  }

  // 5. Live Matrix Telemetry Stream updates
  const line1 = document.getElementById('matrixLine1');
  const line2 = document.getElementById('matrixLine2');
  const line3 = document.getElementById('matrixLine3');

  function updateMatrixStream() {
    if (line1) {
      const b1 = Math.floor(Math.random() * 256).toString(2).padStart(8, '0');
      const b2 = Math.floor(Math.random() * 256).toString(2).padStart(8, '0');
      line1.textContent = `${b1} ${b2}`;
    }
    if (line2) {
      const hex = '0x' + Math.floor(Math.random() * 0xFFFF).toString(16).toUpperCase().padStart(4, '0');
      const states = ['LOCKED', 'SYNC', 'STREAM', 'RDY'];
      const st = states[Math.floor(Math.random() * states.length)];
      line2.textContent = `MEM: ${hex}_${st}`;
    }
    if (line3) {
      const crc = Math.floor(Math.random() * 0xFFFFFFFF).toString(16).toUpperCase().padStart(8, '0');
      line3.textContent = `CRC32: ${crc}`;
    }
  }

  setInterval(updateMatrixStream, 1400);

  // 6. Interactive Barcode hover
  const barcode = document.querySelector('.hero__barcode');
  const barcodeNum = document.getElementById('heroBarcodeNum');
  if (barcode && barcodeNum) {
    barcode.addEventListener('mouseenter', () => {
      scrambleElement(barcodeNum, 500);
    });
  }
}

// ─── Hero Instagram QR Code Modal & Glassmorphism Blur Engine ────────────────
function initHeroQrModal() {
  const itsMeBtn = document.getElementById('heroItsMeBtn');
  const qrPopup = document.getElementById('heroQrPopup');
  const backdrop = document.getElementById('heroBlurBackdrop');
  const closeBtn = document.getElementById('heroQrClose');

  if (!itsMeBtn || !qrPopup) return;

  let isOpen = false;

  function openQrModal() {
    isOpen = true;
    qrPopup.classList.add('hero__qr-popup--open');
    qrPopup.setAttribute('aria-hidden', 'false');
    if (backdrop) {
      backdrop.classList.add('hero__blur-backdrop--active');
      backdrop.setAttribute('aria-hidden', 'false');
    }
    itsMeBtn.classList.add('hero__left-rail--active');

    const username = qrPopup.querySelector('.qr-popup__user');
    if (username) scrambleElement(username, 400);
  }

  function closeQrModal() {
    if (!isOpen) return;
    isOpen = false;
    qrPopup.classList.remove('hero__qr-popup--open');
    qrPopup.setAttribute('aria-hidden', 'true');
    if (backdrop) {
      backdrop.classList.remove('hero__blur-backdrop--active');
      backdrop.setAttribute('aria-hidden', 'true');
    }
    itsMeBtn.classList.remove('hero__left-rail--active');
  }

  function toggleQrModal() {
    if (isOpen) {
      closeQrModal();
    } else {
      openQrModal();
    }
  }

  // Click on ITS ME button
  itsMeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleQrModal();
  });

  // Close button
  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeQrModal();
    });
  }

  // Backdrop click
  if (backdrop) {
    backdrop.addEventListener('click', closeQrModal);
  }

  // Click outside popup
  document.addEventListener('click', (e) => {
    if (isOpen && !qrPopup.contains(e.target) && !itsMeBtn.contains(e.target)) {
      closeQrModal();
    }
  });

  // Close on scroll (dismiss when scrolling page down or up)
  let lastScrollY = window.scrollY;
  window.addEventListener('scroll', () => {
    if (isOpen && Math.abs(window.scrollY - lastScrollY) > 30) {
      closeQrModal();
    }
    lastScrollY = window.scrollY;
  }, { passive: true });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (isOpen && e.key === 'Escape') {
      closeQrModal();
    }
  });
}

// ─── Hero Image Frame Cycle Animation (350ms interval) ──────────────────────
function initHeroAnimation() {
  const heroImage = document.getElementById('heroImage');
  const frameTag = document.getElementById('heroFrameTag');
  if (!heroImage) return;

  const heroFrames = [
    'assets/images/hero1.png',
    'assets/images/hero2.png',
    'assets/images/hero3.png',
    'assets/images/hero4.png',
    'assets/images/hero5.png',
    'assets/images/hero6.png'
  ];

  // Preload all frames in memory for smooth, zero-delay cycling
  heroFrames.forEach(src => {
    const img = new Image();
    img.src = src;
  });

  let currentFrameIndex = 0;

  setInterval(() => {
    currentFrameIndex = (currentFrameIndex + 1) % heroFrames.length;
    heroImage.src = heroFrames[currentFrameIndex];

    if (frameTag) {
      const frameNum = String(currentFrameIndex + 1).padStart(2, '0');
      frameTag.textContent = `FRAME_${frameNum} // 680×510`;
    }
  }, 350);
}
