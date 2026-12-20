const $ = selector => document.querySelector(selector);
const escapeText = text => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const paths = {
  sidebar: "M3 4h18v16H3zM9 4v16M16 9l-3 3 3 3",
  frame: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M8 8h8v8H8z",
  folio: "M3 5h18v14H3z M3 6l9 7 9-7 M3 19l6-8m6 0 6 8",
  register: "M5 4h14v17H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14M3 19q0-2 2-2h14 M9 3v10l3-3 3 3V3",
  survey: "M12 2v5m0 10v5M2 12h5m10 0h5M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0zM16 8l-3 5-5 3 3-5z",
  options: "M3 6h3m4 0h11M3 12h11m4 0h3M3 18h5m4 0h9M6 6l2-3 2 3-2 3zM14 12l2-3 2 3-2 3zM8 18l2-3 2 3-2 3z",
  keyboard: "M2 5h20v14H2z M6 9h.2m3.8 0h.2m3.8 0h.2m3.8 0h.2M6 12h.2m3.8 0h.2m3.8 0h.2m3.8 0h.2M8 15h8",
  reset: "M4 10a8.5 8.5 0 1 1 1 7M4 4v6h6",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0zm-2 5 6 6",
  save: "M3 21L16 8M7 17C7 7 15 3 22 2l-2 6-4 1 3 1c-3 5-7 7-12 7z",
  Characters: "M4 19l3-4-1-6 3-5 3-2 3 2 3 5-1 6 3 4-6 3V12l3-2H7l3 2v10zM12 2v6",
  Factions: "M5 22V3m0 1c5-4 9 4 15 0v10c-6 4-10-4-15 0",
  Places: "M2 20L10 5l5 9 3-5 5 11zM7 11l3 1 2-2M15 14l2 4",
  close: "M6 6l12 12M6 18 18 6",
  plus: "M5 12h14M12 5v14",
  check: "m4 12 5 5L20 6"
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
const direction = $("#direction");
const note = $("#note");
const groups = ["Characters", "Factions", "Places"];
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const previewButton = $("#previewWalk");
const previewSlot = $("#walkPreview");
let groupFilter, folded, surveyResponse;

function applyMotion() {
  document.body.classList.toggle("still", $("#still").checked || motion.matches);
  if (document.body.classList.contains("still")) {
    setWalkPreview(false);
    finishSurveyResponse();
  }
}
$("#still").onchange = applyMotion;
motion.onchange = applyMotion;
applyMotion();

// The controls stay mounted when the working area changes size.
$("#minimal").onmousedown = event => event.preventDefault();
$("#minimal").onclick = () => {
  rememberPassage();
  transcript.remember();
  setWalkPreview(false);
  finishSurveyResponse();
  const on = document.body.classList.toggle("minimal");
  $("#minimal").setAttribute("aria-pressed", on);
  resize();
};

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
  const register = direction.value === "register";
  $("#indexKeys").innerHTML = register ? [null, ...groups].map(group =>
    `<button data-group="${group || ""}" aria-pressed="${groupFilter === group}">${group || "All"}</button>`).join("") : "";
  $("#tree").innerHTML = groups.map(group => {
    if (groupFilter && groupFilter !== group) return "";
    const matches = Object.values(desk.records).filter(record =>
      record.group === group && record.title.toLowerCase().includes(query));
    if (!matches.length) return "";
    return `<details open><summary>${group}<small>${matches.length}</small></summary>
      ${matches.map(r => `<button data-record="${r.id}" aria-pressed="${r === desk.record}">
        ${direction.value === "survey" ? "" : icon(group)}<span>${escapeText(r.title)}</span>${r.status === "Draft" ? "<small>Draft</small>" : ""}
      </button>`).join("")}</details>`;
  }).join("") || "<p>No matching records.</p>";
}
$("#indexKeys").onclick = event => {
  const group = event.target.dataset.group;
  if (group === undefined) return;
  groupFilter = group || null;
  renderTree();
  $("#tree").scrollTop = 0;
  $('#indexKeys [aria-pressed=true]').focus();
};
search.oninput = () => {
  groupFilter = null;
  renderTree();
};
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
        ${icon(item.group || direction.value)}<span>${title}</span>${dirty ? '<small class="dirty">Unsaved</small>' : ""}</button>
      <button data-close="${id}" aria-label="Close ${title}" ${kind === "record" && tabs.open.length === 1 ? "disabled" : ""}>${icon("close")}</button>
    </div>`;
  }).join("");
  container.querySelector('[data-active="true"]')?.scrollIntoView({ block: "nearest", inline: "nearest" });
}

function updateStatus() {
  const dirty = desk.dirty(desk.record);
  $("#mark").innerHTML = icon(dirty ? "save" : "check") + (dirty ? "Unsaved" : "Saved");
  $("#save").disabled = !dirty;
  renderTabs($("#records"), desk.documents, desk.records, "record");
}

// Anchor the first visible block through text reflow. Ignore our own scroll
// events so a temporary clamp at the bottom doesn't replace the anchor.
function trackReading(pane, key, followEnd = false) {
  function bounds(index) {
    if (pane !== article) return pane.children[index]?.getBoundingClientRect();
    return index ? editor.lineBounds(index) : pane.firstElementChild.getBoundingClientRect();
  }
  let restoredTop;
  function remember() {
    if (pane.scrollTop === restoredTop) return;
    if (followEnd && pane.scrollHeight - pane.clientHeight - pane.scrollTop <= 1) {
      delete positions[key()];
    } else {
      const top = pane.getBoundingClientRect().top;
      const index = pane === article ? editor.lineAtHeight(top)
        : Array.from(pane.children).findIndex(el => el.getBoundingClientRect().bottom > top);
      if (index < 0) return;
      const rect = bounds(index);
      positions[key()] = [index, (top - rect.top) / rect.height];
    }
    restoredTop = undefined;
  }
  function restore() {
    const [index, fraction] = positions[key()] || [0, 0];
    const rect = bounds(index);
    if (!rect) return;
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
    <div class="source"><button id="passage">${icon(direction.value)}<span>${escapeText(desk.records.order.title)}</span> · ${rite}</button>
    ${direction.value === "folio" ? "" : '<button id="fold">Fold</button>'}</div>
    <div><small>Original</small><p>${correction.original}</p></div>
    <div><small>Suggestion</small><p>${correction.proposal}</p></div>
    <p class="reason">${correction.reason}</p>
    <div id="outcome" role="status"></div>
  </div>`;
}
function placeReview() {
  const slot = $("#attachment");
  note.hidden = true;
  note.replaceChildren();
  if (!slot) return;
  if (direction.value === "folio") slot.innerHTML = review();
  else {
    const label = direction.value === "register" ? "Footnote" : "Compare readings";
    slot.innerHTML = `<button id="unfold" aria-controls="note" aria-expanded="${!folded}">${icon(direction.value)}${label} · ${rite}</button>`;
    note.innerHTML = review();
  }
  updateReview();
  if (direction.value !== "folio" && !folded) openNote();
}

