// Home Page – Categories
const categories = ["💻 IT", "📊 Marketing", "🎨 Design", "💰 Finance"];
const catList = document.getElementById("category-list");
if (catList) {
  categories.forEach(cat => {
    const li = document.createElement("li");
    li.textContent = cat;
    catList.appendChild(li);
  });
}

// Listings Page – Filter + Save
const jobs = [
  { title: "Frontend Developer", category: "IT", location: "Remote" },
  { title: "Marketing Executive", category: "Marketing", location: "New York" },
  { title: "UI/UX Designer", category: "Design", location: "San Francisco" },
  { title: "Financial Analyst", category: "Finance", location: "Chicago" },
  { title: "Backend Engineer", category: "Engineering", location: "Remote" },
  { title: "Sales Manager", category: "Sales", location: "London" },
  { title: "Product Designer", category: "Design", location: "Berlin" },
];


function renderJobs() {
  const container = document.getElementById("jobs-container");
  if (!container) return;

  const cat = document.getElementById("filter-category").value;
  const loc = document.getElementById("filter-location").value;
  container.innerHTML = '';

  jobs
    .filter(job => (!cat || job.category === cat) && (!loc || job.location === loc))
    .forEach(job => {
      const div = document.createElement("div");
      div.className = "job-card";
      div.innerHTML = `
        <h3>${job.title}</h3>
        <p>${job.category} | ${job.location}</p>
        <button onclick="saveJob('${job.title}')">💾 Save Job</button>
      `;
      container.appendChild(div);
    });
}

function saveJob(title) {
  let saved = JSON.parse(localStorage.getItem("savedJobs") || "[]");
  if (!saved.includes(title)) {
    saved.push(title);
    localStorage.setItem("savedJobs", JSON.stringify(saved));
    alert("✅ Job saved!");
  } else {
    alert("⚠️ Job already saved!");
  }
}

document.getElementById("filter-category")?.addEventListener("change", renderJobs);
document.getElementById("filter-location")?.addEventListener("change", renderJobs);
document.addEventListener("DOMContentLoaded", renderJobs);

// Job Details – Resume Validation
document.getElementById("resume-form")?.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const file = document.getElementById("resume").files[0];
  const msg = document.getElementById("form-msg");

  if (!name || !email || !file) {
    msg.textContent = "⚠️ All fields required.";
    return;
  }

  const validTypes = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
  if (!validTypes.includes(file.type)) {
    msg.textContent = "❌ Invalid file type.";
    return;
  }

  if (file.size > 2 * 1024 * 1024) {
    msg.textContent = "❌ File too large (max 2MB).";
    return;
  }

  msg.textContent = "✅ Application submitted!";
});

// Auth Page – Toggle + Validation
function toggleAuth(form) {
  document.getElementById("login-form").classList.toggle("hidden", form !== "login");
  document.getElementById("register-form").classList.toggle("hidden", form !== "register");
}

document.getElementById("login-form")?.addEventListener("submit", e => {
  e.preventDefault();
  const email = document.getElementById("login-email").value.trim();
  const pass = document.getElementById("login-password").value.trim();
  document.getElementById("login-msg").textContent =
    email && pass ? "✅ Login successful!" : "⚠️ All fields required.";
});
 
document.getElementById("register-form")?.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("register-name").value.trim();
  const email = document.getElementById("register-email").value.trim();
  const pass = document.getElementById("register-password").value.trim();
  document.getElementById("register-msg").textContent =
    name && email && pass ? "✅ Registration successful!" : "⚠️ All fields required.";
});
