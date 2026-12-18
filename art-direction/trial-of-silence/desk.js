const $ = selector => document.querySelector(selector);
const escapeText = text => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const paths = {
  panel: "M3 4h18v16H3z M9 4v16",
  keyboard: "M2 5h20v14H2z M6 9h.2m3.8 0h.2m3.8 0h.2m3.8 0h.2M6 12h.2m3.8 0h.2m3.8 0h.2m3.8 0h.2M8 15h8",
  reset: "M4 10a8.5 8.5 0 1 1 1 7M4 4v6h6",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0zm-2 5 6 6",
  save: "M4 3h13l4 4v14H4z M8 3v6h8V3M8 21v-8h9v8",
  send: "M3 3l18 9-18 9 3-9zM6 12h15",
  Characters: "M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0zM4 21a8 7 0 0 1 16 0",
  Factions: "M5 22V3m0 1c5-4 9 4 15 0v10c-6 4-10-4-15 0",
  Places: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0zM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0z",
  book: "M12 6C9 4 5 4 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  close: "M6 6l12 12M6 18 18 6",
  plus: "M5 12h14M12 5v14",
  check: "m4 12 5 5L20 6",
  chat: "M3 4h18v13H10l-6 4v-4H3z"
};
function icon(name) {
  return `<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[name]}"/></svg>`;
}
document.querySelectorAll("[data-icon]").forEach(el => el.insertAdjacentHTML("afterbegin", icon(el.dataset.icon)));

let desk, expanded, positions, collapsed, historyPage;
const article = $("article");
const messages = $("#messages");
const reply = $("#reply");
const search = $("#search");

function section(name) {
  for (const button of document.querySelectorAll("nav button")) {
    const active = button.textContent === name;
    button.setAttribute("aria-pressed", active);
    $("#" + button.textContent).hidden = !active;
  }
}
$("nav").onclick = event => {
  if (event.target.matches("button")) section(event.target.textContent);
};

function renderTree() {
  const query = search.value.trim().toLowerCase();
  const groups = ["Characters", "Factions", "Places"];
  $("#tree").innerHTML = groups.map(group => {
    const matches = Object.values(desk.records).filter(record =>
      record.group === group && record.title.toLowerCase().includes(query));
    if (!matches.length) return "";
    return `<details open><summary>${group}<small>${matches.length}</small></summary>
      ${matches.map(r => `<button data-record="${r.id}" aria-pressed="${r === desk.record}">
        ${icon(group)}<span>${escapeText(r.title)}</span>${r.status === "Draft" ? "<small>Draft</small>" : ""}
      </button>`).join("")}</details>`;
  }).join("") || "<p>No matching records.</p>";
}
search.oninput = renderTree;
search.onkeydown = event => {
  if (event.key === "Enter") $("#tree button")?.click();
};

function renderAgents() {
  const panel = $("#Agents");
  const offset = panel.scrollTop;
  panel.innerHTML = Object.entries(agents).map(([agent, { role }]) => {
    const list = desk.history[agent];
    const more = expanded.has(agent);
    const start = more ? historyPage[agent] || 0 : 0;
    return `<div class="agent">
      <div><strong>${agent}</strong><button data-new="${agent}" aria-label="New chat with ${agent}" title="New chat with ${agent}">${icon("plus")}New</button></div>
      <small>${role}</small>
      ${list.slice(start, start + (more ? 10 : 5)).map(id => {
        const chat = desk.chats[id];
        return `<button data-chat="${id}" aria-pressed="${chat === desk.chat}">
          <span>${escapeText(chat.title)}${id === desk.current ? ' <b>Current</b>' : ""}</span><small>${chat.age}</small></button>`;
      }).join("")}
      ${start ? `<button data-page="${agent}" data-offset="${start - 10}">Newer</button>` : ""}
      ${more && start + 10 < list.length ? `<button data-page="${agent}" data-offset="${start + 10}">Older</button>` : ""}
      ${list.length > 5 ? `<button class="more" data-expand="${agent}" aria-expanded="${more}">${more ? "Show fewer" : "Show " + Math.min(10,list.length) + " chats"}</button>` : ""}
    </div>`;
  }).join("");
  panel.scrollTop = offset;
}

