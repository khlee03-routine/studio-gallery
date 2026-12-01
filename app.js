const PHOTOS = [
  {
    id: 1,
    frame: "#001",
    title: "Ivory Linen Portrait",
    titleKo: "아이보리 린넨 스튜디오 포트레이트",
    set: "Studio Portrait",
    aspect: "3:4",
    width: 900,
    height: 1200,
    src: "./assets/photos/photo-01.svg",
    exif: "Leica SL2-S · 85mm f/1.8 · 1/250s · ISO 160",
    lensShort: "85mm f/1.8",
    retouched: true,
    tags: ["인물", "스튜디오", "보정완료", "아이보리"],
    note: "창가 자연광을 모사한 소프트 키라이트 컷 — 피부 톤 및 배경 먼지 1차 정리 완료",
  },
  {
    id: 2,
    frame: "#002",
    title: "Sheer Curtain Afternoon",
    titleKo: "오후 자연광 커플 캔디드",
    set: "Natural Light",
    aspect: "4:3",
    width: 1200,
    height: 900,
    src: "./assets/photos/photo-02.svg",
    exif: "Canon EOS R5 · 50mm f/1.2 · 1/400s · ISO 200",
    lensShort: "50mm f/1.2",
    retouched: true,
    tags: ["자연광", "커플", "캔디드", "따뜻한톤", "보정완료"],
    note: "쉬폰 커튼 투과광의 하이라이트 계조를 살린 베스트 캔디드 프레임",
  },
  {
    id: 3,
    frame: "#003",
    title: "Rembrandt Study",
    titleKo: "모노크롬 렘브란트 조명 포트레이트",
    set: "Monochrome",
    aspect: "3:4",
    width: 900,
    height: 1200,
    src: "./assets/photos/photo-03.svg",
    exif: "Leica M11 Monochrom · 50mm f/2 · 1/200s · ISO 400",
    lensShort: "50mm f/2",
    retouched: false,
    tags: ["흑백", "모노크롬", "인물", "조명"],
    note: "클래식 렘브란트 삼각광과 실버 젤라틴 톤을 적용한 흑백 컷",
  },
  {
    id: 4,
    frame: "#004",
    title: "Cosmos Still Life",
    titleKo: "화이트 코스모스 디테일 컷",
    set: "Natural Light",
    aspect: "1:1",
    width: 1000,
    height: 1000,
    src: "./assets/photos/photo-04.svg",
    exif: "Canon EOS R5 · 85mm f/1.4 · 1/320s · ISO 125",
    lensShort: "85mm f/1.4",
    retouched: true,
    tags: ["디테일", "꽃", "정방형", "보정완료"],
    note: "부케와 드레스 질감의 얕은 심도를 강조한 스토리텔링 인서트 컷",
  },
  {
    id: 5,
    frame: "#005",
    title: "Arched Window Architecture",
    titleKo: "아치형 창과 기하학적 빛",
    set: "Natural Light",
    aspect: "16:10",
    width: 1280,
    height: 800,
    src: "./assets/photos/photo-05.svg",
    exif: "Sony A7RV · 35mm f/1.4 · 1/500s · ISO 100",
    lensShort: "35mm f/1.4",
    retouched: false,
    tags: ["공간", "와이드", "자연광", "실루엣"],
    note: "스튜디오 아치형 창문을 통과한 오후 그림자와 실루엣 와이드 샷",
  },
  {
    id: 6,
    frame: "#006",
    title: "Silver Hoop Close-Up",
    titleKo: "흑백 클로즈업 스마일",
    set: "Monochrome",
    aspect: "2:3",
    width: 800,
    height: 1200,
    src: "./assets/photos/photo-06.svg",
    exif: "Leica M11 Monochrom · 75mm f/1.5 · 1/250s · ISO 320",
    lensShort: "75mm f/1.5",
    retouched: false,
    tags: ["흑백", "클로즈업", "인물", "미소"],
    note: "자연스러운 움직임과 림 라이트가 돋보이는 세로형 흑백 인물 컷",
  },
  {
    id: 7,
    frame: "#007",
    title: "Wool Coat Editorial",
    titleKo: "카멜 · 차콜 코트 커플 에디토리얼",
    set: "Studio Portrait",
    aspect: "3:4",
    width: 900,
    height: 1200,
    src: "./assets/photos/photo-07.svg",
    exif: "Leica SL2-S · 50mm f/1.4 · 1/200s · ISO 160",
    lensShort: "50mm f/1.4",
    retouched: false,
    tags: ["커플", "스튜디오", "에디토리얼", "가을"],
    note: "차분한 무채색 스튜디오 벽면 앞에서 촬영한 풀 룩 에디토리얼 컷",
  },
  {
    id: 8,
    frame: "#008",
    title: "Satin Veil Motion",
    titleKo: "새틴 드레스 & 베일 모션",
    set: "Monochrome",
    aspect: "4:3",
    width: 1200,
    height: 900,
    src: "./assets/photos/photo-08.svg",
    exif: "Canon EOS R5 · 35mm f/1.8 · 1/125s · ISO 250",
    lensShort: "35mm f/1.8",
    retouched: false,
    tags: ["모션", "흑백", "디테일", "감성"],
    note: "느린 셔터 스피드로 천의 흐름을 담아낸 감성 마무리 프레임",
  },
];

