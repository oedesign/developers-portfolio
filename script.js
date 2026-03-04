const body = document.body;
const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('.main-nav');
const themeToggle = document.querySelector('.theme-toggle');
const yearEl = document.getElementById('year');

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

if (hamburger && nav) {
  hamburger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

const THEME_KEY = 'oe-theme';
if (localStorage.getItem(THEME_KEY) === 'dark') {
  body.classList.add('dark');
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark');
    const mode = body.classList.contains('dark') ? 'dark' : 'light';
    localStorage.setItem(THEME_KEY, mode);
  });
}

const defaultPosts = [
  { title: 'Week 1 Reflection: Building My Portfolio Foundation', topic: 'Web Development', summary: 'I planned the structure for a clean, responsive portfolio and prioritized semantic HTML and accessibility.' },
  { title: 'Media Writing Practice: Press Release Breakdown', topic: 'Communication', summary: 'This post explains how to structure a press release with clear messaging and a strong opening paragraph.' },
  { title: 'Design Decision Notes: Why Minimal UI Works', topic: 'Design', summary: 'A practical look at spacing, contrast, and typography choices that improve portfolio readability.' }
];

const blogList = document.getElementById('blog-list');
const blogSearch = document.getElementById('blog-search');
const blogForm = document.getElementById('blog-form');
const emptyState = document.getElementById('empty-state');
const BLOG_KEY = 'oe-blog-posts';

function getBlogPosts() {
  const stored = localStorage.getItem(BLOG_KEY);
  if (!stored) return defaultPosts;
  try {
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) && parsed.length ? parsed : defaultPosts;
  } catch {
    return defaultPosts;
  }
}

function saveBlogPosts(posts) {
  localStorage.setItem(BLOG_KEY, JSON.stringify(posts));
}

function renderPosts(posts) {
  if (!blogList) return;
  blogList.innerHTML = '';

  if (!posts.length) {
    emptyState?.classList.remove('hidden');
    return;
  }

  emptyState?.classList.add('hidden');
  posts.forEach((post) => {
    const item = document.createElement('article');
    item.className = 'card';
    item.innerHTML = `
      <p class="eyebrow">${post.topic}</p>
      <h3>${post.title}</h3>
      <p>${post.summary}</p>
    `;
    blogList.appendChild(item);
  });
}

if (blogList) {
  const posts = getBlogPosts();
  renderPosts(posts);

  blogSearch?.addEventListener('input', (event) => {
    const query = event.target.value.toLowerCase().trim();
    const filtered = posts.filter((post) =>
      `${post.title} ${post.topic} ${post.summary}`.toLowerCase().includes(query)
    );
    renderPosts(filtered);
  });

  blogForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(blogForm);
    const newPost = {
      title: formData.get('title')?.toString().trim(),
      topic: formData.get('topic')?.toString().trim(),
      summary: formData.get('summary')?.toString().trim()
    };

    if (!newPost.title || !newPost.topic || !newPost.summary) return;

    posts.unshift(newPost);
    saveBlogPosts(posts);
    renderPosts(posts);
    blogForm.reset();
  });
}