// Move only if opening the note would cover the sentence the reader was
// looking at. A writer consulting a different passage should stay there.
function openNote() {
  folded = false;
  $("#unfold").setAttribute("aria-expanded", true);
  const sentence = desk.decision === "Accepted" ? correction.proposal : correction.original;
  const source = desk.record.markdown;
  const start = source.indexOf(sentence);
  const line = source.slice(0, start).split("\n").length;
  const rect = start >= 0 && desk.record.id === "order" && editor.lineBounds(line);
  const before = article.getBoundingClientRect();
  note.hidden = false;
  note.scrollTop = 0;
  if (rect && rect.top >= before.top && rect.top < before.bottom &&
      rect.top + rect.height > article.getBoundingClientRect().bottom) {
    const heading = source.lastIndexOf("## " + rite, start);
    positions.order = [heading < 0 ? line : source.slice(0, heading).split("\n").length, 0];
    restorePassage();
    // At larger type sizes the whole opening of the rite can exceed a page.
    const after = editor.lineBounds(line);
    if (after.top + after.height > article.getBoundingClientRect().bottom) {
      positions.order = [line, 0];
      restorePassage();
    }
  }
}
function updateReview() {
  if (!$("#outcome")) return;
  $("#outcome").innerHTML = desk.decision === "Pending"
    ? `<button id="accept" ${desk.canApply ? "" : "disabled"}>${icon("check")}Accept</button>
       <button id="reject">${icon("close")}Reject</button>
       ${desk.canApply ? "" : "<p>The original sentence has changed or appears twice. Review the passage before applying.</p>"}`
    : desk.decision === "Accepted" ? "Accepted · Applied to the record" : "Rejected · No change applied";
}

