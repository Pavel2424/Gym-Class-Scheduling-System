/* ================= DATA ================= */
const classes = [];

/* ================= CREATE CLASS ================= */
function createClass() {
  const name = className.value.trim();
  const date = classDate.value;
  const time = classTime.value;
  const cap = +capacity.value;

  if (!name || !date || !time || cap <= 0) {
    alert("Fill all class fields");
    return;
  }

  classes.push({
    id: crypto.randomUUID(),
    name,
    date,
    time,
    capacity: cap,
    members: [],
  });

  render();
}

/* ================= ENROLL ================= */
function enroll(id) {
  const member = memberName.value.trim();
  if (!member) {
    alert("Enter member name");
    return;
  }

  const gymClass = classes.find((c) => c.id === id);

  if (gymClass.members.length >= gymClass.capacity) {
    alert("Class is full");
    return;
  }

  if (gymClass.members.includes(member)) {
    alert("Already enrolled");
    return;
  }

  gymClass.members.push(member);
  render();
}

/* ================= RENDER ================= */
function render() {
  schedule.innerHTML = "";

  classes.forEach((c) => {
    const remaining = c.capacity - c.members.length;

    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <strong>${c.name}</strong><br>
      📅 ${c.date}<br>
      ⏰ ${c.time}<br><br>
      👥 ${c.members.length} / ${c.capacity} enrolled<br>
      <span class="status">
        ${remaining > 0 ? `✅ ${remaining} spots left` : "❌ Full"}
      </span><br><br>
      <button class="enroll" ${remaining === 0 ? "disabled" : ""}
        onclick="enroll('${c.id}')">
        Join Class
      </button>
    `;

    schedule.appendChild(card);
  });
}
