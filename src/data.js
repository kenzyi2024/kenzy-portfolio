import resume from './assets/resume.pdf';
import meadow from './assets/paintings/meadow.webp';
import rosebushes from './assets/paintings/rosebushes.webp';
import sunflowers from './assets/paintings/sunflowers.webp';
import poppies from './assets/paintings/poppies.webp';
import orchard from './assets/paintings/orchard.webp';
import volleyball from './assets/icons/volleyball-fill.svg?raw';
import cookie from './assets/icons/cookie-fill.svg?raw';
import book from './assets/icons/book-open-fill.svg?raw';
import pen from './assets/icons/pen-nib-fill.svg?raw';
import heart from './assets/icons/hand-heart-fill.svg?raw';

export const me = {
  email: 'kenzyi2024@gmail.com',
  github: 'https://github.com/kenzyi2024',
  linkedin: 'https://www.linkedin.com/in/kenzyibrahim',
  resume,
};

const repo = name => `https://github.com/kenzyi2024/${name}`;

// `line` is the hook and `story` says what it is and who it's for.
// `painting` shows beside each project; `at` is the part of it in view. A project with
// `employer` shows where it was made in place of the one-word description.
export const projects = [
  {
    id: 'falcon', name: 'Falcon', line: 'It finds the nests, so no one has to climb.',
    story: 'Birds love to build their nests on cell towers, and some of them are protected species. Falcon is a vision model that spots birds and nests on a tower and identifies the species, so the team can follow the wildlife protections in that area. It also keeps maintenance crews from risking their safety just to go up and check.', fact: '95% reliability',
    employer: { name: 'Verizon', lines: ['AI Tech Fellow, leading a team of 8.', 'It’s internal, so there’s no public view.'] },
    painting: meadow, at: '50% 88%', cloth: '#6b1232', ink: '#f7dbe2', thread: '#a44a61',
  },
  {
    id: 'caseflow', name: 'CaseFlow', line: 'AI reads the paperwork. A person makes the call.',
    story: 'Behind every food assistance application is someone waiting, and a caseworker deep in paperwork. CaseFlow reads the pay stubs, checks them against wage records, and shows the rule behind every number, so the caseworker can decide with confidence. It’s a working demo modeled on Virginia’s SNAP program.', fact: 'Every decision cited', word: 'accountable',
    code: repo('caseflow'), painting: rosebushes, at: '30% 100%', cloth: '#d58198', ink: '#3f0a1e', thread: '#b85d78',
  },
  {
    id: 'booknook', name: 'BookNook', line: 'A reading companion that helps books stay with you.',
    story: 'BookNook keeps track of what you read, then helps you go deeper. Talk a book through with an AI companion, or let it lead a Socratic seminar, with questions that take you past the surface. It recommends your next read from your own library and turns your year into reading stats. On your phone, reminders and widgets bring back saved quotes and books you’ve finished.', fact: '~60% fewer API calls', word: 'cosy',
    live: 'https://book-tracker-ivory.vercel.app/', code: repo('BookNook'), painting: sunflowers, at: '50% 22%', cloth: '#4b4c2c', ink: '#f5edda', thread: '#777a45',
  },
  {
    id: 'wildfire', name: 'Wildfire', line: 'Who needs to be warned first?',
    story: 'When a wildfire starts, emergency managers have to answer that with very little to go on. This app looks at a fire’s first five hours and estimates how likely it is to threaten an evacuation zone over the next three days. I built it for the WiDS Global Datathon 2026.', fact: '12 to 72 hours ahead', word: 'urgent',
    live: 'https://wildfire-evac-app.streamlit.app/', code: repo('wildfire-evac-app'), painting: poppies, at: '50% 92%', cloth: '#a44a61', ink: '#fff0ea', thread: '#c9788b',
  },
  {
    id: 'steve', name: 'Steve', line: 'Feed him a syllabus. He’ll plan your semester.',
    story: 'Steve is an 8-bit robot with a big appetite. Give him a PDF, a Word file or a photo of your syllabus, and he finds the assignments, exams and deadlines. Then he turns them into a calendar that syncs with Google or Outlook.', fact: '~90%+ extraction accuracy', word: 'helpful',
    live: 'https://study-buddy-steve.vercel.app/', code: repo('StudyBuddySteve'), painting: orchard, at: '50% 62%', cloth: '#c3b588', ink: '#2b2815', thread: '#9a8d5c',
  },
];

export const jobs = [
  { org: 'Oscar', number: '37%', what: 'more people at the student scholarship expo, on a platform for 25,000+ undergraduates', also: 'Led the redesign of how the research platform is organized.', role: 'Website Specialist', when: 'Nov 2025 to now' },
  { org: 'Verizon', number: '95%', what: 'system reliability, leading a team of 8 through Project Falcon', also: 'Cut latency 40% on a pipeline of 2,000+ images.', role: 'AI Tech Fellow', when: 'May to Dec 2025' },
  { org: 'Ultatel', number: '25%', what: 'higher retention after 5+ new features and a redesigned UI', also: 'Engagement rose 17% too.', role: 'Software Engineering Intern', when: 'May to Aug 2024' },
];

export const study = [
  { name: 'B.S. Computer Science', where: 'George Mason University. GPA 3.7, Dean’s List', when: 'May 2028' },
  { name: 'Machine Learning Foundations', where: 'Cornell University', when: 'Aug 2025' },
  { name: 'Web Development', where: 'CodePath.org', when: 'Apr 2025' },
];

export const skills = [
  { group: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C / C++', 'HTML / CSS'] },
  { group: 'Frameworks', items: ['React', 'Node.js', 'Tailwind CSS', 'Scikit-learn', 'Pandas'] },
  { group: 'Tools', items: ['YOLOv8', 'Git & GitHub', 'MongoDB', 'REST APIs', 'Figma'] },
];

export const loves = [
  { name: 'Volleyball', icon: volleyball }, { name: 'Baking', icon: cookie }, { name: 'Reading', icon: book },
  { name: 'Design', icon: pen }, { name: 'Volunteering', icon: heart },
];
