import type { PagePort } from './pagePorts';

/**
 * The one list of port numbers a page may write, each with the reason it is
 * not a lab key. An entry with a `page` allows that port in that page only;
 * one without allows it on every page. Every entry must still match
 * something: once a page stops writing it, remove it here.
 */
export type AllowedPort = { page?: string; port: string; reason: string };

export const ALLOWED_PORTS: AllowedPort[] = [
  {
    port: '9000',
    reason:
      "Portainer's own port inside its image, fixed by the image; the lab publishes it on PORTAINER_HOST_PORT.",
  },
  {
    page: 'setup/ports-and-access.md',
    port: '4321',
    reason:
      "The console image's own listening port (Astro's default), shown as the 'usual port' the port scheme starts from.",
  },
];

export type FoundPort = PagePort & { page: string };

export const allows = (entry: AllowedPort, found: FoundPort) =>
  entry.port === found.port && (entry.page === undefined || entry.page === found.page);

/** `found` less every port the list allows. */
export const unexplained = (found: FoundPort[]) =>
  found.filter((port) => !ALLOWED_PORTS.some((entry) => allows(entry, port)));

export const describeAllowed = (entry: AllowedPort) => `${entry.page ?? 'every page'} ${entry.port}`;
