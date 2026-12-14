const STORAGE_KEY = "adaptics_2026_prototype_state_v1";

const DEFAULT_STATE = {
  participantName: "Vikash Kasaudhan",
  projectTitle: "Adaptics Open Innovation Prototype",
  domain: "Open Innovation",
  techArea: "HTML5, CSS3, Vanilla JS, localStorage",
  problemStatement:
    "Early-stage solo hackathon prototypes often stall due to missing backend setup or broken API keys during live demos.",
  proposedSolution:
    "A fast, browser-native prototype and pitch workspace with instant localStorage persistence, live evaluation preview, and JSON export.",
  oneLiner:
    "Turns a solo hackathon idea into a reliable, interactive browser prototype with zero backend setup required.",
  modules: [
    { id: crypto.randomUUID(), title: "Core Interactive Demo UI", status: "Ready" },
    { id: crypto.randomUUID(), title: "localStorage State Persistence", status: "Ready" },
    { id: crypto.randomUUID(), title: "Live Evaluator Pitch Preview", status: "In Progress" }
  ]
};

const els = {
  headerTitle: document.getElementById("header-project-title"),
  form: document.getElementById("prototype-form"),
  participantName: document.getElementById("participant-name"),
  projectTitle: document.getElementById("project-title"),
  domain: document.getElementById("problem-domain"),
  techArea: document.getElementById("tech-area"),
  problemStatement: document.getElementById("problem-statement"),
  proposedSolution: document.getElementById("proposed-solution"),
  oneLiner: document.getElementById("one-liner"),
  moduleForm: document.getElementById("module-form"),
  moduleTitle: document.getElementById("module-title"),
  moduleStatus: document.getElementById("module-status"),
  moduleList: document.getElementById("module-list"),
  previewDomain: document.getElementById("preview-domain"),
  previewTech: document.getElementById("preview-tech"),
  previewTitle: document.getElementById("preview-title"),
  previewParticipant: document.getElementById("preview-participant"),
  previewOneLiner: document.getElementById("preview-oneliner"),
  previewProblem: document.getElementById("preview-problem"),
  previewSolution: document.getElementById("preview-solution"),
  previewModules: document.getElementById("preview-modules"),
  readinessPill: document.getElementById("readiness-pill"),
  statusBanner: document.getElementById("status-banner"),
  exportBtn: document.getElementById("export-json-btn"),
  resetBtn: document.getElementById("reset-demo-btn")
};

let state = loadState();

function cloneDefaultState() {
  return {
    ...DEFAULT_STATE,
    modules: DEFAULT_STATE.modules.map((m) => ({ ...m, id: crypto.randomUUID() }))
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneDefaultState();
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      modules: Array.isArray(parsed.modules) ? parsed.modules : []
    };
  } catch (err) {
    console.warn("Failed to read localStorage, using defaults:", err);
    return cloneDefaultState();
  }
}

function saveState(message = "Saved to localStorage.") {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    showStatus(message);
  } catch (err) {
    console.error("Failed to save to localStorage:", err);
    showStatus("Could not save changes to localStorage.");
  }
}

function showStatus(message) {
  els.statusBanner.textContent = message;
}

function calculateReadiness() {
  const textFields = [
    state.participantName,
    state.projectTitle,
    state.techArea,
    state.problemStatement,
    state.proposedSolution,
    state.oneLiner
  ];
  const filledText = textFields.filter((v) => String(v || "").trim().length > 0).length;
  const textScore = (filledText / textFields.length) * 60;

  const readyModules = state.modules.filter((m) => m.status === "Ready").length;
  const moduleScore =
    state.modules.length > 0 ? (readyModules / state.modules.length) * 40 : 0;

  return Math.round(textScore + moduleScore);
}

