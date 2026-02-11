import Task from "./task.js";
import projectManager from "./project-manager.js";

const Project = (name, id, tasks = []) => {
  const projectID = id;

  let projectTasks = tasks.map((t) =>
    Task(t.title, t.description, t.dueDate, t.priority, t.id, t.completed),
  );

  const addTask = (newTask) => {
    projectTasks.push(newTask);
    // projectManager.saveState();
  };

  const getTasks = () => projectTasks;

  const removeTask = (taskID) => {
    const index = projectTasks.findIndex((t) => t.id === taskID);

    if (index !== -1) {
      projectTasks.splice(index, 1);
    }
  };

  return {
    name,
    id: projectID,
    tasks: projectTasks,
    addTask,
    getTasks,
    removeTask,
  };
};
export default Project;
