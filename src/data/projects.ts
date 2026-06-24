export type Category =
  | "All"
  | "AI / Machine Learning"
  | "Web Development"
  | "Mobile Apps"
  | "IoT & Embedded"
  | "Blockchain & Web3"
  | "Cybersecurity"
  | "Data Science"
  | "Cloud & DevOps"
  | "AR / VR / Game Dev"
  | "Automation & Robotics";

export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export interface ProjectIdea {
  id: string;
  title: string;
  category: Category;
  difficulty: Difficulty;
  description: string;
  techStack: string[];
  features: string[];
  useCases: string[];
  whyItMatters: string;
}

export const categories: Category[] = [
  "All",
  "AI / Machine Learning",
  "Web Development",
  "Mobile Apps",
  "IoT & Embedded",
  "Blockchain & Web3",
  "Cybersecurity",
  "Data Science",
  "Cloud & DevOps",
  "AR / VR / Game Dev",
  "Automation & Robotics",
];

export const difficulties: Difficulty[] = ["Beginner", "Intermediate", "Advanced"];

export const projectIdeas: ProjectIdea[] = [
  {
    id: "ai-1",
    title: "AI-Powered Resume Screener",
    category: "AI / Machine Learning",
    difficulty: "Intermediate",
    description:
      "Build a web app that parses resumes and ranks candidates against job descriptions using NLP and transformers.",
    techStack: ["Python", "FastAPI", "Hugging Face Transformers", "React", "Tailwind CSS"],
    features: [
      "PDF/DOCX resume parsing",
      "JD matching score with explainability",
      "Candidate ranking dashboard",
      "Bias detection report",
    ],
    useCases: ["HR departments", "Recruitment agencies", "University placement cells"],
    whyItMatters:
      "Automates the initial screening process and helps reduce unconscious bias in hiring.",
  },
  {
    id: "ai-2",
    title: "Sign Language to Text Translator",
    category: "AI / Machine Learning",
    difficulty: "Advanced",
    description:
      "A real-time computer vision system that detects hand gestures and converts sign language into readable text or speech.",
    techStack: ["Python", "MediaPipe", "TensorFlow/Keras", "OpenCV", "Flask"],
    features: [
      "Real-time gesture recognition",
      "Text and speech output",
      "Custom gesture training",
      "Offline inference support",
    ],
    useCases: ["Accessibility tools", "Hearing-impaired communication", "Education platforms"],
    whyItMatters:
      "Breaks communication barriers for the deaf and hard-of-hearing community.",
  },
  {
    id: "ai-3",
    title: "Personalized Study Planner with AI",
    category: "AI / Machine Learning",
    difficulty: "Intermediate",
    description:
      "An adaptive study scheduler that recommends topics, timings, and resources based on student performance and goals.",
    techStack: ["Python", "scikit-learn", "React", "Node.js", "MongoDB"],
    features: [
      "Spaced repetition algorithm",
      "Weak-topic detection",
      "Resource recommendations",
      "Progress analytics",
    ],
    useCases: ["EdTech platforms", "Self-learners", "Coaching institutes"],
    whyItMatters:
      "Improves learning efficiency by tailoring schedules to individual forgetting curves.",
  },
  {
    id: "ai-4",
    title: "Plant Disease Detection App",
    category: "AI / Machine Learning",
    difficulty: "Intermediate",
    description:
      "Mobile or web app that identifies plant diseases from leaf images and suggests treatments.",
    techStack: ["Python", "TensorFlow", "Flutter", "Flask", "OpenCV"],
    features: [
      "Image-based disease classification",
      "Treatment recommendation engine",
      "Offline model inference",
      "Community report sharing",
    ],
    useCases: ["Farmers", "Agricultural advisors", "Home gardeners"],
    whyItMatters:
      "Early disease detection can save crops and reduce pesticide overuse.",
  },
  {
    id: "ai-5",
    title: "AI Code Review Assistant",
    category: "AI / Machine Learning",
    difficulty: "Advanced",
    description:
      "A tool that reviews code for bugs, style issues, security vulnerabilities, and suggests improvements.",
    techStack: ["Python", "LangChain", "OpenAI API", "GitHub Webhooks", "React"],
    features: [
      "GitHub PR integration",
      "Static analysis + LLM feedback",
      "Security vulnerability scanning",
      "Custom rule configuration",
    ],
    useCases: ["Development teams", "Open-source projects", "Coding bootcamps"],
    whyItMatters:
      "Speeds up code reviews and improves software quality consistently.",
  },
  {
    id: "web-1",
    title: "Collaborative Code Editor",
    category: "Web Development",
    difficulty: "Advanced",
    description:
      "A real-time collaborative code editor with syntax highlighting, live cursors, and integrated video chat.",
    techStack: ["React", "Yjs", "WebRTC", "Monaco Editor", "Node.js", "Socket.io"],
    features: [
      "Real-time collaborative editing",
      "Video/voice chat",
      "Multi-language support",
      "Room-based sessions",
    ],
    useCases: ["Remote interviews", "Pair programming", "Coding classrooms"],
    whyItMatters:
      "Enables seamless remote collaboration for developers and learners.",
  },
  {
    id: "web-2",
    title: "No-Code Workflow Builder",
    category: "Web Development",
    difficulty: "Advanced",
    description:
      "A drag-and-drop workflow builder where users connect nodes to automate tasks and API integrations.",
    techStack: ["React", "React Flow", "Node.js", "PostgreSQL", "Redis"],
    features: [
      "Visual node editor",
      "Custom trigger and action nodes",
      "Workflow execution engine",
      "Execution logs and debugging",
    ],
    useCases: ["SaaS integrations", "Marketing automation", "Internal tooling"],
    whyItMatters:
      "Empowers non-technical users to automate repetitive business processes.",
  },
  {
    id: "web-3",
    title: "E-Learning Platform with Gamification",
    category: "Web Development",
    difficulty: "Intermediate",
    description:
      "A learning management system with quizzes, leaderboards, badges, and progress streaks.",
    techStack: ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS", "Clerk Auth"],
    features: [
      "Course creation and enrollment",
      "Gamified quizzes and badges",
      "Leaderboards and streaks",
      "Instructor analytics dashboard",
    ],
    useCases: ["Online educators", "Corporate training", "Schools"],
    whyItMatters:
      "Increases learner engagement and retention through game mechanics.",
  },
  {
    id: "web-4",
    title: "Real-Time Polling & Q&A Platform",
    category: "Web Development",
    difficulty: "Intermediate",
    description:
      "A live event platform for audience polling, Q&A, word clouds, and quizzes.",
    techStack: ["React", "Node.js", "Socket.io", "Redis", "MongoDB"],
    features: [
      "Live polls with instant results",
      "Audience Q&A upvoting",
      "Word cloud generation",
      "Event moderation panel",
    ],
    useCases: ["Conferences", "Classrooms", "Town halls"],
    whyItMatters:
      "Makes events more interactive and gives speakers real-time audience insights.",
  },
  {
    id: "web-5",
    title: "SaaS Invoice & Billing System",
    category: "Web Development",
    difficulty: "Intermediate",
    description:
      "A subscription billing and invoice management platform for freelancers and small businesses.",
    techStack: ["Next.js", "Stripe", "PostgreSQL", "Tailwind CSS", "tRPC"],
    features: [
      "Recurring subscriptions",
      "Invoice generation and PDF export",
      "Payment tracking",
      "Financial dashboard",
    ],
    useCases: ["Freelancers", "SaaS founders", "Small agencies"],
    whyItMatters:
      "Simplifies financial operations and helps businesses get paid on time.",
  },
  {
    id: "mobile-1",
    title: "Mental Health Journaling App",
    category: "Mobile Apps",
    difficulty: "Intermediate",
    description:
      "A mood-tracking journal with AI sentiment analysis, guided prompts, and progress insights.",
    techStack: ["React Native", "Firebase", "TensorFlow Lite", "Expo"],
    features: [
      "Daily mood and journal entries",
      "Sentiment analysis over time",
      "Guided journaling prompts",
      "Weekly mental health reports",
    ],
    useCases: ["Therapy support", "Self-care routines", "Wellness coaches"],
    whyItMatters:
      "Promotes emotional self-awareness and mental health monitoring.",
  },
  {
    id: "mobile-2",
    title: "Smart Expense Splitter",
    category: "Mobile Apps",
    difficulty: "Beginner",
    description:
      "An app to split bills, track group expenses, and settle debts with minimal transactions.",
    techStack: ["Flutter", "Firebase", "Dart", "Provider"],
    features: [
      "Group expense tracking",
      "Debt simplification algorithm",
      "Receipt scanning",
      "Payment reminders",
    ],
    useCases: ["Roommates", "Travel groups", "Event planning"],
    whyItMatters:
      "Removes the awkwardness of money management in shared groups.",
  },
  {
    id: "mobile-3",
    title: "AR Furniture Placement App",
    category: "Mobile Apps",
    difficulty: "Advanced",
    description:
      "An augmented reality app that lets users visualize furniture in their room before buying.",
    techStack: ["Flutter", "Unity AR Foundation", "ARKit/ARCore", "Firebase"],
    features: [
      "3D model placement in real rooms",
      "Size and color customization",
      "Save room layouts",
      "Product catalog integration",
    ],
    useCases: ["Furniture retailers", "Interior designers", "Homeowners"],
    whyItMatters:
      "Reduces return rates and helps customers make confident purchases.",
  },
  {
    id: "mobile-4",
    title: "Public Transport Tracker",
    category: "Mobile Apps",
    difficulty: "Intermediate",
    description:
      "A transit app with real-time bus/train tracking, route planning, and crowd-level predictions.",
    techStack: ["React Native", "Node.js", "MongoDB", "Google Maps API", "MQTT"],
    features: [
      "Live vehicle tracking",
      "Route optimization",
      "Crowd density alerts",
      "Offline route saving",
    ],
    useCases: ["City commuters", "Tourists", "Transport authorities"],
    whyItMatters:
      "Improves urban mobility and reduces commuter uncertainty.",
  },
  {
    id: "mobile-5",
    title: "Medication Reminder & Tracker",
    category: "Mobile Apps",
    difficulty: "Beginner",
    description:
      "An app that reminds users to take medicines, tracks adherence, and shares reports with caregivers.",
    techStack: ["Flutter", "SQLite", "Local Notifications", "Firebase"],
    features: [
      "Custom medication schedules",
      "Adherence statistics",
      "Refill reminders",
      "Caregiver sharing",
    ],
    useCases: ["Elderly patients", "Chronic illness management", "Caregivers"],
    whyItMatters:
      "Improves medication adherence and health outcomes.",
  },
  {
    id: "iot-1",
    title: "Smart Agriculture Monitoring System",
    category: "IoT & Embedded",
    difficulty: "Advanced",
    description:
      "IoT sensors monitor soil moisture, temperature, and humidity to automate irrigation.",
    techStack: ["Arduino/ESP32", "MQTT", "Raspberry Pi", "Node-RED", "InfluxDB"],
    features: [
      "Real-time soil and weather data",
      "Automated irrigation triggers",
      "Mobile dashboard",
      "Historical analytics",
    ],
    useCases: ["Farms", "Greenhouses", "Research labs"],
    whyItMatters:
      "Conserves water and increases crop yield through precision agriculture.",
  },
  {
    id: "iot-2",
    title: "Home Energy Monitor",
    category: "IoT & Embedded",
    difficulty: "Intermediate",
    description:
      "A device that monitors home electricity usage per appliance and suggests savings.",
    techStack: ["ESP8266", "Current Sensors", "MQTT", "React", "Firebase"],
    features: [
      "Per-appliance power tracking",
      "Cost estimation",
      "Anomaly detection",
      "Energy-saving tips",
    ],
    useCases: ["Smart homes", "Utility companies", "Eco-conscious households"],
    whyItMatters:
      "Helps reduce electricity bills and carbon footprint.",
  },
  {
    id: "iot-3",
    title: "Wearable Fall Detection Device",
    category: "IoT & Embedded",
    difficulty: "Advanced",
    description:
      "A wearable that detects falls using accelerometers and alerts emergency contacts.",
    techStack: ["Arduino Nano 33 BLE", "TensorFlow Lite", "Bluetooth Low Energy", "React"],
    features: [
      "Real-time fall detection",
      "GPS location sharing",
      "Emergency alert system",
      "False-positive cancellation",
    ],
    useCases: ["Elderly care", "Lone workers", "Healthcare facilities"],
    whyItMatters:
      "Provides faster emergency response for vulnerable individuals.",
  },
  {
    id: "iot-4",
    title: "Smart Parking System",
    category: "IoT & Embedded",
    difficulty: "Intermediate",
    description:
      "Sensors detect vacant parking spots and guide drivers via a mobile app.",
    techStack: ["Ultrasonic Sensors", "ESP32", "MQTT", "Flutter", "Node.js"],
    features: [
      "Real-time slot availability",
      "Navigation to nearest spot",
      "Reservation system",
      "Automated billing",
    ],
    useCases: ["Malls", "Airports", "Office complexes"],
    whyItMatters:
      "Reduces traffic congestion and parking frustration in busy areas.",
  },
  {
    id: "iot-5",
    title: "Air Quality Monitoring Station",
    category: "IoT & Embedded",
    difficulty: "Intermediate",
    description:
      "A network of low-cost sensors that measure air pollutants and visualize data on a map.",
    techStack: ["Raspberry Pi", "MQ Sensors", "LoRaWAN", "React", "MongoDB"],
    features: [
      "PM2.5, CO2, NO2 monitoring",
      "Heatmap visualization",
      "Public API for data",
      "Health alerts",
    ],
    useCases: ["Smart cities", "Schools", "Environmental NGOs"],
    whyItMatters:
      "Raises awareness about pollution and supports public health decisions.",
  },
  {
    id: "blockchain-1",
    title: "Decentralized Identity System",
    category: "Blockchain & Web3",
    difficulty: "Advanced",
    description:
      "A self-sovereign identity platform where users control their credentials using blockchain.",
    techStack: ["Ethereum", "Solidity", "IPFS", "React", "MetaMask"],
    features: [
      "Verifiable credentials",
      "User-controlled data sharing",
      "Issuer verification portal",
      "Zero-knowledge proofs",
    ],
    useCases: ["Universities", "Employers", "Government services"],
    whyItMatters:
      "Gives users ownership of their identity and reduces identity fraud.",
  },
  {
    id: "blockchain-2",
    title: "Supply Chain Traceability Platform",
    category: "Blockchain & Web3",
    difficulty: "Advanced",
    description:
      "Track products from origin to consumer using blockchain for transparency and trust.",
    techStack: ["Hyperledger Fabric", "Node.js", "React", "IPFS", "MongoDB"],
    features: [
      "Product journey tracking",
      "QR code verification",
      "Stakeholder dashboards",
      "Immutable audit logs",
    ],
    useCases: ["Food industry", "Pharmaceuticals", "Luxury goods"],
    whyItMatters:
      "Ensures authenticity and ethical sourcing for consumers.",
  },
  {
    id: "blockchain-3",
    title: "NFT Ticketing Marketplace",
    category: "Blockchain & Web3",
    difficulty: "Intermediate",
    description:
      "A platform for creating, selling, and verifying event tickets as NFTs.",
    techStack: ["Solidity", "Polygon", "React", "Hardhat", "Pinata"],
    features: [
      "NFT ticket minting",
      "Secondary market with royalties",
      "QR-based entry verification",
      "Anti-scalping mechanisms",
    ],
    useCases: ["Concerts", "Sports events", "Conferences"],
    whyItMatters:
      "Eliminates ticket fraud and enables fair secondary markets.",
  },
  {
    id: "blockchain-4",
    title: "Decentralized Crowdfunding Platform",
    category: "Blockchain & Web3",
    difficulty: "Intermediate",
    description:
      "A transparent crowdfunding platform where backers can track fund usage via smart contracts.",
    techStack: ["Solidity", "Ethereum", "React", "Ethers.js", "The Graph"],
    features: [
      "Milestone-based fund release",
      "Backer voting on milestones",
      "Refund mechanisms",
      "Project transparency dashboard",
    ],
    useCases: ["Startups", "Social causes", "Creative projects"],
    whyItMatters:
      "Builds trust between creators and backers through transparency.",
  },
  {
    id: "security-1",
    title: "Phishing Detection Browser Extension",
    category: "Cybersecurity",
    difficulty: "Intermediate",
    description:
      "A browser extension that detects phishing websites in real-time using ML and heuristics.",
    techStack: ["JavaScript", "Python", "Flask", "scikit-learn", "Chrome Extensions API"],
    features: [
      "Real-time URL analysis",
      "Visual risk indicators",
      "Block/allow list management",
      "Report false positives",
    ],
    useCases: ["General users", "Enterprises", "Banks"],
    whyItMatters:
      "Protects users from credential theft and online scams.",
  },
  {
    id: "security-2",
    title: "Network Intrusion Detection System",
    category: "Cybersecurity",
    difficulty: "Advanced",
    description:
      "A system that monitors network traffic and detects anomalies or attacks using ML.",
    techStack: ["Python", "Zeek", "scikit-learn", "Elasticsearch", "Kibana"],
    features: [
      "Real-time traffic analysis",
      "Anomaly and signature detection",
      "Alert dashboard",
      "Attack classification",
    ],
    useCases: ["SOC teams", "Universities", " SMEs"],
    whyItMatters:
      "Strengthens network defenses by identifying threats early.",
  },
  {
    id: "security-3",
    title: "Password Strength Analyzer & Manager",
    category: "Cybersecurity",
    difficulty: "Intermediate",
    description:
      "A secure password manager with breach checking and strength analysis.",
    techStack: ["Electron", "Node.js", "SQLite", "Have I Been Pwned API", "Crypto.js"],
    features: [
      "Encrypted password vault",
      "Breach monitoring",
      "Password generator",
      "Strength scoring",
    ],
    useCases: ["Personal users", "Small teams", "Privacy advocates"],
    whyItMatters:
      "Encourages strong, unique passwords and protects against breaches.",
  },
  {
    id: "security-4",
    title: "Secure File Sharing with DRM",
    category: "Cybersecurity",
    difficulty: "Advanced",
    description:
      "A file-sharing platform with encryption, access control, and expiration-based sharing.",
    techStack: ["Node.js", "AES Encryption", "React", "IPFS", "Smart Contracts"],
    features: [
      "End-to-end encryption",
      "Time-limited access links",
      "Access logs",
      "Revoke sharing anytime",
    ],
    useCases: ["Legal firms", "Healthcare", "Confidential business files"],
    whyItMatters:
      "Keeps sensitive documents secure even after sharing.",
  },
  {
    id: "ds-1",
    title: "Customer Churn Prediction System",
    category: "Data Science",
    difficulty: "Intermediate",
    description:
      "Predict which customers are likely to leave and identify retention strategies.",
    techStack: ["Python", "Pandas", "scikit-learn", "Streamlit", "PostgreSQL"],
    features: [
      "Churn risk scoring",
      "Feature importance analysis",
      "Retention recommendations",
      "Interactive dashboards",
    ],
    useCases: ["Telecom", "SaaS", "Subscription services"],
    whyItMatters:
      "Helps businesses retain customers and reduce revenue loss.",
  },
  {
    id: "ds-2",
    title: "Fake News Detection Platform",
    category: "Data Science",
    difficulty: "Advanced",
    description:
      "A web app that verifies news articles using NLP, source credibility, and fact-checking APIs.",
    techStack: ["Python", "BERT", "Flask", "React", "News API"],
    features: [
      "Article credibility scoring",
      "Source reliability check",
      "Claim extraction",
      "Browser extension support",
    ],
    useCases: ["Journalists", "Social media users", "Educators"],
    whyItMatters:
      "Combats misinformation and promotes media literacy.",
  },
  {
    id: "ds-3",
    title: "Stock Price Prediction Dashboard",
    category: "Data Science",
    difficulty: "Intermediate",
    description:
      "Analyze historical stock data and build predictive models with visualization.",
    techStack: ["Python", "LSTM", "yFinance", "Plotly Dash", "Pandas"],
    features: [
      "Historical data visualization",
      "LSTM price forecasting",
      "Portfolio tracking",
      "Risk metrics",
    ],
    useCases: ["Retail investors", "Finance students", "Analysts"],
    whyItMatters:
      "Provides data-driven insights for investment decisions.",
  },
  {
    id: "ds-4",
    title: "Traffic Accident Hotspot Analysis",
    category: "Data Science",
    difficulty: "Intermediate",
    description:
      "Analyze accident data to identify high-risk locations and contributing factors.",
    techStack: ["Python", "GeoPandas", "Folium", "scikit-learn", "Streamlit"],
    features: [
      "Interactive accident heatmaps",
      "Risk factor analysis",
      "Predictive hotspot modeling",
      "Policy recommendation engine",
    ],
    useCases: ["Traffic police", "Urban planners", "Insurance companies"],
    whyItMatters:
      "Helps authorities allocate resources to prevent accidents.",
  },
  {
    id: "cloud-1",
    title: "Serverless URL Shortener",
    category: "Cloud & DevOps",
    difficulty: "Intermediate",
    description:
      "A scalable URL shortener built with serverless functions and cloud databases.",
    techStack: ["AWS Lambda", "API Gateway", "DynamoDB", "React", "Terraform"],
    features: [
      "Custom short links",
      "Click analytics",
      "Expiration dates",
      "QR code generation",
    ],
    useCases: ["Marketers", "Developers", "Event organizers"],
    whyItMatters:
      "Demonstrates cloud-native architecture and cost-efficient scaling.",
  },
  {
    id: "cloud-2",
    title: "Kubernetes Cluster Monitoring Dashboard",
    category: "Cloud & DevOps",
    difficulty: "Advanced",
    description:
      "Monitor pod health, resource usage, and logs across Kubernetes clusters.",
    techStack: ["Kubernetes", "Prometheus", "Grafana", "React", "Go"],
    features: [
      "Real-time cluster metrics",
      "Pod-level resource tracking",
      "Log aggregation",
      "Alert configuration",
    ],
    useCases: ["DevOps teams", "SREs", "Cloud engineers"],
    whyItMatters:
      "Improves observability and reduces downtime in containerized systems.",
  },
  {
    id: "cloud-3",
    title: "CI/CD Pipeline Generator",
    category: "Cloud & DevOps",
    difficulty: "Intermediate",
    description:
      "A tool that generates CI/CD pipeline configs by answering a few questions.",
    techStack: ["React", "Node.js", "YAML", "GitHub Actions API", "Docker"],
    features: [
      "Template-based config generation",
      "Multi-platform support",
      "Validation and linting",
      "One-click GitHub integration",
    ],
    useCases: ["Developers", "DevOps beginners", "Open-source maintainers"],
    whyItMatters:
      "Speeds up DevOps adoption and reduces pipeline setup errors.",
  },
  {
    id: "cloud-4",
    title: "Cloud Cost Optimizer",
    category: "Cloud & DevOps",
    difficulty: "Advanced",
    description:
      "Analyze cloud spending and recommend rightsizing, reserved instances, and cleanup.",
    techStack: ["Python", "AWS Cost Explorer", "Pandas", "React", "PostgreSQL"],
    features: [
      "Multi-cloud cost aggregation",
      "Idle resource detection",
      "Saving recommendations",
      "Budget alerts",
    ],
    useCases: ["FinanceOps", "Startups", "Enterprise cloud teams"],
    whyItMatters:
      "Reduces cloud waste and lowers infrastructure bills.",
  },
  {
    id: "arvr-1",
    title: "Virtual Campus Tour",
    category: "AR / VR / Game Dev",
    difficulty: "Intermediate",
    description:
      "A VR or web-based 3D tour of a university campus for prospective students.",
    techStack: ["Unity", "Blender", "WebGL", "Three.js", "React"],
    features: [
      "Interactive 3D campus map",
      "Information hotspots",
      "Guided tour mode",
      "VR headset support",
    ],
    useCases: ["Universities", "Real estate", "Tourism boards"],
    whyItMatters:
      "Makes remote exploration immersive and accessible.",
  },
  {
    id: "arvr-2",
    title: "AR-Based Educational Anatomy App",
    category: "AR / VR / Game Dev",
    difficulty: "Advanced",
    description:
      "An AR app that lets students explore 3D human anatomy in their environment.",
    techStack: ["Unity", "AR Foundation", "Blender", "C#", "Firebase"],
    features: [
      "3D organ visualization",
      "Interactive labels",
      "Quiz mode",
      "Multi-user sessions",
    ],
    useCases: ["Medical students", "Schools", "Health training"],
    whyItMatters:
      "Makes complex anatomy easier to understand through interaction.",
  },
  {
    id: "arvr-3",
    title: "Multiplayer Quiz Game",
    category: "AR / VR / Game Dev",
    difficulty: "Beginner",
    description:
      "A real-time multiplayer quiz game with leaderboards and themed categories.",
    techStack: ["React", "Socket.io", "Node.js", "Redis", "Tailwind CSS"],
    features: [
      "Live multiplayer rooms",
      "Timed questions",
      "Leaderboards",
      "Custom quiz creation",
    ],
    useCases: ["Classrooms", "Team building", "Trivia nights"],
    whyItMatters:
      "Makes learning competitive and fun in group settings.",
  },
  {
    id: "auto-1",
    title: "Autonomous Line-Following Robot",
    category: "Automation & Robotics",
    difficulty: "Beginner",
    description:
      "A small robot that follows lines using IR sensors and PID control.",
    techStack: ["Arduino", "IR Sensors", "DC Motors", "C++", "Bluetooth Module"],
    features: [
      "PID-based line following",
      "Obstacle avoidance",
      "Speed control via app",
      "Lap timing",
    ],
    useCases: ["Robotics workshops", "Competitions", "STEM education"],
    whyItMatters:
      "Introduces core robotics concepts like sensing and control loops.",
  },
  {
    id: "auto-2",
    title: "Automated Warehouse Bot",
    category: "Automation & Robotics",
    difficulty: "Advanced",
    description:
      "A robot that navigates a warehouse, picks items, and updates inventory.",
    techStack: ["Raspberry Pi", "ROS", "Computer Vision", "Python", "Motors/Servos"],
    features: [
      "Autonomous navigation",
      "QR-code item detection",
      "Inventory database sync",
      "Collision avoidance",
    ],
    useCases: ["Warehouses", "Retail backrooms", "Manufacturing"],
    whyItMatters:
      "Reduces manual labor and improves inventory accuracy.",
  },
  {
    id: "auto-3",
    title: "Smart Waste Segregator",
    category: "Automation & Robotics",
    difficulty: "Intermediate",
    description:
      "An automated bin that classifies waste as recyclable, organic, or landfill using sensors and ML.",
    techStack: ["Arduino", "Raspberry Pi", "Python", "TensorFlow", "Servo Motors"],
    features: [
      "Waste classification",
      "Automatic segregation",
      "Fill-level monitoring",
      "Usage analytics",
    ],
    useCases: ["Schools", "Offices", "Public places"],
    whyItMatters:
      "Promotes proper waste management and recycling habits.",
  },
  {
    id: "auto-4",
    title: "Voice-Controlled Home Automation",
    category: "Automation & Robotics",
    difficulty: "Intermediate",
    description:
      "Control lights, fans, and appliances using voice commands and a mobile app.",
    techStack: ["Raspberry Pi", "MQTT", "Node-RED", "React", "Google Assistant API"],
    features: [
      "Voice and app control",
      "Schedule-based automation",
      "Energy usage tracking",
      "Multi-room support",
    ],
    useCases: ["Smart homes", "Hotels", "Accessible living"],
    whyItMatters:
      "Improves convenience and accessibility in everyday environments.",
  },
  {
    id: "ai-6",
    title: "Real-Time Emotion Recognition",
    category: "AI / Machine Learning",
    difficulty: "Advanced",
    description:
      "Detect facial expressions and emotions from webcam input for accessibility or UX research.",
    techStack: ["Python", "OpenCV", "FER", "TensorFlow", "Flask"],
    features: [
      "Live emotion detection",
      "Emotion history graph",
      "Engagement analytics",
      "Privacy-first local processing",
    ],
    useCases: ["UX testing", "Classrooms", "Mental health apps"],
    whyItMatters:
      "Enables emotion-aware applications and feedback systems.",
  },
  {
    id: "web-6",
    title: "Micro-Job Marketplace Platform",
    category: "Web Development",
    difficulty: "Intermediate",
    description:
      "A platform connecting freelancers with short-term gigs, with escrow and reviews.",
    techStack: ["Next.js", "PostgreSQL", "Prisma", "Stripe", "Tailwind CSS"],
    features: [
      "Gig posting and bidding",
      "Escrow payments",
      "Milestone tracking",
      "Rating and review system",
    ],
    useCases: ["Freelancers", "Small businesses", "Students"],
    whyItMatters:
      "Creates flexible earning opportunities and quick talent access.",
  },
  {
    id: "mobile-6",
    title: "Language Learning with Speech AI",
    category: "Mobile Apps",
    difficulty: "Advanced",
    description:
      "A language app that uses speech recognition to grade pronunciation and provide feedback.",
    techStack: ["React Native", "TensorFlow", "Web Speech API", "Node.js", "MongoDB"],
    features: [
      "Pronunciation scoring",
      "Conversational practice",
      "Progress tracking",
      "Offline lessons",
    ],
    useCases: ["Language learners", "Schools", "Immigrants"],
    whyItMatters:
      "Makes language learning more interactive and accessible.",
  },
  {
    id: "ds-5",
    title: "Restaurant Review Sentiment Analyzer",
    category: "Data Science",
    difficulty: "Beginner",
    description:
      "Scrape and analyze restaurant reviews to find sentiment trends and common complaints.",
    techStack: ["Python", "NLTK", "Scrapy", "Streamlit", "Pandas"],
    features: [
      "Review scraping",
      "Sentiment classification",
      "Topic extraction",
      "Interactive dashboards",
    ],
    useCases: ["Restaurant owners", "Food bloggers", "Review platforms"],
    whyItMatters:
      "Turns unstructured feedback into actionable business insights.",
  },
];
