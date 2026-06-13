function saveProject() {
  localStorage.setItem("launchforge-project", JSON.stringify(state));

  console.log("Project Saved");
}

function loadProject() {
  const savedProject = localStorage.getItem("launchforge-project");

  if (!savedProject) return;

  const parsedProject = JSON.parse(savedProject);

  state.sections = parsedProject.sections || [];

  state.selectedSectionId = parsedProject.selectedSectionId || null;

  state.theme = parsedProject.theme || {
    primaryColor: "#4f46e5",
    backgroundColor: "#ffffff",
    textColor: "#111827",
  };
}
