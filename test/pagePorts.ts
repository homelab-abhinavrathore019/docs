/**
 * Finds literal lab port numbers in a docs page.
 *
 * A page reads a port through its key (`SONARR_HOST_PORT`), not as a bare
 * number. A number counts as a lab port when it is 1024-65535 and stands
 * where a port goes: after a colon (`host:15696`, `-p x:9000`), after the
 * word "port", or in backticks in a passage that talks about ports.
 *
 * Not reported:
 * - a key's value shown next to that key: the first port number after a
 *   `*_PORT` key in the same passage, and that same number again later in it;
 * - quoted screen text, set in single-asterisk italics (`*port 64101*`);
 * - ports below 1024 (DNS 53, HTTP 80, HTTPS 443): no lab port is that low.
 */

export type PagePort = { line: number; port: string };

const KEY = /<?\b[A-Z][A-Z0-9_]*_PORT\b>?/g;
/** `:15696` after a host, a key, a space, a quote or a bracket; not a time like 11:37. */
const AFTER_COLON = /(?<![\d:])(?<=[\w>\s`'"([{]|^):(\d{2,5})(?![\w:]|\.\w)/g;
/** Both sides of a mapping: `-p 63000:9000`. */
const MAPPING = /(?<![\w.:])(\d{2,5}):(\d{2,5})(?![\w:])/g;
const AFTER_WORD = /\bports?\s+`?(\d{2,5})`?(?!\w|\.\d)/gi;
const BACKTICKED = /`(\d{2,5})`/g;
/** Single-asterisk italics: how the docs quote what the screen says. */
const SCREEN_TEXT = /(?<![*\w])\*(?!\*)[^*]+?(?<!\*)\*(?![*\w])/g;
const TALKS_PORTS = /\bports?\b|_PORT\b/i;

const isLabPort = (value: string) => Number(value) >= 1024 && Number(value) <= 65535;

type Token =
  | { at: number; kind: 'key' }
  | { at: number; kind: 'port'; port: string; bindable: boolean };

/** A page split into passages: paragraphs, list items, table rows, fenced code lines. */
function passages(text: string): { start: number; text: string }[] {
  const lines = text.split('\n');
  const found: { start: number; lines: string[] }[] = [];
  let current: { start: number; lines: string[] } | undefined;
  let fenced = false;
  lines.forEach((line, index) => {
    const fence = /^\s*```/.test(line);
    const opensItem = /^\s*([-*+]|\d+\.)\s|^\s*\|/.test(line);
    if (fence) fenced = !fenced;
    if (line.trim() === '' || fence || fenced || opensItem || !current) {
      current = line.trim() === '' || fence ? undefined : { start: index + 1, lines: [line] };
      if (current) found.push(current);
      return;
    }
    current.lines.push(line);
  });
  return found.map((passage) => ({ start: passage.start, text: passage.lines.join('\n') }));
}

const blankOut = (text: string, pattern: RegExp) =>
  text.replace(pattern, (match) => match.replace(/[^\n]/g, ' '));

function tokens(text: string): Token[] {
  const found: Token[] = [];
  for (const match of text.matchAll(KEY)) found.push({ at: match.index, kind: 'key' });
  const add = (pattern: RegExp, bindable: boolean) => {
    for (const match of text.matchAll(pattern))
      if (isLabPort(match[1]))
        found.push({ at: match.index + match[0].indexOf(match[1]), kind: 'port', port: match[1], bindable });
  };
  add(AFTER_COLON, false);
  for (const match of text.matchAll(MAPPING))
    for (const [side, at] of [
      [match[1], match.index],
      [match[2], match.index + match[1].length + 1],
    ] as const)
      if (isLabPort(side)) found.push({ at, kind: 'port', port: side, bindable: false });
  add(AFTER_WORD, true);
  if (TALKS_PORTS.test(text)) add(BACKTICKED, true);
  const seen = new Set<number>();
  return found
    .filter((token) => (seen.has(token.at) ? false : (seen.add(token.at), true)))
    .sort((one, other) => one.at - other.at);
}

/** The lab ports `text` writes as numbers, other than a key's value next to its key. */
export function findPagePorts(text: string): PagePort[] {
  const ports: PagePort[] = [];
  for (const passage of passages(text)) {
    const body = blankOut(passage.text, SCREEN_TEXT);
    const keyValues = new Set<string>();
    let afterKey = false;
    for (const token of tokens(body)) {
      if (token.kind === 'key') {
        afterKey = true;
        continue;
      }
      if (afterKey && token.bindable) keyValues.add(token.port);
      afterKey = false;
      if (keyValues.has(token.port)) continue;
      const line = passage.start + body.slice(0, token.at).split('\n').length - 1;
      ports.push({ line, port: token.port });
    }
  }
  return ports;
}