function renderTabs(container, tabs, items, kind) {
  container.innerHTML = tabs.open.map(id => {
    const item = items[id];
    const title = escapeText(item.title);
    const active = tabs.active === id;
    const dirty = kind === "record" && desk.dirty(item);
    return `<div class="tab" data-active="${active}">
      <button data-${kind}="${id}" aria-pressed="${active}" title="${title}">
        ${icon(item.group || "chat")}<span>${title}</span>${dirty ? '<small class="dirty">Unsaved</small>' : ""}</button>
      <button data-close="${id}" aria-label="Close ${title}" ${kind === "record" && tabs.open.length === 1 ? "disabled" : ""}>${icon("close")}</button>
    </div>`;
  }).join("");
  container.querySelector('[data-active="true"]')?.scrollIntoView({ block: "nearest", inline: "nearest" });
}

function updateStatus() {
  const dirty = desk.dirty(desk.record);
  $("#save").disabled = !dirty;
  renderTabs($("#records"), desk.documents, desk.records, "record");
}

// Anchor the first visible block through text reflow. Ignore our own scroll
// events so a temporary clamp at the bottom doesn't replace the anchor.
function trackReading(pane, key, followEnd = false) {
  const blocks = () => pane === article ? pane.querySelectorAll(".heading, .cm-line") : pane.children;
  let restoredTop;
  function remember() {
    if (pane.scrollTop === restoredTop) return;
    if (followEnd && pane.scrollHeight - pane.clientHeight - pane.scrollTop <= 1) {
      delete positions[key()];
    } else {
      const top = pane.getBoundingClientRect().top;
      const rows = Array.from(blocks());
      const index = rows.findIndex(el => el.getBoundingClientRect().bottom > top);
      if (index < 0) return;
      const rect = rows[index].getBoundingClientRect();
      positions[key()] = [index, (top - rect.top) / rect.height];
    }
    restoredTop = undefined;
  }
  function restore() {
    const [index, fraction] = positions[key()] || [0, 0];
    const block = blocks()[index];
    if (!block) return;
    const rect = block.getBoundingClientRect();
    const offset = pane.scrollTop + rect.top - pane.getBoundingClientRect().top;
    pane.scrollTop = followEnd && !positions[key()] ? pane.scrollHeight : offset + fraction * rect.height;
    restoredTop = pane.scrollTop;
  }
  pane.onscroll = remember;
  new ResizeObserver(restore).observe(pane);
  return { remember, restore };
}
const { remember: rememberPassage, restore: restorePassage } = trackReading(article, () => desk.record.id);
const transcript = trackReading(messages, () => "transcript", true);

const editor = LiveMarkdown.create($("#editor"), markdown => {
  const wasDirty = desk.dirty(desk.record);
  const oldTitle = desk.record.title;
  desk.record.markdown = markdown;
  const renamed = oldTitle !== desk.record.title;
  if (renamed) {
    renderTree();
    if (desk.record.id === "order" && $("#passage span")) $("#passage span").textContent = desk.record.title;
  }
  if (renamed || wasDirty !== desk.dirty(desk.record)) updateStatus();
  if (desk.record.id === "order" && desk.decision === "Pending") updateReview();
}, id => Object.hasOwn(desk.records, id) ? desk.records[id] : null, openRecord);

function renderRecord() {
  const r = desk.record;
  $("#crumb").textContent = "Annals   /   " + r.group;
  $("#status").textContent = r.status;
  updateStatus();
  $(".heading small").textContent = r.group;
  editor.open(r);
  restorePassage();
  document.querySelectorAll("#tree button").forEach(button => {
    button.setAttribute("aria-pressed", button.dataset.record === r.id);
  });
}
$("#save").onclick = () => {
  desk.save();
  if (document.activeElement === $("#save")) editor.focus();
  updateStatus();
};


