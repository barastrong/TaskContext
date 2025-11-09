import React, { useState } from 'react';
import { useTasks, type TaskCategory } from '../context/TaskContext';

const AddTaskForm: React.FC = () => {
  const [namaTugas, setNamaTugas] = useState('');
  const [penanggungJawab, setPenanggungJawab] = useState('');
  const [kategori, setKategori] = useState<TaskCategory>('To Do');
  const { addTask } = useTasks();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!namaTugas.trim() || !penanggungJawab.trim()) {
      alert('Nama tugas dan penanggung jawab tidak boleh kosong!');
      return;
    }
    addTask({ namaTugas, penanggungJawab, kategori });
    setNamaTugas('');
    setPenanggungJawab('');
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm p-5 rounded-xl mb-8 border border-slate-700">
      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-center">
        <input
          type="text"
          placeholder="Nama tugas baru..."
          value={namaTugas}
          onChange={(e) => setNamaTugas(e.target.value)}
          className="w-full flex-grow bg-slate-900/70 text-white p-3 rounded-md placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-shadow"
        />
        <input
          type="text"
          placeholder="Penanggung Jawab"
          value={penanggungJawab}
          onChange={(e) => setPenanggungJawab(e.target.value)}
          className="w-full md:w-48 bg-slate-900/70 text-white p-3 rounded-md placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-shadow"
        />
        <select
          value={kategori}
          onChange={(e) => setKategori(e.target.value as TaskCategory)}
          className="w-full md:w-40 bg-slate-900/70 text-white p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-shadow"
        >
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>
        <button
          type="submit"
          className="w-full md:w-auto bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-5 rounded-md transition-colors flex items-center justify-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          <span>Tambah</span>
        </button>
      </form>
    </div>
  );
};

export default AddTaskForm;