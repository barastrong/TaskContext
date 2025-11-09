import React from 'react';
import { useTasks, type TaskCategory } from '../context/TaskContext';
import TaskCard from './TaskCard';

const categoryStyles: Record<TaskCategory, { title: string; color: string; borderColor: string }> = {
  'To Do': { title: 'To Do', color: 'text-yellow-400', borderColor: 'border-yellow-400' },
  'In Progress': { title: 'In Progress', color: 'text-blue-400', borderColor: 'border-blue-400' },
  'Done': { title: 'Done', color: 'text-green-400', borderColor: 'border-green-400' },
};

const TaskGrid: React.FC = () => {
  const { tasks } = useTasks();
  const kategori: TaskCategory[] = ['To Do', 'In Progress', 'Done'];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {kategori.map((kat) => {
        const filteredTasks = tasks.filter((task) => task.kategori === kat);
        const style = categoryStyles[kat];

        return (
          <div key={kat} className="bg-slate-800/50 rounded-xl p-4 flex flex-col">
            <h3 className={`text-lg font-semibold ${style.color} mb-4 flex items-center gap-2`}>
              {style.title}
              <span className="text-sm bg-slate-700 text-slate-300 rounded-full px-2 py-0.5">
                {filteredTasks.length}
              </span>
            </h3>
            <div className="space-y-4 overflow-y-auto flex-grow">
              {filteredTasks.length > 0 ? (
                filteredTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    namaTugas={task.namaTugas}
                    penanggungJawab={task.penanggungJawab}
                    borderColor={style.borderColor}
                  />
                ))
              ) : (
                <div className="text-center text-slate-500 pt-10">
                  <p>Belum ada tugas di sini.</p>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TaskGrid;