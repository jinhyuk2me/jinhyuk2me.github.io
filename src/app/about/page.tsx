export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-8">About</h1>
      <div className="prose dark:prose-invert max-w-none">
        <p>
          I&apos;m a robotics software engineer interested in robot data tooling
          and physical AI infrastructure.
        </p>

        <h2>What I Do</h2>
        <ul>
          <li>Building robotics developer tools</li>
          <li>Open-source projects</li>
          <li>Dataset visualization tools</li>
        </ul>

        <h2>Interests</h2>
        <ul>
          <li>Physical AI</li>
          <li>Robotics tooling</li>
          <li>Open-source software</li>
        </ul>

        <h2>Links</h2>
        <ul>
          <li>
            <a href="https://github.com/jinhyuk2me" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a href="https://linkedin.com/in/jinhyuk2me" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
