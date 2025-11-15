
import React from 'react';
import { Task } from '../types';
import { EditIcon } from './icons/EditIcon';
import { TrashIcon } from './icons/TrashIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { CircleIcon } from './icons/CircleIcon';

interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggleComplete, onDelete, onEdit }) => {
  return (
    <li className="py-4 flex items-center justify-between group transition-colors duration-200 hover:bg-gray-50">
      <div className="flex items-center">
        <button
          onClick={() => onToggleComplete(task.id)}
          className="focus:outline-none mr-4"
          aria-label={task.completed ? "Marcar como pendiente" : "Marcar como completada"}
        >
          {task.completed ? (
            <CheckCircleIcon className="text-secondary" />
          ) : (
            <CircleIcon className="text-gray-300 group-hover:text-primary" />
          )}
        </button>
        <span className={`text-lg ${task.completed ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
          {task.text}
        </span>
      </div>
      <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button
          onClick={() => onEdit(task)}
          className="p-2 text-gray-400 hover:text-blue-500 rounded-full hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label="Editar tarea"
        >
          <EditIcon />
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="p-2 text-gray-400 hover:text-red-500 rounded-full hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-500"
          aria-label="Eliminar tarea"
        >
          <TrashIcon />
        </button>
      </div>
    </li>
  );
};

export default TaskItem;
