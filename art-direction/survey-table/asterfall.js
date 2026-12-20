const correction = {
  original: "If they hear their name called by the echoes (the wind moving through the armor), they must not flinch or turn.",
  proposal: "If the echoes call their name, they may flinch, but they must not turn.",
  reason: "A flinch tells us the novice heard a familiar voice. Turning tells us they chose to follow it. Which of those should the Order judge?"
};

function createRecords() {
  const records = {};
  const related = {};
  function add(id, group, title, status, links, sections) {
    const body = Object.entries(sections).map(([heading, body]) =>
      "## " + heading + "\n\n" + body).join("\n\n");
    related[id] = links;
    records[id] = {
      id, group, status, markdown: "# " + title + "\n\n" + body,
      get title() {
        return this.markdown.match(/^#[ \t]+(.+)$/m)?.[1].trim() || "Untitled";
      }
    };
  }

  add("varrick", "Characters", "High Warden Varrick", "Canon", ["order", "oakhaven", "emperor"], {
    "The last warden": "Varrick wears the **rusted helm** of the *First Emperor*. He has worn it so long that the children of the Cinderlands draw him without a face. They know him by the broken crown of iron and the sound of his approach.",
    "Keeper of the old laws": "As High Warden of the Ashen Order, he holds the last trade roads through the Cinderlands. Every caravan pays a measure of salt and gives the name of one person it has lost. Varrick remembers the names. His clerks remember the salt.",
    "The fall of Oakhaven": "On the night the western wall gave way, he led the novices out through the cisterns. At dawn he turned back alone. The gate watch counted three days before they saw the crest of his helm above the ash.",
    "The Imperial Heart": "Varrick believes that finding the Heart will restore the empire. He keeps a brazier burning in the ruined court so the Emperor will know where to find him.",
    "The hour of silence": "When the last grain of sand falls, Varrick stands at the far end of the hall with a quill in one hand and a sword in the other. He has never told a novice which to take."
  });
  add("order", "Factions", "The Ashen Order", "Canon", ["varrick", "oakhaven", "hall", "keepers"], {
    "Foundation": "In Year 412 of the Fall, seven officers sealed a copy of the imperial laws in the foundation of Oakhaven. They swore to keep those laws until the empire recovered. Their successors still meet above the stone each winter, though the roof is gone.",
    "The trade roads": "The Order controls the roads through the Cinderlands. Wardens escort the salt trains between wayhouses. At each gate a Keeper reads the names of the missing before the first wagon passes.",
    "The Ashen": "A novice gives up the family name and takes a grey coat. For a year the Ashen tend the armor of the dead. They learn each dent by touch, and which way the wind must blow to make an empty helm sing.",
    "The Trial of Silence": "For one hour the novices walk the Hall of Whispers between two ranks of ancestral armor. They must remain silent and face the exit.\n\n" + correction.original + "\n\nWhen the hour ends, High Warden Varrick opens his hands. He offers the Quill to future Keepers and the Sword to future Wardens.",
    "The two offices": "Keepers record each oath and follow the grain levies from town to town. Wardens ride the roads in pairs. Both return to Oakhaven at the turn of the year to hear the laws read aloud.",
    "The search for the Heart": "The Order teaches that the Imperial Heart can revive the dying empire. Three expeditions have left by the Salt Gate. Each carried a different map, and each map bore the same seal.",
    "A disputed succession": "There is no surviving instruction for the death of a High Warden outside the capital. The senior Keepers have begun to collect accounts of the Emperor’s last journey."
  });
  add("oakhaven", "Places", "Oakhaven", "Canon", ["varrick", "order", "cinderlands", "hall"], {
    "The broken stronghold": "From the lower road the towers still appear whole. The western curtain wall has fallen inward, burying the kitchens and half the parade ground. Rainwater runs down the old stair and freezes in the gatehouse.",
    "Below the court": "The spring that fed the garrison still runs beneath the ruins. A covered way follows it to the Hall of Whispers. On clear mornings the wind sounds the empty armor long before the first novice arrives.",
    "The watch": "At dusk a single flame appears in the court. Carters use it to reckon the distance to the ford."
  });
  // Short notes sit alongside the longer records to exercise search and cross-links.
  const notes = {
    Characters: [
      ["elin", "Elin of the North Watch", "Draft", "Elin was the last to leave the western wall. She insists that she heard the mortar split before the horn sounded.", "oakhaven", "watch"],
      ["emperor", "The First Emperor", "Canon", "His funeral portrait shows a crown of green branches. Only the iron helm survived the journey home.", "varrick", "court"],
      ["iven", "Iven Ash", "Draft", "Iven hears his sister in the high whistles of the hall. He is the youngest novice this winter.", "order", "hall"],
      ["maera", "Keeper Maera", "Canon", "Maera can date a decree by the width of its margins. She keeps the seven founding seals on a single chain.", "keepers", "court"],
      ["mara", "Mara of the Salt Gate", "Draft", "She marks the last wagon with chalk and waits for it at the next crossing.", "salt", "carters"],
      ["orrin", "Orrin the Bellfounder", "Canon", "Orrin cast the refuge bell from a dozen broken shields. A rim of blue enamel survived the fire.", "watch", "ford"],
      ["seren", "Seren Vale", "Draft", "Seren draws the roads as they might have run before the ash. Her maps sell best to pilgrims.", "pilgrims", "cinderlands"],
      ["wolf", "The Wolf of Greywater", "Draft", "The boatmen give this name to whoever holds the winter ferry rope.", "ford", "boatmen"],
      ["ysel", "Ysel, Envoy of the Houses Beyond the Eastern March", "Canon", "The envoy arrived with two wax tablets and a letter addressed to a dead man.", "houses", "varrick"]
    ],
    Factions: [
      ["keepers", "Keepers of the Quill", "Canon", "One Keeper must witness each transfer of grain or land. Two must witness a change of name.", "order", "maera"],
      ["carters", "The Salt Carters", "Canon", "Every fifth cart carries water for the next wayhouse. Breaking the custom costs a year on the road.", "salt", "mara"],
      ["pilgrims", "Pilgrims of the Heart", "Draft", "They carry cold lamps, trusting the Heart to light the wicks when they draw near.", "varrick", "ridge"],
      ["boatmen", "Greywater Boatmen", "Canon", "The ferry crews share one longhouse and a ledger of unpaid crossings.", "ford", "wolf"],
      ["houses", "The Eastern Houses", "Draft", "Each house sends a bolt of cloth to court in place of a living heir.", "ysel", "court"],
      ["wardens", "Wardens of the Sword", "Canon", "Riders file the edge of a new sword only after the first safe crossing.", "varrick", "order"],
      ["watch", "The North Watch", "Canon", "The watch lights three fires for a breach and one for a safe return.", "elin", "oakhaven"],
      ["ash", "The Ashen Choir", "Draft", "Former novices meet once a year to sing the names they heard in the hall.", "hall", "iven"],
      ["scribes", "Scribes of the Last Imperial Census", "Draft", "The census rolls still list the burned villages. No decree has released them from the count.", "keepers", "court"]
    ],
    Places: [
      ["cinderlands", "The Cinderlands", "Canon", "Beyond the last oak, the cart tracks part around islands of hot stone. Nothing grows there until the winter rains.", "order", "ridge"],
      ["hall", "Hall of Whispers", "Canon", "Air enters through narrow slits above the armor. A low voice carries the length of the chamber.", "order", "oakhaven"],
      ["salt", "Salt Gate", "Canon", "Salt has worked into the hinges. Four people are needed to move the gate before dawn.", "mara", "carters"],
      ["ford", "Greywater Ford", "Canon", "White stakes mark the summer crossing. In winter only the tips show above the water.", "boatmen", "wolf"],
      ["court", "The Imperial Court", "Draft", "A tree grows in the audience chamber. Its roots have lifted the steps to the throne.", "emperor", "houses"],
      ["ridge", "Cinder Ridge", "Draft", "A clear day reveals three roads from the ridge. The oldest ends in a field of glass.", "cinderlands", "pilgrims"],
      ["oakroad", "Oakhaven Road", "Draft", "The road still bears the wheel marks of the evacuation. No one has driven a cart uphill since.", "oakhaven", "watch"],
      ["well", "The Emperor’s Well", "Canon", "Coins at the bottom of the shaft all show the same face.", "emperor", "court"],
      ["house", "The Wayhouse at the Meeting of the Three Roads", "Draft", "Three doors lead to the same hearth. Riders sleep beside the door they mean to take at dawn.", "wardens", "carters"]
    ]
  };
  for (const [group, entries] of Object.entries(notes)) {
    for (const [id, title, status, note, ...links] of entries) {
      add(id, group, title, status, links, { "Archive note": note });
    }
  }
  for (const record of Object.values(records)) {
    const links = related[record.id].map(id => `- [${records[id].title}](${id}.md)`);
    record.markdown += "\n\n## Linked records\n\n" + links.join("\n");
    record.saved = record.markdown;
  }
  return records;
}

const agents = {
  Lorekeeper: {
    role: "Consistency with established lore",
    topics: [
      ["The ruins of Oakhaven", "What remains of the stronghold?", "The western wall fell inward. The towers still stand above the road, and the old spring runs beneath the court.",
        "Could the Order still hold the trial there?", "Yes. The covered way to the Hall of Whispers survived. The wind still reaches the armor through the slits above it.",
        "And Varrick? Why would he stay?", "He keeps a brazier lit in the ruined court. He believes the First Emperor will need a light to find his way home."],
      ["Which novices become Keepers?", "Who receives the Quill?", "Varrick offers it to those who will keep the records."],
      ["The broken crown", "Is the helm a crown?", "The portrait shows branches. The iron helm is what survived."],
      ["Seven founding seals", "Who keeps the seals?", "Keeper Maera wears all seven on one chain."],
      ["Salt on the trade roads", "How much do the riders take?", "One measure per caravan, along with a name."],
      ["The Trial of Silence", "When does a novice earn a place in the Order?", "After a year tending the armor, the Ashen face the Trial of Silence.",
        "Where do they walk?", "Through the Hall of Whispers, between ranks of armor that belonged to the dead.",
        "Could the voices be real?", "The wind moves through the helms. The novices hear names in it. We can leave the rest unsettled.",
        "How long do they have to listen?", "One hour. They must face the exit and keep silent until the last grain falls.",
        "What does Varrick do then?", "He offers the Quill to future Keepers and the Sword to future Wardens.",
        "Suppose Iven hears his sister. Would one startled movement cost him his place?", "Under the old wording, even a flinch would send him away.",
        "I want the trial to test his choice. Can we keep the rule about turning?"],
      ["Before the Fall", "When was the Order founded?", "Year 412 of the Fall."],
      ["Maps of the Imperial Heart", "How many maps were sealed?", "Three. Each expedition took a different one."]
    ],
    response: "I’ll flag that for the next reading of the Annals. The record on your desk remains yours to revise."
  },
  Weaver: {
    role: "Plot, pacing and consequences",
    topics: [
      ["Varrick’s refusal", "What follows his refusal?", "Let the waiting caravan turn back before he changes his mind."],
      ["The envoy arrives", "How should Ysel enter?", "Have her arrive while the clerk reads the dead man’s name."],
      ["Iven’s second chance", "Who sees him return?", "The sister he thought he heard."],
      ["Winter at the ford", "Where can the chase end?", "At the last white stake above the flood."],
      ["A debt of salt", "When do we reveal the debt?", "While Mara counts the last wagon."],
      ["The missing cart", "A clue on the road?", "Give the next wayhouse an empty water barrel."]
    ],
    response: "Try following that choice into the next scene. Who pays for it first?"
  },
  Bard: {
    role: "Voice and phrasing",
    topics: [
      ["A refrain for the fallen", "Give me a closing line.", "Carry our names where the ash cannot follow."],
      ["Song of the ford", "What rhymes with stone?", "Try the quieter sound of home."],
      ["The novice’s oath", "How would Iven begin?", "I give the hall the keeping of my name."],
      ["An iron crown", "Describe the rust.", "A red winter had settled on the iron."],
      ["A carter’s blessing", "Something brief?", "Dry wheels and a full cup."]
    ],
    response: "Read it aloud once. Leave a breath before the word you want to linger."
  },
  Wanderer: {
    role: "Places and unexpected connections",
    topics: [
      ["The road through the Cinderlands", "Where should I stop?", "The wayhouse has three doors and a single hearth."],
      ["Oakhaven from below", "Is there another entrance?", "Follow the spring beneath the court."],
      ["A field of glass", "Which road leads there?", "The oldest track down Cinder Ridge."],
      ["The winter ferry", "Who tends the rope?", "Ask for the Wolf of Greywater."],
      ["A well of coins", "Could I reach the bottom?", "There is a worn ladder behind the fig tree."],
      ["Beyond the march", "What comes after the houses?", "A mile of blue flax before the hills."],
      ["The hidden stair", "Where does it start?", "Under the broken bell."]
    ],
    response: "There may be a link across the old trade roads. I’d start at the nearest crossing."
  }
};
