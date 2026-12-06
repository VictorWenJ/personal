const { themes, qs, cases } = bank;
if (typeof personalCases !== 'undefined') {
  for (const [name, summary, ids] of personalCases) {
    const existing = cases.find(project => project.name === name);
    if (existing) existing.summary = summary;
    else cases.push({ name, summary, ids });
  }
}
if (typeof personalRoutes !== 'undefined') Object.assign(routes, personalRoutes);
const byId = new Map(qs.map(question => [question.id, question]));
const search = document.querySelector('#search');
const tree = document.querySelector('#tree');
const nav = document.querySelector('#themes');
const status = document.querySelector('#status');
let activeTheme = 'all';

function node(tag, content, className) {
  const element = document.createElement(tag);
  element.textContent = content ?? '';
  if (className) element.className = className;
  return element;
}

function branch(title, open = false) {
  const details = node('details');
  details.open = open;
  details.append(node('summary', title));
  return details;
}

function jump(id) {
  activeTheme = byId.get(id).theme;
  search.value = '';
  render();
  const target = document.getElementById(id);
  for (let parent = target; parent !== tree; parent = parent.parentElement) {
    if (parent.tagName === 'DETAILS') parent.open = true;
  }
  target.firstElementChild.focus({ preventScroll: true });
  target.firstElementChild.scrollIntoView({ block: 'center' });
}

function links(ids) {
  const group = node('div', '', 'links');
  for (const id of ids) {
    const question = byId.get(id);
    const button = node('button', id + ' · ' + question.topic);
    button.onclick = () => jump(id);
    group.append(button);
  }
  return group;
}

function bilingual(parent, question) {
  const english = node('p', question.en, 'english');
  english.lang = 'en';
  parent.append(english, node('p', question.zh));
}

const depthByQuestion = {
  Q01: [2, 2], Q02: [2, 5], Q05: [3, 2], Q06: [2, 5], Q23: [4, 5],
  Q07: [2, 4], Q08: [4, 3], Q09: [2, 2], Q03: [3, 2], Q04: [2, 2],
  Q10: [2, 5], Q11: [2, 3], Q12: [3, 4], Q13: [2, 4], Q26: [3, 3],
  Q27: [2, 3], Q28: [3, 2], Q29: [4, 3], Q14: [2, 3], Q15: [3, 4],
  Q16: [3, 4], Q17: [3, 3], Q18: [3, 3], Q25: [4, 3], Q30: [3, 3],
  Q19: [3, 4], Q20: [5, 3], Q21: [4, 5], Q22: [2, 2], Q24: [2, 3],
  Q31: [3, 3], Q32: [2, 3], Q33: [2, 2], Q34: [2, 2], Q35: [2, 2]
};
const depthLabel = { 2: '原因与细节', 3: '行为与过程', 4: '结果与证据', 5: '反思与迁移' };

function editButton(question, key, version, label) {
  const button = node('button', '编辑', 'edit-content');
  button.setAttribute('aria-controls', 'editor');
  button.setAttribute('aria-label', '编辑 ' + question.id + ' ' + label);
  button.dataset.edit = key;
  button.onclick = () => {
    if (editable) openEditor(question, key, version, label, button);
    else location.assign('http://127.0.0.1:8765/#edit/' + question.id + '/' + key);
  };
  return button;
}

function answerBlock(question, title, version, key) {
  const model = node('section', '', 'model-answer');
  const header = node('div', '', 'answer-title-row');
  header.append(node('h4', title));
  if (key) header.append(editButton(question, key, version, title));
  model.append(header);
  if (version.zh || version.en) bilingual(model, version);
  return model;
}

