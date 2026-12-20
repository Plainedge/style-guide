// Sample route planner. Keep a separate saved snapshot so filtering never drops edits.
(() => {
  const groups = {
    "Roads and crossings": [
      ["frost", "Ferry frost limit", "Take Stone Bridge at or below this temperature.", ["−10 °C", "−5 °C", "0 °C"], 1],
      ["pass", "Mountain pass", "The high road shortens the journey by 12 miles.", ["Valley road", "High road"], 0],
      ["toll", "Avoid toll gates", "Add 8 miles to save 4 silver.", true],
      ["watch", "Stop at the watchtower", "Collect a weather report on a 6-mile detour.", false]
    ],
    "Travel and rest": [
      ["pace", "Daily pace", "Distance covered on a full day of travel.", ["12 miles", "18 miles", "24 miles"], 1],
      ["departure", "Departure", "A noon start leaves half a day for travel.", ["Dawn", "Noon"], 0],
      ["rest", "Rest interval", "Spend one day in camp between stretches.", ["Every 2 days", "Every 3 days", "No rest"], 1],
      ["delay", "Weather allowance", "Reserve time for a storm on the pass.", ["None", "1 day", "2 days"], 0]
    ],
    "Party and provisions": [
      ["party", "Travellers", "Each person needs one ration per day.", ["2 people", "4 people", "6 people"], 1],
      ["guide", "Hire a guide", "Add 8 silver and one person to the party.", false],
      ["reserve", "Spare rations", "Carry an extra day of food for each person.", true],
      ["tent", "Rent winter tents", "Allow 3 silver for each pair of travellers.", true]
    ]
  };
  const defaults = {}, fields = {};
  const choices = $("#routeChoices");
  for (const [name, rows] of Object.entries(groups)) {
    const group = document.createElement("section");
    group.innerHTML = "<h3>" + name + "</h3>";
    for (const [key, title, help, options, initial] of rows) {
      const row = document.createElement("label");
      row.innerHTML = "<span>" + title + "<small>" + help + "</small></span>";
      const field = document.createElement(Array.isArray(options) ? "select" : "input");
      field.id = "route-" + key;
      if (Array.isArray(options)) {
        options.forEach(choice => field.add(new Option(choice)));
        defaults[key] = initial;
      } else {
        field.type = "checkbox";
        defaults[key] = options;
      }
      fields[key] = field;
      row.append(field);
      group.append(row);
    }
    choices.append(group);
  }
  const search = $("#settingSearch");
  function filter() {
    const term = search.value.trim().toLowerCase();
    let count = 0;
    for (const group of choices.children) {
      for (const row of group.querySelectorAll("label")) {
        row.hidden = !(group.firstChild.textContent + " " + row.textContent).toLowerCase().includes(term);
        if (!row.hidden) count++;
      }
      group.hidden = !group.querySelector("label:not([hidden])");
    }
    choices.parentElement.scrollTop = 0;
    $("#settingCount").textContent = count + " of " + Object.keys(fields).length;
    $("#noSetting").hidden = count > 0;
  }
  search.oninput = filter;
  $("#noSetting button").onclick = () => { search.value = ""; filter(); search.focus(); };

  let saved = { ...defaults };
  const property = field => field.type === "checkbox" ? "checked" : "selectedIndex";
  function read() {
    return Object.fromEntries(Object.entries(fields).map(([key, field]) => [key, field[property(field)]]));
  }
  function load(values) {
    for (const [key, field] of Object.entries(fields)) field[property(field)] = values[key];
    preview();
  }
  function preview() {
    const v = read();
    let changes = 0;
    for (const [key, field] of Object.entries(fields)) {
      const changed = v[key] !== saved[key];
      field.parentElement.classList.toggle("changed", changed);
      if (changed) changes++;
    }
    $("#routeSave").disabled = $("#routeCancel").disabled = !changes;
    $("#routeStatus").textContent = changes ? changes + " unsaved" : "Saved";
    const bridge = -6 <= [-10, -5, 0][v.frost];
    const miles = 60 + (bridge ? 18 : 0) - v.pass * 12 + v.toll * 8 + v.watch * 6;
    const travelling = Math.ceil(miles / [12, 18, 24][v.pace] + v.departure / 2);
    const days = travelling + Math.floor((travelling - 1) / [2, 3, Infinity][v.rest]) + v.delay;
    const people = [2, 4, 6][v.party] + Number(v.guide);
    const fees = (bridge ? 0 : 2) + (v.toll ? 0 : 4) + v.guide * 8 + v.tent * Math.ceil(people / 2) * 3;
    $("#crossing").textContent = bridge ? "Stone Bridge" : "Oak Ferry";
    $("#journey").innerHTML = Object.entries({
      Distance: miles + " miles", Duration: days + " days", Party: people + " people",
      Provisions: (days + Number(v.reserve)) * people + " rations", Cost: fees + " silver"
    }).map(([label, value]) => "<dt>" + label + "</dt><dd>" + value + "</dd>").join("");
    $("#consequence").textContent = bridge
      ? "At −6 °C the ferry is closed under your frost limit. The bridge adds 18 miles."
      : "At −6 °C your frost limit allows the ferry. Pay 2 silver to save 18 miles.";
  }
  choices.onchange = preview;
  $("#routeSave").onclick = () => { saved = read(); preview(); };
  $("#routeCancel").onclick = () => load(saved);
  $("#routeDefault").onclick = () => load(defaults);
  load(saved);
  filter();
})();

