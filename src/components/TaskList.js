import React from 'react';
import Task from './Task';

const TaskList = ({ tasks, toggleComplete, deleteTask }) => {
  return (
    <div className='flex flex-col  gap-4 rounded-lg bg-white p-6 shadow-md outline outline-black/5 dark:bg-gray-800 mt-3'>
      {tasks.map((task) => (
        <Task
          key={task.id}
          task={task}
          toggleComplete={toggleComplete}  
          deleteTask={deleteTask}
        />
      ))}
    </div>
  );
};

export default TaskList;
