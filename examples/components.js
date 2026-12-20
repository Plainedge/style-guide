// The examples have their own records and histories. The desk stays mounted
// underneath so the editor selection, readings and unsent replies survive.
(() => {
  const catalog = $("#catalog");
  const chapters = Array.from(catalog.querySelectorAll(".specimens > section"));
  const toggle = $("#components");
  const workspace = $("main");
  const specimens = $(".specimens");
  const guidelines = {
    type: "typography", controls: "controls", navigation: "navigation",
    conversation: "conversation", corrections: "corrections", feedback: "feedback",
    artwork: "iconography", settings: "controls", chronicle: "typography", ledger: "navigation"
  };
  function referenceLink(label, href) {
    const link = document.createElement("a");
    link.textContent = label + " ↗";
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener";
    return link;
  }
  let previousFocus;
  function showCatalog(open) {
    if (open !== catalog.hidden) return;
    if (open) {
      rememberPassage();
      transcript.remember();
      previousFocus = workspace.contains(document.activeElement) ? document.activeElement : toggle;
    } else {
      previewMotion("off");
      if (pending) finishRequest();
    }
    workspace.inert = open;
    catalog.hidden = !open;
    $(".brand").textContent = open ? "Plainedge" : "Asterfall";
    $(".desk-name span").textContent = open ? "Style guide" : "Survey Table";
    $("#reset").hidden = open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.innerHTML = open ? icon("sidebar") + "Workspace" : icon("collection") + "Components";
    if (open) {
      $("#chapters [aria-pressed=true]").focus();
    } else {
      (previousFocus?.isConnected ? previousFocus : toggle).focus({ preventScroll: true });
      restorePassage();
      transcript.restore();
    }
  }
  toggle.onmousedown = event => event.preventDefault();
  toggle.onclick = () => {
    const current = $("#chapters [aria-pressed=true]").getAttribute("aria-controls");
    location.hash = catalog.hidden ? "components/" + current : "desk";
  };
  $("#returnDesk").onclick = () => { location.hash = "desk"; };
  document.addEventListener("keydown", event => {
    if (catalog.hidden || event.key !== "Escape" || $("dialog[open], :popover-open")) return;
    if ($(".tip:not(.dismissed):is(:focus-within,:hover)")) {
      $(".tip").classList.add("dismissed");
      return;
    }
    if (event.target.matches('input[type="search"]') && event.target.value) return;
    location.hash = "desk";
  });
  for (const chapter of chapters) {
    const { title, iconName } = chapter.dataset;
    const bar = document.createElement("div");
    bar.className = "chapter-heading";
    const heading = document.createElement("h2");
    heading.textContent = title;
    bar.append(heading, referenceLink("Guideline", "guide/" + guidelines[chapter.id] + ".md"));
    if (chapter.id === "artwork") {
      bar.append(referenceLink("Motion", "guide/motion.md"), referenceLink("Assets", "assets/README.md"));
    }
    bar.append(referenceLink("Screenshot", "references/" + chapter.id + ".png"));
    chapter.prepend(bar);
    const button = document.createElement("button");
    if (chapter.id === "settings") {
      const group = document.createElement("div");
      group.textContent = "Interfaces";
      group.className = "interface-label";
      $("#chapters").append(group);
    }
    button.innerHTML = icon(iconName) + title;
    button.setAttribute("aria-controls", chapter.id);
    button.setAttribute("aria-pressed", String(!chapter.hidden));
    button.onclick = () => { location.hash = "components/" + chapter.id; };
    $("#chapters").append(button);
  }

  // Use the live editor so punctuation, links and undo behave as on the desk.
  const opening = [
    "# The Western Gate", "## A watchman’s account",
    "At dusk, the **last watch** climbs the ridge above [Oakhaven](keep.md). A lantern burns in the *western tower*.",
    "> One flame for the road. Two for the river.",
    "### Notes in the margin",
    "The keeper crossed out ~~midnight~~ and wrote `first bell`.",
    "- Repair the lantern before winter.\n- Send word to the Salt Gate."
  ].join("\n\n");
  let pages, currentPage;
  const miniEditor = LiveMarkdown.create($("#exampleEditor"),
    text => { currentPage.markdown = text; }, id => pages[id], openPage);
  function openPage(id) {
    currentPage = pages[id];
    miniEditor.open(currentPage);
  }
  function restoreText() {
    pages = {
      gate: { id: "gate", title: "The Western Gate", markdown: opening },
      keep: { id: "keep", title: "Oakhaven", markdown: "# Oakhaven\n\nThe watch begins at [the western gate](gate.md)." }
    };
    miniEditor.reset();
    openPage("gate");
  }
  $("#restoreText").onclick = restoreText;
  restoreText();

  const title = $("#fieldTitle"), group = $("#fieldGroup"), draft = $("#fieldDraft");
  const defaultFields = { title: title.value, group: group.value, draft: draft.checked };
  let saved = defaultFields;
  function updateFields(message = "Unsaved") {
    const invalid = !title.value.trim();
    title.setAttribute("aria-invalid", String(invalid));
    $("#fieldError").hidden = !invalid;
    $("#exampleSave").disabled = invalid;
    $("#fieldStatus").textContent = draft.checked ? "Draft" : "Canon";
    $("#saveResult").textContent = message;
  }
  function loadFields(fields, message) {
    title.value = fields.title;
    group.value = fields.group;
    draft.checked = fields.draft;
    updateFields(message);
  }
  for (const field of [title, group, draft]) field.oninput = () => updateFields();
  $("#exampleSave").onclick = () => {
    saved = { title: title.value.trim(), group: group.value, draft: draft.checked };
    updateFields("Saved in " + saved.group);
  };
  $("#exampleCancel").onclick = () => loadFields(saved, "Changes discarded");
  $("#exampleNew").onclick = () => {
    loadFields({ ...defaultFields, title: "" }, "New record");
    title.focus();
  };
  $("#exampleReset").onclick = () => loadFields(saved = defaultFields, "Example restored");

  const sample = createWorkspace();
  const entries = [
    ...["varrick", "elin", "order", "oakhaven", "hall"].map(id => {
      const record = sample.records[id];
      return { id, group: record.group, title: record.title, section: "Annals",
        body: record.markdown.split("\n\n")[2].replaceAll("*", "") };
    }),
    ...Object.entries(agents).map(([name, agent]) => ({
      id: name, title: name, section: "Agents", group: "Agents", body: agent.role
    })),
    { id: "winter", title: "A winter crossing", section: "Chronicles", group: "Stories",
      body: "The lantern moved against the wind. From the far bank, the children counted each step." }
  ];
  const divider = $("#sampleSplit");
  const example = divider.parentElement;
  const indexWidth = () => example.firstElementChild.offsetWidth;
  bindDivider(divider, indexWidth, width => {
    const percent = Math.min(55, Math.max(30, Math.round(100 * width / example.clientWidth)));
    example.style.setProperty("--index-width", percent + "%");
    divider.setAttribute("aria-valuenow", percent);
  });

  const tabList = $("#exampleTabs"), results = $("#sampleResults"), find = $("#findSample");
  const tabs = sample.documents;
  let sectionName = "Annals";
  function drawIndex() {
    const subset = entries.filter(item => item.section === sectionName &&
      item.title.toLowerCase().includes(find.value.trim().toLowerCase()));
    results.innerHTML = [...new Set(subset.map(e => e.group))].map(name => {
      const items = subset.filter(e => e.group === name);
      return '<details open><summary>' + name + '<small>' + items.length + '</small></summary>' +
        items.map(item => '<button data-entry="' + item.id + '">' + item.title + '</button>').join("") + '</details>';
    }).join("") || "<p>No matching records.</p>";
    drawTabs();
  }
  function drawTabs() {
    for (const item of results.querySelectorAll("button")) {
      item.setAttribute("aria-pressed", String(item.dataset.entry === tabs.active));
    }
    tabList.innerHTML = tabs.open.map(id => {
      const entry = entries.find(e => e.id === id);
      const active = id === tabs.active;
      return '<div class="tab" data-active="' + active + '"><button aria-pressed="' + active +
        '" data-entry="' + id + '">' + icon(paths[entry.group] ? entry.group : "survey") +
        '<span>' + entry.title + '</span></button><button data-close="' + id + '" aria-label="Close ' +
        entry.title + '">' + icon("close") + '</button></div>';
    }).join("");
    const entry = entries.find(e => e.id === tabs.active);
    $("#sampleBody").innerHTML = entry
      ? '<h3>' + entry.group + '</h3><h2>' + entry.title + '</h2><p>' + entry.body + '</p>'
      : "Choose an entry from the index.";
    const active = tabList.querySelector("[data-active=true]");
    if (active) {
      const item = active.getBoundingClientRect(), row = tabList.getBoundingClientRect();
      if (item.left < row.left) tabList.scrollLeft += item.left - row.left;
      else if (item.right > row.right) tabList.scrollLeft += item.right - row.right;
    }
  }
  $("#navigation nav").onclick = event => {
    if (!event.target.matches("button")) return;
    sectionName = event.target.textContent;
    for (const item of event.currentTarget.children) item.setAttribute("aria-pressed", String(item === event.target));
    find.value = "";
    find.placeholder = "Search " + sectionName;
    drawIndex();
  };
  find.oninput = drawIndex;
  find.onkeydown = event => { if (event.key === "Enter") results.querySelector("button")?.click(); };
  results.onclick = tabList.onclick = event => {
    const item = event.target.closest("button");
    if (!item) return;
    if (item.dataset.close) tabs.close(item.dataset.close);
    else tabs.select(item.dataset.entry);
    drawTabs();
    if (event.currentTarget === tabList) (tabList.querySelector("[aria-pressed=true]") || find).focus();
  };
  drawIndex();

  const history = $("#sampleHistory"), transcriptBox = $("#exampleMessages");
  const composer = $("#exampleComposer"), field = composer.querySelector("textarea");
  const send = composer.querySelector("button");
  let expanded = false;
  function conversation() {
    const chat = sample.chat;
    history.innerHTML = '<div><strong>Lorekeeper</strong><button data-new>' + icon("plus") +
      'New</button></div><small>' + agents.Lorekeeper.role + '</small>' +
      sample.history.Lorekeeper.slice(0, expanded ? undefined : 5).map(id =>
        '<button data-chat="' + id + '" aria-pressed="' + (id === chat.id) + '"><span>' +
        escapeText(sample.chats[id].title) + (sample.current === id ? ' <b>Current</b>' : '') +
        '</span><small>' + sample.chats[id].age + '</small></button>').join("") +
      '<button class="more" aria-expanded="' + expanded + '">' + (expanded ? "Show fewer" : "Show all chats") + '</button>';
    $("#exampleBadge").textContent = chat.id === sample.current ? "Current" : "Viewing";
    $("#olderWarning").hidden = !chat.older;
    transcriptBox.innerHTML = chat.messages.map(m =>
      '<div class="message" data-author="' + m.from + '"><strong>' + m.from +
      '</strong><p>' + escapeText(m.review ? correction.reason : m.text) + '</p></div>'
    ).join("") || "<p>Start a conversation with the Lorekeeper.</p>";
    transcriptBox.scrollTop = transcriptBox.scrollHeight;
    field.value = chat.draft;
    send.disabled = !chat.draft.trim();
  }
  history.onclick = event => {
    const item = event.target.closest("button");
    if (!item) return;
    if (item.hasAttribute("data-new")) sample.newChat("Lorekeeper");
    else if (item.dataset.chat) sample.conversations.select(item.dataset.chat);
    else expanded = !expanded;
    conversation();
    if (item.classList.contains("more")) history.querySelector(".more").focus();
    else field.focus();
  };
  field.oninput = () => {
    sample.chat.draft = field.value;
    send.disabled = !field.value.trim();
  };
  field.onkeydown = e => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      send.click();
    }
  };
  composer.onsubmit = event => {
    event.preventDefault();
    sample.send();
    conversation();
    field.focus();
  };
  sample.conversations.select("Lorekeeper1");
  conversation();

  // Align words within the two sentences. Keep punctuation separate so a new
  // comma doesn't turn a retained word into a deletion.
  function changedWords(before, after) {
    const tokens = [before, after].map(line => Array.from(line.matchAll(/[\p{L}\p{N}’']+|[^\s]/gu)));
    const [a, b] = tokens;
    // Favor longer words as anchors. In the Trial, “must not” moves from
    // “flinch” to “turn”. Keeping both verbs aligned exposes that change.
    const scores = Array.from({ length: a.length + 1 }, () => new Uint32Array(b.length + 1));
    for (let i = a.length - 1; i >= 0; i--) {
      for (let j = b.length - 1; j >= 0; j--) {
        scores[i][j] = a[i][0] === b[j][0] ? a[i][0].length ** 2 + scores[i + 1][j + 1]
          : Math.max(scores[i + 1][j], scores[i][j + 1]);
      }
    }
    const matches = [[], []];
    let i = 0, j = 0;
    while (i < a.length && j < b.length) {
      if (a[i][0] === b[j][0]) {
        matches[0].push(i++);
        matches[1].push(j++);
      } else if (scores[i + 1][j] >= scores[i][j + 1]) i++;
      else j++;
    }
    return [before, after].map((line, side) => {
      const fragment = document.createDocumentFragment();
      const words = tokens[side];
      let start = 0, cursor = 0;
      for (const end of [...matches[side], words.length]) {
        if (end > start) {
          const first = words[start].index;
          const last = words[end - 1];
          fragment.append(line.slice(cursor, first));
          cursor = last.index + last[0].length;
          const highlight = document.createElement("mark");
          highlight.textContent = line.slice(first, cursor);
          fragment.append(highlight);
        }
        start = end + 1;
      }
      fragment.append(line.slice(cursor));
      return fragment;
    });
  }

  const conflict = $("#exampleConflict");
  const record = sample.records.order;
  const source = record.saved.split("\n");
  const line = source.indexOf(correction.original);
  const localEdit = "A novice who hears the echoes must keep still.";
  const [removed, added] = changedWords(correction.original, correction.proposal);
  function diffLine(id, index, content, sign = "", label = "") {
    const row = $(id);
    const gutter = document.createElement("span");
    gutter.className = "line-number";
    gutter.setAttribute("aria-hidden", "true");
    gutter.textContent = index + 1;
    const symbol = document.createElement("span");
    symbol.className = "diff-sign";
    symbol.textContent = sign;
    symbol.setAttribute("aria-hidden", "true");
    const text = row.querySelector("p") || document.createElement("p");
    text.replaceChildren(content);
    if (label) {
      const description = document.createElement("span");
      description.className = "sr-only";
      description.textContent = label + ". ";
      row.replaceChildren(gutter, symbol, description, text);
    } else row.replaceChildren(gutter, symbol, text);
  }
  diffLine("#lineBefore", line - 2, source[line - 2]);
  diffLine("#removedLine", line, removed, "−", "Remove");
  diffLine("#addedLine", line, added, "+", "Insert");
  diffLine("#lineAfter", line + 2, source[line + 2]);
  $("#exampleReview p").textContent = correction.reason;

  function showReview(expanded) {
    const pending = sample.decision === "Pending";
    const reviewing = pending && expanded;
    const changed = pending && !sample.canApply;
    $("#changeLines").hidden = $("#exampleReview").hidden = !reviewing;
    $("#currentLine").hidden = reviewing && !changed;
    $("#currentLine").classList.toggle("local-edit", changed);
    diffLine("#currentLine", line, record.markdown.split("\n")[line], "", changed ? "Your edit" : "");
    $("#exampleMark").textContent = sample.dirty(record) ? "Unsaved" : "Saved";
    $("#conflictWarning").hidden = !changed;
    $("#demo-fold").hidden = !reviewing;
    $("#openReview").hidden = !pending || reviewing;
    $("#demo-reject").hidden = $("#demo-accept").hidden = !reviewing;
    $("#demo-accept").disabled = changed;
    conflict.disabled = !pending;
    $("#demo-outcome").textContent = pending ? (reviewing ? "" : "1 pending suggestion")
      : sample.decision === "Accepted" ? "Accepted · Applied to the record" : "Rejected · No change applied";
  }
  function resetReview() {
    sample.decision = "Pending";
    record.markdown = conflict.checked ? record.saved.replace(correction.original, localEdit) : record.saved;
    showReview(true);
  }
  $("#demo-fold").onclick = () => { showReview(false); $("#openReview").focus(); };
  $("#openReview").onclick = () => { showReview(true); $("#demo-fold").focus(); };
  function resolveReview(accept) {
    sample.decide(accept);
    showReview(false);
    $("#reviewPassage").focus({ preventScroll: true });
  }
  $("#demo-accept").onclick = () => resolveReview(true);
  $("#demo-reject").onclick = () => resolveReview(false);
  $("#restoreReview").onclick = () => { conflict.checked = false; resetReview(); };
  conflict.onchange = resetReview;
  resetReview();

  let count = 1;
  const result = $("#feedbackResult");
  $("#addRecord").onclick = () => { result.textContent = ++count + " example records"; };
  $(".tip").onpointerenter = $(".tip").onfocusin = () => $(".tip").classList.remove("dismissed");
  $("#showHints").onchange = event => { $("#hint").hidden = !event.target.checked; };
  $("#exampleKeys").onclick = () => $("#help").showModal();
  $("#exampleConfirm").onclick = () => $("#resetExample").showModal();
  $("#resetExample").onclick = event => {
    if (!event.target.matches("button")) return;
    if (event.target.classList.contains("primary")) {
      count = 1;
      result.textContent = "One example record";
    }
    $("#resetExample").close();
  };

  const progress = $("#replyProgress");
  let pending;
  function finishRequest() {
    clearTimeout(pending);
    pending = null;
    progress.textContent = "Reply received";
    $("#requestSample").disabled = false;
  }
  $("#requestSample").onclick = () => {
    if (document.body.classList.contains("still")) return finishRequest();
    progress.replaceChildren(createResponseWalk());
    $("#requestSample").disabled = true;
    pending = setTimeout(finishRequest, 1800);
  };

  const label = id => id.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, c => c.toUpperCase());
  $("#landmarkList").innerHTML = [...landmarks, "#stoneBridge"].map(id =>
    '<figure><svg aria-hidden="true" viewBox="-22 -36 44 40" fill="none" stroke-linejoin="round" stroke-linecap="round">' +
    '<use href="' + id + '"' + (id === "#stoneBridge" ? ' transform="translate(-466 -31)"' : '') +
    '/></svg><figcaption>' + label(id.slice(1)) + '</figcaption></figure>').join("");
  $("#iconList").innerHTML = Object.keys(paths).map(id =>
    "<figure>" + icon(id) + "<figcaption>" + label(id) + "</figcaption></figure>").join("");
  let preview = "off", frame;
  function previewMotion(mode) {
    if (preview === mode) return;
    preview = mode;
    const all = mode === "all";
    $("#playWalk").setAttribute("aria-pressed", String(mode === "walk"));
    $("#playWalk").textContent = mode === "walk" ? "Stop preview" : "Preview walk";
    $("#playWalk").disabled = all || document.body.classList.contains("still");
    $("#playAll").setAttribute("aria-pressed", String(all));
    $("#playAll").textContent = all ? "Stop all animations" : "Show all animations";
    $("#walkExample").replaceChildren(...(mode === "off" ? [] : [createResponseWalk()]));
    cancelAnimationFrame(frame);
    const list = $("#landmarkList");
    list.style.removeProperty("--visit");
    if (!all) return;
    // Give every gallery instance the same visit clock, independent of the
    // traveller on the desk. Reuse the route's timing and stepped poses.
    const start = performance.now();
    let previous;
    function tick(now) {
      const step = Math.max(0, Math.floor((now - start) * walkerFps / 1000));
      if (step !== previous) {
        list.style.setProperty("--visit", (step / walkerFps % surveyPause) / surveyPause);
        previous = step;
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }
  $("#playWalk").onclick = () => previewMotion(preview === "walk" ? "off" : "walk");
  $("#playAll").onclick = () => previewMotion(preview === "all" ? "off" : "all");
  function syncMotion() {
    const reduced = document.body.classList.contains("still");
    $("#stillExample").checked = reduced;
    $("#stillExample").disabled = motion.matches;
    $("#playWalk").disabled = reduced || preview === "all";
    $("#playAll").disabled = reduced;
    $("#motionNote").textContent = reduced
      ? "Motion is reduced" + (motion.matches ? " by your system settings." : ".") + " The traveller rests and replies appear immediately."
      : "Preview the traveller alone or play all 16 landmark animations together. The stone bridge stays still.";
    if (reduced) {
      previewMotion("off");
      if (pending) finishRequest();
    }
  }
  $("#stillExample").onchange = () => $("#still").click();
  new MutationObserver(syncMotion).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  motion.addEventListener("change", syncMotion);
  syncMotion();
  function openSection() {
    const [view, section] = location.hash.slice(1).split("/");
    if (view === "desk") {
      document.title = "Survey Table · Asterfall";
      showCatalog(false);
      return;
    }
    const chapter = chapters.find(item => item.id === section) || chapters[0];
    document.title = chapter.dataset.title + " · Plainedge style guide";
    if (chapter.id !== "artwork") previewMotion("off");
    if (chapter.id !== "feedback" && pending) finishRequest();
    for (const sibling of chapters) sibling.hidden = sibling !== chapter;
    for (const entry of $("#chapters").querySelectorAll("button")) {
      entry.setAttribute("aria-pressed", String(entry.getAttribute("aria-controls") === chapter.id));
    }
    specimens.scrollTop = 0;
    showCatalog(true);
  }
  window.addEventListener("hashchange", openSection);
  openSection();
})();
