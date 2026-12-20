import resume from './assets/resume.pdf';
import osprey from './assets/paintings/osprey.webp';
import rosebushes from './assets/paintings/rosebushes.webp';
import sunflowers from './assets/paintings/sunflowers.webp';
import poppies from './assets/paintings/poppies.webp';
import orchard from './assets/paintings/orchard.webp';
import volleyball from './assets/icons/volleyball-fill.svg?raw';
import cookie from './assets/icons/cookie-fill.svg?raw';
import book from './assets/icons/book-open-fill.svg?raw';
import pen from './assets/icons/pen-nib-fill.svg?raw';
import camera from './assets/icons/camera-fill.svg?raw';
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
// `employer` shows where it was made in place of the one-word description. A `scene` is an old picture of
// what the project is about: `marks` are stitched over it as lines of [x, y] shares of the card.
export const projects = [
  {
    id: 'falcon', name: 'Falcon', line: 'It spots the nests, so crews know when to climb.',
    story: 'Falcon is a vision model that finds birds and nests on cell towers and identifies the species. A dashboard shows the maintenance team which towers need a visit, and how sure it is of every sighting. Crews spend less time checking by hand, and they arrive knowing who’s living up there.', fact: '95% reliability',
    employer: { name: 'Verizon', lines: ['AI Tech Fellow, leading a team of 8.', 'It’s internal, so there’s no public view.'] },
    scene: {
      picture: osprey, plate: true, alt: 'Audubon’s osprey carrying a fish, framed in cross-stitch', credit: 'Audubon’s osprey, with an example score',
      marks: [[[.47, .07], [.9, .07], [.9, .9], [.47, .9], [.47, .07]]], label: ['Osprey', '97% sure'], spot: { left: '33%', top: '13%' },
    },
    cloth: '#6b1232', ink: '#f7dbe2', thread: '#a44a61', pink: '#f2a7bb',
  },
  {
    id: 'caseflow', name: 'CaseFlow', line: 'AI reads the paperwork. A person makes the call.',
    story: 'Behind every food assistance application is someone waiting, and a caseworker deep in paperwork. CaseFlow reads the pay stubs, checks them against wage records, and shows the rule behind every number, so the caseworker can decide with confidence. It’s a working demo modeled on Virginia’s SNAP program.', fact: 'Every decision cited', word: 'accountable',
    code: repo('caseflow'), painting: rosebushes, at: '30% 100%', cloth: '#d58198', ink: '#3f0a1e', thread: '#b85d78', pink: '#8c1746',
  },
  {
    id: 'booknook', name: 'BookNook', line: 'A reading companion that helps books stay with you.',
    story: 'BookNook helps you remember and understand the books you read. Keep them all in one place, then talk them through with an AI companion that asks thoughtful questions, the way a good book club would. When you’re ready, it suggests what to read next.', fact: '10,000+ books to explore', word: 'cosy',
    live: 'https://book-tracker-ivory.vercel.app/', code: repo('BookNook'), painting: sunflowers, at: '50% 22%', cloth: '#4b4c2c', ink: '#f5edda', thread: '#777a45', pink: '#e79db1',
  },
  {
    id: 'wildfire', name: 'Wildfire', line: 'Who needs to be warned first?',
    story: 'When a wildfire starts, emergency managers have to answer that with very little to go on. This app looks at a fire’s first five hours and estimates how likely it is to threaten an evacuation zone over the next three days.', fact: '12 to 72 hours ahead', word: 'urgent',
    live: 'https://wildfire-evac-app.streamlit.app/', code: repo('wildfire-evac-app'), painting: poppies, at: '50% 92%', cloth: '#a44a61', ink: '#fff0ea', thread: '#c9788b', pink: '#ffc9d6',
  },
  {
    id: 'steve', name: 'Steve', line: 'Feed him a syllabus. He’ll plan your semester.',
    story: 'Steve is a robot with a big appetite. Give him your syllabus, and he finds the assignments, exams and deadlines. Then he turns them into a calendar that syncs with Google or Outlook.', fact: '~90%+ extraction accuracy', word: 'helpful',
    live: 'https://study-buddy-steve.vercel.app/', code: repo('StudyBuddySteve'), painting: orchard, at: '50% 62%', cloth: '#c3b588', ink: '#2b2815', thread: '#9a8d5c', pink: '#a3305a',
  },
];

export const jobs = [
  { org: 'Oscar', number: '37%', what: 'more people at the student scholarship expo, on a platform for 25,000+ undergraduates', also: 'Led the redesign of how the research platform is organized.', role: 'Website Specialist', when: 'Nov 2025 to now' },
  { org: 'Verizon', number: '95%', what: 'system reliability, leading a team of 8 through Project Falcon', also: 'Cut latency 40% on a pipeline of 2,000+ images.', role: 'AI Tech Fellow', when: 'May to Dec 2025' },
  { org: 'Ultatel', number: '30%', what: 'fewer errors when new versions went live, thanks to better testing and code reviews', also: 'Built 5+ new features, and engagement rose 17%.', role: 'Software Engineering Intern', when: 'May to Aug 2024' },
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
  { name: 'Design', icon: pen }, { name: 'Photography', icon: camera }, { name: 'Volunteering', icon: heart },
];