// Limit sideways drift to about five pixels at either end of a long letter.
const paperSizes = new ResizeObserver(entries => {
  for (const { target, borderBoxSize } of entries) {
    const height = borderBoxSize[0].blockSize;
    target.style.setProperty("--tilt-scale", Math.min(1, 400 / height));
  }
});
function observePapers() {
  paperSizes.disconnect();
  if (direction.value === "survey") {
    messages.querySelectorAll(".message").forEach(sheet => paperSizes.observe(sheet));
  }
}

// Chromium scales URL-referenced motion paths differently from their SVG
// at non-default zoom. Reuse the trail coordinates directly for the walker.
const surveyTrail = $("#surveyTrail");
const surveyWalker = $("#surveyChart .traveller");
surveyWalker.style.offsetPath = `path("${surveyTrail.getAttribute("d").replace(/\s+/g, " ")}")`;
const replyMap = $("#surveyResponse").content;
replyMap.querySelector(".traveller").append(surveyWalker.querySelector(".walker").cloneNode(true));

// Frame the map at a consistent scale and turn the walker around inside the
// faded edges. The trail runs west to east, so each x has one path distance.
function trailDistance(x, length) {
  let start = 0, end = length;
  while (end - start > .25) {
    const mid = (start + end) / 2;
    if (surveyTrail.getPointAtLength(mid).x < x) start = mid;
    else end = mid;
  }
  return start;
}

const landmarks = [
  "#windmill", "#wizardTower", "#caravanCamp", "#village", "#shrine", "#ruin",
  "#druidGrove", "#smithy", "#watchtower", "#cave", "#monastery", "#graveyard",
  "#inn", "#watermill", "#keep", "#standingStones"
];
const surveySpeed = 16.2; // CSS pixels per second on both maps
const surveyPause = 4.5; // seconds at each landmark
const landmarkClearance = 304; // SVG path units, roughly two stops
const walkerFps = 6;
const markerTolerance = .02; // SVG units, for rounding of CSS percentages
let stops, lastDistance;
function placeLandmarks(length) {
  return Array.from($("#surveyStops").children).map(current => {
    const x = current.x.baseVal.value;
    const distance = trailDistance(x, length);
    const { y } = surveyTrail.getPointAtLength(distance);
    const marker = document.createElementNS(current.namespaceURI, "circle");
    marker.setAttribute("cx", x);
    marker.setAttribute("cy", y);
    marker.setAttribute("r", 2.6);
    current.setAttribute("y", y - 5);
    const spare = current.cloneNode();
    spare.setAttribute("opacity", 0);
    current.after(spare, marker);
    return { distance, current, spare };
  });
}

function trailPosition(traveller) {
  return getComputedStyle(traveller).getPropertyValue("--trail-position");
}

function walkerDistance(length) {
  return parseFloat(trailPosition(surveyWalker)) * length / 100;
}

