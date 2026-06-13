function initThemeControls() {
  const primary = document.getElementById("primary-color");

  const background = document.getElementById("background-color");

  const text = document.getElementById("text-color");

  if (!primary) return;

  primary.value = state.theme.primaryColor;

  background.value = state.theme.backgroundColor;

  text.value = state.theme.textColor;

  primary.addEventListener("input", (e) => {
    state.theme.primaryColor = e.target.value;

    saveProject();
    renderPage();
    applyTheme();
  });

  background.addEventListener("input", (e) => {
    state.theme.backgroundColor = e.target.value;

    saveProject();
    applyTheme();
  });

  text.addEventListener("input", (e) => {
    state.theme.textColor = e.target.value;

    saveProject();
    applyTheme();
  });

  const globalBgFileInput = document.getElementById("global-bg-file");
  if (globalBgFileInput) {
      globalBgFileInput.addEventListener("change", (e) => {
          const file = e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = function(event) {
              state.theme.globalBackgroundImage = event.target.result;
              saveProject();
              renderPage();
          };
          reader.readAsDataURL(file);
      });
  }
}