function review() {
  return `<div class="review">
    <button id="passage">${icon("book")}<span>${escapeText(desk.records.order.title)}</span> · ${rite}</button>
    <small>Original</small><p>${correction.original}</p>
    <small>Suggestion</small><p>${correction.proposal}</p>
    <p class="reason">${correction.reason}</p>
    <div id="outcome" role="status"></div>
  </div>`;
}
function updateReview() {
  if (!$("#outcome")) return;
  $("#outcome").innerHTML = desk.decision === "Pending"
    ? `<button id="accept" ${desk.canApply ? "" : "disabled"}>${icon("check")}Accept</button>
       <button id="reject">${icon("close")}Reject</button>
       ${desk.canApply ? "" : "<p>The original sentence has changed or appears twice. Review the passage before applying.</p>"}`
    : desk.decision === "Accepted" ? "Accepted · Applied to the record" : "Rejected · No change applied";
}

function renderChat() {
  const c = desk.chat;
  renderTabs($("#discussions"), desk.conversations, desk.chats, "chat");
  renderAgents();
  $("#chatInfo").innerHTML = c ? `${icon("book")}<strong>${c.agent}</strong>
    <span class="badge">${c.id === desk.current ? "Current" : "Viewing"}</span>
    <button data-new="${c.agent}" aria-label="New chat" title="New chat">${icon("plus")}</button>` : "";
  $("#warning").hidden = !c?.older;
  $("form").hidden = !c;
  if (!c) {
    messages.innerHTML = '<button id="browse">Browse agent histories</button>';
    return;
  }
  reply.value = c.draft;
  reply.placeholder = "Reply to the " + c.agent + "…";
  $("#send").disabled = !c.draft.trim();
  messages.innerHTML = c.messages.map(message => `
    <div class="message" data-author="${message.from}">
      <strong>${message.from}</strong>
      ${message.review ? review() : `<p>${escapeText(message.text)}</p>`}
    </div>`).join("") || "<p>Start a conversation with the " + c.agent + ".</p>";
  updateReview();
  delete positions.transcript;
  transcript.restore();
}
reply.oninput = () => {
  desk.chat.draft = reply.value;
  $("#send").disabled = !reply.value.trim();
};
$("form").onsubmit = event => {
  event.preventDefault();
  desk.send();
  historyPage[desk.chat.agent] = 0;
  renderChat();
  reply.focus();
};

function openRecord(id) {
  if (article.contains(document.activeElement)) document.activeElement.blur();
  rememberPassage();
  desk.documents.select(id);
  renderRecord();
  if (narrow.matches) toggleSidebar(false);
  $("#records [aria-pressed=true]").focus();
}
function showRite() {
  openRecord("order");
  const source = desk.record.markdown;
  const sentence = desk.decision === "Accepted" ? correction.proposal : correction.original;
  const start = source.indexOf(sentence);
  const heading = source.indexOf("## " + rite);
  editor.placeCaret(start >= 0 ? start + sentence.length : Math.max(0, heading));
  if (heading >= 0) {
    const line = source.slice(0, heading).split("\n").length;
    positions[desk.record.id] = [line, 0];
    restorePassage();
  }
}
document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const data = button.dataset;
  if (data.record) openRecord(data.record);
  if (data.expand || data.page) {
    const agent = data.expand || data.page;
    historyPage[agent] = Number(data.offset || 0);
    if (data.expand && expanded.has(agent)) expanded.delete(agent);
    else expanded.add(agent);
    renderAgents();
    const group = $('#Agents [data-expand="' + agent + '"]').closest(".agent");
    if (data.page) group.querySelector("[data-chat]").focus();
    else if (expanded.has(agent)) group.querySelectorAll("[data-chat]")[5].focus();
    else group.querySelector("[data-expand]").focus();
  }
  if (data.chat || data.new) {
    if (data.chat) desk.conversations.select(data.chat);
    else {
      historyPage[data.new] = 0;
      desk.newChat(data.new);
    }
    renderChat();
    if (narrow.matches) toggleSidebar(false);
    (data.new ? reply : $("#discussions [aria-pressed=true]")).focus();
  }
  if (data.close) {
    if (desk.records[data.close]) {
      rememberPassage();
      desk.documents.close(data.close);
      renderRecord();
      $("#records [aria-pressed=true]").focus();
    } else {
      desk.conversations.close(data.close);
      renderChat();
      ($("#discussions [aria-pressed=true]") || $("#browse")).focus();
    }
  }
  if (button.id === "browse") browseAgents();
  if (button.id === "passage") showRite();
  if (button.id === "accept" || button.id === "reject") {
    desk.decide(button.id === "accept");
    showRite();
    updateReview();
    transcript.restore();
  }
});

