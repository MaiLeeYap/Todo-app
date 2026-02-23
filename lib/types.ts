export type Task = {
  id: string;
  text: string;
  completed: boolean;
  emoji?: string;
};

export type TaskList = {
  id: string;
  name: string;
  tasks: Task[];
};
