import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon, FileText, CodeIcon } from "lucide-react";

export const DATA = {
  name: "Yash Chennawar",
  initials: "YC",
  url: "https://yashchennawar.onrender.com//",
  location: "New York Metropolitan Area",
  locationLink: "https://www.google.com/maps/place/New+York+Metropolitan+Area/@40.9182659,-74.4475895,7z/data=!4m6!3m5!1s0x89c286d6e07696fb:0xca34053f4678c888!8m2!3d40.7127761!4d-74.0059544!16s%2Fg%2F11cn6k49x1?entry=ttu&g_ep=EgoyMDI0MTIxMS4wIKXMDSoASAFQAw%3D%3D",
  description:
    "AI enthusiast and builder. Passionate about coding, solving problems, and creating impactful projects.",
  summary:
    "My name is Yash Chennawar, and I'm an aspiring ML Engineer passionate about AI, software development, and quantum computing. I study computer science at Rutgers University-New Brunswick Honors College. Currently, I'm a research assistant exploring brain-inspired neural networks and their applications in deep learning. I've built AI-driven apps, VR healthcare simulations, and machine learning solutions, always striving to innovate and learn.",
  avatarUrl: "/yashchennawar.jpg",
  skills: [
    "Python",
    "Java",
    "PyTorch",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "LangChain",
    "PostgreSQL",
    "JDBC",
    "Spring-Boot",
    "C",
    "C++",
    "C#",
    "R",
    "Shell",
    "MongoDB",
    "Unity",
    "AWS",
    "Azure",
    "Google Cloud Platform",
    "Databricks",
    "Qiskit",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "https://yash-chennawar.tiiny.site/", icon: NotebookIcon, label: "Resume" }, // Can switch to pdf
  ],
  contact: {
    email: "yash.chennawar@gmail.com",
    tel: "+7329972018",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/yashc73080",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/yashchennawar",
        icon: Icons.linkedin,
        navbar: true,
      },
      Email: {
        name: "Email",
        url: "mailto:yash.chennawar@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Amazon - Prime Air",
      href: "https://www.aboutamazon.com/",
      badges: [],
      location: "Seattle, WA",
      title: "Software Development Engineer Intern",
      logoUrl: "/amazon.jpg",
      start: "September 2026",
      end: "December 2026",
      description:
        "Working on the autonomous drone delivery system.",
      links: [
        {
          type: "Amazon",
          href: "https://www.aboutamazon.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      company: "Lockheed Martin - Space",
      href: "https://www.lockheedmartin.com",
      badges: [],
      location: "King of Prussia, PA",
      title: "AI/ML Engineer Intern",
      logoUrl: "/lockheed.jpeg",
      start: "May 2026",
      end: "August 2026",
      description:
        "In the Remote Sensing division in National Security Space (NSS). Engineered dual-channel Python pipeline converting complex-valued NITF Synthetic Aperture Radar (SAR) data into amplitude and phase inputs for a transformer-based model to detect aircraft. Developed a GPU-accelerated sarpy density remap kernel, achieving a 1.8x speedup over the CPU-based baseline. Benchmarked 4 object detection models (RF-DETR, DINO, RTMDet, EdgeCrafter) on the xView satellite imagery dataset, identifying RF-DETR as the top performer by mAP. Deployed RF-DETR with NVIDIA Triton Inference Server on AWS EC2, reducing end-to-end inference latency by 40% under concurrent workloads for production-grade inference.",
      links: [
        {
          type: "Lockheed Martin",
          href: "https://www.lockheedmartin.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      company: "Princeton University",
      href: "https://cablab.scholar.princeton.edu/",
      badges: [],
      location: "Princeton, NJ",
      title: "AI Researcher",
      logoUrl: "/princeton.png",
      start: "February 2026",
      end: "Present",
      description:
        "Designing a multi-agent reinforcement learning (MARL) framework for autonomous satellite coordination, modeling constrained spacecraft networks with non-Euclidean graph neural networks to optimize orbital task allocation and communication.",
      links: [
        {
          type: "Lab",
          href: "https://cablab.scholar.princeton.edu",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      company: "Rutgers University - CABM",
      href: "https://cabm.rutgers.edu/research/milstein-lab",
      badges: [],
      location: "Piscataway, NJ",
      title: "Undergraduate Research Assistant",
      logoUrl: "/rutgers.png",
      start: "May 2024",
      end: "Present",
      description:
        "Research and develop neural networks inspired by biological brain mechanisms to advance pattern discrimination tasks as solutions for the deep learning synaptic credit assignment problem, and co-authored a peer-reviewed paper for Cell Reports. Leverage PyTorch in Python for building and fine-tuning neural network models for spiral and MNIST datasets. Conduct validation to optimize performance with HPC multithreading on Linux compute cluster with shell scripts. Began researching through Aresty Summer Science. Working with Dr. Aaron Milstein and PhD students.",
      links: [
        {
          type: "Lab",
          href: "https://cabm.rutgers.edu/research/milstein-lab",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Paper",
          href: "https://www.biorxiv.org/content/10.1101/2025.05.22.655599v2",
          icon: <FileText className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Milstein-Lab/Summer2024",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Poster",
          href: "/summer_2024_poster.pdf",
          icon: <FileText className="size-3" />,
        },
      ],
    },
    {
      company: "Ryan, LLC",
      href: "https://ryan.com/",
      badges: [],
      location: "Dallas, TX",
      title: "Software Engineering Intern  ",
      logoUrl: "/ryan.png",
      start: "May 2025",
      end: "August 2025",
      description:
        "As a Platform Executive, develop an ML pipeline on Azure & Databricks to automate contract data extraction for the leading corporate tax firm. Reduced costs by 99% after evaluating 3 methods: GPT Vision, OCR+GPT, and Azure Document Intelligence. Collaborated with data engineers and tax experts to enhance tax.com workflows with AI, significantly optimizing document processing while maintaining performance.",
      links: [
        {
          type: "Ryan",
          href: "https://ryan.com/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "tax.com",
          href: "https://tax.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      company: "Headstarter AI",
      badges: [],
      href: "https://headstarter.co/",
      location: "Remote",
      title: "Software Engineer Fellow",
      logoUrl: "/headstarter.png",
      start: "July 2024",
      end: "September 2024",
      description:
        "Built multiple AI apps/websites covering diverse domains from pantry trackers to code assistants. Designed, developed, and deployed applications using MVC patterns, Agile, CI/CD, and microservices under the guidance of engineers from Amazon, Bloomberg, and Capital One.",
      links: [
        {
          type: "Headstarter",
          href: "https://headstarter.co/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      company: "GXF Inc.",
      href: "",
      badges: [],
      location: "Hybrid",
      title: "Software Engineer Intern",
      logoUrl: "/gxf.png",
      start: "March 2024",
      end: "May 2024",
      description:
        "Developed VR/MR applications for Apple Vision Pro and Meta Quest 2 & 3 to enhance medical education and practice. Collaborated with 2 cross-functional teams in a startup environment to design and implement immersive simulations, reducing medical errors and improving healthcare outcomes. Utilized Unity and C# to create interactive environments, ensuring high performance and user engagement. Presented project progress and outcomes to surgeons & the US military, receiving positive feedback and valuable insights.",
      links: [],
    },
    {
      company: "Steam Works Studio",
      badges: [],
      href: "https://steamworksstudio.com/",
      location: "Monroe Township, NJ",
      title: "Robotics Tutor",
      logoUrl: "/steamworks.png",
      start: "February 2023",
      end: "July 2023",
      description:
        "Mentored students in robotics for the World Robotics Olympiad, First LEGO League, and Sumo Robot League events. Taught Python and Java, focusing on automation, fundamental engineering principles, and sensor control.",
      links: [
        {
          type: "Steam Works",
          href: "https://steamworksstudio.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
  ],
  education: [
    {
      school: "Rutgers University-New Brunswick, Honors College",
      href: "https://newbrunswick.rutgers.edu/",
      degree: "BS in Computer Science and Data Science, Minor in Mathematics",
      logoUrl: "/rutgers.png",
      start: "2023",
      end: "Present",
      description: "**Societies**: Phi Beta Kappa Honor Society\n**Awards**: Henry Rutgers Scholar, Novielli CS Award, Paul Robeson Scholar, SAS Excellence Award (x2)\n**Coursework**: Introduction to Deep Learning, Introduction to Artificial Intelligence, Introduction to Data Science, Computer Architecture, Data Structures, Principles of Information and Data Management, Design and Analysis of Computer Algorithms, Discrete Structures (I & II), Linear Algebra, Elementary Differential Equations, Calculus III, Probability Theory, Tensor Networks",
      links: [
        {
          type: "Rutgers Honors College",
          href: "https://honorscollege.rutgers.edu/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
  ],
  projects: [
    {
      title: "Glance",
      href: "",
      dates: "Jun 2026",
      active: true,
      description:
        "Ultra-lightweight Chrome extension that highlights company names in web text and surfaces real-time stock data via clean tooltips on hover. Users can navigate to preferred brokerage or financial platform on click.",
      technologies: [
        "JavaScript",
        "Manifest V3",
      ],
      links: [
      ],
      image: "/glance.png",
      video: "",
    },
    {
      title: "LemonAid",
      href: "https://lemonaid-nine.vercel.app/",
      dates: "Mar 2026",
      active: true,
      description:
        "Food intelligence platform for Lemontree that optimizes US food pantries using a GraphSAGE GNN to detect spatial coverage gaps and a multi-LLM pipeline for community insights.",
      technologies: [
        "Next.js",
        "React.js",
        "TypeScript",
        "Google Cloud Platform",
        "Supabase",
        "Python",
        "PyTorch Geometric",
        "scikit-learn",
        "Gemini API",
        "Groq API",
        "Vercel",
      ],
      links: [
        {
          type: "Website",
          href: "https://lemonaid-nine.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Code2Give/code2give",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/lemonaid.jpeg",
      video: "",
    },
    {
      title: "Pathwise",
      href: "https://pathwise.web.app",
      dates: "Jan 2026 - Present",
      active: true,
      description:
        "Developed a travel itinerary optimizer with agentic AI planning and searching. Includes authentication, mobile support, and Google Maps integration.",
      technologies: [
        "Next.js",
        "React.js",
        "JavaScript",
        "Google Cloud Platform",
        "Firebase",
        "Python",
        "Gemini API",
        "Vertex AI",
        "Flask",
        "Docker",
      ],
      links: [
        {
          type: "Website",
          href: "https://pathwise.web.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/yashc73080/pathwise",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/pathwise.jpeg",
      video: "",
    },
    {
      title: "PodVibe.fm",
      href: "https://github.com/euglopi/PodVibe",
      dates: "Dec 2025",
      active: true,
      description:
        "Created agentic AI web application that generates key insights from videos/podcasts, letting users navigate to key concepts. Used Google Cloud's Gemini and YouTube Data APIs for autonomous analysis and content summarization.",
      technologies: [
        "Vite.js",
        "React.js",
        "TypeScript",
        "Google Cloud Platform",
        "Flask",
        "Python",
        "Gemini API",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/euglopi/PodVibe",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/podvibe.jpeg",
      video: "",
    },
    {
      title: "CrisisNet",
      href: "https://github.com/yashc73080/crisis-intel-agent",
      dates: "Nov 2025",
      active: true,
      description:
        "Designed a multi-agent AI system for real-time disaster monitoring and actionable safety suggestions. Integrated data from news and weather APIs to provide comprehensive situational awareness during crises.",
      technologies: [
        "Python",
        "Google Cloud Platform",
        "Gemini API",
        "Vertex AI",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/yashc73080/crisis-intel-agent",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/crisisnet.jpeg",
      video: "",
    },
    {
      title: "SkillSync",
      href: "https://github.com/yashc73080/hackruf25",
      dates: "Oct 2025 - Oct 2025",
      active: true,
      description:
        "Built AI platform for automated team role assignment and generating role specifications. Processes resumes and GitHub profiles using LLMs to match skills with project needs, enhancing team efficiency.",
      technologies: [
        "Next.js",
        "React.js",
        "JavaScript",
        "Google Cloud Platform",
        "FastAPI",
        "Python",
        "Gemini API",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/yashc73080/hackruf25",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/skillsync.jpeg",
      video: "",
    },
    {
      title: "RUControversial",
      href: "https://github.com/yashc73080/RUControversial",
      dates: "Mar 2025 - May 2025",
      active: true,
      description:
        "Developed an NLP-powered tool to predict audience reactions to Reddit posts before publishing, leveraging a fine-tuned DeBERTa-v3 transformer model for social sentiment prediction.",
      technologies: [
        "Python",
        "PyTorch",
        "Scikit-Learn",
        "HuggingFace",
        "Transformers",
        "PostgreSQL",
        "Supabase",
        "CUDA",
        "HPC",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/yashc73080/RUControversial",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/rucontroversial.png",
      video: "",
    },
    {
      title: "WeDormin?",
      href: "https://wedormin-nsh5.onrender.com/",
      dates: "Mar 2025 - Apr 2025",
      active: true,
      description:
        "Created a web app to help college students find roommates and housing. Users can create profiles, search for roommates, and find available dorms. Integrated AI to match users based on preferences.",
      technologies: [
        "Next.js",
        "React.js",
        "Node.js",
        "JavaScript",
        "Spring-Boot",
        "JDBC",
        "Java",
        "PostgreSQL",
        "Supabase",
        "Puppeteer",
        "Google Cloud Platform",
        "OpenAI",
        "Docker",
        "Render",
      ],
      links: [
        {
          type: "Website",
          href: "https://wedormin-nsh5.onrender.com/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/fwakks/WeDormin",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/wedormin.jpeg",
      video: "",
    },
    {
      title: "Frantry",
      href: "https://github.com/yashc73080/Frantry",
      dates: "Feb 2025 - Mar 2025",
      active: true,
      description:
        "Developed iOS and Android mobile app to scan receipts with OCR, track pantry items, predict shelf life, and generate recipes with AI to reduce food waste.",
      technologies: [
        "React Native",
        "Express.js",
        "Node.js",
        "MongoDB",
        "TypeScript",
        "Google Cloud Platform",
        "OpenRouter",
        "Expo Go",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/yashc73080/Frantry",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/frantry.jpg",
      video: "",
    },
    {
      title: "Memories: Social Media App",
      href: "https://memories-73080.netlify.app/",
      dates: "Jan 2025",
      active: true,
      description:
        "Built a full-stack MERN social media app with CRUD functionality. Allows users to post memories and like & delete posts.",
      technologies: [
        "MongoDB",
        "Express.js",
        "React.js",
        "Node.js",
        "JavaScript",
        "Redux.js",
        "Heroku",
        "Netlify",
      ],
      links: [
        {
          type: "Website",
          href: "https://memories-73080.netlify.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/yashc73080/Memories",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/memories.jpeg",
      video: "",
    },
    {
      title: "Interactive Portfolio",
      href: "https://yashchennawar.onrender.com/",
      dates: "Dec 2024 - Jan 2025",
      active: true,
      description:
        "Developed a personal portfolio website to showcase my projects, skills, and experiences. Integrated a RAG-powered AI chatbot to answer questions based on my experiences.",
      technologies: [
        "Next.js",
        "React.js",
        "TypeScript",
        "Python",
        "LangChain",
        "Pinecone",
        "OpenAI",
        "Llama",
        "Flask",
        "Render",
      ],
      links: [
        {
          type: "Website",
          href: "https://yashchennawar.onrender.com/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/yashc73080/Portfolio",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/portfolio.jpeg",
      video: "",
    },
    {
      title: "TripWhiz",
      href: "https://tripwhiz.onrender.com/",
      dates: "Oct 2024 - Jan 2025",
      active: true,
      legacy: true,
      description:
        "Creating a web app that optimizes multi-destination travel routes and provides personalized travel guidance via an AI-powered chatbot.",
      technologies: [
        "Next.js",
        "React.js",
        "JavaScript",
        "Python",
        "Flask",
        "OpenAI",
        "Llama",
        "Google Cloud Platform",
        "Render",
      ],
      links: [
        {
          type: "Website",
          href: "https://tripwhiz.onrender.com/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/yashc73080/HackRUF24",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/tripwhiz-new.jpeg",
      video: "",
    },
    {
      title: "MBS Dashboard",
      href: "",
      dates: "Sep 2024 - Dec 2024",
      active: true,
      description:
        "Developed a full-stack MBS management system to filter mortgages, calculate costs, manage pools, and add new entries, streamlining complex financial operations efficiently.",
      technologies: [
        "Vite.js",
        "React.js",
        "JavaScript",
        "Java",
        "PostgreSQL",
        "REST APIs",
        "Spring-Boot",
        "JDBC",
        "Maven",
      ],
      links: [],
      image: "/mbs.jpeg",
      video: "",
    },
    {
      title: "Rate My Professors Assistant",
      href: "https://ai-rate-my-professor-nine.vercel.app/",
      dates: "Aug 2024 - Sep 2024",
      active: true,
      description:
        "Coded an AI assistant to help choose professors for classes. Uses RAG and web scraping to analyze ratings and reviews. Incorporated authentication.",
      technologies: [
        "Next.js",
        "React.js",
        "JavaScript",
        "OpenAI",
        "Pinecone",
        "Firebase",
        "Cheerio",
        "Puppeteer",
        "Vercel",
      ],
      links: [
        {
          type: "Website",
          href: "https://ai-rate-my-professor-nine.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/yashc73080/AI-Rate-My-Professor",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/rmp.jpeg",
      video: "",
    },
    {
      title: "Cardify: Flashcards SaaS",
      href: "https://ai-flashcards-silk.vercel.app/",
      dates: "Aug 2024 - Sep 2024",
      active: true,
      description:
        "Built an AI study assistant SaaS that generates flashcards based on user descriptions. Integrated payment processing and authentication.",
      technologies: [
        "Next.js",
        "React.js",
        "JavaScript",
        "Stripe",
        "OpenAI",
        "Clerk",
        "Vercel",
      ],
      links: [
        {
          type: "Website",
          href: "https://ai-flashcards-silk.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/yashc73080/AI-Flashcards",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/cardify.jpeg",
      video: "",
    },
    {
      title: "CodeBuddy",
      href: "https://code-buddy-kappa.vercel.app/",
      dates: "Aug 2024 - Sep 2024",
      active: true,
      description:
        "Developed AI code assistant for code documentation using RAG. Used multiple LLM models for chatbot. Hosted on AWS EC2 Instance.",
      technologies: [
        "Next.js",
        "React.js",
        "JavaScript",
        "Python",
        "LangChain",
        "Pinecone",
        "Firebase",
        "OpenAI",
        "AWS",
        "Vercel",
      ],
      links: [
        {
          type: "Website",
          href: "https://code-buddy-kappa.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/yashc73080/CodeBuddy",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/codebuddy.jpeg",
      video: "",
    },
    {
      title: "Pantry Tracker",
      href: "https://pantry-tracker-kappa-azure.vercel.app/",
      dates: "Aug 2024 - Sep 2024",
      active: true,
      description:
        "Engineered website to track items in a pantry. Provided AI-generated description suggestions based on item name.",
      technologies: [
        "Next.js",
        "React.js",
        "JavaScript",
        "Firebase",
        "OpenAI",
        "Vercel",
      ],
      links: [
        {
          type: "Website",
          href: "https://pantry-tracker-kappa-azure.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/yashc73080/Pantry-Tracker",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/pantry.jpeg",
      video: "",
    },
    {
      title: "Binder",
      href: "https://github.com/yashc73080/HackRUS2024",
      dates: "Mar 2024",
      active: true,
      description:
        "Developed a web app to generate personalized book recommendations similar to Tinder. Recommended books using TF-IDF and KNN.",
      technologies: [
        "Node.js",
        "JavaScript",
        "HTML/CSS",
        "Python",
        "Pandas",
        "Scikit-learn",
        "Flask",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/yashc73080/HackRUS2024",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/binder.jpeg",
      video: "",
    },
    {
      title: "Stock Prediction Model",
      href: "https://github.com/yashc73080/Stock-Prediction-Model",
      dates: "Feb 2024",
      active: true,
      description:
        "Created an ML model to predict S&P 500 index values using historical stock open and close time series data from yfinance. Trained data with a Random Forest Classifier by using various values for each day.",
      technologies: [
        "Python",
        "Jupyter",
        "Scikit-learn",
        "Pandas",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/yashc73080/Stock-Prediction-Model",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/stockpred.jpeg",
      video: "",
    },
  ],
  hackathons: [
    {
      title: "Morgan Stanley Code to Give ~ 1st Place",
      dates: "March 13-16, 2026",
      location: "Manhattan, New York",
      description:
        "Developed LemonAid: Intelligence platform for nonprofit Lemontree to optimize food pantries with AI and deep learning powered insights.",
      image: "/morgan_stanley.png",
      mlh: "",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/Code2Give/code2give",
        },
      ],
    },
    {
      title: "GreyHacks (Rutgers Grey Matter Society)",
      dates: "March 7, 2025",
      location: "New Brunswick, NJ",
      description:
        "Led and hosted GreyHacks, our first club hackathon. Coordinated logistics, secured Microsoft and Elevenlabs sponsorships, and mentored participants. Addtionally, judged projects and awarded prizes.",
      image: "/gms.png",
      mlh: "",
      links: [
        {
          title: "Devpost",
          icon: <CodeIcon className="h-4 w-4" />,
          href: "https://gms-neuronight.devpost.com/",
        },
      ],
    },
    {
      title: "ODSC x Google Cloud Agentic AI Hackathon",
      dates: "December 12, 2025",
      location: "Manhattan, New York",
      description:
        "Developed PodVibe.fm: Agentic tool to generate key insights from videos/podcasts and fast forward to important segments.",
      image: "/google_cloud.png",
      mlh: "",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/euglopi/PodVibe",
        },
      ],
    },
    {
      title: "Kaggle x Google Agents Intensive Capstone Project",
      dates: "November 14 - December 3, 2025",
      location: "Online",
      description:
        "Developed CrisisNet: Agentic AI system for real-time disaster monitoring and actionable safety suggestions.",
      image: "/kaggle.png",
      mlh: "",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/yashc73080/crisis-intel-agent",
        },
      ],
    },
    {
      title: "HackRU Fall 2025",
      dates: "October 4-5, 2025",
      location: "New Brunswick, NJ",
      description:
        "Developed SkillSync: A platform to automatically assign team roles and generate role specifications using LLMs.",
      image: "/hackruf25.jpeg",
      mlh: "",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/yashc73080/hackruf25",
        },
      ],
    },
    {
      title: "Bank of America Code-A-Thon ~ Finalist",
      dates: "March 16-23, April 9-11, 2025",
      location: "Charlotte, NC",
      description:
        "Developed WeDormin?: A web app to help college students find roommates & housing, and get personalized roommate recommendations. We advanced to the finals at the BofA headquarters.",
      image: "/bofa.png",
      mlh: "",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/fwakks/WeDormin",
        },
      ],
    },
    {
      title: "HackRU Spring 2025 ~ Winner",
      dates: "February 1-2, 2025",
      location: "Piscataway, NJ",
      description:
        "Developed Frantry: Mobile app to scan receipts, track pantry items, predict shelf life, and generate recipes with AI to reduce food waste. Won Wakefern's Overall Best Project Award.",
      image: "/hackru_s25.JPG",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2025/mlh-trust-badge-2025-white.svg",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/yashc73080/Frantry",
        },
      ],
    },
    {
      title: "HackRU Fall 2024",
      dates: "October 26-27, 2024",
      location: "New Brunswick, NJ",
      description:
        "Developed TripWhiz: AI-powered trip itinerary planner that optimizes travel routes and provides personalized guidance.",
      image: "/hackru_fall24.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2024/mlh-trust-badge-2024-white.svg",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/yashc73080/HackRUF24",
        },
      ],
    },
    {
      title: "HackRU Spring 2024",
      dates: "March 23-24, 2024",
      location: "Piscataway, NJ",
      description:
        "Developed Binder: Web app to generate personalized book recommendations using ML algorithms.",
      image: "/hackru.jpeg",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2024/mlh-trust-badge-2024-white.svg",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/yashc73080/HackRUS2024",
        },
      ],
    },
  ],
  clubs: [
    {
      company: "Rutgers Grey Matter Society",
      badges: [],
      href: "",
      location: "New Brunswick, NJ",
      title: "Director of Technology and AI",
      logoUrl: "/gms.png",
      start: "May 2025",
      end: "Present",
      description: 
        "Developing ML mentor matching algorithm using word embeddings, semantic similarity, and Google Sheets integration. Leading a committee for technology and neuroscience projects. Hosting interactive workshops educating 100+ members.",
      links: [
        {
          type: "The Grey Matter Project",
          href: "https://medicine.yale.edu/neurology/education/grey-matter-project/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      company: "RU Autonomous (AIAA)",
      badges: [],
      href: "",
      location: "Piscataway, NJ",
      title: "Imaging Subteam Member",
      logoUrl: "/ruautonomous.png",
      start: "September 2023",
      end: "May 2024",
      description: 
        "Developed autonomous aircraft to complete waypoint navigation, image capture, target recognition, and air delivery. Used Python to create computer vision ML models for image recognition with convolutional neural networks.",
      links: [
        {
          type: "AIAA",
          href: "https://aiaa.rutgers.edu/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
  ],
  publications: [
    {
      title: "Cellular and subcellular specialization enables biology-constrained deep learning",
      authors: "Alessandro R. Galloni, Ajay Peddada, Yash Chennawar, Aaron D. Milstein",
      journal: "bioRxiv",
      year: "2025",
      logoUrl: "/rutgers.png",
      description:
        "Research and development of neural networks inspired by biological brain mechanisms to advance pattern discrimination tasks as solutions for the deep learning synaptic credit assignment problem.",
      links: [
        {
          type: "Paper",
          href: "https://doi.org/10.1101/2025.05.22.655599",
          icon: <FileText className="size-3" />,
        },
        {
          type: "Lab",
          href: "https://cabm.rutgers.edu/research/milstein-lab",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    // Add more publications as needed
  ],
  scholarProfile: "https://scholar.google.com/citations?user=UafdLY8AAAAJ&hl=en",
} as const;