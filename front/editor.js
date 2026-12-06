let editable = false;
const editPanel = document.querySelector('#editor');
const editForm = editPanel.querySelector('form');
const editTitle = editPanel.querySelector('h2');
const save = editForm.querySelector('[type=submit]');
const cancel = editForm.querySelector('[type=button]');
let editing;
let editTrigger;

function closeEditor() {
  editPanel.hidden = true;
  editing = undefined;
}

function applyEdit(question, edit) {
  for (const key of ['topic', 'theme', 'zh', 'en', 'links', 'note']) {
    if (Object.hasOwn(edit, key)) question[key] = edit[key];
  }
  if (Array.isArray(edit.follow)) {
    const added = question.follow.filter(item => item.id && !edit.follow.some(saved => saved.id === item.id));
    question.follow = [...edit.follow, ...added];
  }
  if (edit.answer || edit.practice) {
    question.practiceAnswer = { ...question.practiceAnswer, ...edit.answer, ...edit.practice };
  }
  if (Object.hasOwn(edit, 'routes')) routes[question.id] = edit.routes;
}

function openEditor(question, key, version, label, trigger) {
  if (save.disabled) return;
  if (editing?.question !== question || editing.key !== key) {
    editing = { question, key };
    editTitle.textContent = '编辑 ' + question.id + ' · ' + label;
    for (const language of ['zh', 'en']) editForm.elements[language].value = version[language] ?? '';
    editForm.querySelector('output').textContent = '';
  }
  editTrigger = trigger;
  editPanel.hidden = false;
  const narrowLayout = matchMedia('(max-width: 960px)').matches;
  editPanel.scrollIntoView({ block: narrowLayout ? 'start' : 'nearest' });
  editTitle.focus({ preventScroll: true });
}

function initEditor() {
  const fields = editForm.elements;
  cancel.onclick = () => {
    closeEditor();
    if (editTrigger.isConnected) editTrigger.focus();
    else search.focus();
  };
  editForm.onsubmit = async event => {
    event.preventDefault();
    const message = editForm.querySelector('output');
    const { question, key } = editing;
    const field = name => fields[name].value.trim();
    try {
      const text = { zh: field('zh'), en: field('en') };
      const edit = key === 'question' ? text : { [key]: text };
      save.disabled = true;
      cancel.disabled = true;
      const response = await fetch('/api/edits', { method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: question.id, edit }) });
      if (!response.ok) throw new Error('写入失败，编辑内容仍保留在面板中。');
      applyEdit(question, edit);
      closeEditor();
      jump(question.id);
      status.textContent += ' · 已保存 ' + question.id;
    } catch (error) {
      message.textContent = error.message;
    } finally {
      save.disabled = false;
      cancel.disabled = false;
    }
  };
}

