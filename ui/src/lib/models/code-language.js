
export function initialize(consoleBindings,host={}){
const location=host.location;
const modes = {
  text: 'Plain text',
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  json: 'JSON',
  html: 'HTML',
  xml: 'XML',
  css: 'CSS',
  markdown: 'Markdown',
  python: 'Python',
  php: 'PHP',
  ruby: 'Ruby',
  go: 'Go',
  rust: 'Rust',
  java: 'Java',
  csharp: 'C#',
  shell: 'Shell',
  yaml: 'YAML',
  toml: 'TOML',
  sql: 'SQL',
  dockerfile: 'Dockerfile'
};
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
})[char]);
function detect(name, mime = '', text = '') {
  const base = name.split('/').pop(),
    extension = base.split('.').pop().toLowerCase();
  if (/^Dockerfile(?:\.|$)/i.test(base)) return 'dockerfile';
  if (/^(Gemfile|Rakefile)$/i.test(base)) return 'ruby';
  if (/^(\.env(?:\..*)?|\.gitignore|Procfile)$/.test(base)) return base.startsWith('.env') ? 'toml' : 'text';
  const map = {
    js: 'javascript',
    mjs: 'javascript',
    cjs: 'javascript',
    jsx: 'javascript',
    ts: 'typescript',
    tsx: 'typescript',
    json: 'json',
    html: 'html',
    htm: 'html',
    vue: 'html',
    svelte: 'html',
    xml: 'xml',
    svg: 'xml',
    csproj: 'xml',
    fsproj: 'xml',
    css: 'css',
    scss: 'css',
    less: 'css',
    md: 'markdown',
    mdx: 'markdown',
    markdown: 'markdown',
    py: 'python',
    pyi: 'python',
    php: 'php',
    rb: 'ruby',
    go: 'go',
    rs: 'rust',
    java: 'java',
    kt: 'java',
    cs: 'csharp',
    sh: 'shell',
    bash: 'shell',
    zsh: 'shell',
    yml: 'yaml',
    yaml: 'yaml',
    toml: 'toml',
    ini: 'toml',
    conf: 'toml',
    sql: 'sql',
    txt: 'text',
    csv: 'text',
    log: 'text'
  };
  if (map[extension]) return map[extension];
  if (/^#!.*\bpython/.test(text)) return 'python';
  if (/^#!.*\b(?:ba|z|fi)?sh\b/.test(text)) return 'shell';
  if (/^#!.*\bnode/.test(text)) return 'javascript';
  if (/^\s*<\?php/.test(text)) return 'php';
  if (/^\s*<!doctype html|^\s*<html\b/i.test(text)) return 'html';
  if (mime === 'application/json') return 'json';
  if (/^text\//.test(mime)) return 'text';
  return 'text';
}
function isText(entry) {
  return /^(text\/|application\/(json|javascript|xml))/.test(entry.mime || '') || detect(entry.name, entry.mime) !== 'text' || /(\.(txt|md|csv|log|env|config)|(^|\/)(Dockerfile|LICENSE|README|Procfile|Gemfile|\.env[^/]*|\.gitignore))$/i.test(entry.name);
}
function highlight(text, mode) {
  if (mode === 'text') return escape(text) + '\n';
  // One tokenisation pass prevents generated markup from becoming another token.
  const expression = mode === 'html' || mode === 'xml' ? /<!--[\s\S]*?-->|<\/?[\w:-]+(?:\s+[^<>]*?)?\s*\/?>|&[\w#]+;/g : mode === 'markdown' ? /^\s{0,3}#{1,6}\s.*$|```[^\n]*|`[^`\n]+`|\*\*[^\n]+?\*\*|\[[^\]\n]+\]\([^\)\n]+\)|^\s*[-*+]\s/gm : /\/\*[\s\S]*?\*\/|\/\/[^\n]*|#[^\n]*|--[^\n]*|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|`(?:\\[\s\S]|[^`\\])*`|\b(?:0x[\da-f]+|\d+(?:\.\d+)?)\b|\b[A-Za-z_$][\w$-]*\b/gim;
  const keywords = new Set('const let var function return if else for while do switch case break continue throw try catch finally async await import export default from class extends new this super typeof instanceof in of true false null undefined void interface type implements public private protected static readonly enum namespace using struct record string int bool double object get set async def print self None True False elif except with as pass yield lambda del raise and or not is global nonlocal assert match fn pub impl trait mut use mod crate let move unsafe where ref loop println package func defer range go chan select map make type fallthrough var val fun when data require end unless elsif begin rescue ensure module attr_reader puts echo include require_once function use isset empty foreach endif then fi done esac local FROM RUN COPY ADD WORKDIR EXPOSE ENV ARG CMD ENTRYPOINT USER VOLUME LABEL ONBUILD HEALTHCHECK SHELL SELECT INSERT UPDATE DELETE CREATE ALTER DROP FROM WHERE JOIN LEFT RIGHT INNER OUTER GROUP ORDER BY LIMIT VALUES INTO TABLE PRIMARY KEY REFERENCES NOT NULL AND OR AS DISTINCT UNION SET'.split(/\s+/));
  const hashComment = ['python', 'ruby', 'shell', 'yaml', 'toml', 'dockerfile'].includes(mode),
    slashComment = ['javascript', 'typescript', 'php', 'go', 'rust', 'java', 'csharp', 'css'].includes(mode);
  let result = '',
    cursor = 0;
  for (const match of text.matchAll(expression)) {
    const token = match[0];
    result += escape(text.slice(cursor, match.index));
    let kind = '';
    if (mode === 'html' || mode === 'xml') kind = token.startsWith('<!--') ? 'comment' : 'tag';else if (mode === 'markdown') kind = token.trimStart().startsWith('#') ? 'heading' : 'string';else if (hashComment && token.startsWith('#') || slashComment && (token.startsWith('//') || token.startsWith('/*')) || mode === 'sql' && token.startsWith('--')) kind = 'comment';else if (/^["'`]/.test(token)) kind = 'string';else if (/^\d/.test(token)) kind = 'number';else if (keywords.has(token) || keywords.has(token.toUpperCase())) kind = 'keyword';
    result += kind ? `<span class="syntax-${kind}">${escape(token)}</span>` : escape(token);
    cursor = match.index + token.length;
  }
  return result + escape(text.slice(cursor)) + '\n';
}
function position(text, offset) {
  const lines = text.slice(0, offset).split('\n');
  return {
    line: lines.length,
    column: lines.at(-1).length + 1
  };
}
function edit(text, start, end, key, {
  shift = false,
  indent = '  '
} = {}) {
  const selected = text.slice(start, end),
    lineStart = text.lastIndexOf('\n', start - 1) + 1;
  if (key === 'Tab') {
    if (start === end && !shift) return {
      text: text.slice(0, start) + indent + text.slice(end),
      start: start + indent.length,
      end: start + indent.length
    };
    const finish = text.indexOf('\n', end),
      blockEnd = finish < 0 ? text.length : finish,
      lines = text.slice(lineStart, blockEnd).split('\n');
    let firstRemoved = 0;
    const changed = lines.map((line, index) => {
      if (!shift) return indent + line;
      const removed = line.startsWith('\t') ? 1 : Math.min(indent.length, line.match(/^ */)[0].length);
      if (!index) firstRemoved = removed;
      return line.slice(removed);
    }).join('\n');
    const delta = changed.length - (blockEnd - lineStart);
    return {
      text: text.slice(0, lineStart) + changed + text.slice(blockEnd),
      start: Math.max(lineStart, start + (shift ? -firstRemoved : indent.length)),
      end: Math.max(lineStart, end + delta)
    };
  }
  if (key === 'Enter') {
    const before = text.slice(lineStart, start),
      leading = before.match(/^\s*/)[0],
      extra = /[{[(:]\s*$/.test(before) ? indent : '';
    const inserted = '\n' + leading + extra;
    return {
      text: text.slice(0, start) + inserted + text.slice(end),
      start: start + inserted.length,
      end: start + inserted.length
    };
  }
  const pairs = {
    '(': ')',
    '[': ']',
    '{': '}'
  };
  if (pairs[key]) return {
    text: text.slice(0, start) + key + selected + pairs[key] + text.slice(end),
    start: start + 1,
    end: end + 1
  };
  return null;
}
consoleBindings.PortsideCode = Object.freeze({
  modes,
  detect,
  isText,
  highlight,
  position,
  edit,
  escape
});
}
