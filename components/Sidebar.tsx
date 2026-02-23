"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Trash2 } from "lucide-react";
import type { TaskList } from "@/lib/types";

type Props = {
  lists: TaskList[];
  activeListId: string | null;
  onSelectList: (id: string) => void;
  onCreateList: () => void;
  onDeleteList: (id: string) => void;
  onRenameList: (id: string, name: string) => void;
};

export default function Sidebar({
  lists,
  activeListId,
  onSelectList,
  onCreateList,
  onDeleteList,
  onRenameList,
}: Props) {
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");
  const prevLengthRef = useRef(lists.length);

  // Auto-start editing when a new list is created
  useEffect(() => {
    if (lists.length > prevLengthRef.current) {
      const newList = lists[lists.length - 1];
      setEditingId(newList.id);
      setEditingName(newList.name);
    }
    prevLengthRef.current = lists.length;
  }, [lists]);

  const filtered = lists.filter((l) =>
    l.name.toLowerCase().includes(search.toLowerCase())
  );

  function startEdit(list: TaskList, e: React.MouseEvent) {
    e.stopPropagation();
    setEditingId(list.id);
    setEditingName(list.name);
  }

  function playNewListSound() {
    const ctx = new AudioContext();
    const notes = [523, 659, 784, 1047]; // C5, E5, G5, C6 — a cheerful chord arp
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.08);
      gain.gain.setValueAtTime(0.25, ctx.currentTime + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.08 + 0.25);
      osc.start(ctx.currentTime + i * 0.08);
      osc.stop(ctx.currentTime + i * 0.08 + 0.25);
    });
  }

  function commitEdit() {
    if (editingId) {
      onRenameList(editingId, editingName.trim() || "Unnamed List");
    }
    setEditingId(null);
  }

  return (
    <aside className="w-64 flex flex-col h-screen sticky top-0 shrink-0" style={{ background: "#323030" }}>
      {/* Logo */}
      <div className="px-4 pt-5 pb-4 border-b border-white/10 flex justify-center">
        <span className="text-3xl font-extrabold tracking-tight" style={{ color: "#F7CC46" }}>
          TazkMaster
        </span>
      </div>

      {/* Search */}
      <div className="px-3 pt-3 pb-2 border-b border-white/10">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-white/40 pointer-events-none" />
          <Input
            placeholder="Search lists..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 h-8 text-sm bg-white/10 border-white/20 text-white placeholder:text-white/40"
          />
        </div>
      </div>

      {/* New list button */}
      <div className="px-3 py-3 border-b border-white/10">
        <Button
          onClick={() => { playNewListSound(); onCreateList(); }}
          className="w-full gap-1.5 hover:opacity-90 text-black font-semibold"
          style={{ background: "#F7CC46" }}
          size="sm"
        >
          <Plus className="h-4 w-4" />
          New List
        </Button>
      </div>

      {/* My Lists header */}
      <div className="px-4 pt-4 pb-1">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-white/40">My Lists</h2>
      </div>

      {/* List items */}
      <nav className="flex-1 overflow-y-auto p-2 space-y-0.5">
        {filtered.length === 0 ? (
          <p className="text-xs text-white/40 text-center py-8 px-4">
            {search ? "No lists match your search." : "No lists yet. Create one above."}
          </p>
        ) : (
          filtered.map((list) => {
            const remaining = list.tasks.filter((t) => !t.completed).length;
            const isActive = activeListId === list.id;
            const isEditing = editingId === list.id;

            return (
              <div
                key={list.id}
                className={`group flex items-center gap-2 rounded-lg px-3 py-2 cursor-pointer transition-colors ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "hover:bg-white/10 text-white/70"
                }`}
                onClick={() => {
                  onSelectList(list.id);
                  if (!isEditing) setEditingId(null);
                }}
              >
                {isEditing ? (
                  <Input
                    autoFocus
                    value={editingName}
                    onChange={(e) => setEditingName(e.target.value)}
                    onFocus={(e) => e.target.select()}
                    onBlur={commitEdit}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") commitEdit();
                      if (e.key === "Escape") setEditingId(null);
                    }}
                    className="h-6 text-sm px-1 py-0 flex-1 min-w-0"
                    onClick={(e) => e.stopPropagation()}
                  />
                ) : (
                  <span
                    className="flex-1 text-sm truncate"
                    onDoubleClick={(e) => startEdit(list, e)}
                    title="Double-click to rename"
                  >
                    {list.name}
                  </span>
                )}

                {!isEditing && (
                  <>
                    {list.tasks.length > 0 && (
                      <span className="text-xs text-muted-foreground shrink-0 tabular-nums">
                        {remaining}
                      </span>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 opacity-0 group-hover:opacity-100 shrink-0 text-muted-foreground hover:text-destructive transition-opacity"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteList(list.id);
                      }}
                      aria-label={`Delete ${list.name}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </>
                )}
              </div>
            );
          })
        )}
      </nav>

    </aside>
  );
}
