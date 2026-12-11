import { getCollection, getEntry } from 'astro:content';

// Samples and drafts show while previewing, and are left out of the live site.
const preview = import.meta.env.DEV;

const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) => a.data.order - b.data.order;

export const getProjects = async () => (await getCollection('projects')).sort(byOrder);
export const getExperience = async () => (await getCollection('experience')).sort(byOrder);
export const getCheckboxes = async () =>
  (await getCollection('checkboxes', (e) => preview || !e.data.sample)).sort(byOrder);
export const getMovies = async () => (await getCollection('movies', (e) => preview || !e.data.sample)).sort(byOrder);
export const getBooks = async () => (await getCollection('books', (e) => preview || !e.data.sample)).sort(byOrder);
export const getPosts = async () =>
  (await getCollection('blog', (e) => preview || !e.data.draft)).sort((a, b) => +b.data.date - +a.data.date);

export const getHome = async () => (await getEntry('home', 'home'))!;

export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => base + path;

/** Menu items, leaving out any section with nothing to show yet. */
export async function getNav() {
  const [posts, movies, books] = await Promise.all([getPosts(), getMovies(), getBooks()]);
  return [
    { id: 'blog', label: 'Blog', show: posts.length > 0 },
    { id: 'projects', label: 'Projects', show: true },
    { id: 'experience', label: 'Experience', show: true },
    { id: 'checkboxes', label: 'Checkboxes', show: true },
    { id: 'movies', label: 'Movies', show: movies.length > 0 },
    { id: 'books', label: 'Books', show: books.length > 0 },
  ].filter((item) => item.show);
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