function questionBranch(question, searching) {
  const detail = branch(question.id + ' · ' + question.zh, searching);
  detail.id = question.id;
  detail.className = 'question';
  const content = node('div', '', 'question-content');
  content.append(node('span', question.id.startsWith('E') ? '补充问题' : 'L1 · 入口问题', 'label'));
  const questionRow = node('div', '', 'question-text-row');
  const questionText = node('div');
  bilingual(questionText, question);
  questionRow.append(questionText);
  questionRow.append(editButton(question, 'question', question, '题目'));
  content.append(questionRow);

  const handbook = answers[question.id];
  const practice = question.practiceAnswer ?? {};
  content.append(answerBlock(question, '我的练习答案', practice, 'practice'));
  if (handbook?.zh || handbook?.en) {
    content.append(answerBlock(question, '手册示范答案', handbook));
  }
  const intent = practice.intent ?? handbook?.intent;
  const note = practice.note ?? handbook?.note;
  if (intent) content.append(node('h4', 'HR 判断意图'), node('p', intent));
  if (note) content.append(node('p', note, 'warning-note'));
  if (question.note) content.append(node('p', question.note, 'warning-note'));
  if (question.follow.length) content.append(node('h4', '追问题'));
  question.follow.forEach((follow, index) => {
    const depth = depthByQuestion[question.id]?.[index] ?? 2;
    const step = branch('追问 ' + (index + 1) + ' · L' + depth + ' ' + depthLabel[depth], searching);
    if (question.id === 'Q29' && index === 0) {
      step.firstElementChild.append(node('span', '35% 未确认', 'warning'));
    }
    bilingual(step, follow);
    if (follow.answer) {
      const answer = node('div', '', 'model-answer');
      answer.append(node('h4', '参考回答'));
      bilingual(answer, follow.answer);
      step.append(answer);
    }
    content.append(step);
  });
  const questionRoutes = routes[question.id] ?? [];
  if (questionRoutes.length) {
    const paths = node('section', '', 'routes');
    paths.append(node('h4', '你说了什么，可能引出哪一问'));
    for (const [trigger, ...ids] of questionRoutes) {
      const path = node('div', '', 'route');
      path.append(node('p', trigger), links(ids));
      paths.append(path);
    }
    content.append(paths);
  }
  const related = [...new Set([...question.links, ...qs.filter(other => other.links.includes(question.id)).map(other => other.id)])];
  if (related.length) content.append(node('h4', '相关问题'), links(related));
  const projects = cases.filter(project => project.ids.includes(question.id));
  for (const project of projects) {
    const projectBranch = branch(project.name + ' · 跨题练习');
    projectBranch.append(node('p', project.summary), links(project.ids.filter(id => id !== question.id)));
    content.append(projectBranch);
  }
  detail.append(content);
  return detail;
}

function render() {
  const query = search.value.trim().toLowerCase();
  const results = qs.filter(question => {
    const theme = themes.find(item => item.id === question.theme);
    const projects = cases.filter(project => project.ids.includes(question.id)).map(project => project.name);
    const words = [question.id, question.topic, question.zh, question.en, theme.zh, theme.en,
      ...projects, ...question.follow.flatMap(follow => [follow.zh, follow.en])].join(' ').toLowerCase();
    return query ? query.split(/\s+/).every(term => words.includes(term))
      : activeTheme === 'all' || activeTheme === question.theme;
  });
  status.textContent = query ? '全题库搜索 · 找到 ' + results.length + ' 题' : '当前显示 ' + results.length + ' 题';
  for (const button of nav.children) {
    button.setAttribute('aria-pressed', String(!query && button.dataset.theme === activeTheme));
  }
  tree.replaceChildren();
  for (const theme of themes) {
    const questions = results.filter(question => question.theme === theme.id);
    if (!questions.length) continue;
    const group = branch(theme.zh + ' · ' + questions.length + ' 题', true);
    group.className = 'theme';
    const list = node('div', '', 'branches');
    const translation = node('p', theme.en, 'theme-en');
    translation.lang = 'en';
    list.append(translation);
    for (const topic of new Set(questions.map(question => question.topic))) {
      const topicBranch = branch(topic, true);
      topicBranch.className = 'topic';
      for (const question of questions.filter(item => item.topic === topic)) {
        topicBranch.append(questionBranch(question, Boolean(query)));
      }
      list.append(topicBranch);
    }
    group.append(list);
    tree.append(group);
  }
  if (!results.length) tree.append(node('p', '没有匹配的问题。试试题号或更短的关键词。', 'empty'));
}

for (const theme of [{ id: 'all', zh: '全部主题' }, ...themes]) {
  const button = node('button', theme.zh);
  button.dataset.theme = theme.id;
  button.onclick = () => {
    activeTheme = theme.id;
    search.value = '';
    render();
  };
  nav.append(button);
}
for (const project of cases) {
  const item = branch(project.name);
  item.append(node('p', project.summary), links(project.ids));
  document.querySelector('#cases').append(item);
}
search.addEventListener('input', render);
document.querySelector('#expand').onclick = () => {
  for (const detail of tree.querySelectorAll('details')) detail.open = true;
};
document.querySelector('#collapse').onclick = () => {
  for (const detail of tree.querySelectorAll('details')) detail.open = false;
};
async function start() {
  if (['http:', 'https:'].includes(location.protocol)) {
    try {
      const response = await fetch('/api/edits');
      if (!response.ok) throw new Error('读取失败');
      for (const [id, edit] of Object.entries(await response.json())) {
        if (byId.has(id)) applyEdit(byId.get(id), edit);
      }
      initEditor();
      editable = true;
    } catch (error) {
      render();
      status.textContent += ' · 当前为预览，点击「编辑」会打开本地练习页面';
      return;
    }
  }
  render();
  if (!editable) {
    status.textContent += ' · 当前为预览，点击「编辑」会打开本地练习页面';
    return;
  }
  const editLink = location.hash.match(/^#edit\/([QE]\d{2})\/(question|answer|practice)$/);
  if (editLink && byId.has(editLink[1])) {
    const [, id, key] = editLink;
    history.replaceState(null, '', location.pathname + location.search);
    jump(id);
    const question = document.getElementById(id);
    (question.querySelector('[data-edit="' + key + '"]') ?? question.querySelector('[data-edit="practice"]'))?.click();
  }
}
start();
