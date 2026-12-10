// 1. Variables & Arrays (Unit 2)
const topics = [
  { title: 'HTML5 Structure', desc: 'Semantic tags, tables, and form inputs.' },
  { title: 'CSS3 Layout', desc: 'Flexbox, CSS Grid, and responsive styling.' },
  { title: 'JavaScript DOM', desc: 'querySelector, createElement, and event listeners.' },
];

// 2. DOM Selection
const cardGrid = document.getElementById('cardGrid');
const themeBtn = document.getElementById('themeBtn');
const studentForm = document.getElementById('studentForm');
const studentList = document.getElementById('studentList');
const studentCount = document.getElementById('studentCount');
const formError = document.getElementById('formError');

// 3. Loop & DOM Creation
function renderTopicCards() {
  for (let i = 0; i < topics.length; i++) {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<h3>${topics[i].title}</h3><p>${topics[i].desc}</p>`;
    cardGrid.appendChild(card);
  }
}

// 4. Event Listener: Theme Toggle
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

// 5. Event Listener: Form Validation & Dynamic List Update
let count = 0;
studentForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('studentName').value.trim();
  const roll = document.getElementById('studentRoll').value.trim();
  const branch = document.getElementById('studentBranch').value;

  if (name.length < 2) {
    formError.textContent = 'Name must be at least 2 characters.';
    return;
  }
  formError.textContent = '';

  const li = document.createElement('li');
  li.innerHTML = `<span><strong>${name}</strong> (${roll}) - ${branch}</span>`;

  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'Remove';
  removeBtn.className = 'btn btn-outline';
  removeBtn.addEventListener('click', () => {
    li.remove();
    count--;
    studentCount.textContent = count;
  });

  li.appendChild(removeBtn);
  studentList.appendChild(li);

  count++;
  studentCount.textContent = count;
  studentForm.reset();
});

renderTopicCards();