// Animate the silhouette in local coordinates, with the ground at y = 0.
// The planted foot moves back one step as the body advances by that distance.
function poseWalker(figure, phase, walking, breath, direction) {
  const swing = Math.sin(phase * 2 * Math.PI);
  const rise = .45 * swing ** 2 * walking + .4 * breath * (1 - walking);
  function leg(cycle, rest) {
    const planted = cycle < .5;
    const lift = planted ? 0 : -Math.sin(cycle * 2 * Math.PI) * walking;
    const stride = planted ? 3.5 - 14 * cycle : 3.5 * Math.cos(cycle * 2 * Math.PI);
    const foot = rest + walking * (stride - rest);
    const knee = foot / 2 + .45 + lift * 2;
    return `M0 -7 L${knee} ${-3.5 - lift} L${foot} ${-2 * lift} h1.15`;
  }
  figure.legs.setAttribute("d", leg(phase, -2) + leg((phase + .5) % 1, 1.5));
  figure.body.setAttribute("transform", `translate(0 ${-rise}) rotate(${walking * 6 + breath * 2} 0 -7)`);
  const reach = Math.cos(phase * 2 * Math.PI) * walking;
  figure.arm.setAttribute("d", `M0 ${-11 - rise} L${-3 - reach} -8 L${-3.6 - reach * 2} -5.6`);

  // Plant the staff, then lift and carry it forward with the hand.
  const carry = Math.max(0, (phase - .3) / .7) * Math.PI;
  const tip = 6 + walking * (phase < .3 ? 3.2 - 14 * phase : 1.1 - 2.1 * Math.cos(carry));
  const lift = 2 * walking * Math.sin(carry);
  const hand = 5.5 + reach;
  const gripY = -9.6 - rise;
  const top = hand + (hand - tip) * 2.9 / (-lift - gripY);
  figure.grip.setAttribute("d", `M.6 ${-11 - rise} L${hand - 2.2} ${gripY + 1} L${hand} ${gripY}`);
  figure.staff.setAttribute("d", `M${top} ${gripY - 2.9} L${tip} ${-lift}`);
  figure.root.setAttribute("transform", `translate(0 5) scale(${direction} 1)`);
}

function walkerParts(traveller) {
  const root = traveller.querySelector(".walker");
  const figure = { root };
  for (const part of ["legs", "arm", "body", "grip", "staff"]) figure[part] = root.querySelector("." + part);
  return figure;
}

// Ease into a planted stance and a gentle breath during each visit.
function walkingWeight(gap) {
  const mix = Math.max(0, Math.min(1, (gap + .12) / .27));
  return mix * mix * (3 - 2 * mix);
}

// Send the walker's sampled visit progress to this particular SVG instance.
// Other stops and the other map can be using the same drawing.
function landmarkAnimator() {
  let active;
  return (location, elapsed) => {
    if (active !== location) {
      active?.style.removeProperty("--visit");
      active = location;
    }
    active?.style.setProperty("--visit", elapsed / surveyPause);
  };
}

surveyWalker.addEventListener("animationstart", () => {
  const [trip] = surveyWalker.getAnimations();
  if (!trip) return;
  const figure = walkerParts(surveyWalker);
  const animateVisit = landmarkAnimator();
  const length = surveyTrail.getTotalLength();
  lastDistance = walkerDistance(length);
  for (const stop of stops) stop.passed = false;
  let lastFrame;
  function draw() {
    const { progress, duration, currentIteration } = trip.effect.getComputedTiming();
    if (progress === null || trip.playState === "finished") {
      animateVisit();
      surveyWalker.style.removeProperty("offset-distance");
      poseWalker(figure, 0, 0, 0, 1);
      return;
    }
    requestAnimationFrame(draw);
    const frame = Math.floor(trip.currentTime * walkerFps / 1000);
    if (frame === lastFrame) return;
    lastFrame = frame;
    const position = trailPosition(surveyWalker);
    surveyWalker.style.offsetDistance = position;
    const direction = currentIteration % 2 ? -1 : 1;
    const time = progress * duration / 1000;
    let gap = Math.min(time, duration / 1000 - time);
    let visiting, elapsed;
    for (const { arrival, current } of stops) {
      if (arrival === undefined) continue;
      gap = Math.min(gap, Math.max(arrival - time, time - arrival - surveyPause));
      if (time >= arrival && time <= arrival + surveyPause) {
        visiting = current;
        elapsed = direction > 0 ? time - arrival : arrival + surveyPause - time;
      }
    }
    animateVisit(visiting, elapsed);
    const walking = walkingWeight(gap);
    const distance = parseFloat(position) * length / 100;
    trackLandmarks(distance);
    const cycles = direction * distance / 14;
    poseWalker(figure, cycles - Math.floor(cycles), walking, Math.sin(time * 4), direction);
  }
  draw();
});

