import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import katex from 'katex';

// Renders $inline$ and $$block$$ maths in blog posts.
const maths = (displayMode) => (node, ctx) =>
  ctx.replaceNode(node, { type: 'html', value: katex.renderToString(node.value, { displayMode }) });

export default defineConfig({
  // The deploy workflow fills these in from the repo's Pages settings, so the
  // site keeps working if the repo is renamed or gets a custom domain.
  site: process.env.SITE || 'https://pratham9922.github.io',
  base: process.env.BASE_PATH || '/',
  devToolbar: { enabled: false },
  markdown: {
    processor: satteri({
      features: { math: true },
      mdastPlugins: [{ name: 'maths', math: maths(true), inlineMath: maths(false) }],
    }),
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: false },
  },
});
