import { deleteDiaryEntry, getDiaryEntries, updateDiaryEntry, addDiaryEntry, type DiaryEntry } from "./api/diary-entry-api";

let entries: DiaryEntry[] = [ ];

async function deleteSelectedDiaryEntry(entry: DiaryEntry) {
  const token = localStorage.getItem('jwt-token');
  await deleteDiaryEntry(token, entry._id);

  // remove entry from entries array and reset selected entry
  entries = entries.filter(n => n !== entry);

  // refresh UI
  renderIndex(); 
}

async function saveEditView(entry: DiaryEntry) {
  const updatedData = {
    title: document.querySelector<HTMLInputElement>('#entry-title').value,
    text: document.querySelector<HTMLInputElement>('#entry-text').value,
    date: document.querySelector<HTMLInputElement>('#entry-date').valueAsDate?.toISOString() || null
  };

  try {
    const token = localStorage.getItem('jwt-token');

    if (entry) {
      await updateDiaryEntry(token, { ...entry, ...updatedData });
    }
    else {
      await addDiaryEntry(token, updatedData);
    }

    // refresh UI
    renderIndex();
  }
  catch (err) {
    console.warn(err);
  }
}

function renderEditView(entry?: DiaryEntry) {
  document.querySelector<HTMLInputElement>('#entry-heading').innerText = `${entry ? 'Edit' : 'New'} diary entry`;
  document.querySelector<HTMLInputElement>('#entry-title').value = entry?.title || '';
  document.querySelector<HTMLInputElement>('#entry-text').value = entry?.text || '';
  document.querySelector<HTMLInputElement>('#entry-date').valueAsDate = entry ? new Date(entry.date) : null;
  document.querySelector<HTMLInputElement>('#entry-save-btn').dataset.id = entry?._id || '';
  document.querySelector<HTMLInputElement>('#entry-delete-btn').dataset.id = entry?._id || '';
}

function renderList() {
  let listViewHtml = entries.length ? '' : 'Your diary is empty.';
  const leftNav = document.querySelector('#entries');

  for (let entry of entries) {
    let date = '';
    let datetime = '';
    if (entry.date !== null) {
      const dueDateObj = new Date(entry.date);
      datetime = dueDateObj.toLocaleDateString('sv-SE'); // formats to YYYY-MM-dd;
      date = dueDateObj.toLocaleDateString(
        navigator.language,
        { weekday: "long", year: "numeric", month: "long", day: "numeric" }
      );
    }

    listViewHtml += `
      <li class="entry">
        <time datetime="${datetime}">${date}</time>
        <h3>${entry.title}</h3>
        <p>${entry.text}</p>
        <div class="entry-actions">
          <a href="#" class="btn-ghost" data-action="edit" data-id="${entry._id}">edit</a>
          <a href="#" class="btn-ghost" data-action="delete" data-id="${entry._id}">delete</a>
        </div>
      </li>`;
  }
  leftNav.innerHTML = listViewHtml;
}

async function renderIndex() {
  try {
    // load data async
    const token = localStorage.getItem('jwt-token');
    entries = await getDiaryEntries(token);
    entries.sort((l, r) => {
      if (l.date === r.date) { return 0 ;}
      if (!l.date) { return -1; }
      if (!r.date) { return 1; }
      return (new Date(l.date).getTime() - new Date(r.date).getTime());
    });

    renderEditView();
    renderList();
  }
  catch (err: any) {
    console.error(err);

    if ('cause' in err && err?.cause === 401) {
      location.href = './pages/login.html';
    }
  }
}

function logout() {
  localStorage.clear();
  location.href = '/index.html';
}

document.querySelector('body').addEventListener('click', (e: Event) => {
  const target = e.target as HTMLElement;
  const entry = entries.filter(n => n._id === target.dataset.id)[0];

  switch (target.dataset.action) {
    case 'save': 
      saveEditView(entry);
      break;
      
    case 'delete':
      if (entry) {
        deleteSelectedDiaryEntry(entry);
      }
      break;

    case 'edit':
      if (entry) {
        renderEditView(entry);
      }
      break;

    case 'logout':
      logout();
      break;
  }
});

renderIndex();            
