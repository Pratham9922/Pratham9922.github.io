import { getCollection, getEntry } from 'astro:content';

const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) => a.data.order - b.data.order;

export const getProjects = async () => (await getCollection('projects')).sort(byOrder);
export const getExperience = async () => (await getCollection('experience')).sort(byOrder);
export const getWishlist = async () => (await getCollection('wishlist')).sort(byOrder);
export const getMovies = async () => (await getCollection('movies')).sort(byOrder);
export const getBooks = async () => (await getCollection('books')).sort(byOrder);

// Drafts show while previewing, and are left out of the live site.
export const getPosts = async () =>
  (await getCollection('blog', (e) => import.meta.env.DEV || !e.data.draft)).sort((a, b) => +b.data.date - +a.data.date);

export const getHome = async () => (await getEntry('home', 'home'))!;
export const getAbout = async () => (await getEntry('about', 'about'))!;

export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => base + path;

export const nav = [
  { id: 'about', label: 'About me' },
  { id: 'blog', label: 'Blogs' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'movies', label: 'Movies' },
  { id: 'books', label: 'Books' },
  { id: 'wishlist', label: 'Wishlist' },
];

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
