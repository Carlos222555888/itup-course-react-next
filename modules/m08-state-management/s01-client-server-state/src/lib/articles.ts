// # the article data and its type
// The data a Server Component renders: plain, serializable objects
export interface Article {
  id: number;
  title: string;
  author: string;
  readTime: string;
  excerpt: string;
  content: string;
}
export const articles: Article[] = [
  {
    id: 1,
    title: "Understanding React Hooks",
    author: "Jane Doe",
    readTime: "5 min read",
    excerpt: "A deep dive into React hooks and their practical applications.",
    content:
      "Hooks let function components keep state and run side effects. useState " +
      "stores a value between renders, useEffect syncs a component with " +
      "something outside React, and custom hooks package that logic for reuse.",
  },
  {
    id: 2,
    title: "Server Components in Practice",
    author: "Sam Lee",
    readTime: "7 min read",
    excerpt:
      "What runs on the server, what runs in the browser, and why it matters.",
    content:
      "Server Components render only on the server and send no JavaScript. " +
      "They can read data directly. Client Components render on the server " +
      "too, then hydrate in the browser so they can respond to the user.",
  },
  {
    id: 3,
    title: "Avoiding Hydration Mismatches",
    author: "Ana Costa",
    readTime: "4 min read",
    excerpt: "Why the first browser render must match the server HTML.",
    content:
      "React expects the first render in the browser to produce the same HTML " +
      "the server sent. Anything only the browser knows, such as localStorage, " +
      "has to wait until after hydration.",
  },
  {
    id: 4,
    title: "Where Should This State Live?",
    author: "Raj Patel",
    readTime: "6 min read",
    excerpt: "UI state, client state and server state, with examples of each.",
    content:
      "Keep UI state next to the component that uses it, persist client state " +
      "the user expects to keep, and treat server state as a copy that can go " +
      "stale.",
  },
];
