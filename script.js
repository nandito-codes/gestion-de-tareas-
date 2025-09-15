document.getElementById('taskForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const title = document.getElementById('title').value;
  const description = document.getElementById('description').value;

  fetch('crud.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `action=create&title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`
  })
  .then(res => res.text())
  .then(() => {
    document.getElementById('title').value = '';
    document.getElementById('description').value = '';
    loadTasks();
  });
});

function loadTasks() {
  fetch('crud.php?action=read')
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById('taskList');
      list.innerHTML = '';
      data.forEach(task => {
        const li = document.createElement('li');
        li.innerHTML = `
          <strong>${task.title}</strong><br>${task.description}<br>
          <button onclick="deleteTask(${task.id})">Eliminar</button>
          <button onclick="markCompleted(${task.id})">${task.completed == 1 ? '✔ Completada' : 'Marcar como completada'}</button>
        `;
        list.appendChild(li);
      });
    });
}

function deleteTask(id) {
  fetch('crud.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `action=delete&id=${id}`
  }).then(() => loadTasks());
}

function markCompleted(id) {
  fetch('crud.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `action=complete&id=${id}`
  }).then(() => loadTasks());
}

loadTasks();
