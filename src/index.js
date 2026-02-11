import { RenderProject, RenderSidebar } from "./dom-controller.js";
import projectManager from "./project-manager.js";
import "./styles.css";

// window.projectManager = projectManager;

projectManager.initializeManager();

const taskForm = document.querySelector("#project-card");

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const titleInput = document.querySelector(".task-input");
  const descInput = document.querySelector(".task-desc");
  const dateInput = document.querySelector(".task-date");
  const priorityInput = document.querySelector(".task-priority");

  const title = titleInput.value;
  const desc = descInput.value;
  const date = dateInput.value;
  const priority = priorityInput.value;

  if (title === "") return;

  const activeProject = projectManager.getActiveProject();

  const newTask = projectManager.createNewTask(title, desc, date, priority);

  activeProject.addTask(newTask);

  projectManager.saveState();

  RenderProject(activeProject);

  taskForm.reset();
});

const projectForm = document.querySelector("#manager-side");

projectForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const input = document.querySelector(".project-input");

  if (input.value === "") return;

  projectManager.createProject(input.value);

  projectManager.saveState();

  RenderSidebar();
  RenderProject(projectManager.getActiveProject());

  input.value = "";
});

projectManager.initializeManager();

RenderSidebar();
RenderProject(projectManager.getActiveProject());
