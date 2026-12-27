// Interactive logic for HeritageVault

const state = {
  category: "All",
  search: "",
  bookmarks: JSON.parse(localStorage.getItem("heritageBookmarks") || "[]"),
  voiceIndex: 0,
  quizIndex: 0,
  quizScore: 0,
  quizAnswered: false,
  activeItemId: null
};

// Elements
const navLinks = document.getElementById("navLinks");
const hamburger = document.getElementById("hamburger");
const themeToggle = document.getElementById("themeToggle");
const bookmarkFilterBtn = document.getElementById("bookmarkFilterBtn");
const bookmarkCount = document.getElementById("bookmarkCount");

const timelineTabs = document.getElementById("timelineTabs");
const timelinePanel = document.getElementById("timelinePanel");

const searchInput = document.getElementById("searchInput");
const filterPills = document.getElementById("filterPills");
const cardsGrid = document.getElementById("cardsGrid");

const voiceQuote = document.getElementById("voiceQuote");
const voiceAuthor = document.getElementById("voiceAuthor");
const voiceIndexEl = document.getElementById("voiceIndex");
const prevVoice = document.getElementById("prevVoice");
const nextVoice = document.getElementById("nextVoice");

const quizBox = document.getElementById("quizBox");

const contributeForm = document.getElementById("contributeForm");
const formMessage = document.getElementById("formMessage");

const detailModal = document.getElementById("detailModal");
const modalClose = document.getElementById("modalClose");
const modalMedia = document.getElementById("modalMedia");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalMeta = document.getElementById("modalMeta");
const modalDescription = document.getElementById("modalDescription");
const modalAudio = document.getElementById("modalAudio");
const modalBookmarkBtn = document.getElementById("modalBookmarkBtn");

// Initialize Theme
const savedTheme = localStorage.getItem("heritageTheme") || "light";
document.documentElement.setAttribute("data-theme", savedTheme);
themeToggle.textContent = savedTheme === "dark" ? "\u2600" : "\u263E";

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("heritageTheme", next);
  themeToggle.textContent = next === "dark" ? "\u2600" : "\u263E";
});

// Mobile Menu
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Bookmarks helper
function saveBookmarks() {
  localStorage.setItem("heritageBookmarks", JSON.stringify(state.bookmarks));
  bookmarkCount.textContent = state.bookmarks.length;
}

function toggleBookmark(id) {
  if (state.bookmarks.includes(id)) {
    state.bookmarks = state.bookmarks.filter((item) => item !== id);
  } else {
    state.bookmarks.push(id);
  }
  saveBookmarks();
  renderCards();
  if (state.activeItemId === id) {
    updateModalBookmarkBtn(id);
  }
}

bookmarkFilterBtn.addEventListener("click", () => {
  state.category = "Saved";
  document.querySelectorAll(".pill").forEach((p) => {
    p.classList.toggle("active", p.dataset.category === "Saved");
  });
  renderCards();
  document.getElementById("archive").scrollIntoView({ behavior: "smooth" });
});

// Timeline
function renderTimeline(activeIdx = 0) {
  timelineTabs.innerHTML = TIMELINE_ERAS.map(
    (era, idx) =>
      `<button class="timeline-tab ${idx === activeIdx ? "active" : ""}" data-idx="${idx}">${era.era}</button>`
  ).join("");

  const current = TIMELINE_ERAS[activeIdx];
  timelinePanel.innerHTML = `
    <div class="era-year">${current.era}</div>
    <h3>${current.title}</h3>
    <p>${current.description}</p>
  `;

  timelineTabs.querySelectorAll(".timeline-tab").forEach((btn) => {
    btn.addEventListener("click", () => renderTimeline(Number(btn.dataset.idx)));
  });
}

