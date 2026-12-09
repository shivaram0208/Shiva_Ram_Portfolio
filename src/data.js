export const profile = {
  name: 'Shiva Ram P',
  shortName: 'Shiva Ram',
  role: 'Software Developer',
  email: 'shivaramp0208@gmail.com',
  phone: '+91 80726 17023',
  education: 'B.E. CSE (AI-ML)',
  college: 'Sri Eshwar College of Engineering',
  cgpa: '8.55',
  graduation: '2025–2029',
};

export const skills = [
  { group: 'Programming', items: ['Java', 'Python', 'C', 'C++'] },
  { group: 'Core concepts', items: ['Data Structures & Algorithms', 'DBMS', 'OOP'] },
  { group: 'Web technologies', items: ['HTML', 'CSS', 'JavaScript'] },
  { group: 'Frameworks & libraries', items: ['Spring Boot', 'Hibernate', 'Java Swing', 'Java AWT', 'Flask', 'Scikit-learn'] },
  { group: 'APIs & backend', items: ['REST API', 'Spring Data JPA', 'JDBC', 'Postman'] },
  { group: 'Databases', items: ['MySQL', 'MongoDB'] },
  { group: 'Tools', items: ['VS Code', 'IntelliJ IDEA', 'Jupyter Notebook', 'Git', 'GitHub', 'Canva', 'Excel', 'PowerPoint'] },
];

export const projects = [
  {
    number: '01',
    name: 'ForestGuard',
    subtitle: 'AI-Based Deforestation Monitoring System',
    description: 'An environmental monitoring platform that analyzes forest vegetation changes using cloud-filtered Sentinel-2 satellite imagery and NDVI-based change detection. It combines satellite alerts with GPS field tracking and ESP32 sensor readings to help forest officers investigate and prioritize affected regions.',
    stack: ['Python', 'Streamlit', 'FastAPI', 'MySQL', 'Google Earth Engine', 'Sentinel-2', 'ESP32', 'GPS', 'DHT22', 'IoT', 'NDVI', 'Pandas'],
    year: '2026',
    type: 'AI · Geospatial · IoT',
  },
  {
    number: '02',
    name: 'Employee Management System',
    subtitle: 'Desktop application',
    description: 'A Java desktop application for managing employee records in a centralized MySQL database. Administrators can add, view and delete employee information, while employees can access their personal details through role-based access.',
    stack: ['Java', 'Java Swing', 'MySQL', 'JDBC', 'Java AWT'],
    year: '2026',
    type: 'Java · Database',
  },
];

export const certifications = [
  ['Software Engineering Job Simulation', 'Wells Fargo'],
  ['Mastering Data Structures & Algorithms using C & C++', 'Udemy'],
  ['Java + DSA Course', 'Unstop'],
  ['AI Fluency for Students', 'Anthropic'],
  ['MongoDB Overview: Core Concepts and Architecture', 'MongoDB'],
];

export const achievements = [
  {
    title: 'Hackathon Finalist',
    detail: 'Selected among finalist teams — 2nd NextGen Hackathon 2026',
    org: 'ACM Fremont Chapter, USA',
  },
  {
    title: 'HackerRank Orchestrate',
    detail: 'Ranked 1,158th among 15,000+ participants — May 2026',
    org: 'HackerRank',
  },
  {
    title: 'Solve for Tomorrow 2026',
    detail: 'Certificate of Participation',
    org: 'Samsung',
  },
  {
    title: 'Adobe University Hackathon',
    detail: 'Certificate of Participation',
    org: 'Adobe',
  },
  {
    title: 'Open Source Hackathon',
    detail: 'Certificate of Appreciation',
    org: 'Elite Coders',
  },
];

export const codingProfiles = [
  { name: 'LeetCode', stat: '640+ problems solved', extra: 'Highest rating · 1,640' },
  { name: 'CodeChef', stat: 'Problem Solver · Bronze Badge', extra: 'Highest rating · 1,179' },
  { name: 'SkillRack', stat: '1,300+ problems solved', extra: '450+ Bronze' },
  { name: 'HackerRank', stat: '4 Star Silver Badge', extra: 'Java' },
];