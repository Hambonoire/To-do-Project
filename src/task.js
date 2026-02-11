const Task = (title, description, dueDate, priority, id, completed = false) => {
  const taskID = id;
  let isCompleted = completed;

  const toggleComplete = () => {
    isCompleted = !isCompleted;
  };

  return {
    title,
    description,
    dueDate,
    priority,
    id: taskID,
    get completed() {
      return isCompleted;
    },
    toggleComplete,
  };
};

export default Task;
