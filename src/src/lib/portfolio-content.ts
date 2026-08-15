export const SOCIALS = {
  github: "https://github.com/Rishu-404",
  linkedin: "https://www.linkedin.com/in/rishav-kumar-397010323",
  email: "mailto:kumarishavr76@gmail.com",
  emailRaw: "kumarishavr76@gmail.com",
  gmailCompose: "https://mail.google.com/mail/?view=cm&fs=1&to=kumarishavr76@gmail.com",
};

export const HERO = {
  static: "I'm Rishav,",
  roles: ["a Web Developer", "a Data Analyst", "an AI Developer"],
  supporting:
    "I build engaging web experiences, turn data into insights, and create AI-powered solutions.",
  ctas: { primary: "View My Work", secondary: "Let's Connect" },
  tagline: "I'm not following a fixed path. I'm constantly evolving.",
};

export const ABOUT = {
  intro: [
    "I didn't start coding because I wanted to become a developer. I started because I was curious.",
    "As a kid, I was fascinated by games and kept wondering how they were made. I imagined that creating them must be something like animation—until I discovered that behind those worlds were lines of code. That realization changed the way I looked at technology. Curiosity became learning, and learning became a journey.",
  ],
  blocks: [
    {
      title: "Curiosity → Creation",
      paragraphs: [
        "I started with web development to understand how ideas could become something people actually interact with. Then I moved into data analytics and Generative AI, constantly expanding what I could build and understand.",
        "Every new skill is another step toward the game developer I hope to become someday.",
      ],
      list: [] as string[],
    },
    {
      title: "I Build With Purpose",
      paragraphs: ["For me, a project is more than something that works.", "Before I build, I ask myself:"],
      list: [
        "Does this represent who I am?",
        "Does it bring me closer to my goals?",
        "Can someone understand my perspective through it?",
        "Can it inspire them or leave them with something to think about?",
      ],
      closing: "If the answer is yes, that's a project worth building.",
    },
    {
      title: "Keep Moving",
      paragraphs: [
        "The world around me keeps moving—and that keeps me moving too.",
        "Seeing people prepare for what's ahead reminds me that staying still is its own kind of falling behind. I don't want to simply keep up. I want every new skill, every project, and every challenge to push me a little further than where I was yesterday.",
      ],
      list: [] as string[],
    },
  ],
  statement:
    "Curiosity started the journey. Purpose keeps me building. And the desire to move forward keeps me going.",
};

export type StorySection = { heading: string; paragraphs?: string[]; list?: string[] };

export type Project = {
  number: string;
  name: string;
  purpose: string;
  description: string[];
  stack: string[];
  story: StorySection[];
  status: string;
};