// Archive Cards
function renderCards() {
  const query = state.search.trim().toLowerCase();
  const filtered = HERITAGE_ITEMS.filter((item) => {
    const matchesCategory =
      state.category === "All"
        ? true
        : state.category === "Saved"
        ? state.bookmarks.includes(item.id)
        : item.category === state.category;

    const matchesSearch =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.summary.toLowerCase().includes(query) ||
      item.location.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    cardsGrid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--text-muted);">No heritage entries match your current filter.</p>`;
    return;
  }

  cardsGrid.innerHTML = filtered
    .map((item) => {
      const isSaved = state.bookmarks.includes(item.id);
      return `
        <article class="card">
          <div class="card-media">
            <img src="${item.image}" alt="${item.title}" loading="lazy" />
          </div>
          <div class="card-body">
            <span class="tag">${item.category}</span>
            <h3>${item.title}</h3>
            <div class="card-meta">${item.era} &bull; ${item.location}</div>
            <p>${item.summary}</p>
            <div class="card-actions">
              <button class="btn btn-primary btn-sm" data-open="${item.id}">Read Story</button>
              <button class="bookmark-btn ${isSaved ? "saved" : ""}" data-bookmark="${item.id}" title="Bookmark">
                ${isSaved ? "&#9733; Saved" : "&#9734; Save"}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  cardsGrid.querySelectorAll("[data-open]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.open));
  });
  cardsGrid.querySelectorAll("[data-bookmark]").forEach((btn) => {
    btn.addEventListener("click", () => toggleBookmark(btn.dataset.bookmark));
  });
}

filterPills.querySelectorAll(".pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    state.category = pill.dataset.category;
    filterPills.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    renderCards();
  });
});

searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderCards();
});

// Modal
function updateModalBookmarkBtn(id) {
  const saved = state.bookmarks.includes(id);
  modalBookmarkBtn.textContent = saved ? "Remove Bookmark" : "Save to Bookmarks";
}

function openModal(id) {
  const item = HERITAGE_ITEMS.find((i) => i.id === id);
  if (!item) return;
  state.activeItemId = id;
  modalMedia.innerHTML = `<img src="${item.image}" alt="${item.title}" />`;
  modalCategory.textContent = item.category;
  modalTitle.textContent = item.title;
  modalMeta.textContent = `${item.era} • ${item.location}`;
  modalDescription.textContent = item.description;
  modalAudio.querySelector("source").src = item.audio;
  modalAudio.load();
  updateModalBookmarkBtn(id);
  detailModal.classList.add("open");
  detailModal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  detailModal.classList.remove("open");
  detailModal.setAttribute("aria-hidden", "true");
  modalAudio.pause();
}

modalClose.addEventListener("click", closeModal);
detailModal.addEventListener("click", (e) => {
  if (e.target === detailModal) closeModal();
});
modalBookmarkBtn.addEventListener("click", () => {
  if (state.activeItemId) toggleBookmark(state.activeItemId);
});

// Voices Carousel
function renderVoice() {
  const voice = COMMUNITY_VOICES[state.voiceIndex];
  voiceQuote.textContent = `"${voice.quote}"`;
  voiceAuthor.textContent = `— ${voice.author}`;
  voiceIndexEl.textContent = `${state.voiceIndex + 1} / ${COMMUNITY_VOICES.length}`;
}

prevVoice.addEventListener("click", () => {
  state.voiceIndex = (state.voiceIndex - 1 + COMMUNITY_VOICES.length) % COMMUNITY_VOICES.length;
  renderVoice();
});

nextVoice.addEventListener("click", () => {
  state.voiceIndex = (state.voiceIndex + 1) % COMMUNITY_VOICES.length;
  renderVoice();
});

// Quiz
function renderQuiz() {
  if (state.quizIndex >= QUIZ_QUESTIONS.length) {
    quizBox.innerHTML = `
      <div style="text-align:center;">
        <h3>Quiz Complete!</h3>
        <p style="margin:0.8rem 0 1.4rem;font-size:1.1rem;">
          You scored <strong>${state.quizScore} / ${QUIZ_QUESTIONS.length}</strong>.
        </p>
        <button class="btn btn-primary" id="restartQuiz">Try Again</button>
      </div>
    `;
    document.getElementById("restartQuiz").addEventListener("click", () => {
      state.quizIndex = 0;
      state.quizScore = 0;
      state.quizAnswered = false;
      renderQuiz();
    });
    return;
  }

  const q = QUIZ_QUESTIONS[state.quizIndex];
  quizBox.innerHTML = `
    <div class="quiz-progress">Question ${state.quizIndex + 1} of ${QUIZ_QUESTIONS.length}</div>
    <div class="quiz-question">${q.question}</div>
    <div class="quiz-options">
      ${q.options
        .map((opt, idx) => `<button class="quiz-option" data-opt="${idx}">${opt}</button>`)
        .join("")}
    </div>
    <button class="btn btn-primary btn-sm" id="nextQuizBtn" style="display:none;">Next Question &rarr;</button>
  `;

  const options = quizBox.querySelectorAll(".quiz-option");
  const nextBtn = document.getElementById("nextQuizBtn");

  options.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.quizAnswered) return;
      state.quizAnswered = true;
      const chosen = Number(btn.dataset.opt);
      if (chosen === q.answer) {
        state.quizScore++;
        btn.classList.add("correct");
      } else {
        btn.classList.add("incorrect");
        options[q.answer].classList.add("correct");
      }
      nextBtn.style.display = "inline-block";
    });
  });

  nextBtn.addEventListener("click", () => {
    state.quizIndex++;
    state.quizAnswered = false;
    renderQuiz();
  });
}

// Contribute Form
contributeForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("contribTitle").value.trim();
  formMessage.textContent = `Thank you! Your story "${title}" has been recorded for review.`;
  contributeForm.reset();
});

// Initial Render
saveBookmarks();
renderTimeline(0);
renderCards();
renderVoice();
renderQuiz();
