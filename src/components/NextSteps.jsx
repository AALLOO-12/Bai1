
import reactLogo from '../assets/react.svg';
import viteLogo from '../assets/vite.svg';

const DOCS_LINKS = [
  {
    href: 'https://vite.dev/',
    label: 'Explore Vite',
    iconSrc: viteLogo,
    iconClass: 'logo',
  },
  {
    href: 'https://react.dev/',
    label: 'Learn more',
    iconSrc: reactLogo,
    iconClass: 'button-icon',
  },
];

const SOCIAL_LINKS = [
  {
    href: 'https://github.com/vitejs/vite',
    label: 'GitHub',
    iconId: '#github-icon',
  },
  {
    href: 'https://chat.vite.dev/',
    label: 'Discord',
    iconId: '#discord-icon',
  },
  {
    href: 'https://x.com/vite_js',
    label: 'X.com',
    iconId: '#x-icon',
  },
  {
    href: 'https://bsky.app/profile/vite.dev',
    label: 'Bluesky',
    iconId: '#bluesky-icon',
  },
];

function NextSteps() {
  return (
    <section id="next-steps">
      <div id="docs">
        <svg className="icon" role="presentation" aria-hidden="true">
          <use href="/icons.svg#documentation-icon"></use>
        </svg>
        <h2>Documentation</h2>
        <p>Your questions, answered</p>
        <ul>
          {DOCS_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                <img className={link.iconClass} src={link.iconSrc} alt="" />
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div id="social">
        <svg className="icon" role="presentation" aria-hidden="true">
          <use href="/icons.svg#social-icon"></use>
        </svg>
        <h2>Connect with us</h2>
        <p>Join the Vite community</p>
        <ul>
          {SOCIAL_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                <svg className="button-icon" role="presentation" aria-hidden="true">
                  <use href={`/icons.svg${link.iconId}`}></use>
                </svg>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default NextSteps;
