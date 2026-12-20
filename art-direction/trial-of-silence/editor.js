import { EditorState } from "@codemirror/state";
import { Decoration, EditorView, keymap, ViewPlugin, WidgetType } from "@codemirror/view";
import { defaultKeymap, history, historyKeymap } from "@codemirror/commands";
import { parser, Strikethrough } from "@lezer/markdown";

const markdown = parser.configure(Strikethrough);
const inline = {
  StrongEmphasis: "bold",
  Emphasis: "italic",
  Strikethrough: "strike",
  InlineCode: "code",
  Link: "link"
};

class Bullet extends WidgetType {
  toDOM() {
    const span = document.createElement("span");
    span.textContent = "•";
    return span;
  }
}
const bullet = new Bullet();

// Decorations only affect presentation. Copy, undo and save use the source.
// A cursor in one span reveals its own delimiters and any enclosing pairs.
function preview(view, resolve) {
  const links = [];
  const { doc, selection } = view.state;
  const ranges = [];
  const active = node => view.hasFocus && selection.ranges.some(range =>
    range.from <= node.to && range.to >= node.from);
  function marker(from, to, visible, widget) {
    if (to <= from) return;
    const decoration = visible ? Decoration.mark({ class: "md-syntax" })
      : Decoration.replace({ widget });
    ranges.push(decoration.range(from, to));
  }
  function line(at, className) {
    ranges.push(Decoration.line({ class: className }).range(doc.lineAt(at).from));
  }

  markdown.parse(doc.toString()).iterate({
    enter(node) {
      const { name, from, to } = node;
      const parent = node.node.parent;
      if (name.startsWith("ATXHeading")) {
        line(from, "md-heading md-h" + name.at(-1));
      } else if (name === "HeaderMark" || name === "QuoteMark" || name === "ListMark") {
        if (name === "ListMark" && parent.parent.name === "OrderedList") return;
        if (name === "QuoteMark") line(from, "md-quote");
        const row = doc.lineAt(from);
        const space = name !== "ListMark" && doc.sliceString(to, to + 1) === " ";
        marker(from, to + Number(space), active(row), name === "ListMark" ? bullet : undefined);
      } else if (inline[name]) {
        const attributes = {};
        if (name === "Link") {
          const url = node.node.getChild("URL");
          const file = url && doc.sliceString(url.from, url.to).match(/^(?:\.\/)?([\w-]+)\.md$/i);
          const target = file && resolve(file[1]);
          if (target) {
            attributes.title = (active(node) ? "Ctrl + click to open " : "Open ") + target.title;
            attributes["data-target"] = target.id;
            if (!active(node)) attributes["data-preview"] = "";
            links.push({ from, to, id: target.id });
          }
          const marks = node.node.getChildren("LinkMark");
          marker(from, from + 1, active(node));
          if (marks.length >= 2 && doc.lineAt(marks[1].from).to >= to) {
            marker(marks[1].from, to, active(node));
          }
        }
        ranges.push(Decoration.mark({ class: "md-" + inline[name], attributes }).range(from, to));
      } else if (["EmphasisMark", "StrikethroughMark", "CodeMark"].includes(name) && inline[parent.name]) {
        marker(from, to, active(parent));
      }
    }
  });
  return { decorations: Decoration.set(ranges, true), links };
}

export function create(parent, onEdit, resolve, openRecord) {
  const states = new Map();
  let record;
  const livePreview = ViewPlugin.fromClass(class {
    constructor(view) {
      Object.assign(this, preview(view, resolve));
    }
    update(update) {
      if (update.docChanged || update.selectionSet || update.focusChanged) {
        Object.assign(this, preview(update.view, resolve));
      }
    }
  }, { decorations: plugin => plugin.decorations });
  function navigationTarget(event) {
    const link = event.target.closest("[data-target]");
    if (!link || event.button !== 0 || event.shiftKey) return;
    if (link.hasAttribute("data-preview") || event.ctrlKey || event.metaKey) return link.dataset.target;
  }
  const extensions = [
    EditorView.domEventHandlers({
      mousedown(event) {
        // Keep the caret still until the click completes so the preview
        // doesn't turn into editable syntax under the pointer.
        if (!navigationTarget(event)) return false;
        event.preventDefault();
        return true;
      },
      click(event) {
        const target = navigationTarget(event);
        if (!target) return false;
        event.preventDefault();
        openRecord(target);
        return true;
      }
    }),
    history(), keymap.of([{
      key: "Mod-Enter",
      run(view) {
        const pos = view.state.selection.main.head;
        const link = view.plugin(livePreview).links.find(({ from, to }) => from <= pos && pos <= to);
        if (!link) return false;
        openRecord(link.id);
        return true;
      }
    }, ...defaultKeymap, ...historyKeymap]),
    EditorView.lineWrapping, livePreview,
    EditorView.contentAttributes.of({ "aria-label": "Record Markdown", spellcheck: "true" }),
    EditorView.updateListener.of(update => {
      if (update.docChanged) onEdit(update.state.doc.toString());
    })
  ];
  const view = new EditorView({ parent });
  function open(next) {
    if (record !== next) {
      if (record) states.set(record.id, view.state);
      record = next;
      view.setState(states.get(next.id) ?? EditorState.create({ doc: next.markdown, extensions }));
    }
    // A Lorekeeper edit can arrive while this record is in a background tab.
    if (view.state.doc.toString() !== next.markdown) {
      view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: next.markdown } });
    }
  }
  return {
    open,
    // Offscreen lines may be replaced by a single gap in the DOM. Keep the
    // reading position in source lines even when that gap changes size.
    lineAtHeight(y) {
      if (y < view.documentTop) return 0;
      return view.state.doc.lineAt(view.lineBlockAtHeight(y - view.documentTop).from).number;
    },
    lineBounds(number) {
      const doc = view.state.doc;
      const start = doc.line(Math.min(number, doc.lines)).from;
      const { node } = view.domAtPos(start);
      const line = (node.nodeType === 1 ? node : node.parentElement).closest(".cm-line");
      if (line) return line.getBoundingClientRect();
      const block = view.lineBlockAt(start);
      return { top: view.documentTop + block.top, height: block.height };
    },
    focus() { view.focus(); },
    reset() { states.clear(); record = undefined; },
    placeCaret(offset) {
      view.dispatch({ selection: { anchor: offset } });
      view.focus();
    }
  };
}
