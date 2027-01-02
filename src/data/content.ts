// All your text lives here. Edit this file to update the site.

export const skills = [
  { group: 'Languages', items: ['JavaScript', 'PHP', 'SQL', 'HTML5', 'CSS3', 'TypeScript (basic)', 'Python (basic)'] },
  { group: 'Frontend', items: ['React.js', 'Tailwind CSS', 'Shadcn/UI'] },
  { group: 'Backend', items: ['Bun.js', 'Hono', 'REST APIs'] },
  { group: 'Database', items: ['MySQL', 'Prisma ORM (basic)'] },
  { group: 'DevOps & Tools', items: ['Docker', 'Arcane', 'Linux', 'Git', 'GitHub', 'GitHub Actions', 'Bruno'] },
  { group: 'Testing', items: ['API Testing', 'Test Case Writing', 'Bug Reporting'] },
  { group: 'Learning', items: ['Grafana Loki', 'Grafana Alloy'] },
  { group: 'IoT (basic)', items: ['ESP32', 'Raspberry Pi', 'Arduino IDE', 'OTA Updates', 'LoRa / LoRaWAN'] },
]

export const projects = [
  {
    title: 'Remote Control System Dashboard',
    overview: 'A web dashboard to monitor device status and switch industrial devices ON/OFF remotely.',
    features: ['Live device status monitoring', 'Remote ON/OFF control', 'Command processing and control-state management'],
    contribution: 'Built end to end: backend APIs, Python device controller and web interface. Tested and deployed with Docker.',
    tech: ['React.js', 'TypeScript', 'Bun.js', 'Hono', 'Python', 'MySQL', 'Docker'],
    images: [
      { name: 'dashboard', alt: 'Relay control dashboard with device status' },
      { name: 'login', alt: 'Smart Remote Control System login page' },
    ],
  },
  {
    title: 'Log Monitoring with Grafana Loki',
    overview: 'A learning project to collect, search and view container logs.',
    features: ['Log queries by container', 'Log volume over time', 'Request logs with status and duration'],
    contribution: 'Learning how Grafana Alloy collects logs and how Grafana Loki stores and searches them.',
    tech: ['Grafana', 'Grafana Loki', 'Grafana Alloy', 'Docker'],
    images: [
      { name: 'query', alt: 'Loki query with a log volume graph' },
      { name: 'logs', alt: 'Container log lines in Grafana' },
    ],
  },
  {
    title: 'Container Management with Arcane',
    overview: 'Tracking applications running in Docker containers using Arcane, an open-source management tool.',
    features: ['Container state at a glance', 'CPU and memory usage', 'Image update status'],
    contribution: 'I use Arcane to track my containerized applications as part of my Docker and DevOps learning.',
    tech: ['Docker', 'Arcane', 'Linux'],
    images: [{ name: 'containers', alt: 'Arcane list of running containers' }],
  },
]

export const experience = [
  'Developed a Remote Control Dashboard to switch industrial devices ON/OFF over the web.',
  'Developed real-time energy monitoring dashboards for ICF and SAIL Durgapur, with readings and reports from 300+ meters.',
  'Implemented OTA updates that deliver new ESP32 firmware from the server to Odour Sense devices.',
  'Audited the TTDC (Tamil Nadu Tourism) portal and developed PHP/MySQL modules for the identified improvements.',
  'Performed application and API testing, wrote test cases and documented bugs before each release.',
  'Containerized applications with Docker and deployed them to Linux servers.',
  'Collaborated with firmware teams and on-site engineers to validate meter data.',
]

export const education = [
  { degree: 'Master of Computer Applications (MCA)', place: 'MEASI Institute of Information Technology, Chennai', years: '2023 – 2025' },
  { degree: 'Bachelor of Computer Applications (BCA)', place: 'The New College, Chennai', years: '2020 – 2023' },
]

export const links = {
  email: 'jasyjr7@gmail.com',
  linkedin: 'https://linkedin.com/in/jasir-a-7ab0a12b7',
  github: 'https://github.com/jasirjr',
}