const SET_DEFINITIONS = [
  { id: "ALL", label: "All" },
  { id: "Studio Portrait", label: "Studio Portrait" },
  { id: "Natural Light", label: "Natural Light" },
  { id: "Monochrome", label: "Monochrome" },
  { id: "Retouched", label: "Retouched Picks" },
];

const PRESET_RETOUCH_TAGS = ["피부 톤 자연스럽게", "배경 정리", "체형 라인 정돈", "흑백 추가본"];

const state = {
  activeSet: "ALL",
  searchQuery: "",
  onlySelected: false,
  viewMode: "masonry",
  selectedIds: new Set([1, 2]),
  retouchNotes: {
    1: "액자 인화 예정 — 전체 톤 유지 부탁드립니다.",
    2: "모바일 배경화면용 크롭 가능할까요?",
  },
  lightboxPhotoId: null,
  isZoomed: false,
  downloadScope: "all",
  submissionSent: false,
};

const els = {
  setTabs: document.getElementById("setTabs"),
  searchInput: document.getElementById("searchInput"),
  onlySelectedToggle: document.getElementById("onlySelectedToggle"),
  viewButtons: document.querySelectorAll(".view-btn"),
  galleryCanvas: document.getElementById("galleryCanvas"),
  emptyState: document.getElementById("emptyState"),
  resetFilterBtn: document.getElementById("resetFilterBtn"),
  visibleCountText: document.getElementById("visibleCountText"),
  totalPhotoMeta: document.getElementById("totalPhotoMeta"),
  topbarSelectCount: document.getElementById("topbarSelectCount"),

  // Selection Dock
  selectionDock: document.getElementById("selectionDock"),
  dockThumbs: document.getElementById("dockThumbs"),
  dockCountText: document.getElementById("dockCountText"),
  clearSelectionBtn: document.getElementById("clearSelectionBtn"),
  dockDownloadBtn: document.getElementById("dockDownloadBtn"),
  dockSubmitBtn: document.getElementById("dockSubmitBtn"),

  // Lightbox
  lightbox: document.getElementById("lightbox"),
  lightboxFrame: document.getElementById("lightboxFrame"),
  lightboxSet: document.getElementById("lightboxSet"),
  lightboxImg: document.getElementById("lightboxImg"),
  lightboxImageWrap: document.getElementById("lightboxImageWrap"),
  lightboxTitle: document.getElementById("lightboxTitle"),
  lightboxDesc: document.getElementById("lightboxDesc"),
  lightboxExif: document.getElementById("lightboxExif"),
  lightboxZoomBtn: document.getElementById("lightboxZoomBtn"),
  lightboxSelectBtn: document.getElementById("lightboxSelectBtn"),
  lightboxDownloadBtn: document.getElementById("lightboxDownloadBtn"),
  lightboxCloseBtn: document.getElementById("lightboxCloseBtn"),
  lightboxPrevBtn: document.getElementById("lightboxPrevBtn"),
  lightboxNextBtn: document.getElementById("lightboxNextBtn"),

  // Drawer
  openSelectionBtn: document.getElementById("openSelectionBtn"),
  selectionDrawerBackdrop: document.getElementById("selectionDrawerBackdrop"),
  closeDrawerBtn: document.getElementById("closeDrawerBtn"),
  drawerCount: document.getElementById("drawerCount"),
  drawerBody: document.getElementById("drawerBody"),
  copySelectionBtn: document.getElementById("copySelectionBtn"),
  confirmSelectionBtn: document.getElementById("confirmSelectionBtn"),
  submissionReceipt: document.getElementById("submissionReceipt"),
  submissionSummaryText: document.getElementById("submissionSummaryText"),

  // Download Modal
  downloadAllBtn: document.getElementById("downloadAllBtn"),
  downloadModalBackdrop: document.getElementById("downloadModalBackdrop"),
  closeDownloadModalBtn: document.getElementById("closeDownloadModalBtn"),
  cancelDownloadBtn: document.getElementById("cancelDownloadBtn"),
  startDownloadBtn: document.getElementById("startDownloadBtn"),
  downloadScopeText: document.getElementById("downloadScopeText"),
  downloadProgress: document.getElementById("downloadProgress"),
  downloadProgressFill: document.getElementById("downloadProgressFill"),
  downloadProgressText: document.getElementById("downloadProgressText"),

  // Guide Modal & PIN Gate
  openGuideBtn: document.getElementById("openGuideBtn"),
  guideModalBackdrop: document.getElementById("guideModalBackdrop"),
  closeGuideModalBtn: document.getElementById("closeGuideModalBtn"),
  confirmGuideBtn: document.getElementById("confirmGuideBtn"),
  openPinBtn: document.getElementById("openPinBtn"),
  pinGate: document.getElementById("pinGate"),
  pinForm: document.getElementById("pinForm"),
  pinInput: document.getElementById("pinInput"),
  pinError: document.getElementById("pinError"),

  toast: document.getElementById("toast"),
};

