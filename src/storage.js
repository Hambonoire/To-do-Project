const STORAGE_KEY = "odin-todo-list";

export const saveToLocal = (allProjects) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(allProjects));
};

export const loadFromLocal = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

// saveData(projects) {

// }

// loadData() {

// }
