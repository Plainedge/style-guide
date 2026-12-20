# Conversation beside the work

## When to use it

Use for a conversation that helps someone edit, inspect or reason about a separate object. A single assistant can use one collapsible panel with history and New. When users return to multiple assistants or threads, add grouped histories and [tabs](navigation.md).

## Decision

Keep the relevant object visible. Distinguish the conversation someone is consulting from the one they most recently continued. Opening an old thread should be safe while another reply is half written.

### History and identity

- Identify each assistant by name and role. Put **New** beside the relevant name. Show titles and recency. The desk starts with five recent entries per assistant, expands to ten and pages older entries. Reveal the first newly available item to keyboard users.
- Open a thread once, show its transcript at the latest exchange and identify the participant. Warn above the transcript when older context may predate changes to the work.
- Mark the active conversation **Current** and a different thread being inspected **Viewing**. Keep the current marker visible in history. Opening an older thread or starting an empty one leaves the current thread unchanged. Sending makes the chosen thread current and moves it to the front of its history.
- Keep one unsent draft per thread. Closing a tab leaves its history available. If no thread is open, offer a history action. An empty thread names the person or assistant ready to receive a message.

### Messages and replies

Use the [supporting surface](color.md) for the transcript. Start with .85rem padding, 1.2rem between messages and .3rem between the [sender label and text](typography.md). Give the assistant a gold sender label. Inset the user's messages 8% from the leading edge with tone fill, ink label and .65rem × .9rem padding. Keep both sender names visible and preserve line breaks.

Anchor the composer below the transcript. The reference uses .5rem top margin, .85rem side and bottom margins, and .5rem × .7rem padding. Start at two lines. Grow to half the pane height, then scroll inside the field. Keep Send visible. Disable it for blank input. Enter sends, Shift+Enter inserts a line and Ctrl+Enter also sends on the desk. Preserve focus for the next reply.

Use [pending feedback](feedback.md) for a wait. If a message proposes a change, connect it to the [review](corrections.md) so the user can inspect the affected text without losing the conversation.

## Example

In [Conversation](../art-direction/survey-table/index.html#components/conversation), open an older exchange and type a reply. Visit the current thread and return. Send the draft and check the two status labels. For a generation-file editor with one assistant, carry over the history, message and input behavior and omit the assistant picker.

## How to check it

Try two unsent drafts, an old thread opened twice, a long reply, an empty conversation and a reopened history. Resize the panes while reading an earlier message. Check that the passage, transcript position, draft and focus survive the [layout change](layout.md).
