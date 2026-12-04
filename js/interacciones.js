/* Nippon / Anime · interacciones bilingües, carrusel, cronología y actualidad */
(() => {
  "use strict";

  const language = (document.documentElement.lang || "es").slice(0, 2).toLowerCase();
  const isEnglish = language === "en";

  const animeTitles = [{"id":"akira","es":"AKIRA","en":"AKIRA"},{"id":"totoro","es":"Mi vecino Totoro","en":"My Neighbor Totoro"},{"id":"dragon-ball","es":"Dragon Ball","en":"Dragon Ball"},{"id":"sailor-moon","es":"Sailor Moon","en":"Sailor Moon"},{"id":"princesa-mononoke","es":"La princesa Mononoke","en":"Princess Mononoke"},{"id":"pokemon","es":"Pokémon","en":"Pokémon"},{"id":"one-piece","es":"One Piece","en":"One Piece"},{"id":"chihiro","es":"El viaje de Chihiro","en":"Spirited Away"},{"id":"naruto","es":"Naruto","en":"Naruto"},{"id":"demon-slayer","es":"Demon Slayer: Kimetsu no Yaiba","en":"Demon Slayer: Kimetsu no Yaiba"},{"id":"astro-boy","es":"Astro Boy","en":"Astro Boy"},{"id":"heidi","es":"Heidi","en":"Heidi, Girl of the Alps"},{"id":"mobile-suit-gundam","es":"Mobile Suit Gundam","en":"Mobile Suit Gundam"},{"id":"evangelion","es":"Neon Genesis Evangelion","en":"Neon Genesis Evangelion"},{"id":"detective-conan","es":"Detective Conan","en":"Detective Conan"},{"id":"hunter-x-hunter","es":"Hunter × Hunter","en":"Hunter × Hunter"},{"id":"death-note","es":"Death Note","en":"Death Note"},{"id":"fullmetal-alchemist-brotherhood","es":"Fullmetal Alchemist: Brotherhood","en":"Fullmetal Alchemist: Brotherhood"},{"id":"code-geass","es":"Code Geass","en":"Code Geass"},{"id":"attack-on-titan","es":"Attack on Titan","en":"Attack on Titan"},{"id":"haikyu","es":"Haikyu!!","en":"Haikyu!!"},{"id":"your-name","es":"Your Name","en":"Your Name"},{"id":"my-hero-academia","es":"My Hero Academia","en":"My Hero Academia"},{"id":"jujutsu-kaisen","es":"Jujutsu Kaisen","en":"Jujutsu Kaisen"},{"id":"frieren","es":"Frieren: Más allá del final del viaje","en":"Frieren: Beyond Journey's End"}];

  function initializeWelcomeMessage() {
    const message = document.querySelector("[data-welcome]");
    if (!message) return;
    const hour = new Date().getHours();
    const timeOfDay = hour >= 5 && hour < 12 ? "morning" : hour >= 12 && hour < 19 ? "afternoon" : "evening";
    const greetings = {
      es: {
        morning: "¡Buenos días! Te damos la bienvenida a Nippon / Anime. Explora Japón a través de sus historias animadas.",
        afternoon: "¡Buenas tardes! Te damos la bienvenida a Nippon / Anime. Explora Japón a través de sus historias animadas.",
        evening: "¡Buenas noches! Te damos la bienvenida a Nippon / Anime. Explora Japón a través de sus historias animadas.",
      },
      en: {
        morning: "Good morning! Welcome to Nippon / Anime. Explore Japan through its animated stories.",
        afternoon: "Good afternoon! Welcome to Nippon / Anime. Explore Japan through its animated stories.",
        evening: "Good evening! Welcome to Nippon / Anime. Explore Japan through its animated stories.",
      },
    };
    message.textContent = greetings[isEnglish ? "en" : "es"][timeOfDay];
    message.hidden = false;
  }

  function initializeAnimeDropdown() {
    const cultureLink = document.querySelector('nav.primary-nav a[href$="cultura.html"], nav.primary-nav a[href$="cultura-en.html"]');
    if (!cultureLink || cultureLink.closest(".primary-nav__dropdown")) return;
    const nav = cultureLink.closest(".primary-nav");
    if (!nav) return;
    const dropdown = document.createElement("div");
    dropdown.className = "primary-nav__dropdown";
    const toggle = document.createElement("button");
    toggle.className = "primary-nav__toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-haspopup", "true");
    toggle.setAttribute("aria-label", isEnglish ? "Show anime titles" : "Mostrar títulos de anime");
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "⌄";
    toggle.appendChild(arrow);
    const menu = document.createElement("ul");
    menu.className = "primary-nav__menu";
    menu.id = "anime-title-menu";
    menu.hidden = true;
    menu.setAttribute("aria-label", isEnglish ? "Anime titles" : "Títulos de anime");
    toggle.setAttribute("aria-controls", menu.id);
    const culturePage = cultureLink.getAttribute("href");
    animeTitles.forEach((anime) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.className = "primary-nav__menu-link";
      link.href = `${culturePage}#anime-${anime.id}`;
      link.textContent = anime[isEnglish ? "en" : "es"];
      item.appendChild(link);
      menu.appendChild(item);
    });
    nav.appendChild(dropdown);
    dropdown.append(cultureLink, toggle, menu);
    const setOpen = (open) => {
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      dropdown.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", () => setOpen(menu.hidden));
    dropdown.addEventListener("mouseover", () => setOpen(true));
    dropdown.addEventListener("mouseout", (event) => {
      if (event.relatedTarget instanceof Node && dropdown.contains(event.relatedTarget)) return;
      setOpen(false);
    });
    dropdown.addEventListener("focusin", () => setOpen(true));
    dropdown.addEventListener("focusout", (event) => {
      if (event.relatedTarget instanceof Node && dropdown.contains(event.relatedTarget)) return;
      setOpen(false);
    });
    dropdown.addEventListener("keydown", (event) => {
      const links = Array.from(menu.querySelectorAll("a"));
      if (event.key === "Escape") {
        setOpen(false);
        toggle.focus();
      } else if (event.key === "ArrowDown" && event.target === toggle) {
        event.preventDefault();
        setOpen(true);
        links[0]?.focus();
      } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        const index = links.indexOf(document.activeElement);
        if (index < 0) return;
        event.preventDefault();
        const direction = event.key === "ArrowDown" ? 1 : -1;
        links[(index + direction + links.length) % links.length]?.focus();
      }
    });
    document.addEventListener("pointerdown", (event) => {
      if (!dropdown.contains(event.target)) setOpen(false);
    });
  }

  function initializeAnimeSlider() {
    const cards = Array.from(document.querySelectorAll(".anime-card--with-image"));
    if (cards.length < 2) return;
    const slides = cards.map((card) => {
      const image = card.querySelector(".anime-card__image");
      const title = card.querySelector(".anime-card__title");
      if (!title) return null;
      return {
        src: image?.getAttribute("src") || "",
        alt: image?.alt || (isEnglish ? "Illustration for " : "Ilustración de ") + title.textContent.trim(),
        title: title.textContent.trim(),
        palette: card.dataset.poster || ""
      };
    }).filter(Boolean);
    if (slides.length < 2) return;

    const slider = document.createElement("section");
    slider.className = "anime-slider";
    slider.setAttribute("aria-label", isEnglish ? "Featured anime image carousel" : "Carrusel destacado de anime");
    slider.setAttribute("aria-roledescription", isEnglish ? "carousel" : "carrusel");
    const heading = document.createElement("div");
    heading.className = "anime-slider__heading";
    heading.innerHTML = `<span class="eyebrow">${isEnglish ? "Featured gallery" : "Galería destacada"}</span><h2>${isEnglish ? "Stories in motion" : "Historias en movimiento"}</h2><p>${isEnglish ? "Explore the collection with the controls, dots, or a swipe." : "Explora la colección con los controles, los indicadores o un deslizamiento."}</p>`;
    const figure = document.createElement("figure");
    figure.className = "anime-slider__figure";
    const image = document.createElement("img");
    image.className = "anime-slider__image";
    image.decoding = "async";
    image.fetchPriority = "high";
    const caption = document.createElement("figcaption");
    caption.className = "anime-slider__caption";
    const placeholder = document.createElement("div");
    placeholder.className = "anime-slider__placeholder";
    placeholder.hidden = true;
    placeholder.setAttribute("role", "img");
    figure.append(image, placeholder, caption);
    const progress = document.createElement("div");
    progress.className = "anime-slider__progress";
    progress.setAttribute("role", "progressbar");
    progress.setAttribute("aria-label", isEnglish ? "Time until next slide" : "Tiempo hasta la siguiente imagen");
    progress.setAttribute("aria-valuemin", "0");
    progress.setAttribute("aria-valuemax", "100");
    const progressBar = document.createElement("span");
    progressBar.className = "anime-slider__progress-bar";
    progress.appendChild(progressBar);
    const dots = document.createElement("div");
    dots.className = "anime-slider__dots";
    dots.setAttribute("role", "group");
    dots.setAttribute("aria-label", isEnglish ? "Choose an anime image" : "Elegir imagen de anime");
    const controls = document.createElement("div");
    controls.className = "anime-slider__controls";
    const previous = document.createElement("button");
    previous.type = "button";
    previous.className = "anime-slider__button";
    previous.setAttribute("aria-label", isEnglish ? "Previous image" : "Imagen anterior");
    previous.textContent = "←";
    const counter = document.createElement("span");
    counter.className = "anime-slider__counter";
    counter.setAttribute("aria-hidden", "true");
    const next = document.createElement("button");
    next.type = "button";
    next.className = "anime-slider__button";
    next.setAttribute("aria-label", isEnglish ? "Next image" : "Imagen siguiente");
    next.textContent = "→";
    const autoplay = document.createElement("button");
    autoplay.type = "button";
    autoplay.className = "anime-slider__button anime-slider__button--autoplay";
    const announcement = document.createElement("span");
    announcement.className = "anime-slider__announcement";
    announcement.setAttribute("aria-live", "polite");
    announcement.setAttribute("aria-atomic", "true");
    const dotButtons = slides.map((slide, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "anime-slider__dot";
      dot.setAttribute("aria-label", isEnglish ? `Go to image ${index + 1}: ${slide.title}` : `Ir a la imagen ${index + 1}: ${slide.title}`);
      dot.setAttribute("aria-current", "false");
      dot.addEventListener("click", () => showSlide(index, true));
      dots.appendChild(dot);
      return dot;
    });
    controls.append(previous, counter, next, autoplay);
    slider.append(heading, figure, progress, dots, controls, announcement);
    const intro = document.querySelector(".page-intro");
    if (intro) intro.insertAdjacentElement("afterend", slider);
    else cards[0].closest(".section")?.insertAdjacentElement("afterbegin", slider);

    let activeIndex = 0;
    let autoplayEnabled = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let intervalId = null;
    let pointerStartX = null;
    const duration = 5500;

    function updateAutoplayControl() {
      autoplay.setAttribute("aria-pressed", String(autoplayEnabled));
      autoplay.setAttribute("aria-label", autoplayEnabled ? (isEnglish ? "Pause automatic playback" : "Pausar reproducción automática") : (isEnglish ? "Resume automatic playback" : "Reanudar reproducción automática"));
      autoplay.textContent = autoplayEnabled ? (isEnglish ? "Pause" : "Pausar") : (isEnglish ? "Play" : "Reanudar");
    }
    function resetProgress() {
      progressBar.classList.remove("is-running");
      progressBar.style.setProperty("--slide-duration", `${duration}ms`);
      progress.setAttribute("aria-valuenow", "0");
      if (autoplayEnabled && !document.hidden) requestAnimationFrame(() => progressBar.classList.add("is-running"));
    }
    function showSlide(index, announce = false) {
      activeIndex = (index + slides.length) % slides.length;
      const slide = slides[activeIndex];
      if (slide.src) {
        image.hidden = false;
        placeholder.hidden = true;
        image.src = slide.src;
        image.alt = slide.alt;
      } else {
        image.hidden = true;
        placeholder.hidden = false;
        placeholder.textContent = slide.title;
        placeholder.setAttribute("aria-label", slide.alt);
        const colors = slide.palette.split("|");
        if (colors[0]) placeholder.style.setProperty("--poster-bg", colors[0]);
        if (colors[1]) placeholder.style.setProperty("--poster-accent", colors[1]);
      }
      caption.textContent = slide.title;
      counter.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
      dotButtons.forEach((dot, dotIndex) => {
        dot.setAttribute("aria-current", String(dotIndex === activeIndex));
        dot.classList.toggle("is-active", dotIndex === activeIndex);
      });
      resetProgress();
      if (announce) announcement.textContent = isEnglish ? `Image ${activeIndex + 1} of ${slides.length}: ${slide.title}` : `Imagen ${activeIndex + 1} de ${slides.length}: ${slide.title}`;
    }
    function stopTimer() {
      if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
      progressBar.classList.remove("is-running");
    }
    function startTimer() {
      if (!autoplayEnabled || intervalId !== null || document.hidden) return;
      resetProgress();
      intervalId = window.setInterval(() => showSlide(activeIndex + 1), duration);
    }
    previous.addEventListener("click", () => showSlide(activeIndex - 1, true));
    next.addEventListener("click", () => showSlide(activeIndex + 1, true));
    autoplay.addEventListener("click", () => {
      autoplayEnabled = !autoplayEnabled;
      updateAutoplayControl();
      if (autoplayEnabled) startTimer(); else stopTimer();
    });
    slider.addEventListener("mouseenter", stopTimer);
    slider.addEventListener("mouseleave", startTimer);
    slider.addEventListener("focusin", stopTimer);
    slider.addEventListener("focusout", (event) => {
      if (!(event.relatedTarget instanceof Node && slider.contains(event.relatedTarget))) startTimer();
    });
    slider.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") { event.preventDefault(); showSlide(activeIndex - 1, true); }
      else if (event.key === "ArrowRight") { event.preventDefault(); showSlide(activeIndex + 1, true); }
    });
    slider.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "touch") pointerStartX = event.clientX;
    });
    slider.addEventListener("pointerup", (event) => {
      if (pointerStartX === null) return;
      const distance = event.clientX - pointerStartX;
      pointerStartX = null;
      if (Math.abs(distance) > 55) showSlide(activeIndex + (distance < 0 ? 1 : -1), true);
    });
    slider.addEventListener("pointercancel", () => { pointerStartX = null; });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopTimer(); else startTimer();
    });
    showSlide(0);
    updateAutoplayControl();
    slider.hidden = false;
    startTimer();
  }

  function initializeTimeline() {
    const timeline = document.querySelector("[data-timeline]");
    if (!timeline) return;
    const points = Array.from(timeline.querySelectorAll("[data-timeline-point]"));
    const range = timeline.querySelector("[data-timeline-range]");
    const output = timeline.querySelector("[data-timeline-output]");
    const title = timeline.querySelector("[data-timeline-title]");
    const copy = timeline.querySelector("[data-timeline-copy]");
    const timelineImage = timeline.querySelector("[data-timeline-image]");
    const play = timeline.querySelector("[data-timeline-play]");
    const previous = timeline.querySelector("[data-timeline-prev]");
    const nextButton = timeline.querySelector("[data-timeline-next]");
    const speed = timeline.querySelector("[data-timeline-speed]");
    if (!points.length || !range || !output || !title || !copy) return;
    range.min = "0";
    range.max = String(points.length - 1);
    range.step = "1";
    let timer = null;
    const select = (index) => {
      const safe = Math.max(0, Math.min(points.length - 1, Number(index)));
      const point = points[safe];
      if (previous) previous.disabled = safe === 0;
      if (nextButton) nextButton.disabled = safe === points.length - 1;
      range.value = String(safe);
      output.value = point.dataset.year || "";
      output.textContent = point.dataset.year || "";
      range.setAttribute("aria-valuetext", point.dataset.year || "");
      title.textContent = point.dataset.title || "";
      copy.textContent = point.dataset.copy || "";
      if (timelineImage && point.dataset.image) {
        timelineImage.src = point.dataset.image;
        const milestone = point.dataset.title || (isEnglish ? "animation" : "animación");
        const year = point.dataset.year ? ` (${point.dataset.year})` : "";
        timelineImage.alt = (isEnglish ? "Image related to " : "Imagen relacionada con ") + milestone + year;
      }
      points.forEach((item,i) => {
        item.setAttribute("aria-pressed", String(i === safe));
        item.closest(".timeline-point")?.classList.toggle("is-active", i === safe);
      });
    };
    const label = (running) => {
      if (!play) return;
      play.setAttribute("aria-pressed", String(running));
      play.setAttribute("aria-label", running ? (isEnglish ? "Pause timeline" : "Pausar cronología") : (isEnglish ? "Play timeline" : "Correr cronología"));
      play.innerHTML = running ? '<span aria-hidden="true">Ⅱ</span> ' + (isEnglish ? "Pause timeline" : "Pausar cronología") : '<span aria-hidden="true">▶</span> ' + (isEnglish ? "Play timeline" : "Correr cronología");
    };
    const stop = () => {
      if (timer !== null) { window.clearInterval(timer); timer = null; }
      label(false);
    };
    const start = () => {
      if (!play || timer !== null || document.hidden) return;
      if (Number(range.value) >= points.length - 1) select(0);
      label(true);
      const factor = Math.max(0.5, Number(speed?.value) || 1);
      timer = window.setInterval(() => {
        const next = Number(range.value) + 1;
        if (next >= points.length) { stop(); return; }
        select(next);
        if (next === points.length - 1) stop();
      }, 5200 / factor);
    };
    range.addEventListener("input", () => { stop(); select(range.value); });
    previous?.addEventListener("click", () => { stop(); select(Number(range.value) - 1); });
    nextButton?.addEventListener("click", () => { stop(); select(Number(range.value) + 1); });
    points.forEach((point,i) => point.addEventListener("click", () => { stop(); select(i); }));
    play?.addEventListener("click", () => timer === null ? start() : stop());
    speed?.addEventListener("change", () => { if (timer !== null) { stop(); start(); } });
    document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
    select(range.value);
    label(false);
  }
  function initializeMusicMoodPicker() {
    const lab = document.querySelector("[data-music-lab]");
    if (!lab) return;
    const description = lab.querySelector("[data-music-description]");
    const anime = lab.querySelector("[data-music-anime]");
    const tracks = lab.querySelector("[data-music-tracks]");
    const moodImage = lab.querySelector("[data-music-mood-image]");
    const moodLabel = lab.querySelector("[data-music-mood-label]");
    const buttons = Array.from(lab.querySelectorAll("[data-music-mood]"));
    const links = Array.from(lab.querySelectorAll("[data-music-link]"));
    if (!description || !anime || !tracks || !buttons.length) return;

    const moods = {
      energy: {
        image: "images/musica/energia.jpg",
        imageAlt: isEnglish ? "Colorful anime illustration for energetic music" : "Ilustración colorida de anime para música enérgica",
        label: isEnglish ? "Energy" : "Energía",
        description: isEnglish ? "High-energy openings signal adventure and motion. A song’s pulse sets the story in motion from its first seconds." : "Los openings de ritmo intenso anuncian aventura y movimiento. El pulso de la canción marca la energía del relato desde sus primeros segundos.",
        anime: isEnglish ? "Naruto, Dragon Ball, Haikyu!!, My Hero Academia, and Jujutsu Kaisen." : "Naruto, Dragon Ball, Haikyu!!, My Hero Academia y Jujutsu Kaisen.",
        tracks: isEnglish ? "Blue Bird · Naruto Shippuden; Cha-La Head-Cha-La · Dragon Ball; Kaikai Kitan · Jujutsu Kaisen; The Day · My Hero Academia." : "Blue Bird · Naruto Shippuden; Cha-La Head-Cha-La · Dragon Ball; Kaikai Kitan · Jujutsu Kaisen; The Day · My Hero Academia.",
        playlists: {
          "spotify-opening": "https://open.spotify.com/playlist/4cK49pdFnNEhwmE8JxJbD7",
          "spotify-ending": "https://open.spotify.com/playlist/5U4rIJeM66ncen7kiGJY4b",
          "youtube-opening": "https://www.youtube.com/playlist?list=PLH4R-DFCBx7PGgKG-wvjsEATQgiif0sFO",
          "youtube-ending": "https://www.youtube.com/playlist?list=PLzhhd8Q7j4n0yYf-DW0W2Dl6eZ7UFTOG8"
        },
        linkLabels: isEnglish
          ? { "spotify-opening": "Spotify · anime openings ↗", "spotify-ending": "Spotify · more anime hits ↗", "youtube-opening": "YouTube · anime songs ↗", "youtube-ending": "YouTube · Latin Spanish openings & endings ↗" }
          : { "spotify-opening": "Spotify · openings populares ↗", "spotify-ending": "Spotify · más éxitos anime ↗", "youtube-opening": "YouTube · canciones anime ↗", "youtube-ending": "YouTube · openings y endings en español latino ↗" }
      },
      contemplation: {
        image: "images/musica/contemplacion.jpg",
        imageAlt: isEnglish ? "Anime illustration for a contemplative mood" : "Ilustración de anime para un ambiente contemplativo",
        label: isEnglish ? "Contemplation" : "Contemplación",
        description: isEnglish ? "Gentle themes leave room for landscape, memory, and reflection. Their slower pace lets a scene’s emotion breathe." : "Las melodías serenas dejan espacio al paisaje, la memoria y la reflexión. Su ritmo pausado permite que la emoción de una escena respire.",
        anime: isEnglish ? "Frieren: Beyond Journey’s End, Your Name, Spirited Away, My Neighbor Totoro, and Heidi." : "Frieren: Más allá del final del viaje, Your Name, El viaje de Chihiro, Mi vecino Totoro y Heidi.",
        tracks: isEnglish ? "One Summer’s Day · Spirited Away; Nandemonaiya · Your Name; Merry-Go-Round of Life · Howl’s Moving Castle; Yasashisa ni Tsutsumareta Nara · Kiki’s Delivery Service." : "One Summer’s Day · El viaje de Chihiro; Nandemonaiya · Your Name; Merry-Go-Round of Life · El castillo ambulante; Yasashisa ni Tsutsumareta Nara · Kiki: entregas a domicilio.",
        playlists: {
          "spotify-opening": "https://open.spotify.com/playlist/7gBbiOiTUAmx5r81qDumKS",
          "spotify-ending": "https://open.spotify.com/playlist/1t2SI1EmtA31eNa2IuZGyT",
          "youtube-opening": "https://www.youtube.com/playlist?list=PL7NbXNEV9wqvK941ioWy78rXOAJOFy1aN",
          "youtube-ending": "https://www.youtube.com/playlist?list=PLT3fZvWdbQPhzMQOQAtEXNeTryFWIg7AI"
        },
        linkLabels: isEnglish
          ? { "spotify-opening": "Spotify · anime OST & chill ↗", "spotify-ending": "Spotify · anime piano ↗", "youtube-opening": "YouTube · anime-inspired music ↗", "youtube-ending": "YouTube · emotional anime music ↗" }
          : { "spotify-opening": "Spotify · OST y chill anime ↗", "spotify-ending": "Spotify · piano de anime ↗", "youtube-opening": "YouTube · música estilo anime ↗", "youtube-ending": "YouTube · temas anime emotivos ↗" }
      },
      nostalgia: {
        image: "images/musica/nostalgica.jpg",
        imageAlt: isEnglish ? "Anime illustration for a nostalgic mood" : "Ilustración de anime para un ambiente nostálgico",
        label: isEnglish ? "Nostalgia" : "Nostalgia",
        description: isEnglish ? "Familiar melodies bring back the era, characters, and moments that first made a series memorable." : "Las melodías familiares evocan la época, los personajes y los momentos que hicieron memorable una serie desde el primer encuentro.",
        anime: isEnglish ? "Sailor Moon, Heidi, Pokémon, Dragon Ball, and Detective Conan." : "Sailor Moon, Heidi, Pokémon, Dragon Ball y Detective Conan.",
        tracks: isEnglish ? "Moonlight Densetsu · Sailor Moon; Mezase Pokémon Master · Pokémon; Cha-La Head-Cha-La · Dragon Ball; Sobakasu · Rurouni Kenshin; Get Wild · City Hunter." : "Moonlight Densetsu · Sailor Moon; Mezase Pokémon Master · Pokémon; Cha-La Head-Cha-La · Dragon Ball; Sobakasu · Rurouni Kenshin; Get Wild · City Hunter.",
        playlists: {
          "spotify-opening": "https://open.spotify.com/playlist/0UMaGmZ2LB1NSsSmDwsaui",
          "spotify-ending": "https://open.spotify.com/playlist/01lml58EkZZlLM60vRGFH5",
          "youtube-opening": "https://www.youtube.com/playlist?list=PLVL-D43WtATnOKoucIM2bTLPtwVKvB1yW",
          "youtube-ending": "https://www.youtube.com/playlist?list=PLH4R-DFCBx7PGgKG-wvjsEATQgiif0sFO"
        },
        linkLabels: isEnglish
          ? { "spotify-opening": "Spotify · 90s anime nostalgia ↗", "spotify-ending": "Spotify · classic anime songs ↗", "youtube-opening": "YouTube · childhood anime openings in Latin Spanish ↗", "youtube-ending": "YouTube · anime song classics ↗" }
          : { "spotify-opening": "Spotify · nostalgia anime 90s ↗", "spotify-ending": "Spotify · clásicos de anime ↗", "youtube-opening": "YouTube · openings latinos de la infancia ↗", "youtube-ending": "YouTube · canciones anime clásicas ↗" }
      }
    };

    const applyMood = (moodName) => {
      const mood = moods[moodName];
      if (!mood) return;
      buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.musicMood === moodName)));
      description.textContent = mood.description;
      anime.textContent = mood.anime;
      tracks.textContent = mood.tracks;
      if (moodImage) {
        moodImage.src = mood.image;
        moodImage.alt = mood.imageAlt;
      }
      if (moodLabel) moodLabel.textContent = mood.label;
      links.forEach((link) => {
        const kind = link.dataset.musicLink;
        const target = mood.playlists[kind];
        if (!target) return;
        link.href = target;
        link.textContent = mood.linkLabels[kind];
        link.title = mood.linkLabels[kind].replace(" ↗", "");
        link.setAttribute("aria-label", mood.linkLabels[kind].replace(" ↗", ""));
      });
    };

    buttons.forEach((button) => button.addEventListener("click", () => applyMood(button.dataset.musicMood)));
    const initial = buttons.find((button) => button.getAttribute("aria-pressed") === "true") || buttons[0];
    applyMood(initial.dataset.musicMood);
  }

  function initializeNewsFeed() {
    const page = document.querySelector("[data-news-feed]");
    if (!page) return;
    const list = page.querySelector("[data-news-items]");
    const status = page.querySelector("[data-news-status]");
    const fallback = page.querySelector("[data-news-fallback]");
    const refresh = page.querySelector("[data-news-refresh]");
    const updated = page.querySelector("[data-news-updated]");
    const updatedTime = page.querySelector("[data-news-time]");
    if (!list || !status || !fallback || !refresh || !updated || !updatedTime) return;

    const feedUrl = isEnglish ? "https://www.animenewsnetwork.com/all/rss.xml" : "https://ramenparados.com/feed/";
    const sourceName = isEnglish ? "Anime News Network" : "Ramen Para Dos";
    const cacheKey = `nippon-anime-news-${language}`;
    const cacheDuration = 20 * 60 * 1000;
    const messages = isEnglish
      ? { loading: "Loading headlines…", loaded: "Recent headlines from", error: "The news feed is unavailable. Use the source link below.", refresh: "Refreshing headlines…", empty: "No headlines were returned." }
      : { loading: "Cargando titulares…", loaded: "Titulares recientes de", error: "El feed no está disponible. Puedes usar el enlace a la fuente.", refresh: "Actualizando titulares…", empty: "La fuente no devolvió titulares." };

    function safeLink(value) {
      try {
        const url = new URL(value);
        return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
      } catch { return null; }
    }
    function formatDate(value) {
      const date = new Date(value);
      if (Number.isNaN(date.getTime())) return "";
      return new Intl.DateTimeFormat(isEnglish ? "en" : "es", { year: "numeric", month: "short", day: "numeric" }).format(date);
    }
    function render(items, timestamp = Date.now()) {
      list.replaceChildren();
      const cards = (items || []).filter((item) => item && item.title && safeLink(item.link)).slice(0, 8);
      cards.forEach((item, index) => {
        const article = document.createElement("article");
        article.className = "news-card";
        const meta = document.createElement("span");
        meta.className = "news-card__meta";
        meta.textContent = `${String(index + 1).padStart(2, "0")} · ${sourceName}${item.pubDate ? ` · ${formatDate(item.pubDate)}` : ""}`;
        const heading = document.createElement("h3");
        const link = document.createElement("a");
        link.href = safeLink(item.link);
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = String(item.title).trim();
        heading.appendChild(link);
        const action = document.createElement("span");
        action.className = "news-card__arrow";
        action.setAttribute("aria-hidden", "true");
        action.textContent = "↗";
        article.append(meta, heading, action);
        list.appendChild(article);
      });
      list.setAttribute("aria-busy", "false");
      if (!cards.length) {
        status.textContent = messages.empty;
        fallback.hidden = false;
        updated.hidden = true;
        return;
      }
      status.textContent = `${messages.loaded} ${sourceName}.`;
      fallback.hidden = true;
      updated.hidden = false;
      updatedTime.dateTime = new Date(timestamp).toISOString();
      updatedTime.textContent = new Intl.DateTimeFormat(isEnglish ? "en" : "es", { dateStyle: "medium", timeStyle: "short" }).format(timestamp);
    }
    function readCache() {
      try {
        const cached = JSON.parse(localStorage.getItem(cacheKey) || "null");
        if (cached && Array.isArray(cached.items) && Date.now() - cached.savedAt < cacheDuration) return cached;
      } catch { /* Ignore unavailable or invalid local storage. */ }
      return null;
    }
    async function load(force = false) {
      const cached = !force ? readCache() : null;
      if (cached) { render(cached.items, cached.savedAt); return; }
      list.setAttribute("aria-busy", "true");
      status.textContent = force ? messages.refresh : messages.loading;
      fallback.hidden = true;
      const endpoint = new URL("https://api.rss2json.com/v1/api.json");
      endpoint.searchParams.set("rss_url", feedUrl);
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 12000);
      try {
        const response = await fetch(endpoint, { signal: controller.signal, headers: { Accept: "application/json" } });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        if (data.status !== "ok" || !Array.isArray(data.items)) throw new Error(data.message || "Invalid feed response");
        const record = { items: data.items, savedAt: Date.now() };
        try { localStorage.setItem(cacheKey, JSON.stringify(record)); } catch { /* The feed still works without a cache. */ }
        render(record.items, record.savedAt);
      } catch {
        list.setAttribute("aria-busy", "false");
        status.textContent = messages.error;
        fallback.hidden = false;
        updated.hidden = true;
      } finally {
        window.clearTimeout(timeout);
      }
    }
    refresh.addEventListener("click", () => load(true));
    load();
  }

  initializeWelcomeMessage();
  initializeAnimeDropdown();
  initializeAnimeSlider();
  initializeTimeline();
  initializeMusicMoodPicker();
  initializeNewsFeed();
})();




