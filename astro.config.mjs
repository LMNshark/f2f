import { defineConfig } from 'astro/config';

// The publishing workflow sets these to wherever GitHub Pages serves the site.
const site = process.env.SITE_URL || 'https://frictiontoflow.com';
const base = process.env.BASE_PATH || '/';
const to = (path) => base.replace(/\/$/, '') + path;

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  // Keeps links to the old WordPress pages working after the domain moves.
  redirects: {
    '/contact/': to('/#contact'),
    '/portfolio/': to('/work/'),
    '/portfolio-2/': to('/work/'),
    '/portfolio/launching-qualified-health-plans/': to('/work/launching-qualified-health-plans/'),
    '/portfolio/demystifying-the-caregiver-enrollment-experience/': to('/work/caregiver-enrollment-experience/'),
    '/portfolio/addressing-physician-burnout/': to('/work/addressing-physician-burnout/'),
    '/portfolio/scaling-mental-health-services/': to('/work/scaling-mental-health-services/'),
    '/portfolio/camr-2/': to('/work/medicare-research/'),
    '/portfolio/medicare-recommendation-tool/': to('/work/medicare-recommendation-tool/'),
  },
});
