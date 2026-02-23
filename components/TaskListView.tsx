"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trash2 } from "lucide-react";
import type { Task, TaskList } from "@/lib/types";
import { getTaskEmoji } from "@/lib/taskEmoji";

type Props = {
  list: TaskList;
  onUpdateTasks: (tasks: Task[]) => void;
};

export default function TaskListView({ list, onUpdateTasks }: Props) {
  const [input, setInput] = useState("");

  function addTask() {
    const text = input.trim();
    if (!text) return;
    onUpdateTasks([
      ...list.tasks,
      { id: crypto.randomUUID(), text, completed: false, emoji: getTaskEmoji(text) },
    ]);
    setInput("");
  }

  function toggleTask(id: string) {
    onUpdateTasks(
      list.tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function deleteTask(id: string) {
    onUpdateTasks(list.tasks.filter((t) => t.id !== id));
  }

  const remaining = list.tasks.filter((t) => !t.completed).length;

  return (
    <Card className="w-full max-w-md shadow-lg text-gray-800" style={{ background: "#ffffff" }}>
      <CardHeader>
        <CardTitle className="text-2xl font-bold tracking-tight">
          {list.name}
        </CardTitle>
        {list.tasks.length > 0 && (
          <p className="text-sm text-gray-400">
            {remaining} of {list.tasks.length} remaining
          </p>
        )}
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <div className="flex gap-2">
          <Input
            placeholder="Add a new task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            className="flex-1"
          />
          <Button
            onClick={addTask}
            disabled={!input.trim()}
            className="hover:opacity-90 text-black font-semibold"
            style={{ background: "#F7CC46" }}
          >
            Add
          </Button>
        </div>

        {list.tasks.length === 0 ? (
          <p className="py-6 text-center text-sm text-gray-400">
            No tasks yet. Add one above!
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {list.tasks.map((task) => (
              <li
                key={task.id}
                className="flex items-center gap-3 rounded-md border border-gray-200 px-3 py-2"
              >
                <span className="text-2xl shrink-0 select-none w-8 text-center">
                  {task.emoji ?? getTaskEmoji(task.text)}
                </span>
                <Checkbox
                  id={task.id}
                  checked={task.completed}
                  onCheckedChange={() => toggleTask(task.id)}
                />
                <label
                  htmlFor={task.id}
                  className={`flex-1 cursor-pointer select-none text-sm ${
                    task.completed ? "text-gray-300 line-through" : "text-gray-800"
                  }`}
                >
                  {task.text}
                </label>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => deleteTask(task.id)}
                  className="h-7 w-7 shrink-0 text-gray-300 hover:text-destructive"
                  aria-label="Delete task"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
