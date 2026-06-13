const pageContent = document.getElementById("page-content");

function renderPage() {
  if (state.sections.length === 0) {
    pageContent.innerHTML = `
        <div class="flex-1 flex flex-col items-center justify-center text-center p-12 opacity-50 h-full mt-20">
            <i class="fa-solid fa-layer-group text-6xl text-gray-300 mb-4"></i>
            <p class="text-gray-500 font-medium text-xl">Your canvas is empty.</p>
            <p class="text-gray-400 text-sm mt-2">Click a component on the left to add it.</p>
        </div>
    `;
    return;
  }

  pageContent.innerHTML = "";
  
  // Global Wrapper for Global Background Image
  const wrapperContainer = document.createElement("div");
  wrapperContainer.className = "w-full min-h-full";
  if (state.theme.globalBackgroundImage) {
      wrapperContainer.style.backgroundImage = `url('${state.theme.globalBackgroundImage}')`;
      wrapperContainer.style.backgroundSize = "cover";
      wrapperContainer.style.backgroundPosition = "center";
      wrapperContainer.style.backgroundAttachment = "fixed";
  } else {
      wrapperContainer.style.backgroundColor = state.theme.backgroundColor;
  }
  
  // Helper for inline editing
  const editable = (propName) => `contenteditable="true" data-prop="${propName}" class="outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white/10 rounded transition-colors"`;

  state.sections.forEach((section) => {
    const wrapper = document.createElement("div");
    wrapper.dataset.id = section.id;
    
    const isActive = state.selectedSectionId === section.id;
    wrapper.className = `relative group cursor-pointer transition-all ${isActive ? 'ring-4 ring-primary z-10' : 'hover:ring-2 hover:ring-gray-300'} mb-2`;

    const primaryStr = state.theme.primaryColor;
    const textStr = state.theme.textColor;
    
    // Layout props
    const maxWidth = section.contentMaxWidth || "max-w-4xl";
    const align = section.contentAlign || "text-center";
    const mxAuto = align === 'text-center' ? 'mx-auto' : (align === 'text-right' ? 'ml-auto' : '');
    const flexAlign = align === 'text-center' ? 'items-center justify-center' : (align === 'text-right' ? 'items-end justify-end' : 'items-start justify-start');

    let innerHTML = "";

    switch (section.type) {
      case "hero":
        const pSize = section.paddingSize || "py-32";
        const oColor = section.overlayColor || "#000000";
        const oOpacity = section.overlayOpacity !== undefined ? (section.overlayOpacity / 100).toFixed(2) : 0.5;

        innerHTML = `
          <div class="relative px-6 sm:px-12 lg:px-24 flex flex-col ${flexAlign} ${align} bg-cover bg-center overflow-hidden ${pSize}" 
               style="${section.backgroundImage ? `background-image: url('${section.backgroundImage}');` : ''}">
            ${section.backgroundImage || state.theme.globalBackgroundImage ? `<div class="absolute inset-0 z-0 pointer-events-none" style="background-color: ${oColor}; opacity: ${oOpacity};"></div>` : ''}
            <div class="relative z-10 w-full ${maxWidth}">
              <h1 ${editable('title')} class="text-5xl md:text-7xl font-extrabold tracking-tight mb-6" style="color: ${section.backgroundImage || state.theme.globalBackgroundImage ? '#ffffff' : primaryStr}; font-family: 'Outfit', sans-serif;">
                ${section.title}
              </h1>
              <p ${editable('subtitle')} class="text-xl md:text-2xl font-light mb-10 ${mxAuto}" style="color: ${section.backgroundImage || state.theme.globalBackgroundImage ? '#e2e8f0' : textStr}; max-width: 800px;">
                ${section.subtitle}
              </p>
              <a ${editable('btnText')} href="${section.btnUrl}" class="inline-flex items-center justify-center px-10 py-5 text-xl font-bold rounded-full shadow-2xl transition-transform hover:scale-105" style="background-color: ${primaryStr}; color: #ffffff;">
                ${section.btnText}
              </a>
            </div>
          </div>
        `;
        break;

      case "product-launch":
        // Opacity logic: user sets 10-100, we convert it to HEX (e.g. 100 -> FF, 50 -> 80)
        // or easier: we use rgb() by converting the hex color or just use inline CSS for opacity on the box or a pseudo-element.
        // It's cleaner to just apply opacity to the background color itself if we know it's hex, but since it could be anything,
        // let's apply the opacity to the background element or use a wrapper.
        // Let's use Tailwind's bg-opacity if possible, but since rightBgColor is custom hex, we need inline CSS.
        // The best way is to use a div with rightBgColor and opacity, and position text relative on top.
        const opacityVal = section.contentOpacity !== undefined ? section.contentOpacity / 100 : 0.95;
        
        innerHTML = `
          <div class="relative min-h-[700px] w-full flex items-center justify-center p-6 md:p-12 lg:p-24">
            <div class="relative z-10 w-full ${maxWidth} ${mxAuto} rounded-3xl overflow-hidden shadow-2xl border border-white/10 ${align}">
                <div class="absolute inset-0 z-0 pointer-events-none" style="background-color: ${section.rightBgColor}; opacity: ${opacityVal};"></div>
                <div class="relative z-10 p-10 md:p-16" style="color: ${section.textColor};">
                    <h2 ${editable('heading')} class="text-4xl lg:text-6xl font-bold font-display mb-6">${section.heading}</h2>
                    <p ${editable('subheading')} class="text-xl opacity-90 mb-10 leading-relaxed">${section.subheading}</p>
                    <div class="flex items-center gap-6 mt-auto ${align === 'text-center' ? 'justify-center' : (align === 'text-right' ? 'justify-end' : '')}">
                        <span ${editable('price')} class="text-5xl font-extrabold tracking-tight">${section.price}</span>
                        <button ${editable('btnText')} class="px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-lg" style="background-color: ${primaryStr}; color: #ffffff;">
                            ${section.btnText}
                        </button>
                    </div>
                </div>
            </div>
          </div>
        `;
        break;

      case "features":
        const featOpacity = section.contentOpacity !== undefined ? section.contentOpacity / 100 : 0.05;
        innerHTML = `
          <div class="py-24 px-6 sm:px-12 lg:px-24" style="color: ${textStr};">
            <div class="${align} ${maxWidth} ${mxAuto} mb-16">
              <h2 class="text-sm font-bold tracking-widest uppercase mb-3" style="color: ${primaryStr};">Features</h2>
              <p ${editable('heading')} class="text-4xl md:text-5xl font-bold tracking-tight mb-4" style="font-family: 'Outfit', sans-serif;">${section.heading}</p>
              <p ${editable('subheading')} class="text-lg opacity-80">${section.subheading}</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-10 ${maxWidth} ${mxAuto}">
              ${section.features.map(f => `
                <div class="p-8 rounded-2xl transition-transform hover:-translate-y-2 shadow-sm border border-gray-100 backdrop-blur-sm ${align}" style="background-color: rgba(255, 255, 255, ${featOpacity});">
                  <div class="w-12 h-12 rounded-lg flex items-center justify-center mb-6 ${mxAuto}" style="background-color: ${primaryStr}20; color: ${primaryStr};">
                    <i class="fa-solid fa-check text-xl"></i>
                  </div>
                  <h3 class="text-xl font-bold mb-3">${f.title}</h3>
                  <p class="opacity-80 leading-relaxed">${f.desc}</p>
                </div>
              `).join("")}
            </div>
          </div>
        `;
        break;

      case "pricing":
        const priceOpacity = section.contentOpacity !== undefined ? section.contentOpacity / 100 : 0.90;
        innerHTML = `
          <div class="py-24 px-6 sm:px-12 lg:px-24" style="color: ${textStr};">
            <div class="${align} ${maxWidth} ${mxAuto} mb-16">
              <h2 class="text-sm font-bold tracking-widest uppercase mb-3" style="color: ${primaryStr};">Pricing</h2>
              <p ${editable('heading')} class="text-4xl md:text-5xl font-bold tracking-tight mb-4" style="font-family: 'Outfit', sans-serif;">${section.heading}</p>
              <p ${editable('subheading')} class="text-lg opacity-80">${section.subheading}</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 ${maxWidth} ${mxAuto}">
              ${section.plans.map(p => `
                <div class="p-10 rounded-3xl border-2 flex flex-col ${p.featured ? 'shadow-2xl scale-105' : 'shadow-md border-gray-100'} backdrop-blur-md ${align}" style="background-color: rgba(255, 255, 255, ${priceOpacity}); ${p.featured ? `border-color: ${primaryStr};` : ''} color: #111827;">
                  <h3 class="text-2xl font-bold mb-2">${p.name}</h3>
                  <p class="text-gray-500 mb-6">${p.desc}</p>
                  <div class="mb-8">
                    <span class="text-5xl font-extrabold tracking-tight">${p.price}</span><span class="text-gray-500 font-medium">/mo</span>
                  </div>
                  <ul class="space-y-4 mb-8 flex-1 ${align === 'text-center' ? 'mx-auto text-left' : ''}">
                    <li class="flex items-center gap-3"><i class="fa-solid fa-circle-check text-green-500"></i> All core features</li>
                    <li class="flex items-center gap-3"><i class="fa-solid fa-circle-check text-green-500"></i> Priority support</li>
                  </ul>
                  <button class="w-full py-4 rounded-xl font-bold transition-transform hover:scale-105" style="background-color: ${p.featured ? primaryStr : '#f3f4f6'}; color: ${p.featured ? '#ffffff' : '#111827'};">
                    ${p.btnText}
                  </button>
                </div>
              `).join("")}
            </div>
          </div>
        `;
        break;

      case "testimonials":
        const testOpacity = section.contentOpacity !== undefined ? section.contentOpacity / 100 : 0.90;
        innerHTML = `
          <div class="py-24 px-6 sm:px-12 lg:px-24" style="color: ${textStr};">
            <div class="${align} ${maxWidth} ${mxAuto} mb-16">
              <p ${editable('heading')} class="text-4xl md:text-5xl font-bold tracking-tight mb-4" style="font-family: 'Outfit', sans-serif;">${section.heading}</p>
              <p ${editable('subheading')} class="text-lg opacity-80">${section.subheading}</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 ${maxWidth} ${mxAuto}">
              ${section.reviews.map(r => `
                <div class="p-8 rounded-2xl shadow-sm border border-gray-100 relative backdrop-blur-md ${align}" style="background-color: rgba(255, 255, 255, ${testOpacity}); color: #111827;">
                  <i class="fa-solid fa-quote-left absolute top-8 left-8 text-4xl opacity-10" style="color: ${primaryStr};"></i>
                  <p class="text-lg font-medium italic mb-6 relative z-10">"${r.text}"</p>
                  <div class="flex items-center gap-4 ${align === 'text-center' ? 'justify-center' : (align === 'text-right' ? 'justify-end' : '')}">
                    <div class="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-500">
                      ${r.author.charAt(0)}
                    </div>
                    <div class="text-left">
                      <p class="font-bold">${r.author}</p>
                      <p class="text-sm text-gray-500">${r.role}</p>
                    </div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        `;
        break;

      case "faq":
        const faqOpacity = section.contentOpacity !== undefined ? section.contentOpacity / 100 : 0.90;
        innerHTML = `
          <div class="py-24 px-6 sm:px-12 lg:px-24" style="color: ${textStr};">
            <div class="${maxWidth} ${mxAuto} ${align}">
              <h2 ${editable('heading')} class="text-4xl md:text-5xl font-bold tracking-tight mb-12" style="font-family: 'Outfit', sans-serif;">${section.heading}</h2>
              <div class="space-y-6 text-left">
                ${section.questions.map(q => `
                  <div class="p-6 rounded-2xl border border-gray-100 shadow-sm backdrop-blur-md" style="background-color: rgba(255, 255, 255, ${faqOpacity}); color: #111827;">
                    <h3 class="text-xl font-bold mb-3 flex items-center gap-3">
                      <i class="fa-solid fa-circle-question" style="color: ${primaryStr};"></i> ${q.q}
                    </h3>
                    <p class="text-gray-600 pl-8">${q.a}</p>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        `;
        break;

      case "contact":
        const contactOpacity = section.contentOpacity !== undefined ? section.contentOpacity / 100 : 0.90;
        innerHTML = `
          <div class="py-24 px-6 sm:px-12 lg:px-24" style="color: ${textStr};">
            <div class="${maxWidth} ${mxAuto} backdrop-blur-md rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row border border-gray-100" style="background-color: rgba(255, 255, 255, ${contactOpacity}); color: #111827;">
              <div class="p-10 md:w-1/2 flex flex-col justify-center ${align}" style="background-color: ${primaryStr}; color: #ffffff;">
                <h2 ${editable('heading')} class="text-4xl font-bold mb-4 font-display">${section.heading}</h2>
                <p ${editable('subheading')} class="text-lg opacity-90 mb-10">${section.subheading}</p>
                <div class="space-y-4">
                  <p class="flex items-center gap-4 text-lg ${align === 'text-center' ? 'justify-center' : (align === 'text-right' ? 'justify-end' : '')}"><i class="fa-solid fa-envelope text-xl"></i> <span ${editable('email')}>${section.email}</span></p>
                  <p class="flex items-center gap-4 text-lg ${align === 'text-center' ? 'justify-center' : (align === 'text-right' ? 'justify-end' : '')}"><i class="fa-solid fa-location-dot text-xl"></i> ${section.address}</p>
                </div>
              </div>
              <div class="p-10 md:w-1/2 text-left">
                <form class="space-y-4" onsubmit="event.preventDefault();">
                  <div>
                    <label class="block text-sm font-bold text-gray-700 mb-1">Name</label>
                    <input type="text" class="w-full border border-gray-300 rounded-lg p-3 bg-gray-50 focus:ring-2 focus:outline-none" style="focus:ring-color: ${primaryStr};" placeholder="John Doe">
                  </div>
                  <div>
                    <label class="block text-sm font-bold text-gray-700 mb-1">Email</label>
                    <input type="email" class="w-full border border-gray-300 rounded-lg p-3 bg-gray-50 focus:ring-2 focus:outline-none" placeholder="john@example.com">
                  </div>
                  <div>
                    <label class="block text-sm font-bold text-gray-700 mb-1">Message</label>
                    <textarea rows="4" class="w-full border border-gray-300 rounded-lg p-3 bg-gray-50 focus:ring-2 focus:outline-none" placeholder="How can we help?"></textarea>
                  </div>
                  <button class="w-full text-white font-bold py-3 rounded-lg mt-4 transition-transform hover:scale-[1.02]" style="background-color: ${primaryStr};">Send Message</button>
                </form>
              </div>
            </div>
          </div>
        `;
        break;

      case "footer":
        innerHTML = `
          <footer class="py-12 px-6 sm:px-12 lg:px-24 border-t" style="color: ${textStr}; border-color: ${textStr}20;">
            <div class="${maxWidth} ${mxAuto} flex flex-col md:flex-row justify-between items-center gap-6">
              <div class="text-center md:text-left">
                <p ${editable('brandName')} class="text-2xl font-bold font-display mb-2" style="color: ${primaryStr};">${section.brandName}</p>
                <p class="opacity-70 text-sm">${section.description}</p>
              </div>
              <div class="flex items-center gap-6 text-xl">
                ${section.twitter ? `<a href="${section.twitter}" target="_blank" class="hover:opacity-70 transition-opacity"><i class="fa-brands fa-twitter"></i></a>` : ''}
                ${section.github ? `<a href="${section.github}" target="_blank" class="hover:opacity-70 transition-opacity"><i class="fa-brands fa-github"></i></a>` : ''}
                ${section.linkedin ? `<a href="${section.linkedin}" target="_blank" class="hover:opacity-70 transition-opacity"><i class="fa-brands fa-linkedin"></i></a>` : ''}
              </div>
            </div>
            <div class="${maxWidth} ${mxAuto} mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-60" style="border-color: ${textStr}20;">
              <p>&copy; ${new Date().getFullYear()} ${section.brandName}. All rights reserved.</p>
              <p>Designed & Built by <strong>${section.creatorName}</strong></p>
            </div>
          </footer>
        `;
        break;
    }

    wrapper.innerHTML = innerHTML;

    // Remove the blocking overlay, but keep an indicator if active
    if (isActive) {
        const badge = document.createElement("div");
        badge.className = "absolute top-2 right-2 bg-primary text-white text-xs font-bold px-3 py-1 rounded shadow-md pointer-events-none z-50";
        badge.innerText = `Editing ${section.type}`;
        wrapper.appendChild(badge);
    }

    // Attach click to select
    wrapper.addEventListener("click", (e) => {
      // Don't re-render if clicking an editable text field
      if (e.target.hasAttribute("contenteditable")) {
          state.selectedSectionId = section.id;
          renderProperties();
          return;
      }
      
      if (state.selectedSectionId !== section.id) {
          state.selectedSectionId = section.id;
          renderPage(); 
          renderProperties();
      }
    });

    // Attach blur events for inline editing
    const editableElements = wrapper.querySelectorAll("[contenteditable=true]");
    editableElements.forEach(el => {
        el.addEventListener("blur", (e) => {
            const prop = e.target.dataset.prop;
            if (prop) {
                section[prop] = e.target.innerText;
                saveProject();
                renderProperties(); // Update sidebar inputs to match
            }
        });
        
        // Prevent enter from creating new lines in single-line fields
        el.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                el.blur();
            }
        });
    });

    wrapperContainer.appendChild(wrapper);
  });
  
  pageContent.appendChild(wrapperContainer);
}