function changeLandmark(stop, index) {
  // Keep the next two stops in either direction visually distinct.
  const nearby = stops.slice(Math.max(0, index - 2), index + 3).map(s => s.current.getAttribute("href"));
  const choices = landmarks.filter(kind => !nearby.includes(kind));
  stop.spare.setAttribute("href", choices[Math.floor(Math.random() * choices.length)]);
  stop.spare.removeAttribute("opacity");
  stop.current.setAttribute("opacity", 0);
  [stop.current, stop.spare] = [stop.spare, stop.current];
}

function trackLandmarks(distance) {
  stops.forEach((stop, index) => {
    // Count a departure in either direction, including a skipped sample.
    const away = distance - stop.distance;
    const previous = lastDistance - stop.distance;
    if (Math.abs(away) > markerTolerance &&
        (Math.abs(previous) <= markerTolerance || previous * away < 0)) {
      stop.passed = true;
    }
    // A turnaround near the marker keeps its replacement pending.
    if (stop.passed && Math.abs(away) >= landmarkClearance) {
      changeLandmark(stop, index);
      stop.passed = false;
    }
  });
  lastDistance = distance;
}

// Flat sections of the timing curve hold the walker at each marker. The same
// curve runs backwards on the return leg, with no change to travel speed.
function timeSurveyTrip(target, length, start, end) {
  const secondsPerUnit = surveyTrail.getScreenCTM().a / surveySpeed;
  const visits = stops.filter(stop => stop.distance > start && stop.distance < end);
  const duration = (end - start) * secondsPerUnit + visits.length * surveyPause;
  const [trip] = surveyWalker.getAnimations();
  const timing = trip?.effect.getComputedTiming();
  const returning = timing && timing.currentIteration % 2;
  const distance = trip ? Math.max(start, Math.min(end, walkerDistance(length))) : start;
  let elapsed = (distance - start) * secondsPerUnit;
  const curve = ["0"];
  visits.forEach((stop, index) => {
    const progress = (stop.distance - start) / (end - start);
    const arrival = (stop.distance - start) * secondsPerUnit + index * surveyPause;
    curve.push(`${progress} ${100 * arrival / duration}% ${100 * (arrival + surveyPause) / duration}%`);
    // Preserve the time already spent waiting when resizing during a visit.
    if (trip && stop.arrival !== undefined && Math.abs(distance - stop.distance) < markerTolerance) {
      const waited = timing.progress * timing.duration / 1000 - stop.arrival;
      elapsed = arrival + Math.max(0, Math.min(surveyPause, waited));
    } else if (distance > stop.distance) elapsed += surveyPause;
    stop.arrival = arrival;
  });
  curve.push("1");
  target.style.setProperty("--start", 100 * start / length + "%");
  target.style.setProperty("--end", 100 * end / length + "%");
  target.style.setProperty("--trip-duration", duration + "s");
  target.style.setProperty("--trip-timing", `linear(${curve.join(", ")})`);
  if (trip) trip.currentTime = (returning ? 2 * duration - elapsed : elapsed) * 1000;
  // Resizing shouldn't create a departure or cancel a pending fade on the route.
  lastDistance = walkerDistance(length);
  for (const stop of stops) {
    if (!visits.includes(stop)) {
      stop.passed = false;
      stop.arrival = undefined;
    }
  }
}

