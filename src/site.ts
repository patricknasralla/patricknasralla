export const site = {
  title: 'patricknasralla.com',
  description: 'Personal website of Dr. Patrick Nasralla.',
  url: 'https://patricknasralla.com',
  author: {
    name: 'Patrick Nasralla',
    email: 'patricknasralla@tr33llion.com',
  },
  social: {
    twitterHandle: '@GomiNoSensei',
    bluesky: 'https://bsky.app/profile/patricknasralla.com',
    linkedin: 'https://www.linkedin.com/in/patricknasralla/',
    github: 'https://github.com/patricknasralla',
  },
};

/** Accent colour (CSS custom property) for each article type. */
export const typeColor = (type: string) =>
  ({
    essay: 'var(--bright-purple)',
    tutorial: 'var(--bright-yellow)',
    project: 'var(--bright-cyan)',
    other: 'var(--bright-green)',
  })[type] ?? 'var(--bright-blue)';
