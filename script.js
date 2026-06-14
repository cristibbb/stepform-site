// Shared data
const shoes = [
  { id: 1, name: "Aero Runner", cat: "Sport", price: 349, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600" },
  { id: 2, name: "Classic Oxford", cat: "Eleganți", price: 549, img: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=600" },
  { id: 3, name: "Urban Boot", cat: "Ghete", price: 459, img: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=600" },
  { id: 4, name: "Mono Sneaker", cat: "Casual", price: 299, img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600" },
  { id: 5, name: "Soft Loafer", cat: "Casual", price: 379, img: "https://bananarepublicfactory.gapfactory.com/webcontent/0060/890/879/cn60890879.jpg" },
  { id: 6, name: "Trail Pro", cat: "Sport", price: 429, img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600" },
];

function renderCards(list, target) {
  target.innerHTML = list.map(s => `
    <div class="card">
      <img src="${s.img}" alt="${s.name}" loading="lazy">
      <div class="card-body">
        <div class="cat">${s.cat}</div>
        <h3>${s.name}</h3>
        <div class="price">${s.price} lei</div>
      </div>
    </div>
  `).join("");
}

// Home featured
const featured = document.getElementById("featured");
if (featured) renderCards(shoes.slice(0, 3), featured);

// Pantofi page with filter
const grid = document.getElementById("shoes-grid");
const filters = document.querySelectorAll(".filter");
if (grid) {
  renderCards(shoes, grid);
  filters.forEach(f => f.addEventListener("click", () => {
    filters.forEach(x => x.classList.remove("active"));
    f.classList.add("active");
    const cat = f.dataset.cat;
    renderCards(cat === "Toate" ? shoes : shoes.filter(s => s.cat === cat), grid);
  }));
}

// ===== Auth (localStorage) =====
const USERS_KEY = "stepform_users";
const SESSION_KEY = "stepform_session";

function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; }
  catch { return []; }
}
function saveUsers(u) { localStorage.setItem(USERS_KEY, JSON.stringify(u)); }
function setSession(email) { localStorage.setItem(SESSION_KEY, email); }
function getSession() { return localStorage.getItem(SESSION_KEY); }
function clearSession() { localStorage.removeItem(SESSION_KEY); }

function showMsg(form, text, type) {
  const old = form.parentNode.querySelector(".msg");
  if (old) old.remove();
  const box = document.createElement("div");
  box.className = "msg" + (type === "error" ? " msg-error" : "");
  box.textContent = text;
  form.parentNode.insertBefore(box, form);
}

// Contact (demo)
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    showMsg(contactForm, "Mulțumim! Mesajul a fost trimis.");
    contactForm.reset();
  });
}

// Register
const registerForm = document.getElementById("register-form");
if (registerForm) {
  registerForm.addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(registerForm);
    const nume = (fd.get("nume") || "").toString().trim();
    const email = (fd.get("email") || "").toString().trim().toLowerCase();
    const parola = (fd.get("parola") || "").toString();
    if (!nume || !email || parola.length < 6) {
      showMsg(registerForm, "Completează toate câmpurile (parolă min. 6 caractere).", "error");
      return;
    }
    const users = getUsers();
    if (users.some(u => u.email === email)) {
      showMsg(registerForm, "Există deja un cont cu acest email.", "error");
      return;
    }
    users.push({ nume, email, parola });
    saveUsers(users);
    setSession(email);
    showMsg(registerForm, "Cont creat! Redirecționare...");
    registerForm.reset();
    setTimeout(() => { window.location.href = "index.html"; }, 900);
  });
}

// Login
const loginForm = document.getElementById("login-form");
if (loginForm) {
  loginForm.addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(loginForm);
    const email = (fd.get("email") || "").toString().trim().toLowerCase();
    const parola = (fd.get("parola") || "").toString();
    const user = getUsers().find(u => u.email === email && u.parola === parola);
    if (!user) {
      showMsg(loginForm, "Email sau parolă incorectă.", "error");
      return;
    }
    setSession(email);
    showMsg(loginForm, "Autentificare reușită! Redirecționare...");
    setTimeout(() => { window.location.href = "index.html"; }, 700);
  });
}

// Header auth state
(function renderAuthNav() {
  const authBox = document.querySelector(".nav-auth");
  if (!authBox) return;
  const email = getSession();
  if (!email) return;
  const user = getUsers().find(u => u.email === email);
  const nume = user ? user.nume.split(" ")[0] : email;
  authBox.innerHTML =
    '<span class="nav-user">Salut, ' + nume + '</span>' +
    '<a class="btn btn-outline" href="#" id="logout-btn">Logout</a>';
  document.getElementById("logout-btn").addEventListener("click", e => {
    e.preventDefault();
    clearSession();
    window.location.href = "index.html";
  });
})();