new ResizeObserver(([{ target, contentRect: { width, height } }]) => {
  if (!width || !height) return;
  const span = Math.min(2440, 52 * width / height);
  const left = 460 - span / 2;
  surveyTrail.ownerSVGElement.setAttribute("viewBox", `${left} 0 ${span} 52`);
  // Match the two maps' SVG scale before enlarging the chat figure by 25%.
  $("#chat").style.setProperty("--map-unit", Math.min(width / span, height / 52) + "px");
  const inset = Math.min(span * .1, 90) + 7;
  const length = surveyTrail.getTotalLength();
  const start = trailDistance(left + inset, length);
  const end = trailDistance(left + span - inset, length);
  stops ??= placeLandmarks(length);
  timeSurveyTrip(target, length, start, end);
}).observe($("#surveyChart"));

// A second copy of the same landscape makes the narrow window loop seamlessly.
// Only the scenery moves. Follow the trail's alternating 60-unit quadratic
// bends vertically so the path stays under the walker's feet.
let replyLandmark = 0;
function createResponseWalk() {
  const indicator = replyMap.firstElementChild.cloneNode(true);
  const scenery = indicator.querySelector(".scenery");
  const figure = walkerParts(indicator);
  const animateVisit = landmarkAnimator();
  const origin = 60, tileWidth = 480;
  const visits = Array.from(scenery.querySelectorAll(".destination"), (destination, index) => {
    destination.setAttribute("href", landmarks[(replyLandmark + index) % landmarks.length]);
    return { destination, distance: destination.transform.baseVal.getItem(0).matrix.e - origin };
  });
  replyLandmark = (replyLandmark + 1) % landmarks.length;
  const copy = scenery.firstElementChild.cloneNode(true);
  copy.setAttribute("transform", `translate(${tileWidth} 0)`);
  scenery.append(copy);

  const start = performance.now();
  let lastFrame = 0, distance = 0, departAt = -Infinity, visiting;
  function draw(now) {
    if (!indicator.isConnected) return;
    requestAnimationFrame(draw);
    const frame = Math.floor((now - start) * walkerFps / 1000);
    if (frame <= lastFrame) return;
    const speed = surveySpeed / scenery.ownerSVGElement.getScreenCTM().a;
    const time = frame / walkerFps;
    // Consume elapsed travel time up to each stop, even after skipped frames.
    let cursor = Math.max(lastFrame / walkerFps, departAt);
    while (cursor < time) {
      const arrival = cursor + (visits[0].distance - distance) / speed;
      if (arrival > time) {
        distance += (time - cursor) * speed;
        break;
      }
      const stop = visits.shift();
      visiting = stop.destination;
      distance = stop.distance;
      stop.distance += tileWidth;
      visits.push(stop);
      departAt = arrival + surveyPause;
      cursor = departAt;
    }
    lastFrame = frame;
    const x = origin + distance % tileWidth;
    const u = x % 60 / 60;
    const y = (Math.floor(x / 60) % 2 ? -14 : 14) * u * (1 - u);
    scenery.setAttribute("transform", `translate(${-x} ${y})`);
    animateVisit(time < departAt ? visiting : undefined, time - departAt + surveyPause);
    const gap = Math.min((visits[0].distance - distance) / speed,
      Math.max(departAt - surveyPause - time, time - departAt));
    poseWalker(figure, (distance / 14) % 1, walkingWeight(gap), Math.sin(time * 4), 1);
  }
  poseWalker(figure, 0, 1, 0, 1);
  requestAnimationFrame(draw);
  return indicator;
}

