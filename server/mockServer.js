// server/mockServer.js
const express = require('express');

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const PORT = process.env.PORT || 3000;

// --- In-memory "DB"
const catalog = [
  { id: 1, name: 'Laptop Pro 14' },
  { id: 2, name: 'Noise-canceling Headphones' },
  { id: 3, name: 'Mechanical Keyboard' },
  { id: 4, name: 'Travel Mug' }
];

function page(title, body) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <title>${title}</title>
</head>
<body>
  <header><h1>Mock Shop</h1><nav>
    <a href="/">Home</a> |
    <a href="/login">Login</a> |
    <a href="/search">Search</a> |
    <a href="/checkout">Checkout</a> |
    <a href="/profile">Profile</a>
  </nav><hr/></header>
  ${body}
</body>
</html>`;
}

// --- Helpers
function parseCookies(req) {
  const header = req.headers.cookie || '';
  return Object.fromEntries(header.split(';').map(c => c.trim().split('=').map(decodeURIComponent)).filter(x => x[0]));
}

function setAuth(res, email) {
  res.setHeader('Set-Cookie', [
    `token=${encodeURIComponent('ok')}; Path=/`,
    `email=${encodeURIComponent(email || 'tester@example.com')}; Path=/`
  ]);
}

// --- Routes: pages
app.get('/', (req, res) => {
  res.send(page("Home", `
    <p>Welcome to the Mock Shop.</p>
    <p data-test="home-cta">Run E2E tests against this local mock.</p>
  `));
});

app.get('/login', (req, res) => {
  res.send(page("Login", `
    <form id="loginForm" method="post" action="/login">
      <label for="email">Email</label>
      <input id="email" name="email" type="email" aria-label="Email"/>
      <label for="password">Password</label>
      <input id="password" name="password" type="password" aria-label="Password"/>
      <button type="submit">Sign In</button>
    </form>
    <script>
      const form = document.getElementById('loginForm');
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const payload = { email: formData.get('email'), password: formData.get('password') };
        const res = await fetch('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        if (res.ok) { window.location.href = '/profile'; } else { alert('Login failed'); }
      });
    </script>
  `));
});

app.get('/profile', (req, res) => {
  const cookies = parseCookies(req);
  if (!cookies.token) {
    res.status(401).send(page("Unauthorized", `<p>Not signed in. <a href="/login">Login</a></p>`));
    return;
  }
  const email = cookies.email || 'tester@example.com';
  res.send(page("Profile", `
    <p data-test="profile-email">${email}</p>
    <p>Profile page.</p>
  `));
});

app.get('/search', (req, res) => {
  res.send(page("Search", `
    <label for="q">Search</label>
    <input id="q" type="text" aria-label="Search"/>
    <button id="doSearch">Search</button>
    <ul id="results"></ul>
    <script>
      const btn = document.getElementById('doSearch');
      btn.addEventListener('click', async () => {
        const q = document.getElementById('q').value;
        const res = await fetch('/api/search?q=' + encodeURIComponent(q));
        const data = await res.json();
        const ul = document.getElementById('results');
        ul.innerHTML = '';
        data.items.forEach(it => {
          const li = document.createElement('li');
          li.textContent = it.name;
          ul.appendChild(li);
        });
      });
    </script>
  `));
});

app.get('/checkout', (req, res) => {
  res.send(page("Checkout", `
    <form id="checkoutForm">
      <label for="name">Full name</label>
      <input id="name" name="name" aria-label="Full name"/>
      <label for="address">Address</label>
      <input id="address" name="address" aria-label="Address"/>
      <button type="submit">Place Order</button>
    </form>
    <script>
      const form = document.getElementById('checkoutForm');
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const payload = { name: document.getElementById('name').value, address: document.getElementById('address').value };
        const res = await fetch('/api/order', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        const data = await res.json();
        window.location.href = '/order/' + data.id;
      });
    </script>
  `));
});

app.get('/order/:id', (req, res) => {
  res.send(page("Order", `
    <h2 id="orderTitle">Order #${req.params.id}</h2>
    <p>Thanks for your purchase.</p>
  `));
});

// --- API
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.post('/api/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'missing credentials' });
  }
  setAuth(res, email);
  return res.json({ token: 'ok', email });
});

app.get('/api/search', (req, res) => {
  const q = (req.query.q || '').toString().toLowerCase();
  const items = catalog.filter(it => it.name.toLowerCase().includes(q));
  res.json({ items });
});

let nextOrderId = 1001;
app.post('/api/order', (req, res) => {
  const id = nextOrderId++;
  res.json({ id, ok: true });
});

// --- Start
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Mock server listening on http://localhost:${PORT}`);
  });
} else {
  module.exports = app;
}
