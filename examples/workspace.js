const rite = "The Trial of Silence";

function createWorkspace() {
  const records = createRecords();
  const chats = {};
  const history = {};
  const ages = ["Today", "Yesterday", "2d", "3d", "5d", "1w", "2w", "3w"];
  let serial = 0;
  for (const [agent, { topics }] of Object.entries(agents)) {
    history[agent] = topics.map(([title, ...lines], index) => {
      const id = agent + index;
      const messages = lines.map((text, i) => ({ from: i % 2 ? agent : "You", text }));
      if (title === rite) messages.push({ from: agent, review: true });
      chats[id] = { id, agent, title, messages, age: ages[index], older: index > 0, draft: "" };
      return id;
    });
  }

  function tabs(first, ...others) {
    return {
      open: [first, ...others], active: first,
      select(id) {
        if (!this.open.includes(id)) this.open.push(id);
        this.active = id;
      },
      close(id) {
        const i = this.open.indexOf(id);
        this.open.splice(i, 1);
        if (this.active === id) this.active = this.open[i] ?? this.open.at(-1);
      }
    };
  }

  return {
    records, chats, history,
    documents: tabs("varrick", "oakhaven"),
    conversations: tabs("Lorekeeper0"),
    current: "Lorekeeper0",
    decision: "Pending",
    get record() { return records[this.documents.active]; },
    get chat() { return chats[this.conversations.active]; },
    dirty(record) {
      return record.markdown !== record.saved;
    },
    save() {
      this.record.saved = this.record.markdown;
    },
    get canApply() {
      const source = records.order.markdown;
      const index = source.indexOf(correction.original);
      if (index < 0 || index !== source.lastIndexOf(correction.original)) return false;
      const headings = source.slice(0, index).match(/^## .+$/gm);
      return headings?.at(-1) === "## " + rite;
    },
    decide(accept) {
      if (this.decision !== "Pending") return;
      if (accept) {
        if (!this.canApply) return;
        records.order.markdown = records.order.markdown.replace(correction.original, correction.proposal);
      }
      this.decision = accept ? "Accepted" : "Rejected";
    },
    newChat(agent) {
      const id = "new" + ++serial;
      chats[id] = { id, agent, title: "New chat " + serial, messages: [], age: "Now", draft: "" };
      history[agent].unshift(id);
      this.conversations.select(id);
    },
    send() {
      const chat = this.chat;
      const text = chat.draft.trim();
      if (!text) return;
      if (!chat.messages.length) chat.title = text.slice(0, 48);
      chat.messages.push({ from: "You", text }, { from: chat.agent, text: agents[chat.agent].response });
      chat.draft = "";
      chat.age = "Now";
      this.current = chat.id;
      const list = history[chat.agent];
      list.splice(list.indexOf(chat.id), 1);
      list.unshift(chat.id);
    }
  };
}
