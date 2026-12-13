export const portfolioData = {
  personal: {
    name: 'Narsapur Raghuveer',
    shortName: 'Raghuveer',
    initials: 'NR',
    photoUrl: '/profile.jpg',
    role: 'AI / ML Engineer & Full-Stack Developer',
    upskilling: 'Upskilling in AI Engineering & Intelligent Automation',
    headline: 'Engineering Explainable AI, Automation & Scalable Web Systems',
    tagline:
      'B.Tech CSE (AI & ML) undergraduate building hybrid deep learning pipelines, explainable ML dashboards, and MERN web applications—currently expanding into AI Engineering & workflow automation.',
    location: 'Hyderabad, Telangana, India',
    availability: 'Open to AI/ML & Software Engineering Roles',
    graduation: 'B.Tech CSE (AI & ML) · Class of 2027',
    email: 'raghuveernarsapur@gmail.com',
    phone: '+91 9652154440',
    githubHandle: 'raghuveer0000',
    githubUrl: 'https://github.com/raghuveer0000',
    linkedinLabel: 'narsapur-raghuveer',
    linkedinUrl: 'https://www.linkedin.com/in/narsapur-raghuveer-904515315/',
    featuredLiveUrl: 'https://churnprediction-sappgubpyetn7lweheke45x.streamlit.app/',
    // Direct AJAX email delivery via FormSubmit (no backend required).
    // On first submit, click the one-time activation link sent to raghuveernarsapur@gmail.com.
    contactFormEndpoint: 'https://formsubmit.co/ajax/raghuveernarsapur@gmail.com',
  },

  highlights: [
    {
      value: '8.33',
      unit: '/ 10',
      label: 'Academic CGPA',
      detail: 'IARE · B.Tech CSE (AI & ML)',
      percent: 83,
    },
    {
      value: '330+',
      unit: 'DSA',
      label: 'Problems Solved',
      detail: '200+ LeetCode · 130+ GFG',
      percent: 88,
    },
    {
      value: '~90',
      unit: 'AUC',
      label: 'Hybrid XAI Churn',
      detail: 'XGBoost + BiLSTM · Live App',
      percent: 90,
    },
    {
      value: '92%+',
      unit: 'ACC',
      label: 'MNIST Vision CNN',
      detail: 'CITD Internship · +20% Speed',
      percent: 92,
    },
  ],

  recruiterPillars: [
    {
      title: 'Explainable AI & Hybrid ML',
      metric: '~90 AUC · Live App',
      summary:
        'Combines XGBoost and BiLSTM with SMOTE, SHAP, LIME, and RGCRA so decision-makers see transparent reasoning behind every prediction.',
      tags: ['XGBoost', 'PyTorch', 'SHAP', 'LIME', 'Streamlit'],
    },
    {
      title: 'AI Engineering & Automation',
      metric: 'Current Upskilling Focus',
      summary:
        'Expanding from deep learning (92%+ MNIST CNN at CITD) and LLM fundamentals (IBM, Microsoft, Databricks) into end-to-end AI engineering & automation.',
      tags: ['LLMs', 'Generative AI', 'TensorFlow', 'Keras', 'Python'],
    },
    {
      title: 'MERN Stack & Core CS',
      metric: '330+ DSA · Full CRUD',
      summary:
        'Builds responsive React.js, Express.js, Node.js, and MongoDB applications grounded in strong DSA, DBMS, SDLC, and OS fundamentals.',
      tags: ['React.js', 'Node.js', 'MongoDB', 'Java', 'MySQL'],
    },
  ],

  experience: [
    {
      id: 'citd-dl-intern',
      role: 'Deep Learning Intern',
      organization: 'Central Institute of Tool Design (CITD)',
      location: 'Hyderabad, Telangana',
      date: 'May 2025',
      exactDate: '17 May 2025',
      type: 'Industry Internship',
      metrics: [
        { label: 'MNIST Accuracy', value: '92%+', percent: 92 },
        { label: 'Training Speed Gain', value: '+20%', percent: 75 },
      ],
      highlights: [
        'Built a digit recognition model on MNIST achieving 92%+ accuracy using Convolutional Neural Networks (CNN) and Deep Neural Networks (DNN).',
        'Engineered network layers in TensorFlow and Keras with dropout, batch normalization, and ReLU activations to stabilize convergence.',
        'Improved training speed by 20% via systematic hyperparameter tuning and model optimization.',
      ],
      stack: ['Python', 'TensorFlow', 'Keras', 'CNN', 'DNN', 'Batch Normalization', 'Dropout'],
    },
  ],

  projects: [
    {
      id: 'xai-churn-prediction',
      title: 'Explainable AI-Based Customer Churn Prediction',
      subtitle: 'Hybrid XGBoost–BiLSTM Architecture with Live Streamlit Dashboard',
      category: 'AI / ML',
      date: 'March 2026',
      featuredMetric: '~90 AUC Score',
      liveUrl: 'https://churnprediction-sappgubpyetn7lweheke45x.streamlit.app/',
      repoUrl: 'https://github.com/raghuveer0000',
      summary:
        'An end-to-end hybrid churn prediction system uniting XGBoost and BiLSTM with multi-method explainability (SHAP, LIME, RGCRA), deployed as an interactive Streamlit dashboard for real-time customer risk analysis.',
      pipeline: [
        { step: '1. Prep & Balance', detail: 'SMOTE + Feature Selection' },
        { step: '2. Hybrid Model', detail: 'XGBoost + BiLSTM (~90 AUC)' },
        { step: '3. Explainability', detail: 'SHAP · LIME · RGCRA' },
        { step: '4. Live App', detail: 'Streamlit Risk Dashboard' },
      ],
      bullets: [
        'Built a Hybrid XGBoost–BiLSTM model for customer churn prediction achieving ~90 AUC.',
        'Applied data preprocessing, SMOTE class balancing, and feature selection, integrating SHAP, LIME, and RGCRA for explainable predictions.',
        'Developed and deployed an interactive Streamlit dashboard for live churn prediction, customer risk analysis, and visualization.',
      ],
      architectureNotes: [
        'Class imbalance addressed via SMOTE oversampling prior to hybrid training.',
        'Blends tree-based tabular modeling (XGBoost) with sequential pattern modeling (BiLSTM in PyTorch).',
        'Provides transparent local and global feature attributions via SHAP, LIME, and RGCRA.',
      ],
      stack: ['Python', 'XGBoost', 'PyTorch', 'BiLSTM', 'Scikit-learn', 'SMOTE', 'SHAP', 'LIME', 'Streamlit'],
    },
    {
      id: 'student-management-portal',
      title: 'Student Management Portal',
      subtitle: 'Full-Stack MERN CRUD Dashboard for Academic Records',
      category: 'Full-Stack',
      date: 'July 2025',
      featuredMetric: 'MERN Stack CRUD',
      liveUrl: null,
      repoUrl: 'https://github.com/raghuveer0000',
      summary:
        'A responsive MERN stack Student Management System designed for fast record workflows—supporting adding, viewing, searching, editing, and deleting student profiles seamlessly.',
      pipeline: [
        { step: '1. Client UI', detail: 'Responsive React.js Dashboard' },
        { step: '2. API Bridge', detail: 'Axios HTTP Requests' },
        { step: '3. Backend API', detail: 'Node.js + Express.js REST' },
        { step: '4. Persistence', detail: 'MongoDB + Mongoose CRUD' },
      ],
      bullets: [
        'Built a MERN stack Student Management System with a responsive dashboard for managing student records.',
        'Implemented full CRUD operations supporting adding, viewing, searching, editing, and deleting student data.',
        'Connected modular React.js components to Express.js and Node.js REST endpoints via Axios with Mongoose schemas.',
      ],
      architectureNotes: [
        'RESTful Express.js backend paired with Mongoose schema modeling on MongoDB.',
        'Responsive React.js interface with real-time search filtering and Axios state sync.',
        'Supports complete create, read, update, and delete record workflows.',
      ],
      stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Axios'],
    },
  ],

  skills: [
    {
      category: 'Languages',
      group: 'Core & Web',
      description: 'Programming & query fundamentals',
      items: ['Python', 'Java', 'JavaScript', 'HTML5', 'CSS3', 'SQL'],
    },
    {
      category: 'Machine Learning & XAI',
      group: 'AI & ML',
      description: 'Modeling, balancing & interpretability',
      items: ['XGBoost', 'Scikit-learn', 'NumPy', 'Pandas', 'SMOTE', 'SHAP', 'LIME'],
    },
    {
      category: 'Deep Learning',
      group: 'AI & ML',
      description: 'Neural architectures & optimization',
      items: ['CNN', 'BiLSTM', 'TensorFlow', 'Keras', 'PyTorch'],
    },
    {
      category: 'Web & Frameworks',
      group: 'Core & Web',
      description: 'Full-stack apps & interactive dashboards',
      items: ['React.js', 'Node.js', 'Express.js', 'Streamlit', 'Axios'],
    },
    {
      category: 'Databases & Tools',
      group: 'Data & Tools',
      description: 'Persistence, BI & version control',
      items: ['MongoDB', 'Mongoose', 'MySQL', 'MySQL Workbench', 'Git', 'Power BI'],
    },
    {
      category: 'Core CS Subjects',
      group: 'Data & Tools',
      description: 'Computer science engineering core',
      items: ['DSA', 'DBMS', 'SDLC', 'Operating Systems (OS)'],
    },
  ],

  education: [
    {
      institution: 'Institute of Aeronautical Engineering (IARE)',
      affiliation: 'Affiliated to JNTUH',
      location: 'Hyderabad, India',
      degree: 'B.Tech in Computer Science & Engineering (AI & ML)',
      period: 'Expected Graduation: 2027',
      detail: 'Full-Time · CGPA: 8.33 / 10.0',
      badge: '8.33 CGPA',
    },
    {
      institution: 'Vector Junior College',
      affiliation: 'Intermediate Education',
      location: 'Nizamabad, Telangana',
      degree: 'Intermediate in MPC',
      period: 'March 2022',
      detail: 'Percentage: 92.3%',
      badge: '92.3%',
    },
    {
      institution: 'TSWREIS',
      affiliation: 'Secondary School Education',
      location: 'Nizamabad, Telangana',
      degree: 'Secondary School Certificate',
      period: 'May 2020',
      detail: 'Percentage: 98%',
      badge: '98%',
    },
  ],

  certifications: [
    {
      title: 'Introduction to LLM',
      issuer: 'IBM',
      date: 'July 2026',
      tag: 'Large Language Models',
    },
    {
      title: 'Career Essentials in Generative AI',
      issuer: 'Microsoft & LinkedIn',
      date: 'April 2025',
      tag: 'Generative AI',
    },
    {
      title: 'Accredited Generative AI Fundamentals',
      issuer: 'Databricks',
      date: 'April 2025',
      tag: 'GenAI Foundations',
    },
  ],

  codingProfiles: [
    {
      platform: 'LeetCode',
      solved: 200,
      solvedDisplay: '200+',
      label: 'Problems Solved',
      focus: 'Data Structures, Algorithms & Problem Solving',
      url: 'https://leetcode.com/',
    },
    {
      platform: 'GeeksforGeeks',
      solved: 130,
      solvedDisplay: '130+',
      label: 'Problems Solved',
      focus: 'Core CS & Competitive Coding Practice',
      url: 'https://www.geeksforgeeks.org/',
    },
  ],
};
