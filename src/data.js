export const profile = {
  name: 'JASIR A',
  title: 'Software Engineer | Full Stack Developer | Frontend Developer',
  location: 'Tamil Nadu, India',
  email: 'jasyjr7@gmail.com',
  phone: '+91 7708884453',
  phoneHref: 'tel:+917708884453',
  github: 'https://github.com/jasirjr',
  linkedin: 'https://linkedin.com/in/jasir-a-7ab0a12b7',
  resume: '/Jasir-Resume.pdf',
}

export const navLinks = [
  ['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['experience', 'Experience'],
  ['projects', 'Projects'], ['achievements', 'Achievements'], ['education', 'Education'], ['contact', 'Contact'],
]

export const heroTech = ['React.js', 'JavaScript', 'TypeScript', 'Bun.js', 'Python', 'PHP', 'MySQL']

export const about = [
  'I am a Software Engineer and Full Stack Developer with 1+ year of experience developing web applications, REST APIs, backend services, and real-time monitoring dashboards.',
  'I have worked on industrial remote control systems, energy monitoring dashboards, and web portal improvements for clients including ICF, SAIL Durgapur, and TTDC.',
  'My experience includes frontend and backend development, API integration, database management, software testing, Docker packaging, and Linux deployment.',
  'I enjoy building practical applications and solving real-world engineering problems through software.',
]

export const skills = [
  { group: 'Programming Languages', icon: 'Code2', items: ['JavaScript', 'TypeScript', 'Python', 'PHP', 'SQL', 'HTML5', 'CSS3'] },
  { group: 'Frontend', icon: 'Layout', items: ['React.js', 'Tailwind CSS', 'Shadcn/UI'] },
  { group: 'Backend', icon: 'Server', items: ['Bun.js', 'Hono', 'REST API Development'] },
  { group: 'Database', icon: 'Database', items: ['MySQL'] },
  { group: 'DevOps & Tools', icon: 'Container', items: ['Docker', 'Linux', 'Git', 'Postman'] },
  { group: 'Testing & Quality', icon: 'ShieldCheck', items: ['API Testing', 'Test Case Writing', 'Bug Reporting'] },
]

export const experience = {
  company: 'SPowerZ Solution Pvt. Ltd.',
  role: 'Software Engineer',
  duration: 'August 2025 – Present',
  location: 'Tamil Nadu, India',
  points: [
    'Built a Remote Control Dashboard to switch industrial devices ON/OFF using React, TypeScript, Bun.js, Hono, and a Python device controller.',
    'Developed energy monitoring dashboards using PHP, MySQL, and JavaScript for ICF and SAIL Durgapur, covering 300+ meters.',
    'Audited the TTDC (Tamil Nadu Tourism) portal and developed PHP/MySQL modules for identified improvements.',
    'Tested applications, wrote test cases, and documented bugs before releases.',
    'Packaged applications using Docker and deployed applications to Linux servers.',
    'Worked with firmware teams and on-site engineers to match meter data with dashboard reports.',
  ],
}

export const projects = [
  {
    id: 'remote', title: 'Industrial Remote Control Dashboard',
    tech: ['React', 'TypeScript', 'Bun.js', 'Hono', 'Python', 'MySQL', 'Docker'],
    points: [
      'Developed a web dashboard to monitor industrial device status and send remote ON/OFF commands.',
      'Developed Hono REST APIs to receive commands and pass them to the Python device controller.',
      'Implemented command processing, live status monitoring, and control-state management.',
      'Tested the complete workflow from dashboard to device and deployed using Docker.',
    ],
  },
  {
    id: 'energy', title: 'Industrial Energy Monitoring Dashboards (ICF & SAIL Durgapur)',
    tech: ['PHP', 'MySQL', 'JavaScript'],
    points: [
      'Developed dashboards displaying live and historical readings from 300+ energy meters.',
      'Created database-driven reports and monitoring modules for plant operators.',
      'Worked with on-site engineers to match meter data fields accurately with dashboard values.',
    ],
  },
  {
    id: 'ttdc', title: 'TTDC Portal Improvements',
    tech: ['PHP', 'MySQL'],
    points: [
      'Audited the existing Tamil Nadu Tourism portal.',
      'Identified usability and data workflow gaps.',
      'Developed PHP/MySQL modules to implement proposed improvements.',
    ],
  },
]

export const achievements = [
  { icon: 'Briefcase', big: '3', label: 'Clients served', text: 'Software delivered for ICF, SAIL Durgapur, and TTDC.' },
  { icon: 'Gauge', big: '300+', label: 'Energy meters', text: 'Energy monitoring dashboards covering 300+ meters.', featured: true },
  { icon: 'Power', big: '1', label: 'End-to-end system', text: 'Developed an end-to-end remote control dashboard.' },
  { icon: 'Rocket', big: 'Full cycle', label: 'Delivery', text: 'Development, testing, documentation, Docker packaging, and Linux deployment.' },
]

export const education = [
  
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    school: 'The New College',
    place: 'Royapettah, Chennai',
    year: '2020 – 2023',
  },
  {
    degree: 'Master of Computer Applications (MCA)',
    school: 'MEASI Institute of Information Technology',
    place: 'Royapettah, Chennai',
    year: '2023 – 2025',
  },
]
