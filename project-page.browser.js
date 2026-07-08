(function () {
  const site = window.PersonalSite;
  if (!site) return;

  function renderImageSlots(project) {
    const slots = project.imageSlots || [];
    const slides = slots.map((slot, index) => ({
      label: slot,
      image: project.images?.[index],
    }));

    if (slides.length <= 1) {
      const slide = slides[0];
      const image = slide?.image;

      return `
        <figure class="image-carousel image-carousel--single image-slot image-slot--single">
          <div class="image-carousel__frame image-slot__box">
            ${
              image
                ? `<img class="image-carousel__image image-slot__image" src="${image.src}" alt="${image.alt}">`
                : `<span class="image-carousel__placeholder">IMAGE SLOT 01</span>`
            }
          </div>
          <figcaption>${image?.caption ?? slide?.label ?? "项目图片"}</figcaption>
        </figure>
      `;
    }

    const slideMarkup = slides
      .map((slot, index) => {
        const image = slot.image;

        return `
          <figure class="image-carousel__slide image-slot" data-carousel-slide>
            <div class="image-carousel__frame image-slot__box">
              ${
                image
                  ? `<img class="image-carousel__image image-slot__image" src="${image.src}" alt="${image.alt}">`
                  : `<span class="image-carousel__placeholder">IMAGE SLOT ${String(index + 1).padStart(2, "0")}</span>`
              }
            </div>
            <figcaption>${image?.caption ?? slot.label}</figcaption>
          </figure>
        `;
      })
      .join("");

    return `
      <section class="image-carousel" data-carousel aria-roledescription="carousel">
        <button class="image-carousel__nav image-carousel__nav--prev" type="button" data-carousel-prev aria-label="上一张图片">
          <span aria-hidden="true">‹</span>
        </button>
        <div class="image-carousel__viewport">
          <div class="image-carousel__track" data-carousel-track>
            ${slideMarkup}
          </div>
        </div>
        <button class="image-carousel__nav image-carousel__nav--next" type="button" data-carousel-next aria-label="下一张图片">
          <span aria-hidden="true">›</span>
        </button>
        <div class="image-carousel__status" data-carousel-status aria-live="polite">1 / ${slides.length}</div>
      </section>
    `;
  }

  function bindImageCarousels() {
    document.querySelectorAll("[data-carousel]").forEach((carousel) => {
      const track = carousel.querySelector("[data-carousel-track]");
      const slides = Array.from(carousel.querySelectorAll("[data-carousel-slide]"));
      const previousButton = carousel.querySelector("[data-carousel-prev]");
      const nextButton = carousel.querySelector("[data-carousel-next]");
      const status = carousel.querySelector("[data-carousel-status]");

      if (!track || slides.length <= 1 || !previousButton || !nextButton) return;

      const autoplayDelay = 2500;
      let activeIndex = 0;
      let autoplayTimer;

      const updateCarousel = () => {
        track.style.transform = `translateX(-${activeIndex * 100}%)`;
        slides.forEach((slide, index) => {
          slide.toggleAttribute("aria-hidden", index !== activeIndex);
        });
        if (status) status.textContent = `${activeIndex + 1} / ${slides.length}`;
      };

      const showPreviousSlide = () => {
        activeIndex = (activeIndex - 1 + slides.length) % slides.length;
        updateCarousel();
      };

      const showNextSlide = () => {
        activeIndex = (activeIndex + 1) % slides.length;
        updateCarousel();
      };

      const stopAutoplay = () => {
        window.clearInterval(autoplayTimer);
      };

      const startAutoplay = () => {
        stopAutoplay();
        autoplayTimer = window.setInterval(showNextSlide, autoplayDelay);
      };

      previousButton.addEventListener("click", () => {
        showPreviousSlide();
        startAutoplay();
      });

      nextButton.addEventListener("click", () => {
        showNextSlide();
        startAutoplay();
      });

      carousel.addEventListener("mouseenter", stopAutoplay);
      carousel.addEventListener("mouseleave", startAutoplay);
      carousel.addEventListener("focusin", stopAutoplay);
      carousel.addEventListener("focusout", startAutoplay);

      updateCarousel();
      startAutoplay();
    });
  }

  function initDetailReveal() {
    const detailGrid = document.querySelector(".detail-grid");
    const detailItems = Array.from(detailGrid?.querySelectorAll("article") ?? []);

    if (!detailGrid || detailItems.length === 0) return;

    document.body.classList.add("is-reveal-ready");

    const revealDetails = () => {
      detailGrid.classList.add("is-visible");
    };

    if (!("IntersectionObserver" in window)) {
      revealDetails();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        revealDetails();
        observer.disconnect();
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.18,
      },
    );

    observer.observe(detailGrid);
  }

  function renderProjectNav(currentProject) {
    return site.projects
      .map(
        (project) => `
          <a class="${project.id === currentProject.id ? "is-active" : ""}" href="./${project.slug}.html">
            ${project.title}
          </a>
        `,
      )
      .join("");
  }

  function initProjectPage() {
    const slug = document.body.dataset.project || "";
    const project = site.getProjectDetail(slug);

    document.title = `${project.title} / 龚玟泽`;
    document.documentElement.style.setProperty("--signal-color", project.stack.length > 4 ? "#4dd8b7" : "#ffce54");

    const bindings = {
      "[data-project-title]": project.title,
      "[data-project-meta]": `${project.year} / ${project.type} / ${project.metric}`,
      "[data-project-summary]": project.summary,
      "[data-project-problem]": project.problem,
      "[data-project-role]": project.role,
      "[data-project-process]": project.process,
      "[data-project-impact]": project.impact,
    };

    for (const [selector, value] of Object.entries(bindings)) {
      const element = document.querySelector(selector);
      if (element) element.textContent = value;
    }

    const stack = document.querySelector("[data-project-stack]");
    const imageSlots = document.querySelector("[data-image-slots]");
    const projectNav = document.querySelector("[data-project-nav]");

    if (stack) stack.innerHTML = project.stack.map((item) => `<span>${item}</span>`).join("");
    if (imageSlots) {
      imageSlots.innerHTML = renderImageSlots(project);
      bindImageCarousels();
    }
    if (projectNav) projectNav.innerHTML = renderProjectNav(project);

    initDetailReveal();
  }

  initProjectPage();
})();
