import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://frictiontoflow.com',
  trailingSlash: 'always',
  // Keeps links to the old WordPress pages working after the domain moves.
  redirects: {
    '/contact/': '/#contact',
    '/portfolio/': '/work/',
    '/portfolio-2/': '/work/',
    '/portfolio/launching-qualified-health-plans/': '/work/launching-qualified-health-plans/',
    '/portfolio/demystifying-the-caregiver-enrollment-experience/': '/work/caregiver-enrollment-experience/',
    '/portfolio/addressing-physician-burnout/': '/work/addressing-physician-burnout/',
    '/portfolio/scaling-mental-health-services/': '/work/scaling-mental-health-services/',
    '/portfolio/camr-2/': '/work/medicare-research/',
    '/portfolio/medicare-recommendation-tool/': '/work/medicare-recommendation-tool/',
  },
});
