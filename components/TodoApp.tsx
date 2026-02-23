"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import TaskListView from "@/components/TaskListView";
import type { Task, TaskList } from "@/lib/types";

const STORAGE_KEY = "todo-lists";

export default function TodoApp() {
  const [lists, setLists] = useState<TaskList[]>([]);
  const [activeListId, setActiveListId] = useState<string | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed: TaskList[] = JSON.parse(stored);
      setLists(parsed);
      if (parsed.length > 0) setActiveListId(parsed[0].id);
    }
  }, []);

  // Persist to localStorage whenever lists change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lists));
  }, [lists]);

  function createList() {
    const newList: TaskList = {
      id: crypto.randomUUID(),
      name: "New List",
      tasks: [],
    };
    setLists((prev) => [...prev, newList]);
    setActiveListId(newList.id);
  }

  function deleteList(id: string) {
    const remaining = lists.filter((l) => l.id !== id);
    setLists(remaining);
    if (activeListId === id) {
      setActiveListId(remaining.length > 0 ? remaining[0].id : null);
    }
  }

  function renameList(id: string, name: string) {
    setLists((prev) => prev.map((l) => (l.id === id ? { ...l, name } : l)));
  }

  function updateTasks(listId: string, tasks: Task[]) {
    setLists((prev) =>
      prev.map((l) => (l.id === listId ? { ...l, tasks } : l))
    );
  }

  const activeList = lists.find((l) => l.id === activeListId) ?? null;

  return (
    <div className="flex min-h-screen" style={{ background: "linear-gradient(to bottom, #F7CC46 80%, #F56767 100%)" }}>
      <Sidebar
        lists={lists}
        activeListId={activeListId}
        onSelectList={setActiveListId}
        onCreateList={createList}
        onDeleteList={deleteList}
        onRenameList={renameList}
      />

      <main className="flex-1 flex items-start justify-center px-8 pt-[85px]">
        {activeList ? (
          <TaskListView
            list={activeList}
            onUpdateTasks={(tasks) => updateTasks(activeList.id, tasks)}
          />
        ) : (
          <div className="text-center text-muted-foreground space-y-1">
            <p className="text-lg font-medium text-green-900">No list selected</p>
            <p className="text-sm">Create a new list from the sidebar to get started.</p>
          </div>
        )}
      </main>
    </div>
  );
}
