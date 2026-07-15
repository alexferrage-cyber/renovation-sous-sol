(() => {
  "use strict";

  const STORAGE_KEY = "renovSousSolV2";
  const LEGACY_KEY = "renovSousSolV1";
  const PROJECT_STORAGE_KEY = "renovSousSolProjectDataV1";
  const embeddedData = window.PROJECT_DATA;
  const data = loadProjectData();
  const validTabs = ["dashboard", "rooms", "timeline", "purchases", "tracking", "decisions"];
  const priorityOrder = { blocker: 0, high: 1, normal: 2 };
  const timingLabels = {
    now: "Maintenant",
    measure: "Après mesure",
    reference: "Après référence",
    plan: "Après plan",
    owned: "Déjà présent"
  };

  const $ = (id) => document.getElementById(id);
  const roomMap = new Map(data.rooms.map((room) => [room.id, room]));
  const phaseMap = new Map(data.phases.map((phase) => [phase.id, phase]));

  let state = loadState();
  let activeTab = "dashboard";
  let activeRoom = state.activeRoom || "dressing";
  let purchaseRoom = "all";
  let purchaseTiming = "all";
  let decisionFilter = "all";
  let toastTimer;

  function emptyState() {
    return { tasks: {}, purchases: {}, notes: "", measures: [], activeRoom: "dressing" };
  }

  function isValidProjectData(value) {
    return Boolean(
      value &&
      value.meta &&
      Number.isFinite(Number(value.meta.revision)) &&
      Array.isArray(value.rooms) &&
      Array.isArray(value.phases) &&
      Array.isArray(value.tasks) &&
      Array.isArray(value.purchases) &&
      Array.isArray(value.decisions)
    );
  }

  function loadProjectData() {
    try {
      const stored = JSON.parse(localStorage.getItem(PROJECT_STORAGE_KEY) || "null");
      if (!isValidProjectData(stored)) return embeddedData;
      if (Number(stored.meta.revision) >= Number(embeddedData.meta.revision || 0)) return stored;
      localStorage.removeItem(PROJECT_STORAGE_KEY);
    } catch (_) {
      try { localStorage.removeItem(PROJECT_STORAGE_KEY); } catch (_) {}
    }
    return embeddedData;
  }

  function hasLocalProjectUpdate() {
    try {
      const stored = JSON.parse(localStorage.getItem(PROJECT_STORAGE_KEY) || "null");
      return isValidProjectData(stored) && Number(stored.meta.revision) >= Number(embeddedData.meta.revision || 0);
    } catch (_) {
      return false;
    }
  }

  function loadState() {
    const fallback = emptyState();
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) return normalizeState(JSON.parse(stored));

      const legacy = localStorage.getItem(LEGACY_KEY);
      if (!legacy) return fallback;
      const old = JSON.parse(legacy);
      const migrated = normalizeState({
        tasks: old.tasks || {},
        purchases: {},
        notes: old.notes || "",
        measures: Array.isArray(old.measures)
          ? old.measures.map((item) => ({
              id: item.id || Date.now() + Math.random(),
              date: item.date,
              room: legacyRoomId(item.room),
              rh: Number(item.rh),
              temp: null,
              note: item.note || ""
            }))
          : [],
        activeRoom: "dressing"
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
      return migrated;
    } catch (_) {
      return fallback;
    }
  }

  function legacyRoomId(value) {
    const room = String(value || "").toLowerCase();
    if (room.includes("chambre")) return "chambre";
    if (room.includes("salon")) return "salon";
    if (room.includes("chaudi")) return "technique";
    if (room.includes("cavit") || room.includes("bâche")) return "cavity";
    return "dressing";
  }

  function normalizeState(value) {
    const base = emptyState();
    return {
      tasks: value && typeof value.tasks === "object" ? value.tasks : base.tasks,
      purchases: value && typeof value.purchases === "object" ? value.purchases : base.purchases,
      notes: typeof value?.notes === "string" ? value.notes : base.notes,
      measures: Array.isArray(value?.measures)
        ? value.measures.filter((item) => item && item.date && Number.isFinite(Number(item.rh)))
        : base.measures,
      activeRoom: roomMap?.has?.(value?.activeRoom) ? value.activeRoom : base.activeRoom
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      showToast("La sauvegarde locale n’est pas disponible dans ce navigateur.");
    }
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);
  }

  function isTaskDone(taskId) {
    return Boolean(state.tasks[taskId]);
  }

  function isPurchaseDone(purchase) {
    if (Object.prototype.hasOwnProperty.call(state.purchases, purchase.id)) {
      return Boolean(state.purchases[purchase.id]);
    }
    return Boolean(purchase.defaultOwned);
  }

  function statusBadge(status) {
    return `<span class="status status--${escapeHtml(status)}">${escapeHtml(data.statusLabels[status] || status)}</span>`;
  }

  function timingBadge(timing) {
    return `<span class="timing-tag timing-tag--${escapeHtml(timing)}">${escapeHtml(timingLabels[timing] || timing)}</span>`;
  }

  function roomName(roomId) {
    if (roomId === "cavity") return "Lame / cavité";
    return roomMap.get(roomId)?.shortName || roomId;
  }

  function taskRow(task, context, showRoom = false) {
    const inputId = `task-${context}-${task.id}`;
    const done = isTaskDone(task.id);
    return `
      <div class="check-row${done ? " is-done" : ""}">
        <input id="${escapeHtml(inputId)}" type="checkbox" data-task-id="${escapeHtml(task.id)}" ${done ? "checked" : ""}>
        <label for="${escapeHtml(inputId)}">
          <strong>${escapeHtml(task.title)}</strong>
          <small>${escapeHtml(task.detail)}</small>
        </label>
        ${showRoom ? `<span class="room-tag">${escapeHtml(roomName(task.room))}</span>` : ""}
      </div>`;
  }

  function purchaseCheckbox(purchase, context) {
    const inputId = `purchase-${context}-${purchase.id}`;
    const done = isPurchaseDone(purchase);
    return `<input id="${escapeHtml(inputId)}" type="checkbox" data-purchase-id="${escapeHtml(purchase.id)}" ${done ? "checked" : ""}>`;
  }

  function renderAll() {
    renderMeta();
    renderDashboard();
    renderRoomPicker();
    renderRoomDetail();
    renderTimeline();
    renderPurchaseControls();
    renderPurchases();
    renderTracking();
    renderDecisions();
  }

  function renderMeta() {
    $("headerUpdated").textContent = `Données au ${data.meta.dataUpdated}`;
    $("dataUpdated").textContent = data.meta.dataUpdated;
    $("projectUpdateStatus").textContent = hasLocalProjectUpdate()
      ? `Mise à jour locale active · données au ${data.meta.dataUpdated}`
      : `Version publiée · données au ${data.meta.dataUpdated}`;
    $("restorePublishedProject").hidden = !hasLocalProjectUpdate();
  }

  function renderDashboard() {
    const total = data.tasks.length;
    const done = data.tasks.filter((task) => isTaskDone(task.id)).length;
    const progress = total ? Math.round((done / total) * 100) : 0;
    const blockers = data.tasks.filter((task) => task.priority === "blocker" && !isTaskDone(task.id));
    const actionablePurchases = data.purchases.filter((purchase) => purchase.timing !== "owned");
    const purchased = actionablePurchases.filter(isPurchaseDone).length;
    const latestMeasure = [...state.measures].sort((a, b) => String(b.date).localeCompare(String(a.date)))[0];

    $("progressValue").textContent = `${progress}%`;
    $("progressRing").style.setProperty("--progress", `${progress * 3.6}deg`);
    $("progressText").textContent = `${done} tâche${done > 1 ? "s" : ""} terminée${done > 1 ? "s" : ""} sur ${total}`;

    const stats = [
      { label: "Tâches terminées", value: `${done}/${total}`, note: `${progress} % du plan` },
      { label: "Achats validés", value: `${purchased}/${actionablePurchases.length}`, note: "hors matériel déjà présent" },
      { label: "Blocages restants", value: blockers.length, note: "avant les commandes liées", alert: blockers.length > 0 },
      { label: "Dernier relevé RH", value: latestMeasure ? `${Number(latestMeasure.rh).toFixed(1)} %` : "—", note: latestMeasure ? `${roomName(latestMeasure.room)} · ${formatDate(latestMeasure.date)}` : "aucune mesure" }
    ];

    $("dashboardStats").innerHTML = stats.map((stat) => `
      <article class="stat${stat.alert ? " stat--alert" : ""}">
        <span>${escapeHtml(stat.label)}</span>
        <strong>${escapeHtml(stat.value)}</strong>
        <small>${escapeHtml(stat.note)}</small>
      </article>`).join("");

    const nextTasks = data.tasks
      .filter((task) => !isTaskDone(task.id))
      .sort((a, b) => {
        const priority = priorityOrder[a.priority] - priorityOrder[b.priority];
        if (priority) return priority;
        return data.phases.findIndex((phase) => phase.id === a.phase) - data.phases.findIndex((phase) => phase.id === b.phase);
      })
      .slice(0, 6);

    $("nextTasks").innerHTML = nextTasks.length
      ? nextTasks.map((task) => taskRow(task, "dashboard", true)).join("")
      : '<div class="empty-state">Toutes les tâches du plan sont cochées.</div>';

    const now = data.purchases.filter((purchase) => purchase.timing === "now");
    $("buyNow").innerHTML = `<div class="buy-now-list">${now.map((purchase) => `
      <label class="buy-now-item">
        ${purchaseCheckbox(purchase, "dashboard")}
        <span><strong>${escapeHtml(purchase.item)}</strong><br><small>${escapeHtml(purchase.condition)}</small></span>
      </label>`).join("")}</div>`;

    $("blockersList").innerHTML = blockers.length
      ? blockers.map((task, index) => `
        <div class="compact-item">
          <span class="compact-item__index">${index + 1}</span>
          <div><strong>${escapeHtml(task.title)}</strong><small>${escapeHtml(roomName(task.room))}</small></div>
        </div>`).join("")
      : '<div class="empty-state">Aucun blocage critique restant.</div>';
  }

  function renderRoomPicker() {
    $("roomPicker").innerHTML = data.rooms.map((room) => `
      <button class="room-button${room.id === activeRoom ? " is-active" : ""}" type="button" data-room-id="${escapeHtml(room.id)}">
        ${escapeHtml(room.shortName)}
      </button>`).join("");
  }

  function renderRoomDetail() {
    const room = roomMap.get(activeRoom) || data.rooms[0];
    const tasks = data.tasks.filter((task) => task.room === room.id).sort((a, b) => {
      return data.phases.findIndex((phase) => phase.id === a.phase) - data.phases.findIndex((phase) => phase.id === b.phase);
    });
    const purchases = data.purchases.filter((purchase) => purchase.rooms.includes(room.id));

    $("roomDetail").innerHTML = `
      <div class="room-layout">
        <article class="surface room-summary">
          <div class="room-title-row">
            <div>
              <span class="room-code">${escapeHtml(room.code)}</span>
              <h2>${escapeHtml(room.name)}</h2>
            </div>
            ${statusBadge(room.status)}
          </div>
          <p class="room-lead">${escapeHtml(room.summary)}</p>
          <div>
            <h3 class="subheading">Montage et règles retenus</h3>
            <ul class="fact-list">${room.facts.map((fact) => `<li>${escapeHtml(fact)}</li>`).join("")}</ul>
          </div>
          <div>
            <h3 class="subheading">Points de vigilance</h3>
            <ul class="caution-list">${room.cautions.map((caution) => `<li>${escapeHtml(caution)}</li>`).join("")}</ul>
          </div>
        </article>

        <article class="surface">
          <div class="section-heading">
            <div><span class="kicker">TÂCHES DE LA ZONE</span><h2>${tasks.filter((task) => isTaskDone(task.id)).length}/${tasks.length} terminées</h2></div>
          </div>
          <div class="room-tasks">
            ${tasks.length ? tasks.map((task) => taskRow(task, `room-${room.id}`)).join("") : '<div class="empty-state">Aucune tâche dédiée.</div>'}
          </div>
        </article>

        <article class="surface surface--full">
          <div class="section-heading">
            <div><span class="kicker">ACHATS LIÉS</span><h2>${escapeHtml(room.shortName)}</h2></div>
            <button class="text-button" type="button" data-go-tab="purchases" data-purchase-room="${escapeHtml(room.id)}">Filtrer la liste complète</button>
          </div>
          <div class="room-purchases">
            ${purchases.length ? purchases.map((purchase) => `
              <div class="purchase-mini${isPurchaseDone(purchase) ? " is-done" : ""}">
                <label>
                  ${purchaseCheckbox(purchase, `room-${room.id}`)}
                  <span><strong>${escapeHtml(purchase.item)}</strong><small>${escapeHtml(purchase.condition)}</small></span>
                </label>
                ${timingBadge(purchase.timing)}
              </div>`).join("") : '<div class="empty-state">Aucun achat défini pour cette zone.</div>'}
          </div>
        </article>
      </div>`;
  }

  function renderTimeline() {
    const doneCount = data.tasks.filter((task) => isTaskDone(task.id)).length;
    const progress = Math.round((doneCount / data.tasks.length) * 100);
    $("timelineProgress").innerHTML = `
      <strong>${progress} %</strong>
      <span>${doneCount} tâches sur ${data.tasks.length}</span>
      <div class="mini-progress__bar"><i style="width:${progress}%"></i></div>`;

    $("timeline").innerHTML = data.phases.map((phase) => {
      const tasks = data.tasks.filter((task) => task.phase === phase.id);
      const done = tasks.filter((task) => isTaskDone(task.id)).length;
      const complete = tasks.length > 0 && done === tasks.length;
      return `
        <article class="phase${complete ? " is-complete" : ""}">
          <div class="phase__rail"><span class="phase__number">${complete ? "✓" : phase.number}</span></div>
          <div class="phase__body">
            <div class="phase__heading">
              <div><h2>${escapeHtml(phase.name)}</h2><p>${escapeHtml(phase.summary)}</p></div>
              <span class="phase__count">${done}/${tasks.length}</span>
            </div>
            <div>${tasks.map((task) => taskRow(task, `phase-${phase.id}`, true)).join("")}</div>
          </div>
        </article>`;
    }).join("");
  }

  function renderPurchaseControls() {
    const select = $("purchaseRoomFilter");
    const desired = purchaseRoom;
    select.innerHTML = '<option value="all">Toutes les pièces</option>' + data.rooms.map((room) => `
      <option value="${escapeHtml(room.id)}">${escapeHtml(room.shortName)}</option>`).join("");
    select.value = desired;

    const chips = [{ id: "all", label: "Tout" }, ...Object.entries(timingLabels).map(([id, label]) => ({ id, label }))];
    $("purchaseTimingFilter").innerHTML = chips.map((chip) => `
      <button class="filter-chip${chip.id === purchaseTiming ? " is-active" : ""}" type="button" data-timing="${escapeHtml(chip.id)}">${escapeHtml(chip.label)}</button>`).join("");
  }

  function renderPurchases() {
    const filtered = data.purchases.filter((purchase) => {
      const roomMatch = purchaseRoom === "all" || purchase.rooms.includes(purchaseRoom);
      const timingMatch = purchaseTiming === "all" || purchase.timing === purchaseTiming;
      return roomMatch && timingMatch;
    });
    const actionable = data.purchases.filter((purchase) => purchase.timing !== "owned");
    const done = actionable.filter(isPurchaseDone).length;
    $("purchaseSummary").innerHTML = `<strong>${done}/${actionable.length}</strong><span>achats validés, hors matériel déjà présent</span>`;

    $("purchaseList").innerHTML = filtered.length ? filtered.map((purchase) => {
      const donePurchase = isPurchaseDone(purchase);
      const roomLabels = purchase.rooms.map(roomName).join(" · ");
      return `
        <article class="purchase-row${donePurchase ? " is-done" : ""}">
          ${purchaseCheckbox(purchase, "list")}
          <label class="purchase-row__name" for="purchase-list-${escapeHtml(purchase.id)}">
            <strong>${escapeHtml(purchase.item)}</strong>
            <small>${escapeHtml(purchase.category)} · ${escapeHtml(roomLabels)}</small>
          </label>
          ${timingBadge(purchase.timing)}
          <div class="purchase-row__condition">${escapeHtml(purchase.condition)}${purchase.price ? `<br><strong>${escapeHtml(purchase.price)}</strong>` : ""}</div>
          <div class="purchase-row__qty">${escapeHtml(purchase.quantity)}</div>
        </article>`;
    }).join("") : '<div class="empty-state">Aucun achat ne correspond à ces filtres.</div>';

    $("doNotBuy").innerHTML = data.doNotBuy.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  }

  function renderTracking() {
    $("alertList").innerHTML = data.alerts.map((alert) => `
      <div class="alert-card"><strong>${escapeHtml(alert.label)}</strong><span>${escapeHtml(alert.detail)}</span></div>`).join("");

    const notes = $("notes");
    if (notes.value !== state.notes) notes.value = state.notes;

    const measures = [...state.measures].sort((a, b) => {
      const dateCompare = String(b.date).localeCompare(String(a.date));
      return dateCompare || Number(b.id) - Number(a.id);
    });

    $("measurementList").innerHTML = measures.length ? measures.map((measure) => `
      <div class="measurement-row">
        <time>${escapeHtml(formatDate(measure.date))}</time>
        <strong>${escapeHtml(roomName(measure.room))}</strong>
        <strong class="${Number(measure.rh) > 65 ? "is-alert" : ""}">${Number(measure.rh).toFixed(1)} %</strong>
        <span class="measurement-row__temp">${measure.temp === null || measure.temp === "" || !Number.isFinite(Number(measure.temp)) ? "—" : `${Number(measure.temp).toFixed(1)} °C`}</span>
        <span class="measurement-row__note">${escapeHtml(measure.note || "")}</span>
        <button type="button" data-delete-measure="${escapeHtml(measure.id)}" aria-label="Supprimer ce relevé">×</button>
      </div>`).join("") : "";

    requestAnimationFrame(drawHumidityChart);
  }

  function renderDecisions() {
    const statuses = ["all", "confirmed", "probable", "verify", "warning"];
    $("decisionLegend").innerHTML = statuses.map((status) => {
      const label = status === "all" ? "Toutes" : data.statusLabels[status];
      return `<button class="decision-filter${status === decisionFilter ? " is-active" : ""}" type="button" data-decision-status="${escapeHtml(status)}">${status === "all" ? escapeHtml(label) : statusBadge(status)}</button>`;
    }).join("");

    const decisions = data.decisions.filter((decision) => decisionFilter === "all" || decision.status === decisionFilter);
    $("decisionList").innerHTML = decisions.map((decision) => `
      <article class="decision-row">
        <time>${escapeHtml(decision.date)}</time>
        <span class="decision-row__scope">${escapeHtml(decision.scope)}</span>
        <div class="decision-row__content"><h3>${escapeHtml(decision.title)}</h3><p>${escapeHtml(decision.impact)}</p></div>
        ${statusBadge(decision.status)}
      </article>`).join("");

    $("sourcesList").innerHTML = data.sources.map((source) => `
      <a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.label)}</a>`).join("");
  }

  function drawHumidityChart() {
    const canvas = $("humidityChart");
    if (!canvas) return;
    const chartWrap = canvas.parentElement;
    const values = [...state.measures]
      .filter((measure) => Number.isFinite(Number(measure.rh)))
      .sort((a, b) => String(a.date).localeCompare(String(b.date)) || Number(a.id) - Number(b.id))
      .slice(-40);

    $("emptyChart").hidden = values.length > 0;
    const width = Math.max(280, chartWrap.clientWidth);
    const height = 260;
    const ratio = Math.max(1, window.devicePixelRatio || 1);
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const context = canvas.getContext("2d");
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);

    const styles = getComputedStyle(document.documentElement);
    const colors = {
      grid: styles.getPropertyValue("--line").trim(),
      text: styles.getPropertyValue("--muted").trim(),
      warning: styles.getPropertyValue("--amber-700").trim(),
      dressing: styles.getPropertyValue("--green-700").trim(),
      chambre: styles.getPropertyValue("--blue-700").trim(),
      salon: "#755c9b",
      technique: "#8d6a35",
      cavity: styles.getPropertyValue("--red-700").trim()
    };

    const pad = { left: 43, right: 16, top: 16, bottom: 34 };
    const plotWidth = width - pad.left - pad.right;
    const plotHeight = height - pad.top - pad.bottom;
    const yFor = (value) => pad.top + ((100 - Math.max(40, Math.min(100, value))) / 60) * plotHeight;
    const xFor = (index) => pad.left + (values.length === 1 ? plotWidth / 2 : (index / (values.length - 1)) * plotWidth);

    context.font = "11px system-ui";
    context.lineWidth = 1;
    [40, 50, 60, 65, 70, 80, 90, 100].forEach((tick) => {
      const y = yFor(tick);
      context.strokeStyle = tick === 65 ? colors.warning : colors.grid;
      context.setLineDash(tick === 65 ? [5, 4] : []);
      context.beginPath();
      context.moveTo(pad.left, y);
      context.lineTo(width - pad.right, y);
      context.stroke();
      context.setLineDash([]);
      context.fillStyle = colors.text;
      context.fillText(`${tick}%`, 4, y + 4);
    });

    if (!values.length) return;

    const grouped = new Map();
    values.forEach((measure, index) => {
      const list = grouped.get(measure.room) || [];
      list.push({ measure, index });
      grouped.set(measure.room, list);
    });

    grouped.forEach((points, room) => {
      const color = colors[room] || colors.dressing;
      context.strokeStyle = color;
      context.fillStyle = color;
      context.lineWidth = 2.4;
      context.beginPath();
      points.forEach((point, index) => {
        const x = xFor(point.index);
        const y = yFor(Number(point.measure.rh));
        if (index === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      });
      context.stroke();
      points.forEach((point) => {
        const x = xFor(point.index);
        const y = yFor(Number(point.measure.rh));
        context.beginPath();
        context.arc(x, y, 4, 0, Math.PI * 2);
        context.fill();
      });
    });

    const labelIndexes = values.length <= 4 ? values.map((_, index) => index) : [0, Math.floor((values.length - 1) / 2), values.length - 1];
    context.fillStyle = colors.text;
    labelIndexes.forEach((index) => {
      const label = shortDate(values[index].date);
      const metrics = context.measureText(label);
      const x = Math.max(pad.left, Math.min(width - pad.right - metrics.width, xFor(index) - metrics.width / 2));
      context.fillText(label, x, height - 10);
    });
  }

  function activateTab(tab, updateHash = true) {
    const desired = validTabs.includes(tab) ? tab : "dashboard";
    activeTab = desired;
    document.querySelectorAll("[data-panel]").forEach((panel) => {
      const active = panel.dataset.panel === desired;
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
    });
    document.querySelectorAll("[data-tab]").forEach((button) => {
      const active = button.dataset.tab === desired;
      button.classList.toggle("is-active", active);
      if (button.getAttribute("role") === "tab") button.setAttribute("aria-selected", String(active));
    });
    if (updateHash) history.replaceState(null, "", `#${desired}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (desired === "tracking") requestAnimationFrame(drawHumidityChart);
  }

  function initInputs() {
    const today = new Date();
    const localDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    $("measureDate").value = localDate;
    $("measureRoom").innerHTML = [
      ...data.rooms.filter((room) => ["dressing", "chambre", "salon", "technique"].includes(room.id)).map((room) => ({ id: room.id, name: room.shortName })),
      { id: "cavity", name: "Lame / cavité" }
    ].map((room) => `<option value="${escapeHtml(room.id)}">${escapeHtml(room.name)}</option>`).join("");
  }

  function attachListeners() {
    document.addEventListener("click", (event) => {
      const tabButton = event.target.closest("[data-tab]");
      if (tabButton) {
        activateTab(tabButton.dataset.tab);
        return;
      }

      const goButton = event.target.closest("[data-go-tab]");
      if (goButton) {
        if (goButton.dataset.purchaseRoom) {
          purchaseRoom = goButton.dataset.purchaseRoom;
          renderPurchaseControls();
          renderPurchases();
        }
        activateTab(goButton.dataset.goTab);
        return;
      }

      const roomButton = event.target.closest("[data-room-id]");
      if (roomButton) {
        activeRoom = roomButton.dataset.roomId;
        state.activeRoom = activeRoom;
        saveState();
        renderRoomPicker();
        renderRoomDetail();
        return;
      }

      const timingButton = event.target.closest("[data-timing]");
      if (timingButton) {
        purchaseTiming = timingButton.dataset.timing;
        renderPurchaseControls();
        renderPurchases();
        return;
      }

      const decisionButton = event.target.closest("[data-decision-status]");
      if (decisionButton) {
        decisionFilter = decisionButton.dataset.decisionStatus;
        renderDecisions();
        return;
      }

      const deleteButton = event.target.closest("[data-delete-measure]");
      if (deleteButton) {
        const id = deleteButton.dataset.deleteMeasure;
        state.measures = state.measures.filter((measure) => String(measure.id) !== String(id));
        saveState();
        renderTracking();
        renderDashboard();
      }
    });

    document.addEventListener("change", (event) => {
      const taskInput = event.target.closest("[data-task-id]");
      if (taskInput) {
        state.tasks[taskInput.dataset.taskId] = taskInput.checked;
        saveState();
        renderDashboard();
        renderRoomDetail();
        renderTimeline();
        return;
      }

      const purchaseInput = event.target.closest("[data-purchase-id]");
      if (purchaseInput) {
        state.purchases[purchaseInput.dataset.purchaseId] = purchaseInput.checked;
        saveState();
        renderDashboard();
        renderRoomDetail();
        renderPurchases();
      }
    });

    $("purchaseRoomFilter").addEventListener("change", (event) => {
      purchaseRoom = event.target.value;
      renderPurchases();
    });

    $("measureForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const rh = Number($("measureRh").value);
      const tempRaw = $("measureTemp").value;
      state.measures.push({
        id: Date.now(),
        date: $("measureDate").value,
        room: $("measureRoom").value,
        rh,
        temp: tempRaw === "" ? null : Number(tempRaw),
        note: $("measureNote").value.trim()
      });
      saveState();
      $("measureRh").value = "";
      $("measureTemp").value = "";
      $("measureNote").value = "";
      renderTracking();
      renderDashboard();
      showToast("Relevé ajouté.");
    });

    $("notes").addEventListener("input", (event) => {
      state.notes = event.target.value;
      saveState();
    });

    $("stampNote").addEventListener("click", () => {
      const textarea = $("notes");
      const stamp = `[${new Date().toLocaleDateString("fr-FR")}] `;
      textarea.value += `${textarea.value ? "\n\n" : ""}${stamp}`;
      state.notes = textarea.value;
      saveState();
      textarea.focus();
    });

    $("openTools").addEventListener("click", () => $("toolsDialog").showModal());
    $("dashboardBackup").addEventListener("click", exportData);
    $("exportData").addEventListener("click", exportData);
    $("printPage").addEventListener("click", () => window.print());
    $("resetData").addEventListener("click", resetData);
    $("importData").addEventListener("change", importData);
    $("importProjectUpdate").addEventListener("change", importProjectUpdate);
    $("restorePublishedProject").addEventListener("click", restorePublishedProject);

    document.querySelector(".tabs").addEventListener("keydown", (event) => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      const currentIndex = validTabs.indexOf(activeTab);
      const delta = event.key === "ArrowRight" ? 1 : -1;
      const next = validTabs[(currentIndex + delta + validTabs.length) % validTabs.length];
      activateTab(next);
      $(`tab-${next}`).focus();
    });

    window.addEventListener("hashchange", () => activateTab(location.hash.slice(1), false));
    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (activeTab === "tracking") drawHumidityChart();
      }, 100);
    });
  }

  function exportData() {
    const payload = {
      project: "renovation-sous-sol",
      schemaVersion: data.meta.version,
      exportedAt: new Date().toISOString(),
      state
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `suivi-renovation-sous-sol-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
    showToast("Sauvegarde JSON créée.");
  }

  function importData(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        const imported = parsed.state || parsed;
        if (!imported || typeof imported.tasks !== "object" || !Array.isArray(imported.measures)) throw new Error("invalid");
        state = normalizeState(imported);
        saveState();
        renderAll();
        showToast("Sauvegarde importée.");
        $("toolsDialog").close();
      } catch (_) {
        showToast("Ce fichier de sauvegarde n’est pas valide.");
      } finally {
        event.target.value = "";
      }
    };
    reader.readAsText(file);
  }

  function importProjectUpdate(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        const project = parsed.projectData || parsed;
        if (parsed.type && parsed.type !== "renovation-sous-sol-project-update") throw new Error("wrong-project");
        if (!isValidProjectData(project)) throw new Error("invalid");
        if (Number(project.meta.revision) < Number(data.meta.revision || 0)) throw new Error("older");
        localStorage.setItem(PROJECT_STORAGE_KEY, JSON.stringify(project));
        showToast(`Plan mis à jour au ${project.meta.dataUpdated}. Tes données personnelles sont conservées.`);
        setTimeout(() => window.location.reload(), 650);
      } catch (error) {
        const message = error.message === "older"
          ? "Cette mise à jour est plus ancienne que le plan actuellement chargé."
          : "Ce fichier n’est pas une mise à jour valide du projet sous-sol.";
        showToast(message);
      } finally {
        event.target.value = "";
      }
    };
    reader.readAsText(file);
  }

  function restorePublishedProject() {
    if (!window.confirm("Revenir aux décisions actuellement publiées sur le site ? Tes cases, notes et mesures seront conservées.")) return;
    localStorage.removeItem(PROJECT_STORAGE_KEY);
    window.location.reload();
  }

  function resetData() {
    if (!window.confirm("Effacer toutes les cases cochées, notes et mesures de cet appareil ?")) return;
    state = emptyState();
    localStorage.removeItem(STORAGE_KEY);
    activeRoom = state.activeRoom;
    renderAll();
    $("toolsDialog").close();
    showToast("Suivi local réinitialisé.");
  }

  function showToast(message) {
    const toast = $("toast");
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  function formatDate(dateString) {
    const [year, month, day] = String(dateString).split("-").map(Number);
    if (!year || !month || !day) return dateString;
    return new Intl.DateTimeFormat("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(year, month - 1, day));
  }

  function shortDate(dateString) {
    const [year, month, day] = String(dateString).split("-");
    return day && month ? `${day}/${month}` : dateString;
  }

  initInputs();
  attachListeners();
  renderAll();
  activateTab(location.hash.slice(1) || "dashboard", false);
})();
