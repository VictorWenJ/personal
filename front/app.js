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
  const translation = node('p', question.zh);
  translation.lang = 'zh-CN';
  parent.append(english, translation);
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
const depthLabel = { 2: 'Reasons and Details', 3: 'Actions and Process', 4: 'Results and Evidence', 5: 'Reflection and Lessons Learned' };

function editButton(question, key, version, label) {
  const button = node('button', 'Edit', 'edit-content');
  button.setAttribute('aria-controls', 'editor');
  button.setAttribute('aria-label', 'Edit ' + question.id + ' ' + label);
  button.dataset.edit = key;
  button.onclick = () => openEditor(question, key, version, label, button);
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
  const detail = branch(question.id + ' · ' + question.en, searching);
  detail.id = question.id;
  detail.className = 'question';
  const content = node('div', '', 'question-content');
  content.append(node('span', question.id.startsWith('E') ? 'Supplemental Question' : 'L1 · Opening Question', 'label'));
  const questionRow = node('div', '', 'question-text-row');
  const questionText = node('div');
  bilingual(questionText, question);
  questionRow.append(questionText);
  questionRow.append(editButton(question, 'question', question, 'Question'));
  content.append(questionRow);

  const handbook = answers[question.id];
  const practice = question.practiceAnswer ?? {};
  content.append(answerBlock(question, 'My Practice Answer', practice, 'practice'));
  if (handbook?.zh || handbook?.en) {
    content.append(answerBlock(question, 'Handbook Sample Answer', handbook));
  }
  const intent = practice.intent ?? handbook?.intent;
  const note = practice.note ?? handbook?.note;
  if (intent) content.append(node('h4', 'What the Interviewer Is Assessing'), node('p', intent));
  if (note) content.append(node('p', note, 'warning-note'));
  if (question.note) content.append(node('p', question.note, 'warning-note'));
  if (question.follow.length) content.append(node('h4', 'Follow-up Questions'));
  question.follow.forEach((follow, index) => {
    const depth = depthByQuestion[question.id]?.[index] ?? 2;
    const step = branch('Follow-up ' + (index + 1) + ' · L' + depth + ' ' + depthLabel[depth], searching);
    if (question.id === 'Q29' && index === 0) {
      step.firstElementChild.append(node('span', '35% unverified', 'warning'));
    }
    bilingual(step, follow);
    if (follow.answer) {
      const answer = node('div', '', 'model-answer');
      answer.append(node('h4', 'Sample Answer'));
      bilingual(answer, follow.answer);
      step.append(answer);
    }
    content.append(step);
  });
  const questionRoutes = routes[question.id] ?? [];
  if (questionRoutes.length) {
    const paths = node('section', '', 'routes');
    paths.append(node('h4', 'What May Prompt a Follow-up'));
    for (const [trigger, ...ids] of questionRoutes) {
      const path = node('div', '', 'route');
      path.append(node('p', trigger), links(ids));
      paths.append(path);
    }
    content.append(paths);
  }
  const related = [...new Set([...question.links, ...qs.filter(other => other.links.includes(question.id)).map(other => other.id)])];
  if (related.length) content.append(node('h4', 'Related Questions'), links(related));
  const projects = cases.filter(project => project.ids.includes(question.id));
  for (const project of projects) {
    const projectBranch = branch(project.name + ' · Related Practice');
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
  status.textContent = query ? 'Search results · ' + results.length + ' questions' : 'Showing ' + results.length + ' questions';
  if (!savesToProject) status.textContent += ' · Edits are saved in this browser';
  for (const button of nav.children) {
    button.setAttribute('aria-pressed', String(!query && button.dataset.theme === activeTheme));
  }
  tree.replaceChildren();
  for (const theme of themes) {
    const questions = results.filter(question => question.theme === theme.id);
    if (!questions.length) continue;
    const group = branch(theme.en + ' · ' + questions.length + ' questions', true);
    group.className = 'theme';
    const list = node('div', '', 'branches');
    const translation = node('p', theme.zh, 'theme-en');
    translation.lang = 'zh-CN';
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
  if (!results.length) tree.append(node('p', 'No matching questions. Try a question ID or a shorter keyword.', 'empty'));
}

for (const theme of [{ id: 'all', en: 'All Themes' }, ...themes]) {
  const button = node('button', theme.en);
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
async function loadEdits(url) {
  const response = await fetch(url, { cache: 'no-store' });
  if (!response.ok) throw new Error('Could not load saved edits');
  applyEdits(await response.json());
}

function applyEdits(edits) {
  for (const [id, edit] of Object.entries(edits)) {
    if (byId.has(id)) applyEdit(byId.get(id), edit);
  }
}

async function start() {
  if (['http:', 'https:'].includes(location.protocol)) {
    try {
      await loadEdits('/api/edits');
      savesToProject = true;
    } catch (error) {
      try {
        await loadEdits('../knowledge/edits.json');
      } catch (previewError) {
        console.warn('Could not load practice edits', error, previewError);
      }
    }
  }

  if (!savesToProject) {
    save.textContent = 'Save in this browser';
    try {
      applyEdits(JSON.parse(localStorage.getItem(browserEditsKey) ?? '{}'));
    } catch (error) {
      console.warn('Could not load browser edits', error);
    }
  }
  initEditor();
  render();
  const editLink = location.hash.match(/^#edit\/([QE]\d{2})\/(question|answer|practice)$/);
  if (editLink && byId.has(editLink[1])) {
    const [, id, key] = editLink;
    history.replaceState(null, '', '#' + id);
    jump(id);
    const question = document.getElementById(id);
    (question.querySelector('[data-edit="' + key + '"]') ?? question.querySelector('[data-edit="practice"]'))?.click();
  } else {
    const id = location.hash.slice(1);
    if (byId.has(id)) jump(id);
  }
}
start();