function setWalkPreview(on) {
  previewButton.setAttribute("aria-pressed", on);
  previewButton.title = on ? "Stop preview" : "Preview the response animation";
  previewButton.querySelector("span").textContent = on ? "Stop preview" : "Preview walk";
  previewSlot.replaceChildren();
  if (on && !surveyResponse) {
    const preview = createResponseWalk();
    preview.querySelector("span").textContent = "Response preview";
    previewSlot.append(preview);
  }
}
previewButton.onclick = () => setWalkPreview(previewButton.getAttribute("aria-pressed") !== "true");

// The preview never changes the scripted reply timer or conversation history.
function finishSurveyResponse() {
  if (!surveyResponse) return;
  const { indicator, answer, timer } = surveyResponse;
  clearTimeout(timer);
  indicator.replaceWith(answer);
  surveyResponse = null;
  if (previewButton.getAttribute("aria-pressed") === "true") setWalkPreview(true);
  transcript.restore();
}
function previewSurveyResponse() {
  const answer = messages.lastElementChild.querySelector("p");
  previewSlot.replaceChildren();
  const indicator = createResponseWalk();
  answer.replaceWith(indicator);
  surveyResponse = { indicator, answer, timer: setTimeout(finishSurveyResponse, 1800) };
}

function renderChat(responding = false) {
  finishSurveyResponse();
  const c = desk.chat;
  renderTabs($("#discussions"), desk.conversations, desk.chats, "chat");
  renderAgents();
  $("#chatInfo").innerHTML = c ? `${icon(direction.value)}<strong>${c.agent}</strong>
    <span class="badge">${c.id === desk.current ? "Current" : "Viewing"}</span>
    <button data-new="${c.agent}" aria-label="New chat" title="New chat">${icon("plus")}New</button>` : "";
  $("#warning").hidden = !c?.older;
  $("form").hidden = !c;
  if (!c) {
    setWalkPreview(false);
    paperSizes.disconnect();
    messages.innerHTML = '<button id="browse">Browse agent histories</button>';
    placeReview();
    return;
  }
  reply.value = c.draft;
  reply.placeholder = "Reply to the " + c.agent + "…";
  $("#send").disabled = !c.draft.trim();
  messages.innerHTML = c.messages.map(message => `
    <div class="message" data-author="${message.from}">
      <strong>${message.from}</strong>
      ${message.review ? '<div id="attachment"></div>' : `<p>${escapeText(message.text)}</p>`}
    </div>`).join("") || "<p>Start a conversation with the " + c.agent + ".</p>";
  if (responding) previewSurveyResponse();
  placeReview();
  observePapers();
  delete positions.transcript;
  transcript.restore();
}
reply.oninput = () => {
  desk.chat.draft = reply.value;
  $("#send").disabled = !reply.value.trim();
};
$("form").onsubmit = event => {
  event.preventDefault();
  const responding = document.body.matches('.minimal[data-desk="survey"]:not(.still)') && !!desk.chat.draft.trim();
  desk.send();
  historyPage[desk.chat.agent] = 0;
  renderChat(responding);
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
  if (button.id === "fold") {
    folded = true;
    note.hidden = true;
    $("#unfold").setAttribute("aria-expanded", false);
    $("#unfold").focus();
  }
  if (button.id === "unfold") {
    openNote();
    $("#passage").focus();
  }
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
let navigation;
let chatWidth, preferredRatio;
function resize(width) {
  const total = $("#work").clientWidth - split.offsetWidth;
  const min = Math.min(total * .45, 340);
  const max = total - Math.min(total * .5, 385);
  chatWidth = Math.min(max, Math.max(min, width ?? total * preferredRatio));
  if (width !== undefined) preferredRatio = chatWidth / total;
  $("#work").style.setProperty("--chat-width", chatWidth + "px");
  restorePassage();
  transcript.restore();
  for (const [key, value] of Object.entries({ min, max, now: chatWidth })) {
    split.setAttribute("aria-value" + key, Math.round(value));
  }
}
function toggleSidebar(show) {
  const sidebar = $("#sidebar");
  if (!show && sidebar.contains(document.activeElement)) navigation.focus();
  sidebar.hidden = !show;
  navigation.setAttribute("aria-expanded", show);
  resize();
}
$("#navigation").onclick = $("#surveyNavigation").onclick = () => {
  collapsed = !$("#sidebar").hidden;
  toggleSidebar(!collapsed);
};
narrow.onchange = () => toggleSidebar(!narrow.matches && !collapsed);
$("#work").addEventListener("focusin", () => {
  if (narrow.matches && !$("#sidebar").hidden) toggleSidebar(false);
});
window.onresize = () => resize();
let dragStart;
split.onpointerdown = event => {
  event.preventDefault();
  dragStart = { x: event.clientX, width: chatWidth };
  split.setPointerCapture(event.pointerId);
};
split.onpointermove = event => {
  if (!split.hasPointerCapture(event.pointerId)) return;
  const distance = event.clientX - dragStart.x;
  resize(dragStart.width - distance);
};
split.onkeydown = event => {
  if (["ArrowLeft","ArrowRight"].includes(event.key)) {
    event.preventDefault();
    const delta = event.key === "ArrowLeft" ? 24 : -24;
    resize(chatWidth + delta);
  }
};
function browseAgents() {
  collapsed = false;
  toggleSidebar(true);
  section("Agents");
  $("#Agents button").focus();
}

$("#shortcuts").onclick = () => {
  $("#preferences").hidePopover();
  $("#help").showModal();
};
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
  const typing = event.target.isContentEditable || event.target.matches("textarea, input[type=search], select");
  if (event.ctrlKey && key === "b") navigation.click();
  else if (event.ctrlKey && key === "s") $("#save").click();
  else if (event.ctrlKey && key === "e") editor.focus();
  else if (event.altKey && key === "a") browseAgents();
  else if (event.altKey && key === "m") $("#minimal").click();
  else if (event.altKey && key === "r" && desk.chat) reply.focus();
  else if (key === "enter" && event.target === reply && (event.ctrlKey ||
    (direction.value === "survey" && !event.shiftKey && !event.altKey && !event.metaKey))) $("#send").click();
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
  setWalkPreview(false);
  desk = createWorkspace();
  expanded = new Set();
  historyPage = {};
  editor.reset();
  positions = {};
  collapsed = false;
  groupFilter = null;
  folded = false;
  preferredRatio = direction.value === "survey" ? .445 : .41;
  search.value = "";
  section("Annals");
  toggleSidebar(!narrow.matches);
  renderTree();
  renderRecord();
  renderChat();
  $("#tree").scrollTop = $("#Agents").scrollTop = 0;
  resize();
}
function setDirection() {
  setWalkPreview(false);
  finishSurveyResponse();
  document.body.dataset.desk = direction.value;
  const survey = direction.value === "survey";
  $("#send").title = survey ? "Send reply (Enter) · Shift+Enter for a new line" : "Send reply (Ctrl+Enter)";
  $("#navigation").hidden = survey;
  $("#surveyBrand").hidden = !survey;
  $("#surveyNavigation").hidden = !survey;
  const tools = $("#tools");
  if (survey) {
    tools.prepend($(".heading"));
    article.before(tools);
  } else {
    article.prepend($(".heading"));
    article.after(tools);
  }
  navigation = survey ? $("#surveyNavigation") : $("#navigation");
  navigation.setAttribute("aria-expanded", !$("#sidebar").hidden);
  if (!desk) return;
  groupFilter = null;
  folded = false;
  renderTree();
  renderRecord();
  renderTabs($("#discussions"), desk.conversations, desk.chats, "chat");
  if (desk.chat) $("#chatInfo svg").outerHTML = icon(direction.value);
  placeReview();
  observePapers();
  resize();
}
direction.onchange = setDirection;
const initial = location.hash.slice(1);
if (Array.from(direction.options).some(option => option.value === initial)) direction.value = initial;
setDirection();
reset();
