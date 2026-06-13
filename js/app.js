// GSAP Welcome Screen Animations
document.addEventListener("DOMContentLoaded", () => {
  // Animate welcome screen elements
  const tl = gsap.timeline();
  
  tl.fromTo(".welcome-logo", { y: -50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "back.out(1.7)" })
    .fromTo(".welcome-title", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.4")
    .fromTo(".welcome-subtitle", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.6")
    .fromTo(".welcome-btn", { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: "elastic.out(1, 0.5)" }, "-=0.4");

  // Handle Template Selection
  const templateBtns = document.querySelectorAll(".template-btn");
  const welcomeScreen = document.getElementById("welcome-screen");
  const editorWorkspace = document.getElementById("editor-workspace");

  templateBtns.forEach(btn => {
      btn.addEventListener("click", () => {
          const templateName = btn.dataset.template;
          
          // Generate the template sections
          const newSections = getTemplateSections(templateName);
          if (newSections.length > 0) {
              state.sections = newSections;
              state.selectedSectionId = newSections[0].id;
              saveProject();
          } else {
              // Blank canvas logic
              if (state.sections.length === 0) {
                  // Keep it empty, or could clear it explicitly
              }
          }

          // Transition Out Welcome Screen
          gsap.to(welcomeScreen, {
            y: "-100%",
            opacity: 0,
            duration: 0.8,
            ease: "power3.inOut",
            onComplete: () => {
              welcomeScreen.classList.add("hidden");
              
              // Show Editor Workspace
              editorWorkspace.classList.remove("hidden");
              
              gsap.fromTo(editorWorkspace, 
                { opacity: 0 }, 
                { opacity: 1, duration: 0.5 }
              );

              // Stagger in sidebars and header
              gsap.fromTo("header", { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 });
              gsap.fromTo("aside", { x: (i) => i === 0 ? -20 : 20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, stagger: 0.2 }, "-=0.3");
              gsap.fromTo("#canvas-wrapper", { scale: 0.95, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5 }, "-=0.2");
              
              // Force re-render with new state
              renderPage();
              renderProperties();
            }
          });
      });
  });

  // Editor Logic Initialization
  const componentButtons = document.querySelectorAll(".component-btn");

  componentButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const type = button.dataset.type;
      const section = createSection(type);
      
      if (section) {
        state.sections.push(section);
        saveProject();
        renderPage();
        
        // Auto-select newly added section
        state.selectedSectionId = section.id;
        renderProperties();
        
        // Scroll canvas to bottom to see new section
        const canvasWrapper = document.getElementById("canvas-wrapper");
        setTimeout(() => {
          canvasWrapper.scrollTo({ top: canvasWrapper.scrollHeight, behavior: 'smooth' });
        }, 50);
      }
    });
  });

  // Export Button
  const exportBtn = document.getElementById("export-btn");
  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      exportHTML();
    });
  }

  // Load project from local storage
  loadProject();

  // Initial renders
  renderPage();
  renderProperties();

  // Apply saved theme
  applyTheme();
  
  // Theme Toggle Header
  const themeHeader = document.getElementById("theme-toggle-header");
  const themeControls = document.getElementById("theme-controls");
  let themeOpen = true;
  themeHeader?.addEventListener("click", () => {
    themeOpen = !themeOpen;
    if(themeOpen) {
        themeControls.style.display = "block";
    } else {
        themeControls.style.display = "none";
    }
  });

  // Initialize theme event listeners (from theme-events.js or similar logic)
  if (typeof initThemeControls === 'function') {
      initThemeControls();
  }
});
