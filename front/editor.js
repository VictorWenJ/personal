let savesToProject = false;
const browserEditsKey = 'personal.interview-practice.edits';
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
    editTitle.textContent = 'Edit ' + question.id + ' · ' + label;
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
    const field = name => fields[name].value;
    try {
      const text = { zh: field('zh'), en: field('en') };
      const edit = key === 'question' ? text : { [key]: text };
      save.disabled = true;
      cancel.disabled = true;
      if (savesToProject) {
        const response = await fetch('/api/edits', { method: 'PUT', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: question.id, edit }) });
        if (!response.ok) throw new Error('Could not save to the project.');
      } else {
        const edits = JSON.parse(localStorage.getItem(browserEditsKey) ?? '{}');
        edits[question.id] = { ...edits[question.id], ...edit };
        localStorage.setItem(browserEditsKey, JSON.stringify(edits));
      }
      applyEdit(question, edit);
      closeEditor();
      history.replaceState(null, '', '#' + question.id);
      jump(question.id);
      status.textContent += ' · Saved ' + question.id;
    } catch (error) {
      message.textContent = 'Could not save. Your changes are still in the editor.';
      console.warn('Could not save practice edits', error);
    } finally {
      save.disabled = false;
      cancel.disabled = false;
    }
  };
}