function syncFormFromState() {
  els.participantName.value = state.participantName;
  els.projectTitle.value = state.projectTitle;
  els.domain.value = state.domain;
  els.techArea.value = state.techArea;
  els.problemStatement.value = state.problemStatement;
  els.proposedSolution.value = state.proposedSolution;
  els.oneLiner.value = state.oneLiner;
}

function renderPreview() {
  const title = state.projectTitle.trim() || "Untitled Project";
  els.headerTitle.textContent = title;
  els.previewTitle.textContent = title;
  els.previewParticipant.textContent = state.participantName.trim() || "Participant";
  els.previewDomain.textContent = state.domain || "Open Innovation";
  els.previewTech.textContent = state.techArea.trim() || "Client-side Web";
  els.previewOneLiner.textContent = state.oneLiner.trim() || "Add a one-sentence summary.";
  els.previewProblem.textContent = state.problemStatement.trim() || "Describe the problem statement.";
  els.previewSolution.textContent = state.proposedSolution.trim() || "Describe the proposed solution.";

  const readiness = calculateReadiness();
  els.readinessPill.textContent = `Readiness: ${readiness}%`;
  els.readinessPill.classList.toggle("ready", readiness >= 75);

  els.moduleList.innerHTML = "";
  els.previewModules.innerHTML = "";

  if (state.modules.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "muted";
    emptyMsg.textContent = "No prototype modules added yet.";
    els.previewModules.appendChild(emptyMsg);
    return;
  }

  state.modules.forEach((mod) => {
    const li = document.createElement("li");
    li.className = "module-item";

    const titleSpan = document.createElement("span");
    titleSpan.className = "module-title";
    titleSpan.textContent = mod.title;

    const controls = document.createElement("div");
    controls.className = "module-controls";

    const select = document.createElement("select");
    select.setAttribute("aria-label", `Status for ${mod.title}`);
    ["Ready", "In Progress", "Planned"].forEach((statusOpt) => {
      const opt = document.createElement("option");
      opt.value = statusOpt;
      opt.textContent = statusOpt;
      opt.selected = mod.status === statusOpt;
      select.appendChild(opt);
    });
    select.addEventListener("change", (e) => {
      mod.status = e.target.value;
      saveState(`Updated "${mod.title}" to ${mod.status}.`);
      renderPreview();
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn btn-danger btn-sm";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
      state.modules = state.modules.filter((item) => item.id !== mod.id);
      saveState(`Removed "${mod.title}".`);
      renderPreview();
    });

    controls.append(select, delBtn);
    li.append(titleSpan, controls);
    els.moduleList.appendChild(li);

    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = `${mod.title} · ${mod.status}`;
    els.previewModules.appendChild(chip);
  });
}

function updateStateFromInputs() {
  state.participantName = els.participantName.value;
  state.projectTitle = els.projectTitle.value;
  state.domain = els.domain.value;
  state.techArea = els.techArea.value;
  state.problemStatement = els.problemStatement.value;
  state.proposedSolution = els.proposedSolution.value;
  state.oneLiner = els.oneLiner.value;
  renderPreview();
}

els.form.addEventListener("input", () => {
  updateStateFromInputs();
  saveState("Auto-saved draft to localStorage.");
});

els.form.addEventListener("submit", (e) => {
  e.preventDefault();
  updateStateFromInputs();
  saveState("Prototype state saved to localStorage.");
});

els.moduleForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = els.moduleTitle.value.trim();
  if (!title) return;

  state.modules.push({
    id: crypto.randomUUID(),
    title,
    status: els.moduleStatus.value
  });
  els.moduleTitle.value = "";
  saveState(`Added module "${title}".`);
  renderPreview();
});

els.exportBtn.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "adaptics-2026-prototype.json";
  link.click();
  URL.revokeObjectURL(url);
  showStatus("Exported prototype JSON.");
});

els.resetBtn.addEventListener("click", () => {
  state = cloneDefaultState();
  syncFormFromState();
  saveState("Reset demo data to default state.");
  renderPreview();
});

syncFormFromState();
renderPreview();