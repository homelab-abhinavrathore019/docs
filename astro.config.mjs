// @ts-check
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import starlightLinksValidator from 'starlight-links-validator';
import { themeCss } from './src/theme/tokens';

// Published on GitHub Pages as a project site: https://<owner>.github.io/docs/.
// Pages live at the content root, so a console path /docs/<page> is <site>/docs/<page>.
export default defineConfig({
  site: 'https://homelab-abhinavrathore019.github.io',
  base: '/docs',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    starlight({
      title: 'Home lab',
      favicon: '/logo.svg',
      description: 'Home lab documentation',
      customCss: ['./src/styles/theme.css'],
      components: {
        SiteTitle: './src/components/SiteTitle.astro',
      },
      head: [{ tag: 'style', content: themeCss() }],
      // Fails the build on a link to a page or heading that does not exist.
      plugins: [starlightLinksValidator({ errorOnRelativeLinks: false })],
      sidebar: [
        {
          label: 'Get started',
          items: [
            { label: 'The lab', slug: '' },
            { label: 'What you need', slug: 'setup/requirements' },
            { label: 'Install Portainer', slug: 'setup/portainer' },
            { label: 'Deploy order', slug: 'setup/order' },
            { label: 'First setup or restore', slug: 'setup/fresh-vs-restore' },
            { label: 'Ports and access', slug: 'setup/ports-and-access' },
          ],
        },
        {
          label: 'The console',
          items: [
            { label: 'What the console does', slug: 'console' },
            { label: 'First launch and sign-in', slug: 'console/first-launch-and-sign-in' },
            { label: 'Connect Portainer', slug: 'console/connect-portainer' },
            { label: 'Stacks and values', slug: 'console/stacks-and-values' },
            { label: 'Users, groups and personas', slug: 'console/users-groups-personas' },
            { label: 'Apps and homepages', slug: 'console/apps-and-homepages' },
            { label: 'Networks', slug: 'console/networks' },
            { label: 'Credentials', slug: 'console/credentials' },
            { label: 'Alerts', slug: 'console/alerts' },
            { label: 'Backups', slug: 'console/backups' },
            { label: 'Tailscale', slug: 'console/tailscale' },
            { label: 'Activity and logs', slug: 'console/activity' },
            { label: 'When the console is down', slug: 'console/when-the-console-is-down' },
          ],
        },
        {
          label: 'Stacks',
          items: [
            'console',
            'databases',
            'auth',
            'networking',
            'monitoring',
            'media',
            'downloaders',
            'media-sync',
            'automation',
          ].map((stack) => ({
            label: stack,
            collapsed: true,
            autogenerate: { directory: `stacks/${stack}` },
          })),
        },
      ],
    }),
  ],
});
