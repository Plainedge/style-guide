(() => {
  const chapters = [
    ["I", "The ferryman’s due", [
      "On the last night of the ferry, a girl came down from Oakhaven with a bell in the pocket of her coat. I knew it by the way she walked. Every fourth step it gave a little cough, as if clearing its throat before speaking.",
      "I was already aboard. The horses had gone by road that morning, and the men who were to break up the boat had left their saws under a cloth on the landing. Come daylight there would be a bridge again, the first in thirty years.",
      { image: "ferry", alt: "A lantern casts a gold wake beneath the ruined towers of Oakhaven.", caption: "The west landing, looking upriver to the keep." },
      "“How much to cross?” she called.",
      "“Two pennies. One if you take an oar.”",
      "She climbed in, laid a penny on the thwart and took the long oar without asking which one it was. She had my sister’s way of rolling a sleeve to the elbow and folding back the last inch to keep the cuff dry.",
      "Half a dozen strokes put us out of the lee of the landing. Then she reached into her coat and held out the bell. A scrap of blue wool was wound about the clapper. I had tied that knot myself."
    ]],
    ["II", "A name in the brass", [
      "There used to be twelve bells on the old bridge, one for every household that had paid a mason’s wages. When the river took the middle arch, my sister and I spent a summer fishing them out of the shallows with a hook on a hazel pole.",
      "We got eleven. We hung them in the oak where the road ended, each on a cord long enough for a child to reach. In fog, a traveller could ring for the boat. By the end of that first winter I could tell from the sound which of our neighbours wanted carrying home.",
      "My sister took the smallest bell with her when she left for Salt Gate. She said a house so far from water would need a familiar voice.",
      "“She told me to bring it back before they opened the road,” the girl said. “She said you’d know where it belonged.”",
      "I turned it over. On the lip, in a hand so cramped the last letters climbed one above another, someone had cut a second name beneath my sister’s. The girl watched me sound it out.",
      "“Nell,” she said, to save me the trouble.",
      "From the mist ahead came the low note of the iron bell. Then the quick double stroke of the baker’s. I shipped my oar and listened. Every bell on the bank was ringing."
    ]],
    ["III", "The twelfth cord", [
      "The current had carried us farther down than I thought. We came round the point just as the sky began to clear. Three lamps stood on the far bank, their light running in broken lines almost to the bow.",
      { image: "bells", alt: "Brass bells hang from an oak above the broken bridge. Three lights shine through the mist.", caption: "The bell oak and the two surviving arches of the old road." },
      "Under the oak stood half the town. The baker had brought his daughters. The mason was there in his good coat, and behind him, with both hands in her pockets and a smile I could see from the middle of the river, stood my sister.",
      "“You might have told me,” I said to Nell.",
      "“You might have rowed faster.”",
      "We found a branch low enough for the little bell. I held Nell steady on my shoulders while she worked the blue wool loose. The first note was so fine I felt it in the soles of my feet before I heard it.",
      "The mason asked if I wanted him to carry the bells up to the new bridge. I looked along the bank. A dozen people were waiting with baskets. The new road crossed a mile upstream, a long way round for anyone going to market.",
      "I gave him back his saws. Nell put her penny in the cash box and sat down at the long oar."
    ]]
  ];
  const pane = $("#storyScroll");
  const story = $("#storyText");
  const links = [];
  for (const [number, name, paragraphs] of chapters) {
    const chapter = document.createElement("section");
    chapter.innerHTML = "<h4><small>" + number + "</small> " + name + "</h4>";
    for (const item of paragraphs) {
      const block = document.createElement(typeof item === "string" ? "p" : "figure");
      if (typeof item === "string") block.textContent = item;
      else block.innerHTML = '<img loading="lazy" src="examples/art/' + item.image + '.png" alt="' + item.alt +
        '"><figcaption>' + item.caption + '</figcaption>';
      chapter.append(block);
    }
    story.append(chapter);
    const link = document.createElement("button");
    link.innerHTML = "<span>" + number + "</span>" + name;
    link.onclick = () => {
      pane.scrollTop = chapter.offsetTop;
      remember();
    };
    links.push(link);
    $("#storyLinks").append(link);
  }
  // Track the top visible block and the fraction already read. A pixel offset
  // alone would drift when lines wrap or an illustration changes height.
  const blocks = [...story.querySelectorAll("h4, p, figure")];
  let position, bookmark, measuredWidth, measuredHeight;
  function remember() {
    if (!pane.clientHeight) return;
    measuredWidth = pane.clientWidth;
    measuredHeight = pane.scrollHeight;
    const top = pane.getBoundingClientRect().top;
    const block = blocks.find(item => item.getBoundingClientRect().bottom > top) || blocks.at(-1);
    const box = block.getBoundingClientRect();
    const end = pane.scrollHeight - pane.clientHeight;
    position = { block, fraction: (top - box.top) / box.height, end: pane.scrollTop >= end - 1 };
    if (bookmark) {
      const marked = bookmark.block === block;
      if ($("#addBookmark").dataset.marked !== String(marked)) {
        $("#addBookmark").dataset.marked = marked;
        $("#addBookmark").innerHTML = marked ? icon("check") + "Passage marked" : icon("bookmark") + "Mark passage";
      }
    }
    const index = [...story.children].indexOf(block.parentElement);
    links.forEach((link, i) => link.setAttribute("aria-pressed", i === index));
    $("#readingProgress").textContent = chapters[index][1] + "  ·  " + Math.round(100 * pane.scrollTop / (end || 1)) + "%";
  }
  function restore(mark) {
    if (!pane.clientHeight) return;
    if (mark) {
      const box = mark.block.getBoundingClientRect();
      pane.scrollTop = mark.end ? pane.scrollHeight :
        pane.scrollTop + box.top - pane.getBoundingClientRect().top + mark.fraction * box.height;
    }
    remember();
  }
  // A scroll event queued before a resize can arrive after the text has
  // rewrapped, before ResizeObserver restores the old passage.
  pane.onscroll = () => {
    if (pane.clientWidth === measuredWidth && pane.scrollHeight === measuredHeight) remember();
  };
  $("#toggleContents").onclick = () => {
    remember();
    const index = $("#storyIndex");
    index.hidden = !index.hidden;
    $("#toggleContents").setAttribute("aria-expanded", !index.hidden);
    restore(position);
  };
  $("#addBookmark").onclick = () => {
    remember();
    bookmark = position;
    const passage = bookmark.block.textContent;
    $("#markedPassage").textContent = passage.length > 68 ? passage.slice(0, 68).trimEnd() + "…" : passage;
    $("#resumeStory").disabled = false;
    remember();
  };
  $("#resumeStory").onclick = () => restore(bookmark);
  new ResizeObserver(() => restore(position)).observe(pane);
})();