const narrow = matchMedia("(max-width: 66rem)");
const split = $("#split");
let chatWidth;
function resize(width) {
  const total = $("main").clientWidth - (narrow.matches ? 0 : $("#sidebar").offsetWidth) - split.offsetWidth;
  const min = Math.min(total * .45, 320);
  const max = total - Math.min(total * .5, 385);
  chatWidth = Math.min(max, Math.max(min, width ?? total * .39));
  $("#chat").style.width = chatWidth + "px";
  restorePassage();
  transcript.restore();
  for (const [key, value] of Object.entries({ min, max, now: chatWidth })) {
    split.setAttribute("aria-value" + key, Math.round(value));
  }
}
function toggleSidebar(show) {
  const sidebar = $("#sidebar");
  if (!show && sidebar.contains(document.activeElement)) $("#navigation").focus();
  sidebar.hidden = !show;
  $("#navigation").setAttribute("aria-expanded", show);
  resize(chatWidth);
}
$("#navigation").onclick = () => {
  collapsed = !$("#sidebar").hidden;
  toggleSidebar(!collapsed);
};
narrow.onchange = () => toggleSidebar(!narrow.matches && !collapsed);
window.onresize = () => resize(chatWidth);
split.onpointerdown = event => {
  event.preventDefault();
  split.setPointerCapture(event.pointerId);
};
split.onpointermove = event => {
  if (split.hasPointerCapture(event.pointerId)) resize($("main").getBoundingClientRect().right - event.clientX);
};
split.onkeydown = event => {
  if (["ArrowLeft","ArrowRight"].includes(event.key)) {
    event.preventDefault();
    resize(chatWidth + (event.key === "ArrowLeft" ? 24 : -24));
  }
};
function browseAgents() {
  collapsed = false;
  toggleSidebar(true);
  section("Agents");
  $("#Agents button").focus();
}

$("#shortcuts").onclick = () => $("#help").showModal();
$("#reset").onclick = () => $("#confirmReset").showModal();
document.querySelectorAll("dialog button").forEach(button => {
  button.onclick = () => button.closest("dialog").close();
});
$("#restart").onclick = () => {
  $("#confirmReset").close();
  reset();
  $("#records [aria-pressed=true]").focus();
};
document.onkeydown = event => {
  if ($("dialog[open]") || event.isComposing) return;
  const key = event.key.toLowerCase();
  const typing = event.target.isContentEditable || event.target.matches("textarea, input, select");
  if (event.ctrlKey && key === "b") $("#navigation").click();
  else if (event.ctrlKey && key === "s") $("#save").click();
  else if (event.ctrlKey && key === "e") editor.focus();
  else if (event.altKey && key === "a") browseAgents();
  else if (event.altKey && key === "r" && desk.chat) reply.focus();
  else if (event.ctrlKey && key === "enter" && event.target === reply) $("#send").click();
  else if (!typing && key === "?") $("#shortcuts").click();
  else if (!typing && key === "/") {
    collapsed = false;
    toggleSidebar(true);
    section("Annals");
    search.focus();
    search.select();
  } else return;
  event.preventDefault();
};

function reset() {
  desk = createWorkspace();
  expanded = new Set();
  historyPage = {};
  editor.reset();
  positions = {};
  collapsed = false;
  search.value = "";
  section("Annals");
  toggleSidebar(!narrow.matches);
  renderTree();
  renderRecord();
  renderChat();
  $("#tree").scrollTop = $("#Agents").scrollTop = 0;
  resize();
}
reset();
