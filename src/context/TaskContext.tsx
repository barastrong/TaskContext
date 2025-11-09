import React, { createContext, useState, useContext, ReactNode } from 'react';

export type TaskCategory = 'To Do' | 'In Progress' | 'Done';

export interface Task {
  id: number;
  namaTugas: string;
  penanggungJawab: string;
  kategori: TaskCategory;
}

interface TaskContextType {
  tasks: Task[];
  addTask: (newTask: Omit<Task, 'id'>) => void;
}

const TaskContext = createContext<TaskContextType | null>(null);

interface TaskProviderProps {
  children: ReactNode;
}

export const TaskProvider: React.FC<TaskProviderProps> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (newTask: Omit<Task, 'id'>) => {
    const taskWithId: Task = { ...newTask, id: Date.now() };
    setTasks((prevTasks) => [...prevTasks, taskWithId]);
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = (): TaskContextType => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};