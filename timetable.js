let timetable = JSON.parse(localStorage.getItem("timetable")) || [];
let editIndex = null;

window.onload = () => renderTable();

function openForm() {
  document.getElementById("formPanel").style.right = "0";
}

function closeForm() {
  document.getElementById("formPanel").style.right = "-350px";
}

function addEntry() {
  let subject = document.getElementById("subject").value;
  let time = document.getElementById("time").value;
  let day = document.getElementById("day").value;

  if (!subject || !time) return alert("Fill all fields");

  timetable.push({ day, time, subject });

  saveAndRender();
  closeForm();
}

function deleteEntry(i) {
  timetable.splice(i, 1);
  saveAndRender();
}

function editEntry(i) {
  editIndex = i;
  let e = timetable[i];

  document.getElementById("editSubject").value = e.subject;
  document.getElementById("editTime").value = e.time;
  document.getElementById("editDay").value = e.day;

  document.getElementById("editModal").style.display = "block";
}

function closeModal() {
  document.getElementById("editModal").style.display = "none";
}

function saveEdit() {
  let updated = {
    subject: document.getElementById("editSubject").value,
    time: document.getElementById("editTime").value,
    day: document.getElementById("editDay").value
  };

  timetable[editIndex] = updated;
  saveAndRender();
  closeModal();
}

// Sort by day and time
function sortTimetable() {
  const daysOrder = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
  timetable.sort((a,b) => {
    return daysOrder.indexOf(a.day) - daysOrder.indexOf(b.day) ||
           a.time.localeCompare(b.time);
  });
}

function saveAndRender() {
  sortTimetable();
  localStorage.setItem("timetable", JSON.stringify(timetable));
  renderTable();
}

function renderTable() {
  const body = document.getElementById("table-body");
  body.innerHTML = "";

  timetable.forEach((e, i) => {
    body.innerHTML += `
      <tr>
        <td>${e.day}</td>
        <td>${e.time}</td>
        <td>${e.subject}</td>
        <td>
          <button class="action-btn edit-btn" onclick="editEntry(${i})">Edit</button>
          <button class="action-btn delete-btn" onclick="deleteEntry(${i})">Delete</button>
        </td>
      </tr>
    `;
  });
}