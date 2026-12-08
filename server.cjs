const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');

const directory = path.join(__dirname, 'knowledge');
const saved = path.join(directory, 'edits.json');
const port = Number(process.env.PERSONAL_PORT || 8765);
const origin = 'http://127.0.0.1:' + port;
const localHosts = new Set(['127.0.0.1:' + port, 'localhost:' + port]);
const assets = new Map([
  ['/', ['front/index.html', 'text/html']],
  ['/style.css', ['front/style.css', 'text/css']],
  ...['questions', 'answers', 'app', 'editor'].map(name => [
    '/' + name + '.js', ['front/' + name + '.js', 'text/javascript']
  ]),
  ['/knowledge/profile.js', ['knowledge/profile.js', 'text/javascript']]
]);
let writes = Promise.resolve();

function bilingualText(value) {
  return ['zh', 'en'].every(language => typeof value?.[language] === 'string' && value[language].trim());
}

function selectText({ zh, en }) {
  return { zh, en };
}
const app = http.createServer(async (request, response) => {
  const reply = (status, body, type = 'application/json') => {
    response.writeHead(status, { 'Content-Type': type + '; charset=utf-8', 'Cache-Control': 'no-store' });
    response.end(body);
  };
  try {
    const asset = assets.get(request.url);
    if (request.method === 'GET' && asset) {
      return reply(200, await fs.readFile(path.join(__dirname, asset[0])), asset[1]);
    }
    if (request.url === '/api/edits' && request.method === 'GET') {
      const data = await fs.readFile(saved, 'utf8').catch(error => {
        if (error.code === 'ENOENT') return '{}';
        throw error;
      });
      return reply(200, data);
    }
    if (request.url === '/api/edits' && request.method === 'PUT') {
      const host = request.headers.host;
      if (!localHosts.has(host) || request.headers.origin !== 'http://' + host) return reply(403, '{}');
      let body = '';
      request.setEncoding('utf8');
      for await (const chunk of request) {
        body += chunk;
        if (body.length > 256000) return reply(413, '{}');
      }
      let change;
      try { change = JSON.parse(body); } catch { return reply(400, '{}'); }
      const { id, edit } = change ?? {};
      if (typeof id !== 'string' || !/^(Q(?:0[1-9]|[12][0-9]|3[0-5])|E(?:0[1-9]|10))$/.test(id) ||
          !edit || typeof edit !== 'object' || Array.isArray(edit)) return reply(400, '{}');
      const editsQuestion = Object.hasOwn(edit, 'zh') || Object.hasOwn(edit, 'en');
      const editsAnswer = Object.hasOwn(edit, 'answer');
      const editsPractice = Object.hasOwn(edit, 'practice');
      if ((!editsQuestion && !editsAnswer && !editsPractice) || (editsQuestion && !bilingualText(edit)) ||
          (editsAnswer && !bilingualText(edit.answer)) || (editsPractice && !bilingualText(edit.practice))) {
        return reply(400, '{}');
      }
      const write = writes.then(async () => {
        const old = await fs.readFile(saved, 'utf8').catch(error => {
          if (error.code === 'ENOENT') return '{}';
          throw error;
        });
        const edits = JSON.parse(old);
        const previous = edits[id] ?? {};
        if (editsQuestion) Object.assign(previous, selectText(edit));
        if (editsAnswer) previous.answer = { ...previous.answer, ...selectText(edit.answer) };
        if (editsPractice) previous.practice = selectText(edit.practice);
        edits[id] = previous;
        const temporary = saved + '.tmp';
        await fs.writeFile(temporary, JSON.stringify(edits, null, 2) + '\n', 'utf8');
        await fs.rename(temporary, saved);
      });
      writes = write.catch(() => {});
      await write;
      return reply(200, '{}');
    }
    reply(404, '{}');
  } catch (error) {
    console.error(error);
    reply(500, '{}');
  }
});
app.listen(port, '127.0.0.1', () => console.log(origin));

