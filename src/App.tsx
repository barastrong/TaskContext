import React from 'react';
import { TaskProvider } from './context/TaskContext';
import TaskGrid from './components/TaskGrid';
import AddTaskForm from './components/AddTaskForm';

const App: React.FC = () => {
  return (
    <TaskProvider>
      <div className="bg-gradient-to-br from-slate-900 to-gray-900 min-h-screen text-slate-100 font-sans">
        <header className="py-6 px-4 border-b border-slate-800">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-cyan-500">
              Collaborative Task Board
            </h1>
            <p className="text-slate-400 mt-2">Daftar tugas bersama untuk tim Anda.</p>
          </div>
        </header>
        <main className="p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            <AddTaskForm />
            <TaskGrid />
          </div>
        </main>
      </div>
    </TaskProvider>
  );
}

export default App;