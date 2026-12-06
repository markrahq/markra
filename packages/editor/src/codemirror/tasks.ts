import type { EditorState, Range } from "@codemirror/state";
import { Decoration, EditorView, WidgetType } from "@codemirror/view";

const TASK_MARKER_IN_LINE =
  /^((?:[\t ]*>[\t ]*)*[\t ]*(?:[-+*]|\d+[.)])[\t ]+)(\[[ xX]\])(?:[\t ]|$)/u;

class TaskWidget extends WidgetType {
  constructor(readonly checked: boolean) {
    super();
  }

  eq(other: TaskWidget) {
    // Compare only visual state, not document offsets. Editing earlier lines
    // shifts the marker offset; reusing the DOM avoids tearing down the
    // checkbox while the user edits nearby text.
    return other.checked === this.checked;
  }

  toDOM(view: EditorView) {
    const wrapper = view.dom.ownerDocument.createElement("span");
    wrapper.className = "cm-markra-task-widget";

    const checkbox = view.dom.ownerDocument.createElement("input");
    checkbox.className = "cm-markra-task-checkbox";
    checkbox.type = "checkbox";
    checkbox.checked = this.checked;
    checkbox.setAttribute(
      "aria-label",
      this.checked ? "Mark task incomplete" : "Mark task complete",
    );

    checkbox.addEventListener("change", () => {
      if (!wrapper.isConnected) return;
      const line = view.state.doc.lineAt(view.posAtDOM(wrapper));
      const match = TASK_MARKER_IN_LINE.exec(line.text);
      if (!match) return;

      const markerFrom = line.from + (match[1]?.length ?? 0);
      const markerTo = markerFrom + 3;
      const currentMarker = view.state.doc.sliceString(markerFrom, markerTo);

      // A stale widget may briefly receive an event while an external edit is
      // being rendered. Never overwrite text unless it is still a task marker.
      if (!/^\[[ xX]\]$/.test(currentMarker)) return;

      view.dispatch({
        changes: {
          from: markerFrom,
          to: markerTo,
          insert: checkbox.checked ? "[x]" : "[ ]",
        },
      });
    });

    wrapper.append(checkbox);
    return wrapper;
  }
}

export function createTaskDecoration(
  state: EditorState,
  from: number,
  to: number,
  replaceFrom = from,
): Range<Decoration> | null {
  const marker = state.doc.sliceString(from, to);
  if (!/^\[[ xX]\]$/.test(marker)) return null;

  const trailingSpace = state.doc.sliceString(to, to + 1) === " ";
  return Decoration.replace({
    widget: new TaskWidget(marker[1]?.toLowerCase() === "x"),
  }).range(replaceFrom, trailingSpace ? to + 1 : to);
}
