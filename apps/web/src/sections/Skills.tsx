const groups = [
  {
    title: 'AI & automation',
    text: 'I use GPT, Claude and Gemini with Cursor, OpenCode and OpenRouter. I review and test AI-assisted changes and build n8n workflows for recurring tasks.',
  },
  {
    title: 'Application development',
    text: 'React, TypeScript, Node.js, PHP, PostgreSQL and MySQL, plus React Native and Flutter for mobile apps.',
  },
  {
    title: 'Server management',
    text: 'I manage Linux servers, deploy with Docker, configure nginx and automate releases with GitHub Actions.',
  },
];

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <h2 id="skills-title">Technical expertise</h2>
      {groups.map((group) => (
        <div className="line" key={group.title}>
          <h3>{group.title}</h3>
          <p>{group.text}</p>
        </div>
      ))}
    </section>
  );
}
