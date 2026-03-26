// CURSOR
const cursorDot = document.getElementById("cursorDot");
document.addEventListener("mousemove", e => {
  cursorDot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
});

// STATS COUNTER
const stats = document.querySelectorAll(".stat-num");
stats.forEach(stat => {
  const target = +stat.getAttribute("data-target");
  let count = 0;
  const step = target / 100;
  const interval = setInterval(() => {
    count += step;
    if (count >= target) {
      stat.textContent = target;
      clearInterval(interval);
    } else {
      stat.textContent = Math.floor(count);
    }
  }, 20);
});

// SKILLS GRID
const skills = [
  { name: "Python", icon: "🐍", tag: "Programming" },
  { name: "TensorFlow", icon: "🤖", tag: "ML Framework" },
  { name: "PyTorch", icon: "🔥", tag: "ML Framework" },
  { name: "JavaScript", icon: "✨", tag: "Web Dev" },
  { name: "SQL", icon: "💾", tag: "Database" },
  { name: "Docker", icon: "🐳", tag: "DevOps" },
  { name: "Git", icon: "🌿", tag: "Version Control" },
  { name: "React", icon: "⚛️", tag: "Frontend" }
];

const skillsGrid = document.getElementById("skillsGrid");
skills.forEach(skill => {
  const div = document.createElement("div");
  div.classList.add("skill-item");
  div.innerHTML = `
    <div class="skill-icon">${skill.icon}</div>
    <div class="skill-name">${skill.name}</div>
    <div class="skill-tag">${skill.tag}</div>
  `;
  skillsGrid.appendChild(div);
});

// CONTACT FORM
document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const formStatus = document.getElementById("formStatus");

  if (!name || !email || !message) {
    formStatus.textContent = "Please fill in all fields.";
    return;
  }

  try {
    const res = await fetch("/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message })
    });

    const data = await res.json();

    if (res.ok && data.success) {
      formStatus.textContent = "Message sent successfully!";
      e.target.reset();
    } else {
      formStatus.textContent = data.error || "Failed to send message.";
    }
  } catch (err) {
    console.error(err);
    formStatus.textContent = "Failed to send message. Please try again.";
  }
});