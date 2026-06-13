const propertiesPanel = document.getElementById("properties-panel");

function renderProperties() {
  const selectedSection = state.sections.find(
    (section) => section.id === state.selectedSectionId,
  );

  if (!selectedSection) {
    propertiesPanel.innerHTML = `
      <div class="flex flex-col items-center justify-center h-40 text-center opacity-50 text-gray-400">
        <i class="fa-solid fa-hand-pointer text-3xl mb-3"></i>
        <p class="text-sm">Select a section in the preview to edit its properties.</p>
      </div>
    `;
    return;
  }

  const commonControls = `
    <div class="grid grid-cols-2 gap-4 mb-6 mt-8">
      <div>
        <label class="prop-label">Max Width</label>
        <select id="p-content-width" class="prop-input cursor-pointer">
          <option value="max-w-2xl" ${selectedSection.contentMaxWidth === 'max-w-2xl' ? 'selected' : ''}>Small</option>
          <option value="max-w-4xl" ${selectedSection.contentMaxWidth === 'max-w-4xl' ? 'selected' : ''}>Medium</option>
          <option value="max-w-6xl" ${selectedSection.contentMaxWidth === 'max-w-6xl' ? 'selected' : ''}>Large</option>
          <option value="max-w-full" ${selectedSection.contentMaxWidth === 'max-w-full' ? 'selected' : ''}>Full Width</option>
        </select>
      </div>
      <div>
        <label class="prop-label">Alignment</label>
        <select id="p-content-align" class="prop-input cursor-pointer">
          <option value="text-left" ${selectedSection.contentAlign === 'text-left' ? 'selected' : ''}>Left</option>
          <option value="text-center" ${selectedSection.contentAlign === 'text-center' ? 'selected' : ''}>Center</option>
          <option value="text-right" ${selectedSection.contentAlign === 'text-right' ? 'selected' : ''}>Right</option>
        </select>
      </div>
    </div>
    <div class="mb-6">
        <label class="prop-label">Card Background Opacity (%)</label>
        <input type="range" id="p-content-opacity" min="0" max="100" value="${selectedSection.contentOpacity !== undefined ? selectedSection.contentOpacity : 95}" class="w-full cursor-pointer accent-primary">
        <div class="text-xs text-right mt-1 text-gray-500"><span id="p-opacity-val">${selectedSection.contentOpacity !== undefined ? selectedSection.contentOpacity : 95}</span>%</div>
    </div>
    <div class="flex gap-2 mb-4">
      <button id="move-up" class="flex-1 bg-gray-800 hover:bg-gray-700 text-gray-300 p-2 rounded-md transition-colors text-sm font-semibold flex items-center justify-center gap-2">
        <i class="fa-solid fa-arrow-up"></i> Up
      </button>
      <button id="move-down" class="flex-1 bg-gray-800 hover:bg-gray-700 text-gray-300 p-2 rounded-md transition-colors text-sm font-semibold flex items-center justify-center gap-2">
        <i class="fa-solid fa-arrow-down"></i> Down
      </button>
    </div>
    <button id="delete-section" class="w-full bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 p-2 rounded-md transition-colors text-sm font-bold flex items-center justify-center gap-2">
      <i class="fa-solid fa-trash"></i> Delete Section
    </button>
  `;

  let fieldsHTML = "";

  if (selectedSection.type === "hero") {
    fieldsHTML = `
      <div class="space-y-4">
        <div>
            <label class="prop-label">Title</label>
            <input id="p-title" class="prop-input" value="${selectedSection.title}" />
        </div>
        <div>
            <label class="prop-label">Subtitle</label>
            <textarea id="p-subtitle" class="prop-input h-20 resize-none">${selectedSection.subtitle}</textarea>
        </div>
        <div>
            <label class="prop-label">Button Text</label>
            <input id="p-btn-text" class="prop-input" value="${selectedSection.btnText}" />
        </div>
        <div>
            <label class="prop-label">Background Image URL</label>
            <input id="p-bg-url" class="prop-input mb-2" value="${selectedSection.backgroundImage}" placeholder="https://..." />
            <div class="relative mb-4">
                <input id="p-bg-file" type="file" accept="image/*" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                <button class="w-full bg-gray-800 text-gray-300 p-2 rounded text-sm font-medium hover:bg-gray-700 border border-gray-700 flex items-center justify-center gap-2"><i class="fa-solid fa-upload"></i> Upload Image</button>
            </div>
        </div>
        
        <div class="grid grid-cols-2 gap-4 border-t border-gray-800 pt-4 mt-4">
            <div>
                <label class="prop-label">Overlay Color</label>
                <div class="flex items-center gap-3">
                    <input id="p-overlay-color" type="color" value="${selectedSection.overlayColor || '#000000'}" class="w-8 h-8 rounded cursor-pointer bg-transparent border-0 p-0" />
                </div>
            </div>
            <div>
                <label class="prop-label">Overlay Opacity</label>
                <input id="p-overlay-opacity" type="range" min="0" max="100" value="${selectedSection.overlayOpacity !== undefined ? selectedSection.overlayOpacity : 50}" class="w-full mt-2" />
            </div>
        </div>
        
        <div>
            <label class="prop-label">Section Size (Padding)</label>
            <select id="p-padding-size" class="prop-input cursor-pointer">
                <option value="py-16" ${selectedSection.paddingSize === 'py-16' ? 'selected' : ''}>Small</option>
                <option value="py-24" ${selectedSection.paddingSize === 'py-24' ? 'selected' : ''}>Medium</option>
                <option value="py-32" ${selectedSection.paddingSize === 'py-32' ? 'selected' : ''}>Large</option>
                <option value="py-48" ${selectedSection.paddingSize === 'py-48' ? 'selected' : ''}>Extra Large</option>
                <option value="min-h-screen" ${selectedSection.paddingSize === 'min-h-screen' ? 'selected' : ''}>Full Screen</option>
            </select>
        </div>
      </div>
    `;
  } else if (selectedSection.type === "features") {
    fieldsHTML = `
      <div class="space-y-4">
        <div><label class="prop-label">Heading</label><input id="p-heading" class="prop-input" value="${selectedSection.heading}" /></div>
        <div><label class="prop-label">Subheading</label><input id="p-subheading" class="prop-input" value="${selectedSection.subheading}" /></div>
      </div>
    `;
  } else if (selectedSection.type === "pricing") {
    fieldsHTML = `
      <div class="space-y-4">
        <div><label class="prop-label">Heading</label><input id="p-heading" class="prop-input" value="${selectedSection.heading}" /></div>
        <div><label class="prop-label">Subheading</label><input id="p-subheading" class="prop-input" value="${selectedSection.subheading}" /></div>
      </div>
    `;
  } else if (selectedSection.type === "testimonials") {
    fieldsHTML = `
      <div class="space-y-4">
        <div><label class="prop-label">Heading</label><input id="p-heading" class="prop-input" value="${selectedSection.heading}" /></div>
      </div>
    `;
  } else if (selectedSection.type === "faq") {
    fieldsHTML = `
      <div class="space-y-4">
        <div><label class="prop-label">Heading</label><input id="p-heading" class="prop-input" value="${selectedSection.heading}" /></div>
      </div>
    `;
  } else if (selectedSection.type === "contact") {
    fieldsHTML = `
      <div class="space-y-4">
        <div><label class="prop-label">Heading</label><input id="p-heading" class="prop-input" value="${selectedSection.heading}" /></div>
        <div><label class="prop-label">Email Address</label><input id="p-email" class="prop-input" value="${selectedSection.email}" /></div>
      </div>
    `;
  } else if (selectedSection.type === "product-launch") {
    fieldsHTML = `
      <div class="space-y-4">
        <div><label class="prop-label">Heading</label><input id="p-heading" class="prop-input" value="${selectedSection.heading}" /></div>
        <div><label class="prop-label">Subheading</label><textarea id="p-subheading" class="prop-input h-20 resize-none">${selectedSection.subheading}</textarea></div>
        <div><label class="prop-label">Price</label><input id="p-price" class="prop-input" value="${selectedSection.price}" /></div>
        <div><label class="prop-label">Button Text</label><input id="p-btn-text" class="prop-input" value="${selectedSection.btnText}" /></div>
        
        <div class="mb-4 bg-primary/10 p-4 rounded-lg border border-primary/20">
            <p class="text-xs text-primary font-medium">
                <i class="fa-solid fa-circle-info mr-1"></i> Background Image
            </p>
            <p class="text-xs text-gray-400 mt-1">To change the full-page parallax background, use the <b>Global Background</b> upload in the Theme panel.</p>
        </div>
        <div class="grid grid-cols-2 gap-4 border-t border-gray-800 pt-4 mt-4">
            <div>
                <label class="prop-label">Right Bg Color</label>
                <div class="flex items-center gap-3">
                    <input id="p-right-bg-color" type="color" value="${selectedSection.rightBgColor || '#111827'}" class="w-8 h-8 rounded cursor-pointer bg-transparent border-0 p-0" />
                </div>
            </div>
            <div>
                <label class="prop-label">Text Color</label>
                <div class="flex items-center gap-3">
                    <input id="p-text-color" type="color" value="${selectedSection.textColor || '#ffffff'}" class="w-8 h-8 rounded cursor-pointer bg-transparent border-0 p-0" />
                </div>
            </div>
        </div>
      </div>
    `;
  } else if (selectedSection.type === "footer") {
    fieldsHTML = `
      <div class="space-y-4">
        <div><label class="prop-label">Brand Name</label><input id="p-brand" class="prop-input" value="${selectedSection.brandName}" /></div>
        <div><label class="prop-label">Twitter/X Link</label><input id="p-tw" class="prop-input" value="${selectedSection.twitter}" /></div>
        <div><label class="prop-label">LinkedIn Link</label><input id="p-li" class="prop-input" value="${selectedSection.linkedin}" /></div>
        <div><label class="prop-label">GitHub Link</label><input id="p-gh" class="prop-input" value="${selectedSection.github}" /></div>
      </div>
    `;
  }

  propertiesPanel.innerHTML = `
    <div class="mb-4 pb-4 border-b border-gray-800">
        <h3 class="text-white font-bold capitalize flex items-center gap-2">
            <i class="fa-solid fa-sliders text-primary"></i> ${selectedSection.type} Settings
        </h3>
    </div>
    ${fieldsHTML}
    ${commonControls}
  `;

  // Attach event listeners for inputs
  const attachInputEvent = (id, prop) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("input", (e) => {
        selectedSection[prop] = e.target.value;
        saveProject();
        renderPage();
      });
    }
  };

  attachInputEvent("p-title", "title");
  attachInputEvent("p-subtitle", "subtitle");
  attachInputEvent("p-btn-text", "btnText");
  attachInputEvent("p-heading", "heading");
  attachInputEvent("p-subheading", "subheading");
  attachInputEvent("p-email", "email");
  attachInputEvent("p-brand", "brandName");
  attachInputEvent("p-tw", "twitter");
  attachInputEvent("p-li", "linkedin");
  attachInputEvent("p-gh", "github");
  attachInputEvent("p-bg-url", "backgroundImage");
  attachInputEvent("p-overlay-color", "overlayColor");
  attachInputEvent("p-overlay-opacity", "overlayOpacity");
  attachInputEvent("p-padding-size", "paddingSize");
  attachInputEvent("p-price", "price");
  attachInputEvent("p-right-bg-color", "rightBgColor");
  attachInputEvent("p-text-color", "textColor");
  attachInputEvent("p-left-bg-url", "leftBgImage");
  attachInputEvent("p-content-width", "contentMaxWidth");
  attachInputEvent("p-content-align", "contentAlign");

  const opacitySlider = document.getElementById("p-content-opacity");
  if (opacitySlider) {
      opacitySlider.addEventListener("input", (e) => {
          document.getElementById("p-opacity-val").innerText = e.target.value;
      });
      opacitySlider.addEventListener("change", (e) => {
          if (state.selectedSectionId) {
              const sec = state.sections.find((s) => s.id === state.selectedSectionId);
              if (sec) {
                  sec.contentOpacity = e.target.value;
                  saveProject();
                  renderPage();
              }
          }
      });
  }

  // File Uploads
  const fileInput = document.getElementById("p-bg-file");
  if (fileInput) {
    fileInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function (event) {
        selectedSection.backgroundImage = event.target.result;
        document.getElementById("p-bg-url").value = "Local file uploaded";
        saveProject();
        renderPage();
      };
      reader.readAsDataURL(file);
    });
  }


  // Common Events
  document.getElementById("move-up")?.addEventListener("click", () => {
    moveSectionUp(selectedSection.id);
  });
  document.getElementById("move-down")?.addEventListener("click", () => {
    moveSectionDown(selectedSection.id);
  });
  document.getElementById("delete-section")?.addEventListener("click", () => {
    deleteSection(selectedSection.id);
  });
}
