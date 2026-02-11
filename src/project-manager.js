import { saveToLocal, loadFromLocal } from "./storage.js";
import Project from "./project.js";
import Task from "./task.js";

let allProjects = [];
let activeProject = null;
let previousProject = null;
let projectIdCounter = 0;
let taskIdCounter = 0;

const saveState = () => {
  saveToLocal(allProjects);
  if (activeProject) {
    localStorage.setItem("active-project-id", activeProject.id);
  }
};

const syncCounter = () => {
  if (allProjects.length > 0) {
    const projectIds = allProjects.map((p) => p.id);
    projectIdCounter = Math.max(...projectIds) + 1;

    const allTaskIds = allProjects.flatMap((p) =>
      p.getTasks().map((t) => t.id),
    );
    if (allTaskIds.length > 0) {
      taskIdCounter = Math.max(...allTaskIds) + 1;
    }
  }
};

const createProject = (name) => {
  const newProject = Project(name, projectIdCounter++);
  allProjects.push(newProject);

  setActiveProject(newProject.id);

  saveState();
  return newProject;
};

const createNewTask = (title, description, dueDate, priority) => {
  const newTask = Task(title, description, dueDate, priority, taskIdCounter++);
  saveState();
  return newTask;
};

const hydrateProject = (name, id, tasks) => {
  const oldProject = Project(name, id, tasks);
  allProjects.push(oldProject);
};

const initializeManager = () => {
  const savedData = loadFromLocal();

  allProjects = [];

  if (savedData.length > 0) {
    savedData.forEach((d) => {
      hydrateProject(d.name, d.id, d.tasks);
    });

    syncCounter();

    const savedActiveId = localStorage.getItem("active-project-id");

    if (savedActiveId !== null) {
      const found = allProjects.find((p) => p.id === parseInt(savedActiveId));
      // Use the found project, or fallback to the first one if not found
      activeProject = found || allProjects[0];
    } else {
      activeProject = allProjects[0];
    }
  } else {
    createProject("Odin Project");
  }
};

const setActiveProject = (projectID) => {
  const pID = parseInt(projectID);
  const newProject = allProjects.find((p) => p.id === pID);

  if (!newProject) return;

  if (activeProject && activeProject.id !== newProject.id) {
    previousProject = activeProject;
  }

  activeProject = newProject;
  saveState();
};

const getActiveProject = () => activeProject;

const getProjects = () => allProjects;

const removeProject = (id) => {
  const pID = parseInt(id);
  allProjects = allProjects.filter((p) => p.id !== pID);

  if (activeProject && activeProject.id === pID) {
    const stillExists = allProjects.some((p) => p.id === previousProject?.id);

    if (stillExists) {
      activeProject = previousProject;
    } else {
      activeProject = allProjects.length > 0 ? allProjects[0] : null;
    }
  }

  saveState();
};

export default {
  saveState,
  createNewTask,
  createProject,
  hydrateProject,
  initializeManager,
  getProjects,
  getActiveProject,
  setActiveProject,
  removeProject,
};
