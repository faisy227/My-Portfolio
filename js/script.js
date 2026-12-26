
      // Add projects here. Sample entries are intentionally hidden from the public portfolio.
      const projects = [
        {
          name: "Verdant Escape",
          tool: "Elementor",
          category: "Website design",
          image: "images/escape.png",
          url: "https://verdant-escape.netlify.app/",
          description:
            "A calming retreat website inspired by nature and outdoor wellness.",
        },
        {
          name: "PetalPress",
          tool: "Elementor",
          category: "Website design",
          image: "images/petalpress.png",
          url: "https://petalpress.netlify.app/",
          description:
            "A floral-themed blog layout for flower lovers and nature writers.",
        },
        {
          name: "BuildSpace",
          tool: "Elementor",
          category: "Website design",
          image: "images/buildspace.png",
          url: "https://buildspacce.netlify.app/",
          description:
            "Minimal, bold portfolio site for a modern architecture firm.",
        },
        {
          name: "BookTrack",
          tool: "Web App",
          category: "UI design",
          image: "images/booktrack.png",
          url: "https://booktrackk.netlify.app/",
          description:
            "Track your book reading progress with a clean dashboard interface.",
        },
        {
          name: "Nebula Notes",
          tool: "Web App",
          category: "UI design",
          image: "images/notes.png",
          url: "https://nebulanotess.netlify.app/",
          description:
            "Organize and store notes with a simple, intuitive note-taking tool.",
        },
        {
          name: "NutriDash",
          tool: "Web App",
          category: "UI design",
          image: "images/nutridash.png",
          url: "https://nutriidash.netlify.app/",
          description:
            "Plan weekly meals with this personal meal-planning dashboard.",
        },
        {
          name: "Verdee",
          tool: "Shopify Theme",
          category: "E-commerce",
          image: "images/verdee.png",
          url: "https://verdee-glow.myshopify.com",
          description:
            "Elegant green skincare Shopify theme made for skin shops.",
          password: "verdee",
        },
        {
          name: "SereneBleue",
          tool: "Shopify Theme",
          category: "E-commerce",
          image: "images/serene.png",
          url: "https://serenbleue.myshopify.com/",
          description:
            "Soft, minimalist Shopify theme for purse and accessory shops.",
          password: "serene",
        },
        {
          name: "TaskFlow",
          tool: "React",
          category: "UI design",
          image: "images/taskflow.png",
          url: "https://tasksfloww.netlify.app/",
          description:
            "A task dashboard that helps users keep track of their tasks.",
        },
        {
          name: "GoalList",
          tool: "React",
          category: "UI design",
          image: "images/goallist.png",
          url: "https://goallists.netlify.app/",
          description:
            "A goal dashboard that helps users keep track of their goals!",
        },
        {
          name: "Creative Profile",
          tool: "React",
          category: "UI design",
          image: "images/creative.png",
          url: "https://creativeeprofile.netlify.app/",
          description:
            "A creative gallery where user can add their projects to a community!",
        },
        {
          name: "Blooms & Petals",
          tool: "Email Development",
          category: "Email marketing",
          image: "images/blooms.png",
          url: "https://bloomsandpetalss.netlify.app/",
          description:
            "A branded HTML email concept exploring campaign messaging, visual hierarchy and calls to action.",
        },
        {
          name: "Spring Gala",
          tool: "Email Development",
          category: "Email marketing",
          image: "images/spring.png",
          url: "https://spring-gala.netlify.app/",
          description:
            "A branded HTML email concept exploring campaign messaging, visual hierarchy and calls to action.",
        },
        {
          name: "Literary Ledger",
          tool: "Email Development",
          category: "Email marketing",
          image: "images/literary.png",
          url: "https://literaryledger.netlify.app/",
          description:
            "A branded HTML email concept exploring campaign messaging, visual hierarchy and calls to action.",
        },
        {
          name: "Butterfly Thrift",
          tool: "Canva",
          category: "Digital marketing",
          image: "images/Poster1.png",
          url: "https://butterflythrift.netlify.app/",
          description:
            "A promotional visual concept exploring brand messaging and campaign creative.",
        },
        {
          name: "Hearth & Harvest",
          tool: "Canva",
          category: "Digital marketing",
          image: "images/Poster3.png",
          url: "https://hearthandharvest.netlify.app/",
          description:
            "A promotional visual concept exploring brand messaging and campaign creative.",
        },
        {
          name: "Sample — future UI case study",
          tool: "Figma",
          category: "UI design",
          image: "",
          url: "",
          description: "Replace with your own project details.",
          sample: true,
        },
      ];
      const published = projects.filter((p) => !p.sample);
      const categories = [
        "All projects",
        ...new Set(published.map((p) => p.category)),
      ];
      function el(tag, cls, txt) {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (txt) e.textContent = txt;
        return e;
      }
      function preview(node, p) {
        const fallback = el("div", "fallback");
        fallback.append(
          el("small", "", "Project preview unavailable"),
          el("strong", "", p.name),
          el("small", "", p.tool),
        );
        node.append(fallback);
        if (p.image) {
          const img = el("img");
          img.alt = p.name + " project screenshot";
          img.loading = "lazy";
          img.addEventListener("error", () => img.remove());
          img.src = p.image;
          node.append(img);
        }
      }
      function render(category) {
        const grid = document.querySelector("#projects");
        grid.replaceChildren();
        const items = published.filter(
          (p) => category === "All projects" || p.category === category,
        );
        document.querySelector("#count").textContent =
          items.length + " projects";
        for (const p of items) {
          const card = el("article", "project reveal");
          const a = el("a");
          a.href = p.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.setAttribute("aria-label", "Open " + p.name + " project (new tab)");
          const v = el("div", "visual");
          preview(v, p);
          const info = el("div", "project-info");
          info.append(
            el("span", "eyebrow", p.category + " / " + p.tool),
            el("h3", "", p.name),
            el("span", "arrow", "↗"),
            el("p", "", p.description),
          );
          if (p.password)
            info.append(el("p", "", "Demo password: " + p.password));
          a.append(v, info);
          card.append(a);
          grid.append(card);
        }
      }
      for (const c of categories) {
        const b = el("button", "filter", c);
        b.type = "button";
        b.setAttribute("aria-pressed", String(c === categories[0]));
        b.onclick = () => {
          document
            .querySelectorAll(".filter")
            .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
          render(c);
        };
        document.querySelector("#filters").append(b);
      }
      render(categories[0]);
      document.querySelectorAll("[data-preview]").forEach((n) => {
        const p = published.find((p) => p.name === n.dataset.preview);
        if (p) preview(n, p);
      });
      const menu = document.querySelector(".menu"),
        nav = document.querySelector("#navlinks");
      function closeMenu() {
        nav.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
      }
      menu.onclick = () => {
        const open = nav.classList.toggle("open");
        menu.setAttribute("aria-expanded", String(open));
      };
      nav
        .querySelectorAll("a")
        .forEach((a) => a.addEventListener("click", closeMenu));
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeMenu();
      });

      // Animate the experience timeline only when motion is welcome.
      if (
        !matchMedia("(prefers-reduced-motion: reduce)").matches &&
        "IntersectionObserver" in window
      ) {
        const entries = document.querySelectorAll(".journey-entry");
        const observer = new IntersectionObserver(
          (items) => {
            items.forEach((item) => {
              if (item.isIntersecting) {
                item.target.classList.remove("waiting");
                observer.unobserve(item.target);
              }
            });
          },
          { threshold: 0.12 },
        );
        entries.forEach((entry) => {
          entry.classList.add("waiting");
          observer.observe(entry);
        });
        const journey = document.querySelector(".journey");
        const updateJourney = () => {
          const r = journey.getBoundingClientRect();
          journey.style.setProperty(
            "--journey-progress",
            Math.max(
              0,
              Math.min(1, (innerHeight * 0.78 - r.top) / Math.max(1, r.height)),
            ),
          );
        };
        addEventListener("scroll", updateJourney, { passive: true });
        addEventListener("resize", updateJourney);
        updateJourney();
      }
  