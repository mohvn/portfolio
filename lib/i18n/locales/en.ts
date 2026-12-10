import type { LocaleCopy } from "../types";

export const en: LocaleCopy = {
  meta: {
    title: "Mohan Elias – Frontend developer",
    description:
      "Mohan. Frontend in São Paulo, at Empreender. Apps Brazilian shopkeepers actually use — and modern, minimalist interfaces that speak directly to the user.",
  },
  ui: {
    localeSwitch: "Language",
    present: "Now",
    remote: "Remote",
    viewProject: "Open",
    seeMore: "See more",
    seeLess: "See less",
    messageOn: "Message on",
    lastYear: "last year",
    expandJob: "Expand details for {company}",
    projectStatus: {
      live: "live",
      building: "building",
      private: "private",
    },
    sections: {
      performance: "Performance",
      experience: "Where I've worked",
      skills: "Skills",
      projects: "Things I've built",
    },
    skillGroups: {
      language: "Language",
      frontend: "Frontend",
      backend: "Backend",
      infrastructure: "Infrastructure",
      workflow: "Workflow",
      design: "Design",
    },
    inbox: "My inbox is always open",
    reach: {
      before: "You can reach me on",
      sep: ", ",
      and: " and",
      after: ".",
    },
    footer: {
      note: "If you made it this far, you might as well say hi.",
      github: "github",
      linkedin: "linkedin",
      email: "email",
      copyright: "© {year} Mohan Elias",
    },
  },
  copy: {
    role: "Frontend developer",
    location: "São Paulo, Brazil",
    greeting: "Hey, I'm Mohan",
    tagline: "Frontend developer",
    paragraphs: [
      "I build applications in {{typescript}} at [[empreender]]. That's where I make tools that most Brazilian shopkeepers use, from tracking, checkout, customer area, and some freelances.",
      "Curiosity is the key.",
    ],
    closing: [],
    projects: {
      py013: {
        title: "py013",
        description: "Landing page for the Python community of Baixada Santista.",
      },
      rastreio: {
        title: "Rastreio.net",
        description: "Shipment Tracking Management for Ecommerce Stores",
      },
      "area-do-cliente": {
        title: "Área do Cliente",
        description: "Customizable customer area for ecommerce stores.",
      },
      ovni: {
        title: "OVNI",
        description: "Partnerships between retailers and influencers, in one app.",
      },
      sttp: {
        title: "STTP",
        description: "A dynamic start page for quick search.",
      },
      caddie: {
        title: "Caddie",
        description: "Landing page for consulting and strategy services.",
      },
      abelha: {
        title: "Sistema Abelha",
        description: "Real-estate tables and data, managed without the mess.",
      },
      sds: {
        title: "SDS Wiki",
        description: "Technical docs about SDS, with fast search.",
      },
      "lojao-do-bras": {
        title: "Lojão do Brás",
        description: "PHP backend for centralized meal-benefit management.",
      },
    },
    experience: {
      empreender: {
        location: "São Paulo, Brazil",
        positions: {
          frontend: {
            role: "Frontend developer",
            type: "Full-time",
            bullets: [
              "Shipping and maintaining product interfaces with React, Next.js, and Tailwind — responsive, performant, and close to the design team.",
              "Building apps Brazilian shop owners actually open: tracking, checkout, reviews, on Nuvemshop, Shopify, and friends.",
              "Turning messy Figma into screens a merchant can use without a tutorial.",
            ],
          },
        },
      },
      botslab: {
        location: "São Paulo, Brazil",
        positions: {
          "rpa-python": {
            role: "Python RPA developer",
            type: "Full-time",
            bullets: [
              "Automated purchasing workflows on Nimbi and Mercado Eletrônico with Python, Selenium, and Robot Framework.",
              "Cut manual work on procurement flows and the broken nights that came with it.",
            ],
          },
        },
      },
      freelancer: {
        location: "Brazil",
        positions: {
          "full-stack": {
            role: "Full-stack developer",
            type: "Freelance",
            bullets: [
              "Designing and developing web applications from scratch for clients — mostly Next.js and Astro, sometimes WordPress.",
              "Always with an eye on performance, SEO, and whether the thing actually ships.",
            ],
          },
        },
      },
    },
  },
};