let toastTimer = null;

function showToast(message) {
  els.toast.textContent = message;
  els.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.hidden = true;
  }, 2600);
}

function getFilteredPhotos() {
  const q = state.searchQuery.trim().toLowerCase();
  return PHOTOS.filter((photo) => {
    if (state.activeSet === "Retouched" && !photo.retouched) return false;
    if (state.activeSet !== "ALL" && state.activeSet !== "Retouched" && photo.set !== state.activeSet) {
      return false;
    }
    if (state.onlySelected && !state.selectedIds.has(photo.id)) return false;

    if (!q) return true;
    const haystack = [
      photo.frame,
      photo.title,
      photo.titleKo,
      photo.set,
      photo.lensShort,
      ...photo.tags,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

function getSetCount(setId) {
  if (setId === "ALL") return PHOTOS.length;
  if (setId === "Retouched") return PHOTOS.filter((p) => p.retouched).length;
  return PHOTOS.filter((p) => p.set === setId).length;
}

function renderSetTabs() {
  els.setTabs.innerHTML = SET_DEFINITIONS.map((setDef) => {
    const isActive = state.activeSet === setDef.id;
    const count = getSetCount(setDef.id);
    return `
      <button
        type="button"
        class="set-tab ${isActive ? "is-active" : ""}"
        data-set="${setDef.id}"
      >
        <span>${setDef.label}</span>
        <span class="set-tab__count">${count}</span>
      </button>
    `;
  }).join("");
}

function createPhotoCardElement(photo, { showContactSpecs = false, editorialNote = false } = {}) {
  const isSelected = state.selectedIds.has(photo.id);
  const article = document.createElement("article");
  article.className = `photo-card ${isSelected ? "is-selected" : ""}`;
  article.dataset.photoId = String(photo.id);

  article.innerHTML = `
    <div class="photo-card__media" tabindex="0" role="button" aria-label="${photo.frame} ${photo.titleKo} 크게 보기">
      <img
        src="${photo.src}"
        alt="${photo.titleKo}"
        width="${photo.width}"
        height="${photo.height}"
        loading="lazy"
      />
      <div class="photo-card__overlay">
        <div class="photo-card__quick-actions">
          <button
            type="button"
            class="card-action-btn ${isSelected ? "is-selected" : ""}"
            data-action="toggle-select"
            data-photo-id="${photo.id}"
            aria-label="${photo.frame} 보정 셀렉 ${isSelected ? "해제" : "추가"}"
            title="보정 셀렉 (♡)"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
          <button
            type="button"
            class="card-action-btn"
            data-action="single-download"
            data-photo-id="${photo.id}"
            aria-label="${photo.frame} 개별 다운로드"
            title="개별 다운로드"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          </button>
        </div>
        <div class="photo-card__hover-caption">
          <span class="photo-card__hover-title">${photo.titleKo}</span>
          <span class="photo-card__hover-lens">${photo.lensShort}</span>
        </div>
      </div>
    </div>

    <div class="photo-card__footer">
      <div class="photo-card__index">
        <span>${photo.frame}</span>
        <span>·</span>
        <span>${photo.aspect}</span>
        ${photo.retouched ? `<span>·</span><span>RETOUCHED</span>` : ""}
      </div>
      ${
        isSelected
          ? `<span class="photo-card__selected-pill">♥ PICK</span>`
          : `<span class="photo-card__set">${photo.set}</span>`
      }
    </div>
    ${
      showContactSpecs
        ? `<div class="photo-card__contact-specs">${photo.exif}</div>`
        : ""
    }
    ${
      editorialNote
        ? `<div class="editorial-caption-note"><span>${photo.note}</span><span class="mono">${photo.lensShort}</span></div>`
        : ""
    }
  `;

  return article;
}

function getMasonryColumnCount() {
  if (window.innerWidth <= 768) return 2;
  return 3;
}

function renderGallery() {
  const filtered = getFilteredPhotos();
  els.galleryCanvas.innerHTML = "";
  els.galleryCanvas.dataset.view = state.viewMode;

  if (filtered.length === 0) {
    els.emptyState.hidden = false;
    els.visibleCountText.textContent = "0장의 사진";
    return;
  }

  els.emptyState.hidden = true;
  const setLabel =
    SET_DEFINITIONS.find((s) => s.id === state.activeSet)?.label || "All";
  els.visibleCountText.textContent = `${setLabel} · ${filtered.length}장의 사진`;

  if (state.viewMode === "masonry") {
    const colCount = getMasonryColumnCount();
    const grid = document.createElement("div");
    grid.className = "masonry-grid";

    const cols = Array.from({ length: colCount }, () => {
      const col = document.createElement("div");
      col.className = "masonry-col";
      return col;
    });
    const colHeights = new Array(colCount).fill(0);

    filtered.forEach((photo) => {
      let shortestIdx = 0;
      for (let i = 1; i < colCount; i += 1) {
        if (colHeights[i] < colHeights[shortestIdx]) {
          shortestIdx = i;
        }
      }
      cols[shortestIdx].appendChild(createPhotoCardElement(photo));
      // Normalized aspect ratio height + footer offset for balanced masonry
      colHeights[shortestIdx] += photo.height / photo.width + 0.14;
    });

    cols.forEach((col) => grid.appendChild(col));
    els.galleryCanvas.appendChild(grid);
    return;
  }

  if (state.viewMode === "editorial") {
    const grid = document.createElement("div");
    grid.className = "editorial-grid";
    const slotClasses = [
      "editorial-slot--feature",
      "editorial-slot--aside",
      "editorial-slot--center",
      "editorial-slot--left-small",
      "editorial-slot--right-wide",
    ];

    filtered.forEach((photo, idx) => {
      const slotClass = slotClasses[idx % slotClasses.length];
      const showEditorialNote = idx % 2 === 0;
      const card = createPhotoCardElement(photo, { editorialNote: showEditorialNote });
      card.classList.add(slotClass);
      grid.appendChild(card);
    });

    els.galleryCanvas.appendChild(grid);
    return;
  }

  // Contact Sheet mode
  const grid = document.createElement("div");
  grid.className = "contact-grid";
  filtered.forEach((photo) => {
    grid.appendChild(createPhotoCardElement(photo, { showContactSpecs: true }));
  });
  els.galleryCanvas.appendChild(grid);
}

function renderSelectionState() {
  const selectedPhotos = PHOTOS.filter((p) => state.selectedIds.has(p.id));
  const count = selectedPhotos.length;

  els.topbarSelectCount.textContent = String(count);
  els.topbarSelectCount.classList.toggle("has-items", count > 0);
  els.drawerCount.textContent = String(count);

  if (count === 0) {
    els.selectionDock.hidden = true;
  } else {
    els.selectionDock.hidden = false;
    els.dockCountText.textContent = `${count}장 선택됨`;

    const maxThumbs = 4;
    const thumbsHtml = selectedPhotos
      .slice(0, maxThumbs)
      .map(
        (p) =>
          `<img class="dock-thumb" src="${p.src}" alt="${p.frame}" title="${p.frame} ${p.titleKo}" />`
      )
      .join("");
    const extraCount = count > maxThumbs ? `<span class="dock-thumb-more">+${count - maxThumbs}</span>` : "";
    els.dockThumbs.innerHTML = thumbsHtml + extraCount;
  }

  renderDrawerBody();
}

function renderDrawerBody() {
  const selectedPhotos = PHOTOS.filter((p) => state.selectedIds.has(p.id));

  if (selectedPhotos.length === 0) {
    els.drawerBody.innerHTML = `
      <div class="drawer-empty">
        <p>아직 선택된 사진이 없습니다.</p>
        <p>각 사진의 <strong>♡ 버튼</strong>을 눌러 보정이나 인화를 원하는 컷을 담아보세요.</p>
      </div>
    `;
    return;
  }

  els.drawerBody.innerHTML = selectedPhotos
    .map((photo) => {
      const noteValue = state.retouchNotes[photo.id] || "";
      const tagButtons = PRESET_RETOUCH_TAGS.map(
        (tag) => `<button type="button" class="note-chip" data-photo-id="${photo.id}" data-tag="${tag}">+ ${tag}</button>`
      ).join("");

      return `
        <div class="drawer-item" data-photo-id="${photo.id}">
          <div class="drawer-item__top">
            <img class="drawer-item__thumb" src="${photo.src}" alt="${photo.titleKo}" />
            <div class="drawer-item__meta">
              <strong>${photo.titleKo}</strong>
              <span>${photo.frame} · ${photo.set} · ${photo.aspect}</span>
            </div>
            <button type="button" class="drawer-item__remove" data-remove-id="${photo.id}">제외</button>
          </div>
          <div class="drawer-item__tags">${tagButtons}</div>
          <input
            type="text"
            class="drawer-item__input"
            data-note-id="${photo.id}"
            value="${noteValue.replace(/"/g, "&quot;")}"
            placeholder="보정 요청 사항을 입력하세요 (예: 피부 톤 자연스럽게)"
          />
        </div>
      `;
    })
    .join("");
}

function toggleSelectPhoto(photoId) {
  if (state.selectedIds.has(photoId)) {
    state.selectedIds.delete(photoId);
    showToast("보정 셀렉에서 제외했습니다.");
  } else {
    state.selectedIds.add(photoId);
    showToast("보정 셀렉 목록에 추가했습니다.");
  }
  state.submissionSent = false;
  els.submissionReceipt.hidden = true;
  renderGallery();
  renderSelectionState();
  if (state.lightboxPhotoId === photoId) {
    updateLightboxSelectionButton();
  }
}

function triggerSingleDownload(photo) {
  const link = document.createElement("a");
  link.href = photo.src;
  link.download = `ATELIER-MORN-${photo.frame.replace("#", "")}-${photo.title.toLowerCase().replace(/\s+/g, "-")}.svg`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast(`${photo.frame} 파일 다운로드를 시작했습니다.`);
}

/* ==========================================================================
   Lightbox Logic
   ========================================================================== */
function openLightbox(photoId) {
  const photo = PHOTOS.find((p) => p.id === photoId);
  if (!photo) return;
  state.lightboxPhotoId = photoId;
  state.isZoomed = false;
  updateLightboxView(photo);
  els.lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  els.lightbox.hidden = true;
  state.lightboxPhotoId = null;
  state.isZoomed = false;
  els.lightboxImageWrap.classList.remove("is-zoomed");
  document.body.style.overflow = "";
}

function updateLightboxView(photo) {
  els.lightboxFrame.textContent = `${photo.frame} / 00${PHOTOS.length}`;
  els.lightboxSet.textContent = photo.set;
  els.lightboxImg.src = photo.src;
  els.lightboxImg.alt = photo.titleKo;
  els.lightboxTitle.textContent = `${photo.titleKo} (${photo.title})`;
  els.lightboxDesc.textContent = photo.note;
  els.lightboxExif.textContent = photo.exif;
  els.lightboxImageWrap.classList.toggle("is-zoomed", state.isZoomed);
  updateLightboxSelectionButton();
}

function updateLightboxSelectionButton() {
  const isSelected = state.selectedIds.has(state.lightboxPhotoId);
  els.lightboxSelectBtn.classList.toggle("is-active", isSelected);
}

function navigateLightbox(direction) {
  const visible = getFilteredPhotos();
  const pool = visible.length > 0 ? visible : PHOTOS;
  const idx = pool.findIndex((p) => p.id === state.lightboxPhotoId);
  const nextIdx = (idx + direction + pool.length) % pool.length;
  state.isZoomed = false;
  state.lightboxPhotoId = pool[nextIdx].id;
  updateLightboxView(pool[nextIdx]);
}

/* ==========================================================================
   Modals & Drawer Logic
   ========================================================================== */
function openDrawer() {
  els.selectionDrawerBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeDrawer() {
  els.selectionDrawerBackdrop.hidden = true;
  document.body.style.overflow = "";
}

function openDownloadModal(scope) {
  state.downloadScope = scope;
  const count = scope === "selected" ? state.selectedIds.size : PHOTOS.length;
  els.downloadScopeText.textContent =
    scope === "selected"
      ? `대상: 선택한 ${count}장의 사진`
      : `대상: 전체 ${count}장의 사진`;
  els.downloadProgress.hidden = true;
  els.downloadProgressFill.style.width = "0%";
  els.startDownloadBtn.disabled = false;
  els.downloadModalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeDownloadModal() {
  els.downloadModalBackdrop.hidden = true;
  document.body.style.overflow = "";
}

function startDownloadSimulation() {
  const selectedResolution =
    document.querySelector('input[name="resolution"]:checked')?.value || "original";
  const resLabel = selectedResolution === "original" ? "원본 고해상도" : "웹 최적화";
  const targets =
    state.downloadScope === "selected"
      ? PHOTOS.filter((p) => state.selectedIds.has(p.id))
      : PHOTOS;

  if (targets.length === 0) {
    showToast("다운로드할 사진이 선택되지 않았습니다.");
    return;
  }

  els.startDownloadBtn.disabled = true;
  els.downloadProgress.hidden = false;
  let progress = 0;

  const interval = setInterval(() => {
    progress += 20;
    els.downloadProgressFill.style.width = `${progress}%`;
    els.downloadProgressText.textContent = `${resLabel} 패키징 중... ${progress}%`;

    if (progress >= 100) {
      clearInterval(interval);
      els.downloadProgressText.textContent = `✓ ${targets.length}장 (${resLabel}) 아카이브 준비 완료`;
      triggerSingleDownload(targets[0]);
      setTimeout(() => {
        closeDownloadModal();
        showToast(`${targets.length}장 ${resLabel} 패키지 다운로드가 완료되었습니다.`);
      }, 650);
    }
  }, 150);
}

/* ==========================================================================
   Event Wiring
   ========================================================================== */
function bindEvents() {
  els.setTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".set-tab");
    if (!btn) return;
    state.activeSet = btn.dataset.set;
    renderSetTabs();
    renderGallery();
  });

  els.searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderGallery();
  });

  els.onlySelectedToggle.addEventListener("click", () => {
    state.onlySelected = !state.onlySelected;
    els.onlySelectedToggle.setAttribute("aria-pressed", String(state.onlySelected));
    renderGallery();
  });

  els.viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.viewMode = btn.dataset.view;
      els.viewButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderGallery();
    });
  });

  els.resetFilterBtn.addEventListener("click", () => {
    state.activeSet = "ALL";
    state.searchQuery = "";
    state.onlySelected = false;
    els.searchInput.value = "";
    els.onlySelectedToggle.setAttribute("aria-pressed", "false");
    renderSetTabs();
    renderGallery();
  });

  // Hero Collage click -> Lightbox
  document.querySelectorAll(".collage-card").forEach((card) => {
    card.addEventListener("click", () => {
      openLightbox(Number(card.dataset.photoId));
    });
  });

  // Gallery Canvas delegation
  els.galleryCanvas.addEventListener("click", (e) => {
    const actionBtn = e.target.closest("[data-action]");
    if (actionBtn) {
      e.stopPropagation();
      const photoId = Number(actionBtn.dataset.photoId);
      if (actionBtn.dataset.action === "toggle-select") {
        toggleSelectPhoto(photoId);
      } else if (actionBtn.dataset.action === "single-download") {
        const photo = PHOTOS.find((p) => p.id === photoId);
        if (photo) triggerSingleDownload(photo);
      }
      return;
    }

    const mediaEl = e.target.closest(".photo-card__media");
    if (mediaEl) {
      const card = mediaEl.closest(".photo-card");
      openLightbox(Number(card.dataset.photoId));
    }
  });

  // Lightbox controls
  els.lightboxCloseBtn.addEventListener("click", closeLightbox);
  els.lightboxPrevBtn.addEventListener("click", () => navigateLightbox(-1));
  els.lightboxNextBtn.addEventListener("click", () => navigateLightbox(1));
  els.lightboxSelectBtn.addEventListener("click", () => {
    if (state.lightboxPhotoId != null) toggleSelectPhoto(state.lightboxPhotoId);
  });
  els.lightboxDownloadBtn.addEventListener("click", () => {
    const photo = PHOTOS.find((p) => p.id === state.lightboxPhotoId);
    if (photo) triggerSingleDownload(photo);
  });
  els.lightboxZoomBtn.addEventListener("click", () => {
    state.isZoomed = !state.isZoomed;
    els.lightboxImageWrap.classList.toggle("is-zoomed", state.isZoomed);
  });
  els.lightboxImageWrap.addEventListener("click", () => {
    state.isZoomed = !state.isZoomed;
    els.lightboxImageWrap.classList.toggle("is-zoomed", state.isZoomed);
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (!els.lightbox.hidden) {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") navigateLightbox(-1);
      else if (e.key === "ArrowRight") navigateLightbox(1);
      else if (e.key.toLowerCase() === "f" && state.lightboxPhotoId != null) {
        toggleSelectPhoto(state.lightboxPhotoId);
      } else if (e.key.toLowerCase() === "z") {
        state.isZoomed = !state.isZoomed;
        els.lightboxImageWrap.classList.toggle("is-zoomed", state.isZoomed);
      }
      return;
    }

    if (e.key === "Escape") {
      if (!els.selectionDrawerBackdrop.hidden) closeDrawer();
      if (!els.downloadModalBackdrop.hidden) closeDownloadModal();
      if (!els.guideModalBackdrop.hidden) els.guideModalBackdrop.hidden = true;
    }
  });

  // Selection Dock & Drawer
  els.openSelectionBtn.addEventListener("click", openDrawer);
  els.dockSubmitBtn.addEventListener("click", openDrawer);
  els.closeDrawerBtn.addEventListener("click", closeDrawer);
  els.selectionDrawerBackdrop.addEventListener("click", (e) => {
    if (e.target === els.selectionDrawerBackdrop) closeDrawer();
  });

  els.clearSelectionBtn.addEventListener("click", () => {
    state.selectedIds.clear();
    state.submissionSent = false;
    els.submissionReceipt.hidden = true;
    renderGallery();
    renderSelectionState();
    showToast("선택 목록을 모두 비웠습니다.");
  });

  els.drawerBody.addEventListener("click", (e) => {
    const removeBtn = e.target.closest("[data-remove-id]");
    if (removeBtn) {
      toggleSelectPhoto(Number(removeBtn.dataset.removeId));
      return;
    }
    const tagBtn = e.target.closest(".note-chip");
    if (tagBtn) {
      const id = Number(tagBtn.dataset.photoId);
      const tag = tagBtn.dataset.tag;
      const existing = state.retouchNotes[id] || "";
      state.retouchNotes[id] = existing ? `${existing}, ${tag}` : tag;
      renderDrawerBody();
    }
  });

  els.drawerBody.addEventListener("input", (e) => {
    const input = e.target.closest("[data-note-id]");
    if (!input) return;
    state.retouchNotes[Number(input.dataset.noteId)] = input.value;
  });

  els.copySelectionBtn.addEventListener("click", () => {
    const selected = PHOTOS.filter((p) => state.selectedIds.has(p.id));
    if (selected.length === 0) {
      showToast("복사할 선택 사진이 없습니다.");
      return;
    }
    const text = selected
      .map((p) => `${p.frame} (${p.titleKo})${state.retouchNotes[p.id] ? ` - ${state.retouchNotes[p.id]}` : ""}`)
      .join("\n");
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast("셀렉 목록을 클립보드에 복사했습니다."));
    } else {
      showToast(`셀렉 목록: ${selected.map((p) => p.frame).join(", ")}`);
    }
  });

  els.confirmSelectionBtn.addEventListener("click", () => {
    const selected = PHOTOS.filter((p) => state.selectedIds.has(p.id));
    if (selected.length === 0) {
      showToast("최소 1장 이상의 사진을 선택해 주세요.");
      return;
    }
    state.submissionSent = true;
    els.submissionReceipt.hidden = false;
    els.submissionSummaryText.textContent = `선택 프레임(${selected.map((p) => p.frame).join(", ")}) 총 ${selected.length}건이 한지우 실장에게 접수되었습니다.`;
    showToast("보정 셀렉 목록이 스튜디오에 전달되었습니다.");
  });

  // Download modal
  els.downloadAllBtn.addEventListener("click", () => openDownloadModal("all"));
  els.dockDownloadBtn.addEventListener("click", () => openDownloadModal("selected"));
  els.closeDownloadModalBtn.addEventListener("click", closeDownloadModal);
  els.cancelDownloadBtn.addEventListener("click", closeDownloadModal);
  els.downloadModalBackdrop.addEventListener("click", (e) => {
    if (e.target === els.downloadModalBackdrop) closeDownloadModal();
  });
  els.startDownloadBtn.addEventListener("click", startDownloadSimulation);

  document.querySelectorAll('input[name="resolution"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      document.querySelectorAll(".resolution-card").forEach((card) => {
        card.classList.toggle("is-selected", card.contains(radio));
      });
    });
  });

  // Guide modal
  els.openGuideBtn.addEventListener("click", () => {
    els.guideModalBackdrop.hidden = false;
  });
  els.closeGuideModalBtn.addEventListener("click", () => {
    els.guideModalBackdrop.hidden = true;
  });
  els.confirmGuideBtn.addEventListener("click", () => {
    els.guideModalBackdrop.hidden = true;
  });
  els.guideModalBackdrop.addEventListener("click", (e) => {
    if (e.target === els.guideModalBackdrop) els.guideModalBackdrop.hidden = true;
  });

  // PIN Gate Demo
  els.openPinBtn.addEventListener("click", () => {
    els.pinGate.hidden = false;
    els.pinError.hidden = true;
    els.pinInput.value = "";
    els.pinInput.focus();
  });

  els.pinForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (els.pinInput.value.trim() === "1130") {
      els.pinGate.hidden = true;
      showToast("PIN 인증이 완료되었습니다.");
    } else {
      els.pinError.hidden = false;
      els.pinInput.select();
    }
  });

  // Re-balance masonry columns on resize across breakpoints
  let lastCols = getMasonryColumnCount();
  window.addEventListener("resize", () => {
    if (state.viewMode !== "masonry") return;
    const nextCols = getMasonryColumnCount();
    if (nextCols !== lastCols) {
      lastCols = nextCols;
      renderGallery();
    }
  });
}

function init() {
  els.totalPhotoMeta.textContent = `0${PHOTOS.length} FRAMES`;
  renderSetTabs();
  renderGallery();
  renderSelectionState();
  bindEvents();
}

init();
