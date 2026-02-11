import projectManager from "./project-manager.js";
import { format, parseISO } from "date-fns";

export const RenderProject = (project) => {
  const taskList = document.querySelector("#task-list-items");
  const header = document.querySelector("#project-header");
  const taskForm = document.querySelector("#project-card");

  taskList.textContent = "";
  header.textContent = "";

  if (!project) {
    taskForm.style.display = "none";

    header.textContent = "Create a project to get Started!";

    return;
  }

  taskForm.style.display = "flex";
  header.textContent = project.name;

  project.getTasks().forEach((task) => {
    const taskRow = document.createElement("div");

    taskRow.classList.remove(
      "priority-low",
      "priority-medium",
      "priority-high",
    );

    const priority = task.priority ? task.priority.toLowerCase() : "low";

    taskRow.classList.add("task-item");
    taskRow.classList.add(`priority-${priority}`);

    const title = document.createElement("span");
    title.textContent = task.title;
    title.classList.add("task-title");

    const date = document.createElement("span");
    date.classList.add("task-date");

    if (task.dueDate && task.dueDate !== "") {
      const dateObj = parseISO(task.dueDate);

      date.textContent = format(dateObj, "MMM do");
    } else {
      date.textContent = "No Date";
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("task-complete-checkbox");
    checkbox.checked = task.completed;

    checkbox.addEventListener("change", () => {
      // 1. Trigger the logic in the Factory
      task.toggleComplete();

      // 2. Save the new state to the "Vault"
      projectManager.saveState();

      // 3. Update the visual style
      taskRow.classList.toggle("completed", task.completed);
    });

    taskRow.prepend(checkbox);

    if (task.completed) taskRow.classList.add("completed");

    const details = document.createElement("div");
    details.classList.add("task-details");
    details.textContent = task.description || "No description provided.";
    details.style.display = "none";

    title.style.cursor = "pointer";
    title.addEventListener("click", () => {
      const isHidden = details.style.display === "none";
      details.style.display = isHidden ? "block" : "none";
      taskRow.classList.toggle("expanded", isHidden);
    });

    taskRow.appendChild(details);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", (e) => {
      project.removeTask(task.id);
      projectManager.saveState();
      RenderProject(project);
    });

    taskRow.append(title, date, deleteBtn);
    taskList.appendChild(taskRow);
  });

  taskForm.appendChild(taskList);
};

export const RenderSidebar = () => {
  const managerSide = document.querySelector("#project-list-items");
  managerSide.textContent = "";

  const activeProject = projectManager.getActiveProject();

  const projectsUL = document.createElement("ul");

  projectManager.getProjects().forEach((proj) => {
    const li = document.createElement("li");

    li.textContent = proj.name;

    li.dataset.projectId = proj.id;

    if (activeProject && proj.id === activeProject.id) {
      li.classList.add("active");
    }

    li.addEventListener("click", (e) => {
      const id = e.target.dataset.projectId;

      projectManager.setActiveProject(id);

      projectManager.saveState();

      RenderSidebar();
      RenderProject(projectManager.getActiveProject());
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.setAttribute("class", "delete-btn");
    deleteBtn.textContent = "Delete";
    deleteBtn.dataset.projectId = proj.id;

    li.appendChild(deleteBtn);
    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation();

      console.log("Button ID found:", e.currentTarget.dataset.projectId);

      const id = e.currentTarget.dataset.projectId;

      projectManager.removeProject(id);

      const newActive = projectManager.getActiveProject();

      projectManager.saveState();

      RenderSidebar();
      RenderProject(newActive);
    });

    projectsUL.appendChild(li);
  });
  managerSide.appendChild(projectsUL);
};
