function moveSectionUp(id) {
  const index = state.sections.findIndex((section) => section.id === id);

  if (index <= 0) return;

  [state.sections[index], state.sections[index - 1]] = [
    state.sections[index - 1],
    state.sections[index],
  ];

  saveProject();
  renderPage();
  renderProperties();
}

function moveSectionDown(id) {
  const index = state.sections.findIndex((section) => section.id === id);

  if (index === -1 || index === state.sections.length - 1) {
    return;
  }

  [state.sections[index], state.sections[index + 1]] = [
    state.sections[index + 1],
    state.sections[index],
  ];

  saveProject();
  renderPage();
  renderProperties();
}

function deleteSection(id) {
  state.sections = state.sections.filter((section) => section.id !== id);

  state.selectedSectionId = null;

  saveProject();

  renderPage();
  renderProperties();
}
