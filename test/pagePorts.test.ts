import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ALLOWED_PORTS, type FoundPort, allows, describeAllowed, unexplained } from './allowedPorts';
import { findPagePorts } from './pagePorts';

const PAGES = join(import.meta.dirname, '..', 'src', 'content', 'docs');

function pages(folder = PAGES): string[] {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const path = join(folder, entry.name);
    if (entry.isDirectory()) return pages(path);
    return /\.mdx?$/.test(entry.name) ? [relative(PAGES, path)] : [];
  });
}

const found: FoundPort[] = pages().flatMap((page) =>
  findPagePorts(readFileSync(join(PAGES, page), 'utf8')).map((port) => ({ ...port, page })),
);

describe('docs pages', () => {
  it('are all read', () => {
    expect(pages().length).toBeGreaterThan(60);
  });

  it('write no lab port number outside a key and the allowed list', () => {
    const ports = unexplained(found).map((port) => `${port.page}:${port.line} ${port.port}`);
    expect(ports, 'name the port by its key, e.g. `SONARR_HOST_PORT`').toEqual([]);
  });
});

describe('the allowed list', () => {
  it('allows nothing that is no longer there', () => {
    const stale = ALLOWED_PORTS.filter((entry) => !found.some((port) => allows(entry, port)));
    expect(stale.map(describeAllowed)).toEqual([]);
  });

  it('gives every entry a reason', () => {
    for (const entry of ALLOWED_PORTS) expect(entry.reason.trim(), describeAllowed(entry)).not.toBe('');
  });
});

describe('finding ports in a page', () => {
  const ports = (text: string) => findPagePorts(text).map((port) => port.port);

  it('reports a bare port in prose, a URL or a mapping', () => {
    expect(ports('Open it on port 15696.')).toEqual(['15696']);
    expect(ports('Go to `https://nas.example.ts.net:15643`.')).toEqual(['15643']);
    expect(ports('```bash\ndocker run -p 63000:9000 portainer\n```')).toEqual(['63000', '9000']);
  });

  it("allows a key's value next to the key, and that value again", () => {
    expect(ports('| `SONARR_HOST_PORT` | optional, default `19989` |')).toEqual([]);
    expect(ports('`HOMEPAGE_FIRST_HOST_PORT` up (`64100`); starting at `64100` keeps')).toEqual([]);
  });

  it('reports a second number after one key', () => {
    expect(ports('`SONARR_HOST_PORT` (default `19989`), or port `19990`')).toEqual(['19990']);
  });

  it('does not bind a mapping side to the key before it', () => {
    expect(ports('-p <PORTAINER_HOST_PORT>:12345')).toEqual(['12345']);
  });

  it('skips quoted screen text, low ports, times and non-port numbers', () => {
    expect(ports('the row reads *3 apps · port 64101 · updated 11:37*')).toEqual([]);
    expect(ports('DNS: port `53` on the NAS')).toEqual([]);
    expect(ports('| `PUID` | optional, `1000` |')).toEqual([]);
    expect(ports('the Postgres major, for example `17`')).toEqual([]);
  });
});
