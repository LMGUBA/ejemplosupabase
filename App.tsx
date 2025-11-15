import React, { useState, useEffect } from 'react';
import { Task } from './types';
import Header from './components/Header';
import TaskList from './components/TaskList';
import TaskModal from './components/TaskModal';
import { supabase } from './supabaseClient';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  useEffect(() => {
    const fetchTasks = async () => {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error("Error fetching tasks:", error);
      } else {
        setTasks(data || []);
      }
    };
    fetchTasks();
  }, []);

  const handleAddTask = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleSaveTask = async (text: string) => {
    if (editingTask) {
      const { data, error } = await supabase
        .from('tasks')
        .update({ text })
        .eq('id', editingTask.id)
        .select()
        .single();
      
      if (error) {
        console.error('Error updating task:', error);
      } else {
        setTasks(tasks.map(task => (task.id === editingTask.id ? data : task)));
      }
    } else {
      const { data, error } = await supabase
        .from('tasks')
        .insert({ text })
        .select()
        .single();

      if (error) {
        console.error('Error creating task:', error);
      } else {
        setTasks([data, ...tasks]);
      }
    }
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const handleDeleteTask = async (id: string) => {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting task', error);
    } else {
      setTasks(tasks.filter(task => task.id !== id));
    }
  };

  const handleToggleComplete = async (id: string) => {
    const taskToUpdate = tasks.find(task => task.id === id);
    if (!taskToUpdate) return;
    
    const { data, error } = await supabase
      .from('tasks')
      .update({ completed: !taskToUpdate.completed })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating task status:', error);
    } else {
      setTasks(tasks.map(task => (task.id === id ? data : task)));
    }
  };

  return (
    <div className="bg-light min-h-screen font-sans text-dark">
      <div className="container mx-auto max-w-3xl p-4 sm:p-6 lg:p-8">
        <Header onAddTask={handleAddTask} />
        <main className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <TaskList 
            tasks={tasks}
            onToggleComplete={handleToggleComplete}
            onDelete={handleDeleteTask}
            onEdit={handleEditTask}
          />
        </main>
      </div>
      {isModalOpen && (
        <TaskModal 
          task={editingTask}
          onSave={handleSaveTask}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};

export default App;