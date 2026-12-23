import { type JSX } from 'react';
import { useTranslation } from 'react-i18next';
import { socials } from './socials.tsx';

export interface TerminalData {
  id: string;
  title: string;
  type: string;
  content?: JSX.Element | string;
  children?: TerminalData[];
}

// Introduction Component
const IntroContent = () => {
  const { t } = useTranslation('pages');

  return (
    <div className="py-1 space-y-3">
      <div className="text-green-400 font-bold">👋 Hi, I'm {t('hero.name')}</div>
      <div className="leading-relaxed">
        Thanks for diving deep into this website! I'm a highly motivated software engineer with{' '}
        <span className="text-yellow-400 font-semibold">10 years of experience</span>, passionate about building real, impactful software
        solutions.
      </div>
      <div className="leading-relaxed">
        I've led and delivered projects for product teams of different sizes, specializing in designing robust software architectures and
        driving development from end to end.
      </div>
      <div className="leading-relaxed">
        Alongside my main role, I continuously explore new technologies and tools. I actively contribute to open-source initiatives and
        engage with developer communities to stay at the forefront of the tech ecosystem.
      </div>
      <div className="leading-relaxed">
        I bring deep knowledge of modern engineering practices and methodologies, including{' '}
        <span className="text-purple-400">BDD, DDD, and TDD</span>. Known for being positive, patient, and autonomous, I thrive in
        collaborative environments, enjoy sharing knowledge with my team, and am always eager to grow and learn in this fast-evolving field.
      </div>
    </div>
  );
};

// Interests Component
const InterestsContent = () => (
  <div className="py-1 space-y-2">
    <div className="text-green-400 font-bold mb-3">🎯 Personal Interests</div>
    <div className="grid grid-cols-2 gap-2 text-sm">
      <div>🌲 Nature</div>
      <div>💪 Bodybuilding</div>
      <div>🏃‍♂️ Running</div>
      <div>🎮 Video Gaming</div>
      <div>🎬 Films</div>
      <div>🐕 Dogs</div>
      <div>🏕️ Camping</div>
      <div>🎵 Music</div>
      <div>💻 Software Engineering</div>
      <div>🏀 Basketball</div>
    </div>
  </div>
);

// Contact Component
const ContactContent = () => (
  <div className="py-1">
    <div className="text-green-400 font-bold mb-3">📞 Get In Touch</div>
    <ul className="space-y-2">
      {socials
        .filter(app => app.supported)
        .filter(app => app.category === 'social')
        .map(app => (
          <li key={app.id} className="flex items-center">
            <span className="text-yellow-400 mr-2">▶</span>
            <span className="text-gray-300">{app.title}:</span>{' '}
            <a className="text-blue-300 hover:text-blue-200 underline ml-2" href={app.link} target="_blank" rel="noreferrer">
              {app.sidebarLabel}
            </a>
          </li>
        ))}
    </ul>
  </div>
);

// Dream Code Component
const DreamCode = () => (
  <div className="py-1 font-mono">
    <div className="text-gray-400">// The ultimate developer dream</div>
    <div className="mt-2">
      <span className="text-yellow-400">while</span>(<span className="text-blue-400">sleeping</span>){' '}
      <span className="text-white">{'{'}</span>
    </div>
    <div className="ml-4">
      <span className="text-blue-400">money</span>
      <span className="text-yellow-400">++</span>;
    </div>
    <div>
      <span className="text-white">{'}'}</span>
    </div>
  </div>
);

const terminal: TerminalData[] = [
  {
    id: 'about',
    title: 'about',
    type: 'folder',
    children: [
      {
        id: 'about-me',
        title: 'intro.txt',
        type: 'file',
        content: <IntroContent />,
      },
      {
        id: 'about-interests',
        title: 'interests.txt',
        type: 'file',
        content: <InterestsContent />,
      },
      {
        id: 'about-contact',
        title: 'contact.txt',
        type: 'file',
        content: <ContactContent />,
      },
    ],
  },
  {
    id: 'my-dream',
    title: 'my-dream.cpp',
    type: 'file',
    content: <DreamCode />,
  },
];

export default terminal;
