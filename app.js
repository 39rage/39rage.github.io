/* ==========================================================================
   39rage - Interactive Application Logic
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const pageViews = document.querySelectorAll(".page-view");
  const navTriggers = document.querySelectorAll("[data-page]");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  const PAGE_TITLES = {
    home: "39rage",
    about: "ABOUT - 39rage",
    works: "WORKS - 39rage",
    request: "REQUEST - 39rage"
  };

  // ------------------------------------------------------------------------
  // 1. ページ切り替え（SPAルーター）
  // ------------------------------------------------------------------------
  function switchPage(pageName, updateHash = true) {
    const targetEl = document.getElementById(`page-${pageName}`);
    if (!targetEl) return;

    pageViews.forEach((view) => view.classList.remove("active"));
    targetEl.classList.add("active");

    document.querySelectorAll(".nav-btn, .mobile-nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.page === pageName);
    });

    document.title = PAGE_TITLES[pageName] || "39rage";

    if (updateHash) {
      history.replaceState(null, "", pageName === "home" ? window.location.pathname : `#${pageName}`);
    }

    closeMobileMenu();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      switchPage(btn.dataset.page);
    });
  });

  const initialHash = window.location.hash.replace("#", "");
  if (["home", "about", "works", "request"].includes(initialHash)) {
    switchPage(initialHash, false);
  } else {
    switchPage("home", false);
  }

  // ------------------------------------------------------------------------
  // 2. スマホ用ハンバーガーメニュー
  // ------------------------------------------------------------------------
  function closeMobileMenu() {
    menuToggle.classList.remove("open");
    mobileMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    mobileMenu.setAttribute("aria-hidden", "true");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.setAttribute("aria-hidden", String(!isOpen));
  });

  // ------------------------------------------------------------------------
  // 3. ABOUT 描画
  // ------------------------------------------------------------------------
  function renderAbout() {
    const container = document.getElementById("about-content");
    const profileRows = ABOUT_DATA.profile
      .map((row) => `<tr><th>${row.label}</th><td>${row.value}</td></tr>`)
      .join("");
    const licenseRows = ABOUT_DATA.licenses
      .map((row) => `<tr><th>${row.date}</th><td>${row.name}</td></tr>`)
      .join("");

    container.innerHTML = `
      <p class="intro-text">${ABOUT_DATA.intro}</p>
      <h2 class="section-title">🪼 プロフィール</h2>
      <table class="profile-table">${profileRows}</table>
      <h2 class="section-title">🪼 取得資格</h2>
      <table class="profile-table">${licenseRows}</table>
    `;
  }

  // ------------------------------------------------------------------------
  // 4. WORKS 描画
  // ------------------------------------------------------------------------
  function renderWorks() {
    const container = document.getElementById("works-content");
    container.innerHTML = WORKS_DATA.map((w) => `
      <h2 class="section-title">${w.sectionTitle}</h2>
      <p class="video-note">${w.note}</p>
      <div class="video-container">
        <iframe src="${w.embedUrl}" title="${w.sectionTitle}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
      </div>
    `).join("");
  }

  // ------------------------------------------------------------------------
  // 5. REQUEST 描画（動画はすっきりモーダル化）
  // ------------------------------------------------------------------------
  function renderRequest() {
    const container = document.getElementById("request-content");

    const tocHTML = REQUEST_DATA.toc
      .map((item) => `<li><button class="toc-link" data-scroll-target="${item.targetId}">${item.label}</button></li>`)
      .join("");

    const servicesHTML = REQUEST_DATA.services.map((srv) => {
      const videoCardHTML = srv.video ? `
        <button class="video-preview-card" data-video-id="${srv.video.youtubeId}" data-video-cat="${srv.video.category}" data-video-title="${srv.video.title}" data-video-note="${srv.video.note}">
          <div class="video-thumb-wrap">
            <img src="https://img.youtube.com/vi/${srv.video.youtubeId}/hqdefault.jpg" alt="${srv.video.title}" loading="lazy" />
            <span class="video-play-badge">▶</span>
          </div>
          <div class="video-preview-meta">
            <span class="video-preview-badge">▶ 参考動画を見る</span>
            <div class="video-preview-title">${srv.video.title}</div>
            <div class="video-preview-sub">${srv.video.note}</div>
          </div>
        </button>
      ` : "";

      const hpListHTML = srv.hpList ? `
        <ul class="hp-list">
          ${srv.hpList.map((hp) => `<li>${hp}</li>`).join("")}
        </ul>
      ` : "";

      const subInfoHTML = srv.subInfo ? `<p class="sub-info">${srv.subInfo}</p>` : "";

      const buttonsHTML = srv.buttons ? `
        <div class="btn-group">
          ${srv.buttons.map((b) => `<a href="${b.url}" class="pill-btn" target="_blank" rel="noopener noreferrer"><span>${b.label}</span></a>`).join("")}
        </div>
      ` : "";

      return `
        <h2 class="section-title" id="${srv.id}">${srv.title}</h2>
        <p class="section-desc">${srv.desc}</p>
        ${hpListHTML}
        ${subInfoHTML}
        ${videoCardHTML}
        ${buttonsHTML}
      `;
    }).join("");

    container.innerHTML = `
      <p class="intro-text">${REQUEST_DATA.intro}</p>
      <div class="toc-box">
        <div class="toc-title">INDEX / できること</div>
        <ul class="toc-list">${tocHTML}</ul>
      </div>
      <p class="intro-text">${REQUEST_DATA.contactNote}</p>
      <div class="btn-group">
        <a href="${REQUEST_DATA.contactUrl}" class="pill-btn" target="_blank" rel="noopener noreferrer"><span>X（旧Twitter）</span></a>
      </div>
      <hr class="section-divider" />
      ${servicesHTML}
    `;

    // 目次クリックで該当セクションへスムーズスクロール
    container.querySelectorAll(".toc-link").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.scrollTarget);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    // 参考動画カードクリックでモーダルを開く
    container.querySelectorAll(".video-preview-card").forEach((card) => {
      card.addEventListener("click", () => {
        openVideoModal({
          id: card.dataset.videoId,
          category: card.dataset.videoCat,
          title: card.dataset.videoTitle,
          note: card.dataset.videoNote
        });
      });
    });
  }

  // ------------------------------------------------------------------------
  // 6. 動画モーダル開閉（閉じたら動画の再生も止まる仕様）
  // ------------------------------------------------------------------------
  const modal = document.getElementById("video-modal");
  const modalBody = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close");

  function openVideoModal(video) {
    modalBody.innerHTML = `
      <span class="modal-tag">${video.category}</span>
      <h3 class="modal-video-title">${video.title}</h3>
      <p class="modal-video-note">${video.note}</p>
      <div class="video-container">
        <iframe src="https://www.youtube.com/embed/${video.id}?autoplay=1" title="${video.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
      </div>
    `;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    modalBody.innerHTML = ""; // 閉じた瞬間に動画音声を停止
    document.body.style.overflow = "";
  }

  modalCloseBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  // 初期レンダリング
  renderAbout();
  renderWorks();
  renderRequest();
});