export const PROJECTS: Project[] = [
  {
    number: "01",
    name: "Medical Assistant",
    purpose:
      "AI-powered health guidance designed to help users understand when their symptoms may require professional medical attention.",
    description: [
      "Medical Assistant is an AI-powered application built around a real-world healthcare accessibility problem. In many regions, people often avoid getting medical help not because they don't care about their health, but because healthcare facilities are limited, far away, or not easily accessible compared to how simple it is to search information online. Because of this gap, symptoms are sometimes ignored until they become serious.",
      "This application allows users to describe their symptoms and receive an initial, risk-oriented response using relevant medical knowledge retrieved through a RAG pipeline.",
    ],
    stack: ["RAG", "LLM", "Document Chunking", "Vector Search"],
    status: "Completed Project",
    story: [
      {
        heading: "Why I Built It",
        paragraphs: [
          "I wanted to build something around a real-world problem rather than simply another AI project.",
          "In many parts of India, internet access is becoming easier, but access to medical care isn't always as simple. Even when healthcare facilities exist, they are often far away or not immediately reachable. Because of this, people sometimes avoid getting checked and end up ignoring symptoms that could become serious over time.",
        ],
      },
      {
        heading: "The Problem / Idea",
        paragraphs: [
          "The idea was to create an AI assistant that could provide an initial level of guidance when someone describes their symptoms.",
          "It isn't designed to replace a doctor or provide a medical diagnosis. Instead, it aims to help users understand whether their symptoms may require professional medical attention and encourage them to take appropriate action when necessary.",
        ],
      },
      {
        heading: "What I Built",
        paragraphs: [
          "I built an AI-powered assistant using RAG and an LLM.",
          "The basic workflow is: User describes symptoms → relevant medical information is retrieved → the retrieved context is provided to the LLM → the system generates an initial risk-oriented response and guidance.",
          "The knowledge base uses document chunking and vector search to retrieve relevant information before generating the response.",
        ],
      },
      {
        heading: "My Role",
        paragraphs: [
          "I designed and developed the project, including the AI workflow and integration of the retrieval and language-model components.",
        ],
      },
      {
        heading: "What I Learned",
        paragraphs: [
          "The biggest lesson was learning how to take a real-world problem and turn an idea into something people can actually use.",
          "The project also helped me understand that building AI for real-world situations requires thinking about its limitations and communicating its output responsibly.",
        ],
      },
      { heading: "Current Status", paragraphs: ["Completed Project"] },
    ],
  },
  {
    number: "02",
    name: "Zaika Hub",
    purpose:
      "An offline recipe application designed to help people learn and follow recipes independently.",
    description: [
      "Zaika Hub is an Android recipe application developed as a team project during a 30–36 hour BCT program. It provides offline recipes, cooking tutorials, ingredient quantities, and an option for users to contribute their own recipes.",
    ],
    stack: ["Java", "XML", "Android", "HTML", "CSS"],
    status: "Completed as a college team project",
    story: [
      {
        heading: "Why I Built It",
        paragraphs: [
          "Zaika Hub started during a 30–36 hour BCT program at college. We had several course options to choose from, and Android development caught my attention. After learning the fundamentals, our group decided to put what we learned into practice by building a recipe application.",
        ],
      },
      {
        heading: "The Problem / Idea",
        paragraphs: [
          "We wanted to create something useful for people who are living independently or are just beginning to learn how to cook. The idea was to make recipes accessible even without an internet connection and provide enough guidance for someone to follow a recipe on their own.",
        ],
      },
      {
        heading: "What I Built",
        paragraphs: ["As a team, we built an Android recipe application containing:"],
        list: [
          "Offline recipes",
          "Step-by-step cooking tutorials",
          "Ingredient quantities",
          "Recipe information",
          "User recipe contribution functionality",
        ],
      },
      {
        heading: "My Role",
        paragraphs: [
          "I primarily worked as the UI designer, with a small contribution to the backend.",
          "I also helped collect and organize the recipes used in the application.",
        ],
      },
      {
        heading: "What I Learned",
        paragraphs: ["This project introduced me to:"],
        list: [
          "Designing a real mobile application UI",
          "Working as part of a development team",
          "Understanding Android development",
          "Building applications using Java and XML",
          "Turning what I learned in a short training program into an actual working application",
        ],
      },
      { heading: "Current Status", paragraphs: ["Completed as a college team project"] },
    ],
  },
  {
    number: "03",
    name: "Acme Power Solution",
    purpose:
      "A business website designed to showcase products, services, and company information while making customer enquiries easier.",
    description: [
      "Acme Power Solution is a real-world business website created to give a power-solutions business an online presence. Customers can explore products and services, access detailed information and brochures, and directly get in touch with the business.",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    status: "Completed and deployed as a live business website",
    story: [
      {
        heading: "Why I Built It",
        paragraphs: [
          "This project started when a friend approached me to create a website for her friend's business. The goal was straightforward: give the business a proper online presence where customers could understand what the company offers, explore its products, and easily get in touch.",
        ],
      },
      {
        heading: "The Problem / Idea",
        paragraphs: [
          "The business needed a simple way to present its products and information online while making it easier for potential customers to find the information they needed. I also wanted to reduce some of the repetitive manual work involved in communicating basic product and business information.",
        ],
      },
      {
        heading: "What I Built",
        paragraphs: ["I built a product-focused business website containing:"],
        list: [
          "Product showcase",
          "Detailed product pages",
          "Company information",
          "Services section",
          "Enquiry/contact functionality",
          "Direct contact options",
          "Brochure downloads",
          "Responsive design across screen sizes",
        ],
      },
      {
        heading: "My Role",
        paragraphs: [
          "I handled the website development, UI implementation, responsive design, and translation of the business requirements into a working website.",
          "I was responsible for turning the requirements I received into an actual usable product.",
        ],
      },
      {
        heading: "What I Learned",
        paragraphs: [
          "This project taught me how different building a website for an actual business is from creating a practice project.",
          "I learned how to:",
        ],
        list: [
          "Understand client requirements",
          "Structure a product-focused website",
          "Build responsive interfaces",
          "Work with HTML, CSS, and JavaScript",
          "Translate business requirements into technical solutions",
          "Solve practical business problems through a website",
          "Automate parts of a workflow to reduce manual effort",
        ],
      },
      {
        heading: "Current Status",
        paragraphs: [
          "Most importantly, I learned that a website isn't successful simply because it looks good—it should actually solve the problem it was built for.",
          "Completed and deployed as a live business website",
        ],
      },
    ],
  },
  {
    number: "04",
    name: "DripVerse",
    purpose:
      "A full-fledged e-commerce platform built to understand and implement the complete workflow behind a modern online business.",
    description: [
      "DripVerse is an ongoing e-commerce project inspired by my experience working with e-commerce design and website management. I'm building it as a complete real-world product, covering the customer experience, e-commerce logic, business workflows, administration, and the systems connecting them.",
    ],
    stack: ["MERN", "React", "Node.js", "Express", "MongoDB", "JavaScript"],
    status: "In active development, evolving with every iteration",
    story: [
      {
        heading: "Why I Built It",
        paragraphs: [
          "My experience working as a designer and website manager in e-commerce made me curious about what it would take to build a complete e-commerce platform from the ground up.",
          "Instead of creating just another storefront, I wanted to build something that covers the different aspects of a modern e-commerce business.",
        ],
      },
      {
        heading: "The Problem / Idea",
        paragraphs: [
          "A real e-commerce platform isn't only about displaying products.",
          "Behind the storefront is an entire business workflow involving: Customers → Products → Inventory → Orders → Payments → Administration → Business Operations",
          "I wanted to understand how these different parts connect, what happens at each stage, and how the entire workflow can be translated into a working software system.",
        ],
      },
      {
        heading: "What I Built",
        paragraphs: [
          "I'm building DripVerse as a full-fledged e-commerce platform that brings together the customer experience, e-commerce logic, business workflows, administration, and the systems connecting them.",
        ],
      },
      {
        heading: "My Role",
        paragraphs: [
          "I'm handling the project across UI/UX, development, business logic, and system design.",
          "I'm approaching the project from both perspectives — Developer: How should the system work? Product / Business: Why does this workflow exist, what should happen next, and how can it make the business process better?",
        ],
      },
      {
        heading: "What I Learned",
        paragraphs: [
          "The most important thing I'm learning is how to understand complete business workflows and client requirements and translate them into software.",
          "Along the way, I'm learning to:",
        ],
        list: [
          "Make UI/UX decisions that work for real users while keeping complex systems simple",
          "Connect frontend, backend, database, and business logic",
          "Think like both a developer and a business/product person",
          "Understand how different e-commerce processes depend on each other",
          "Solve problems from both technical and business perspectives",
          "Learn new technologies through actual implementation",
          "Build a real-world product rather than an isolated demonstration project",
        ],
      },
      { heading: "Current Status", paragraphs: ["In active development, evolving with every iteration."] },
    ],
  },
];

export const SKILLS = {
  title: "My toolkit keeps evolving.",
  subtitle:
    "I don't limit myself to a fixed stack—when a problem demands something new, I learn it, experiment with it, and build with it.",
  groups: [
    {
      number: "01",
      name: "Web Development",
      rows: [
        { label: "Core", items: ["HTML", "CSS", "JavaScript"] },
        { label: "Frontend", items: ["React"] },
        { label: "Backend", items: ["Node.js", "Express.js"] },
        { label: "Database", items: ["MongoDB"] },
        { label: "Tools", items: ["Git", "GitHub"] },
      ],
    },
    {
      number: "02",
      name: "Data & Analytics",
      rows: [
        { label: "Languages", items: ["Python", "SQL"] },
        { label: "Data Processing", items: ["Pandas", "NumPy"] },
        { label: "Visualization", items: ["Matplotlib", "Seaborn"] },
        { label: "BI", items: ["Power BI", "Tableau"] },
        { label: "Spreadsheet", items: ["Excel"] },
      ],
    },
    {
      number: "03",
      name: "AI / Gen AI",
      rows: [
        { label: "Core", items: ["LLMs", "RAG", "Prompt Engineering"] },
        { label: "Retrieval", items: ["Document Chunking", "Embeddings", "Vector Search"] },
        { label: "Frameworks", items: ["LangChain"] },
        { label: "Knowledge Systems", items: ["Vector Databases"] },
      ],
    },
  ],
};

export const JOURNEY = {
  intro: "I'm not following a fixed path. I'm constantly evolving.",
  stages: [
    { number: "01", name: "Curious", line: "Curiosity was the spark that started everything." },
    {
      number: "02",
      name: "Learner",
      line: "Every time I learn something new, it feels like I've unlocked another skill.",
    },
    {
      number: "03",
      name: "Builder",
      line: "I build because I want to test whether what I've learned can actually solve a problem.",
    },
    {
      number: "04",
      name: "Problem Solver",
      line: "If there's a problem, someone must have a solution. So why can't that someone be me?",
    },
    { number: "05", name: "Explorer", line: "Technology never stays still, so neither do I." },
    { number: "06", name: "Evolving", line: "Every second, a slightly better version of me." },
  ],
};

export const EXPLORING = {
  title: "I'm still building. Still learning. Still exploring.",
  intro:
    "Right now, I'm pushing myself beyond what I already know—deepening my understanding of Web Development, Data, AI, and DSA, while continuing to build real projects that turn what I learn into experience.",
  items: [
    {
      label: "Building",
      name: "DripVerse",
      body: "evolving a complete e-commerce system while learning how real business workflows translate into software.",
    },
    {
      label: "Strengthening",
      name: "DSA & Problem Solving",
      body: "improving the way I approach problems, not just the way I code solutions.",
    },
    {
      label: "Exploring",
      name: "AI / Gen AI",
      body: "understanding new technologies and finding where they can actually solve useful problems.",
    },
  ],
  next: {
    heading: "What's Next?",
    lines: ["I don't have every step planned.", "And that's okay."],
    emphasis: "I just want to keep moving, keep learning, and see how far I can evolve.",
  },
};

export const CONNECT = {
  heading: "Let's Build Something.",
  body: "If you have an idea, a problem worth solving, or simply want to talk about technology—",
  emphasis: "let's connect.",
  find: "Find Me",
};

export const FOOTER = {
  name: "Rishav Kumar",
  tagline: "Building. Learning. Evolving.",
  copyright: "© 2026 Rishav Kumar",
};
