import React from 'react';

interface TaskCardProps {
  namaTugas: string;
  penanggungJawab: string;
  borderColor: string;
}

const TaskCard: React.FC<TaskCardProps> = ({ namaTugas, penanggungJawab, borderColor }) => {
  const initial = penanggungJawab.charAt(0).toUpperCase();

  return (
    <div className={`bg-slate-800/80 p-4 rounded-lg shadow-lg border-l-4 ${borderColor} transform hover:-translate-y-1 transition-all duration-200`}>
      <h4 className="font-bold text-slate-100 text-md mb-3">{namaTugas}</h4>
      <div className="flex items-center justify-between text-sm text-slate-400">
        <span>Penanggung Jawab</span>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-cyan-600 rounded-full flex items-center justify-center text-xs font-bold text-white">
            {initial}
          </div>
          <span className="font-medium text-slate-300">{penanggungJawab}</span>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;