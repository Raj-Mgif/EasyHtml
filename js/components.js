function createSection(type) {
  const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
  
  // Default shared layout properties
  const sharedProps = {
    contentMaxWidth: "max-w-4xl",
    contentAlign: "text-center",
    contentOpacity: 95
  };

  switch (type) {
    case "hero":
      return {
        ...sharedProps,
        id,
        type: "hero",
        title: "Build Faster.",
        subtitle: "The simplest way to create landing pages without writing code.",
        btnText: "Get Started",
        btnUrl: "#",
        backgroundImage: "",
        overlayColor: "#000000",
        overlayOpacity: 50,
        paddingSize: "py-32",
      };
      
    case "features":
      return {
        ...sharedProps,
        id,
        type: "features",
        heading: "Everything you need",
        subheading: "All the tools to launch your next big idea.",
        contentOpacity: 5,
        features: [
          { title: "Visual Editor", desc: "Drag and drop sections to build your page." },
          { title: "Export HTML", desc: "Download clean, production-ready code instantly." },
          { title: "Responsive", desc: "Looks perfect on mobile, tablet, and desktop." }
        ]
      };
      
    case "pricing":
      return {
        ...sharedProps,
        id,
        type: "pricing",
        heading: "Simple pricing",
        subheading: "No hidden fees, cancel anytime.",
        contentOpacity: 90,
        plans: [
          { name: "Starter", price: "$0", desc: "Perfect for trying out.", btnText: "Get Started", featured: false },
          { name: "Pro", price: "$29", desc: "For professionals.", btnText: "Upgrade to Pro", featured: true }
        ]
      };
      
    case "testimonials":
      return {
        ...sharedProps,
        id,
        type: "testimonials",
        heading: "Loved by creators",
        subheading: "Join thousands of happy users.",
        contentOpacity: 90,
        reviews: [
          { text: "This builder completely changed my workflow. I launched in hours instead of days.", author: "Sarah J.", role: "Founder" },
          { text: "The cleanest HTML export I've ever seen from a no-code tool.", author: "Mike T.", role: "Developer" }
        ]
      };
      
    case "faq":
      return {
        ...sharedProps,
        id,
        type: "faq",
        heading: "Common Questions",
        contentOpacity: 90,
        questions: [
          { q: "Can I host this anywhere?", a: "Yes, you get standard HTML/CSS files." },
          { q: "Is it really free?", a: "The core builder is completely free to use." }
        ]
      };
      
    case "contact":
      return {
        ...sharedProps,
        id,
        type: "contact",
        heading: "Get in touch",
        subheading: "Fill up the form and we will get back to you.",
        email: "mishra.raj.edu@gmail.com",
        address: "Delhi",
        contentOpacity: 90
      };
      
    case "footer":
      return {
        ...sharedProps,
        id,
        type: "footer",
        brandName: "EasyHtml",
        description: "Making the web beautiful, one block at a time.",
        twitter: "https://x.com/RajMishra__Z",
        github: "https://github.com/Raj-Mgif",
        linkedin: "https://www.linkedin.com/in/raj-mishra-51a3732a0",
        creatorName: "Raj Mishra"
      };
        
    case "product-launch":
      return {
        ...sharedProps,
        contentMaxWidth: "max-w-full",
        id,
        type: "product-launch",
        heading: "Meet the Future",
        subheading: "The ultimate tool for creators.",
        price: "$99",
        btnText: "Pre-order Now",
        rightBgColor: "#111827",
        textColor: "#ffffff",
        contentOpacity: 95
      };
        
    default:
      return null;
  }
}

function getTemplateSections(templateName) {
  if (templateName === "coming-soon") {
    const hero = createSection("hero");
    hero.title = "Something Awesome Is Coming";
    hero.subtitle = "We are working hard to bring you the best experience. Leave your email to get notified when we launch.";
    hero.btnText = "Notify Me";
    hero.paddingSize = "min-h-screen";
    hero.overlayOpacity = 70;
    return [hero];
  }
  
  if (templateName === "product-launch") {
    const split = createSection("product-launch");
    const features = createSection("features");
    features.heading = "Why you need this";
    return [split, features];
  }

  if (templateName === "contact-page") {
    const contact = createSection("contact");
    const footer = createSection("footer");
    return [contact, footer];
  }
  
  // Blank
  return [];
}
