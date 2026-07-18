/**
 * Writing / learning notes. Each entry can be a link to an external post
 * (Medium, Dev.to, personal blog) via `externalUrl`, or left as `null` to
 * render as a full article at /blog/:slug using the `content` paragraphs.
 * Replace the placeholder `content` below with your own writing.
 */

export const blogPosts = [
  {
    id: 'building-enterprise-react-apps',
    slug: 'building-enterprise-applications-with-react',
    title: 'Building Enterprise Applications with React',
    date: '2026-05-10',
    readTime: '6 min read',
    summary:
      'Notes on structuring large-scale React applications for enterprise teams — component architecture, state management, and maintainability patterns.',
    tags: ['React', 'Architecture'],
    externalUrl: null,
    content: [
      'Enterprise React applications tend to grow in scope faster than the folder structure that started them. The patterns that keep a small app manageable — a handful of components and a bit of local state — stop scaling once multiple teams touch the same codebase.',
      'A component-driven architecture with a clear separation between presentational components and data-driven containers keeps individual pieces testable and reusable. Centralizing configuration (theming, navigation, feature flags) in dedicated config files means new features rarely require touching component logic.',
      'For state management, Redux Toolkit strikes a good balance for enterprise apps: predictable state updates, good DevTools support, and a slice-based structure that mirrors how large teams divide ownership of different app domains.',
      'Finally, investing early in reusable UI primitives (buttons, cards, modals) driven by a shared design system pays off as the application grows — new screens compose from existing pieces instead of reinventing them.',
    ],
  },
  {
    id: 'rest-apis-enterprise-systems',
    slug: 'integrating-rest-apis-in-enterprise-systems',
    title: 'Integrating REST APIs in Enterprise Systems',
    date: '2026-04-02',
    readTime: '5 min read',
    summary:
      'Practical lessons on integrating multiple REST APIs into internal enterprise tools, including error handling and data normalization strategies.',
    tags: ['REST APIs', 'Backend'],
    externalUrl: null,
    content: [
      'Internal enterprise tools frequently need to talk to several REST APIs at once — legacy systems, third-party services, and internal microservices, each with its own conventions.',
      'Normalizing responses into a consistent internal shape as early as possible in the request pipeline keeps the rest of the application decoupled from any one API\'s quirks. A thin service layer per API, rather than scattering fetch calls across components, makes this normalization easy to enforce.',
      'Consistent error handling matters just as much as the happy path — enterprise users need clear feedback when an upstream system is slow or unavailable, not a silently failing button.',
    ],
  },
  {
    id: 'power-apps-best-practices',
    slug: 'power-apps-best-practices',
    title: 'Power Apps Best Practices',
    date: '2026-02-18',
    readTime: '7 min read',
    summary:
      'A collection of best practices for building maintainable, performant canvas apps on Microsoft Power Platform.',
    tags: ['Power Platform', 'Low-Code'],
    externalUrl: null,
    content: [
      'Power Apps canvas apps can get slow and hard to maintain quickly if formulas and data sources aren\'t organized deliberately from the start.',
      'Naming controls and variables consistently, and keeping business logic in named formulas rather than scattered across control properties, makes an app far easier for a team to maintain over time.',
      'Delegation limits are one of the most common sources of bugs in larger apps — understanding which functions delegate to the data source versus which pull data locally is essential before an app scales past a few hundred records.',
      'Configuration-driven approval chains and business rules (rather than hardcoded logic) let non-developers adjust workflows without needing a new deployment.',
    ],
  },
  {
    id: 'javascript-interview-notes',
    slug: 'javascript-interview-notes',
    title: 'JavaScript Interview Notes',
    date: '2026-01-14',
    readTime: '8 min read',
    summary:
      'A running set of notes on core JavaScript concepts frequently covered in technical interviews — closures, event loop, and async patterns.',
    tags: ['JavaScript', 'Interview Prep'],
    externalUrl: null,
    content: [
      'Closures, the event loop, and async patterns come up in almost every JavaScript interview, and understanding them deeply (not just being able to recite a definition) makes a real difference.',
      'A closure is simply a function that remembers the scope it was created in, even after that outer scope has finished executing — this is what makes patterns like private state and memoization possible in plain JavaScript.',
      'The event loop explains why `setTimeout(fn, 0)` still runs after synchronous code finishes: the callback queue is only processed once the call stack is empty, and microtasks (like resolved Promises) run before macrotasks.',
      'For async patterns, moving from callbacks to Promises to async/await is really about readability — under the hood, async/await is syntactic sugar over Promises, not a different concurrency model.',
    ],
  },
];

export const getBlogPostBySlug = (slug) => blogPosts.find((post) => post.slug === slug);

export default blogPosts;
