"use client";

import React, {
  useMemo,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { FieldLabel, FieldError, useField } from "@payloadcms/ui";
import type { TextFieldClientComponent } from "payload";
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { PlusIcon } from "lucide-react";

/* ---------- single draggable chip ---------- */

type SortableTagProps = {
  id: string;
  label: string;
  readOnly?: boolean;
  onRemove: () => void;
};

const SortableTag: React.FC<SortableTagProps> = ({
  id,
  label,
  readOnly,
  onRemove,
}) => {
  const { listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({
      id,
      disabled: readOnly,
    });

  const style: CSSProperties = {
    // Translate only: no scaleX/scaleY, so the tag never stretches
    transform: CSS.Translate.toString(transform),
    transition,
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    padding: "4px 6px 4px 12px",
    background: "var(--theme-elevation-100)",
    border: "1px solid var(--theme-elevation-150)",
    borderRadius: 999,
    fontSize: 14,
    cursor: readOnly ? "default" : isDragging ? "grabbing" : "grab",
    opacity: isDragging ? 0.7 : 1,
    boxShadow: isDragging ? "0 4px 12px rgba(0,0,0,0.25)" : "none",
    zIndex: isDragging ? 10 : "auto",
    position: "relative",
    touchAction: "none", // required for touch dragging
    userSelect: "none",
  };

  return (
    <span ref={setNodeRef} style={style} {...listeners}>
      {label}
      {!readOnly && (
        <button
          type="button"
          aria-label={`Remove ${label}`}
          // stop the drag sensor from grabbing the pointer when clicking ×
          onPointerDown={(e) => e.stopPropagation()}
          onClick={onRemove}
          style={{
            display: "grid",
            placeItems: "center",
            width: 20,
            height: 20,
            padding: 0,
            border: "none",
            borderRadius: "50%",
            background: "var(--theme-elevation-200)",
            color: "var(--theme-text)",
            cursor: "pointer",
            lineHeight: 1,
          }}
        >
          ×
        </button>
      )}
    </span>
  );
};

/* ---------- field ---------- */

export const TagsField: TextFieldClientComponent = ({
  field,
  path,
  readOnly,
}) => {
  const { value, setValue, showError } = useField<string[]>({ path });
  const [input, setInput] = useState("");

  const tags = Array.isArray(value) ? value : [];
  const maxRows = field.maxRows;
  const limitReached = typeof maxRows === "number" && tags.length >= maxRows;

  // dnd-kit needs a unique, stable id per item. The counter keeps ids unique
  // even if duplicates arrive through the API.
  const ids = useMemo(() => {
    const seen: Record<string, number> = {};
    return tags.map((tag) => {
      seen[tag] = (seen[tag] ?? 0) + 1;
      return seen[tag] === 1 ? tag : `${tag}__${seen[tag]}`;
    });
  }, [tags]);

  // pointer only; the small distance keeps plain clicks from starting a drag
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  const addTag = () => {
    const next = input.trim();
    if (!next || limitReached) return;
    if (tags.includes(next)) {
      setInput("");
      return;
    }
    setValue([...tags, next]);
    setInput("");
  };

  const removeTag = (index: number) => {
    setValue(tags.filter((_, i) => i !== index));
  };

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    const from = ids.indexOf(String(active.id));
    const to = ids.indexOf(String(over.id));
    if (from === -1 || to === -1) return;
    setValue(arrayMove(tags, from, to));
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag();
    } else if (e.key === "Backspace" && !input && tags.length > 0) {
      removeTag(tags.length - 1);
    }
  };

  return (
    <div className="field-type" style={{ marginBottom: "var(--base)" }}>
      <FieldLabel label={field.label} path={path} required={field.required} />

      <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
        <input
          type="text"
          value={input}
          disabled={readOnly || limitReached}
          placeholder={
            limitReached
              ? "Limit reached"
              : field.admin?.description
                ? (field.admin?.description as string)
                : "Digite uma frase e pressione Enter"
          }
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          style={{
            flex: 1,
            padding: "8px 12px",
            background: "var(--theme-input-bg)",
            color: "var(--theme-text)",
            border: "1px solid var(--theme-elevation-150)",
            borderRadius: "var(--style-radius-s)",
            fontSize: "inherit",
          }}
        />
        <button
          type="button"
          onClick={addTag}
          disabled={readOnly || limitReached || !input.trim()}
          style={{
            padding: "0 16px",
            background: "var(--theme-elevation-800)",
            color: "var(--theme-elevation-0)",
            border: "none",
            borderRadius: "var(--style-radius-s)",
            cursor: "pointer",
            opacity: !input.trim() ? 0.5 : 1,
          }}
        >
          <PlusIcon style={{ width: "24px", height: "24px" }} />
        </button>
      </div>

      {tags.length > 0 && (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={ids} strategy={rectSortingStrategy}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {tags.map((tag, i) => (
                <SortableTag
                  key={ids[i]}
                  id={ids[i]}
                  label={tag}
                  readOnly={readOnly}
                  onRemove={() => removeTag(i)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}

      {field.admin?.description && (
        <div style={{ marginTop: 8, opacity: 0.7, fontSize: 13 }}>
          {typeof field.admin.description === "string"
            ? field.admin.description
            : null}
        </div>
      )}

      <FieldError path={path} showError={showError} />
    </div>
  );
};
