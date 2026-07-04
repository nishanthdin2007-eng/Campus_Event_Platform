const API_URL = '/api/events';

const form = document.getElementById('eventForm');
const eventsList = document.getElementById('eventsList');
let editingId = null;

function setFormMode(editing, eventData = null) {
  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.textContent = editing ? 'Save Changes' : 'Add Event';
  if (editing && eventData) {
    form.title.value = eventData.title || '';
    form.description.value = eventData.description || '';
    form.date.value = eventData.date || '';
    form.time.value = eventData.time || '';
    form.venue.value = eventData.venue || '';
    form.category.value = eventData.category || '';
    form.organiser.value = eventData.organiser || '';
  } else {
    form.reset();
  }
}

async function loadEvents() {
  try {
    const res = await fetch(API_URL);
    const events = await res.json();

    eventsList.innerHTML = events.map(event => `
      <div class="event-card">
        <h3>${event.title}</h3>
        <p>${event.description}</p>
        <p>${event.date} ${event.time} @ ${event.venue}</p>
        <p>Category: ${event.category}</p>
        <p>Organiser: ${event.organiser}</p>
        <div class="event-actions">
          <button class="edit-btn" data-id="${event._id}">Edit</button>
          <button class="delete-btn" data-id="${event._id}">Delete</button>
        </div>
      </div>
    `).join('');
  } catch (error) {
    eventsList.innerHTML = '<p>Unable to load events right now.</p>';
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  const method = editingId ? 'PUT' : 'POST';
  const url = editingId ? `${API_URL}/${editingId}` : API_URL;

  await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  editingId = null;
  setFormMode(false);
  loadEvents();
});

eventsList.addEventListener('click', async (event) => {
  const target = event.target;
  if (target.classList.contains('delete-btn')) {
    const id = target.getAttribute('data-id');
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    loadEvents();
  }

  if (target.classList.contains('edit-btn')) {
    const id = target.getAttribute('data-id');
    editingId = id;
    const res = await fetch(`${API_URL}/${id}`);
    const eventData = await res.json();
    setFormMode(true, eventData);
  }
});

setFormMode(false);
loadEvents();