// A fixed manifest makes multi-filter and pagination exercises repeatable offline.
(() => {
  const destinations = ["Salt Gate", "Oakhaven", "Greywater", "Ember Bay", "Eastwatch", "Whitecliff"];
  const cargo = ["Lamp oil", "Rock salt", "Oak timber", "Iron ore", "Wool", "Winter rye", "Beeswax"];
  const states = ["Delivered", "In transit", "Delayed", "Held"];
  const filters = { port: $("#portFilter"), cargo: $("#cargoFilter"), state: $("#stateFilter") };
  const labels = { id: "Manifest", vessel: "Vessel", port: "Destination", cargo: "Cargo", crates: "Crates", value: "Silver", state: "Status" };
  const numeric = key => ["crates", "value"].includes(key);
  const vessels = ["North Star", "Peregrine", "Morning Tide", "Amber Wake", "Eider", "Far Lantern", "Alder", "Gull", "Windlass", "Grey Heron", "Cinder"];
  const shipments = Array.from({ length: 168 }, (_, i) => {
    const crates = 4 + (i * 17) % 89;
    return {
      id: "ST-" + (4101 + i), vessel: vessels[i % vessels.length], port: destinations[i % 6],
      cargo: cargo[i % 7], crates, value: crates * [12, 7, 5, 16, 8, 4, 11][i % 7],
      state: states[(i + Math.floor(i / 42)) % 4]
    };
  });
  let page = 1, sort = "id", direction = 1;
  const search = $("#findCargo");
  const size = $("#pageSize");
  const headings = {};
  for (const [key, title] of Object.entries(labels)) {
    const th = document.createElement("th");
    th.scope = "col";
    th.classList.toggle("number", numeric(key));
    th.innerHTML = "<button>" + title + "</button>";
    th.firstChild.onclick = () => {
      direction = sort === key ? -direction : 1;
      sort = key;
      resetPage();
    };
    headings[key] = th;
    $("#ledgerHead").append(th);
  }
  function render() {
    const term = search.value.trim().toLowerCase();
    const matches = shipments.filter(row => Object.entries(filters).every(([key, field]) =>
      !field.value || field.value === row[key]) && Object.values(row).join(" ").toLowerCase().includes(term));
    matches.sort((a, b) => direction * (numeric(sort) ? a[sort] - b[sort] : a[sort].localeCompare(b[sort])));
    for (const [key, th] of Object.entries(headings)) {
      if (sort === key) th.setAttribute("aria-sort", direction === 1 ? "ascending" : "descending");
      else th.removeAttribute("aria-sort");
    }
    const start = (page - 1) * size.value;
    const visible = matches.slice(start, start + Number(size.value));
    const total = matches.length;
    const silver = matches.reduce((sum, row) => sum + row.value, 0);
    $("#ledgerSummary").textContent = (total ? (start + 1) + "–" + (start + visible.length) + " of " : "") +
      total + " matching " + (total === 1 ? "shipment" : "shipments") + "  ·  " + silver.toLocaleString("en-US") + " silver";
    $("#ledgerRows").innerHTML = visible.map(row => "<tr>" + Object.keys(labels).map(key => {
      if (key === "state") return '<td><span data-state="' + row.state + '">' + row.state + '</span></td>';
      return numeric(key) ? '<td class="number">' + row[key].toLocaleString("en-US") + "</td>" : "<td>" + row[key] + "</td>";
    }).join("") + "</tr>").join("");
    $("#noShipment").hidden = total > 0;
    $("#ledgerScroll").scrollTop = 0;
    $("#pageCount").textContent = total ? page + " of " + Math.ceil(total / size.value) : "No pages";
    $("#previousPage").disabled = page === 1;
    $("#nextPage").disabled = start + visible.length >= total;
  }
  function resetPage() { page = 1; render(); }
  for (const [key, field] of Object.entries(filters)) {
    for (const value of new Set(shipments.map(row => row[key]))) field.add(new Option(value));
    field.onchange = resetPage;
  }
  search.oninput = size.onchange = resetPage;
  $("#previousPage").onclick = () => { page--; render(); };
  $("#nextPage").onclick = () => { page++; render(); };
  $("#clearLedger").onclick = $("#noShipment button").onclick = () => {
    search.value = "";
    for (const field of Object.values(filters)) field.value = "";
    resetPage();
    search.focus();
  };
  render();
})();
