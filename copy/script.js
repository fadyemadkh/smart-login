let mode = "login";
const fields = document.getElementById("fields");
const title = document.getElementById("title");
const toggleText = document.getElementById("toggleText");
const toggleBtn = document.getElementById("toggleBtn");
const submitBtn = document.getElementById("submitBtn");
const msgBox = document.getElementById("msgBox");
const form = document.getElementById("form");

render();

function render() {
  fields.innerHTML = "";
  msgBox.innerHTML = "";

  if (mode === "login") {
    title.textContent = "Sign in";
    toggleText.textContent = "Don't have an account?";
    toggleBtn.textContent = "Create";
    submitBtn.textContent = "Sign in";
    addField("email", "Email", "email");
    addField("password", "Password", "password");
  } else {
    title.textContent = "Create account";
    toggleText.textContent = "Already have an account?";
    toggleBtn.textContent = "Sign in";
    submitBtn.textContent = "Create";
    addField("name", "Full name", "text");
    addField("email", "Email", "email");
    addField("password", "Password", "password");
    addField("password2", "Confirm password", "password");
  }
}

function addField(id, labelText, type) {
  const label = document.createElement("label");
  label.textContent = labelText;
  const input = document.createElement("input");
  input.id = id;
  input.type = type;
  fields.appendChild(label);
  fields.appendChild(input);
}

toggleBtn.onclick = () => {
  mode = mode === "login" ? "register" : "login";
  render();
};

function msg(text, type = "error") {
  msgBox.innerHTML = `<div class="msg ${type}">${text}</div>`;
}

const KEY = "simple_users_db";
const load = () => JSON.parse(localStorage.getItem(KEY) || "{}");
const save = (obj) => localStorage.setItem(KEY, JSON.stringify(obj));

form.onsubmit = (e) => {
  e.preventDefault();
  const f = {};
  document.querySelectorAll("input").forEach((i) => (f[i.id] = i.value.trim()));
  const db = load();

  if (mode === "login") {
    const user = Object.values(db).find((u) => u.email === f.email);
    if (!user) return msg("Email not found");
    if (user.password !== f.password) return msg("Wrong password");

    
    localStorage.setItem("username", user.name);
    window.location.href = "welcome.html";
    return;
  }


  if (!f.name || !f.email || !f.password || !f.password2)
    return msg("Fill all fields");

  if (f.password !== f.password2)
    return msg("Passwords do not match");

  const exists = Object.values(db).some((u) => u.email === f.email);
  if (exists) return msg("Email already exists");

  const id = "u" + Date.now();
  db[id] = { id, name: f.name, email: f.email, password: f.password };
  save(db);

  msg("Account created!", "ok");

  mode = "login";
  render();
};
