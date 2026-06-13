function applyTheme() {
  const canvas = document.querySelector("#page-content");

  if (!canvas) return;

  canvas.style.backgroundColor = state.theme.backgroundColor;

  canvas.style.color = state.theme.textColor;
}
