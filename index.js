/* ============================================================
   EventIndia — app.js
   Full functional JS: routing, data, auth, CRUD, etc.
   ============================================================ */

// ============================================================
// DATA STORE
// ============================================================

const EVENTS_DATA = [
  {
    id: 1,
    name: "India Health Expo 2024",
    date: "2024-05-24",
    endDate: "2024-05-26",
    time: "10:00 AM – 06:00 PM",
    location: "Pragati Maidan, New Delhi",
    city: "New Delhi",
    state: "Delhi",
    category: "Health",
    organizer: "Health Expo India Pvt. Ltd.",
    website: "www.indiahealthexpo.com",
    phone: "+91 98765 43210",
    email: "info@indiahealthexpo.com",
    visitors: "15,000+",
    type: "Exhibition",
    icon: "🏥",
    about: "India Health Expo is one of the largest healthcare exhibitions in India showcasing the latest innovations in medical equipment, hospital infrastructure, diagnostics, and more.",
    tags: ["Healthcare", "Medical Equipment", "Hospital", "Diagnostics", "Pharma"],
    rating: 4.5,
    status: "Upcoming",
    exhibitors: [
      { name: "Medtronic India", booth: "A-101" },
      { name: "Philips Healthcare", booth: "B-205" },
      { name: "Siemens Healthineers", booth: "C-310" },
    ],
    speakers: [
      { name: "Dr. Ravi Kumar", topic: "Future of Diagnostics in India" },
      { name: "Ms. Priya Sharma", topic: "AI in Healthcare" },
    ],
    feedback: []
  },
  {
    id: 2,
    name: "Food & Bev India 2024",
    date: "2024-05-30",
    endDate: "2024-06-01",
    time: "09:00 AM – 07:00 PM",
    location: "BEC, Bangalore",
    city: "Bangalore",
    state: "Karnataka",
    category: "Food & Bev",
    organizer: "FoodEx Events Pvt. Ltd.",
    website: "www.foodbevIndia.com",
    phone: "+91 80 1234 5678",
    email: "info@foodbev.in",
    visitors: "25,000+",
    type: "Trade Show",
    icon: "🍽️",
    about: "India's premier food and beverage trade exhibition connecting manufacturers, distributors, and retailers across the country. Covering FMCG, processed foods, beverages, and packaging.",
    tags: ["FMCG", "Food Processing", "Beverages", "Packaging", "Retail"],
    rating: 4.7,
    status: "Upcoming",
    exhibitors: [
      { name: "Nestle India", booth: "D-10" },
      { name: "PepsiCo India", booth: "E-22" },
    ],
    speakers: [
      { name: "Mr. Arun Joshi", topic: "Trends in Food Packaging" },
    ],
    feedback: []
  },
  {
    id: 3,
    name: "PrintTech India 2024",
    date: "2024-06-05",
    endDate: "2024-06-07",
    time: "10:00 AM – 06:00 PM",
    location: "Bombay Exhibition Center, Mumbai",
    city: "Mumbai",
    state: "Maharashtra",
    category: "Printer & Publishing",
    organizer: "Print Media India",
    website: "www.printtechindia.com",
    phone: "+91 22 9876 5432",
    email: "info@printtech.in",
    visitors: "10,000+",
    type: "Conference & Exhibition",
    icon: "🖨️",
    about: "PrintTech India brings together the printing, publishing and packaging industry under one roof. Featuring the latest digital presses, inks, substrates, and software solutions.",
    tags: ["Digital Printing", "Publishing", "Ink", "Substrates", "Press"],
    rating: 4.2,
    status: "Upcoming",
    exhibitors: [
      { name: "HP India", booth: "F-01" },
      { name: "Epson India", booth: "F-08" },
    ],
    speakers: [
      { name: "Mr. Suresh Patel", topic: "Digital Transformation in Print" },
    ],
    feedback: []
  },
  {
    id: 4,
    name: "PackPlus Expo 2024",
    date: "2024-06-12",
    endDate: "2024-06-14",
    time: "10:00 AM – 05:00 PM",
    location: "India Expo Centre, Greater Noida",
    city: "Greater Noida",
    state: "Delhi",
    category: "Packaging",
    organizer: "PackPlus Events",
    website: "www.packplusexpo.com",
    phone: "+91 120 4567890",
    email: "info@packplus.in",
    visitors: "30,000+",
    type: "Expo",
    icon: "📦",
    about: "PackPlus is South Asia's largest packaging, processing, printing and converting exhibition attracting brands, manufacturers and suppliers from across Asia.",
    tags: ["Packaging", "Processing", "Converting", "Supply Chain", "Labelling"],
    rating: 4.8,
    status: "Upcoming",
    exhibitors: [
      { name: "ITC Limited", booth: "G-100" },
      { name: "Uflex Ltd.", booth: "G-102" },
    ],
    speakers: [
      { name: "Ms. Nisha Agarwal", topic: "Sustainable Packaging in 2024" },
    ],
    feedback: []
  },
  {
    id: 5,
    name: "Meditech India 2024",
    date: "2024-06-18",
    endDate: "2024-06-20",
    time: "09:30 AM – 06:30 PM",
    location: "Hitex Exhibition Center, Hyderabad",
    city: "Hyderabad",
    state: "Telangana",
    category: "Medical Devices",
    organizer: "Meditech Events",
    website: "www.meditechindia.com",
    phone: "+91 40 98765432",
    email: "info@meditech.in",
    visitors: "8,000+",
    type: "Exhibition",
    icon: "💊",
    about: "Meditech India is the definitive platform for medical device companies to connect with hospitals, healthcare chains, and procurement teams across South India.",
    tags: ["Medical Devices", "Surgicals", "Diagnostics", "Biotech"],
    rating: 4.3,
    status: "Upcoming",
    exhibitors: [],
    speakers: [],
    feedback: []
  },
  {
    id: 6,
    name: "EduTech Summit 2024",
    date: "2024-07-10",
    endDate: "2024-07-11",
    time: "09:00 AM – 05:00 PM",
    location: "Chennai Trade Centre, Chennai",
    city: "Chennai",
    state: "Tamil Nadu",
    category: "Education",
    organizer: "EduFair India",
    website: "www.edutech.in",
    phone: "+91 44 1234 5678",
    email: "info@edutech.in",
    visitors: "12,000+",
    type: "Summit",
    icon: "📚",
    about: "EduTech Summit connects educational institutions, ed-tech startups, publishers and educators to shape the future of learning in India.",
    tags: ["EdTech", "E-Learning", "Higher Education", "STEM"],
    rating: 4.1,
    status: "Upcoming",
    exhibitors: [],
    speakers: [],
    feedback: []
  }
];

let eventsData = [...EVENTS_DATA];

const USERS_DATA = [
  { id: 1, name: "ABC Medical Pvt. Ltd.", email: "abc@medical.in", password: "pass123", company: "ABC Medical Pvt. Ltd.", role: "exhibitor" },
  { id: 2, name: "Admin User", email: "admin@eventindia.in", password: "admin123", company: "EventIndia", role: "admin" },
  { id: 3, name: "Visitor One", email: "visitor@email.com", password: "visit123", company: "", role: "user" },
];

let usersData = [...USERS_DATA];

let boothRequests = [
  { id: 1, exhibitor: "ABC Medical Pvt. Ltd.", event: "India Health Expo 2024", eventId: 1, date: "10 May 2024", status: "Approved", boothSize: "6x3m" },
  { id: 2, exhibitor: "Print World Pvt. Ltd.", event: "PrintTech India 2024", eventId: 3, date: "09 May 2024", status: "Pending", boothSize: "3x3m" },
  { id: 3, exhibitor: "Pack Solutions", event: "PackPlus Expo 2024", eventId: 4, date: "08 May 2024", status: "Approved", boothSize: "9x3m" },
];

let currentUser = null;
let interestedEvents = [];
let currentEventId = null;

// ============================================================
// PAGE ROUTING
// ============================================================

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Update nav active state
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.dataset.page === pageId) link.classList.add('active');
  });

  // Page-specific init
  if (pageId === 'home') renderHomeEvents();
  if (pageId === 'events') renderEvents();
  if (pageId === 'dashboard') initDashboard();
  if (pageId === 'admin') initAdmin();
}

// ============================================================
// SEARCH
// ============================================================

function doHeroSearch() {
  const q = document.getElementById('heroSearch').value;
  const city = document.getElementById('heroCity').value;
  const state = document.getElementById('heroState').value;
  const date = document.getElementById('heroDate').value;

  // Set filters and navigate to events page
  if (q) document.getElementById('eventsSearch').value = q;
  if (city) document.getElementById('filterCity').value = city;
  if (state) document.getElementById('filterState').value = state;
  if (date) document.getElementById('filterDate').value = date;

  showPage('events');
  renderEvents();
}

function filterByCategory(cat) {
  document.getElementById('filterCategory').value = cat;
  showPage('events');
  renderEvents();
}

// ============================================================
// RENDER HOME EVENTS (grid, 4 cards)
// ============================================================

function renderHomeEvents() {
  const grid = document.getElementById('homeEventGrid');
  if (!grid) return;
  grid.innerHTML = eventsData.slice(0, 4).map(e => eventCard(e)).join('');
}

function eventCard(e) {
  const d = new Date(e.date);
  const day = d.getDate();
  const mon = d.toLocaleString('en', { month: 'short' }).toUpperCase();
  const tagColor = e.category === 'Health' || e.category === 'Medical Devices' ? '' : (e.category === 'Food & Bev' ? 'green' : 'blue');
  return `
    <div class="event-card" onclick="openEventDetail(${e.id})">
      <div class="event-card-img">
        <div class="event-card-date-badge">${day} ${mon}</div>
        ${e.icon}
      </div>
      <div class="event-card-body">
        <h4>${e.name}</h4>
        <p>📍 ${e.location}</p>
        <div class="event-card-footer">
          <span class="tag-badge ${tagColor}">${e.category}</span>
          <button class="btn-view" onclick="event.stopPropagation(); openEventDetail(${e.id})">View Details</button>
        </div>
      </div>
    </div>
  `;
}

// ============================================================
// RENDER EVENTS PAGE (list)
// ============================================================

function renderEvents() {
  const container = document.getElementById('eventsListContainer');
  if (!container) return;

  const q = (document.getElementById('eventsSearch')?.value || '').toLowerCase();
  const city = document.getElementById('filterCity')?.value || '';
  const state = document.getElementById('filterState')?.value || '';
  const date = document.getElementById('filterDate')?.value || '';
  const cat = document.getElementById('filterCategory')?.value || '';

  let filtered = eventsData.filter(e => {
    if (q && !e.name.toLowerCase().includes(q) && !e.category.toLowerCase().includes(q) && !e.location.toLowerCase().includes(q)) return false;
    if (city && !e.city.includes(city)) return false;
    if (state && !e.state.includes(state)) return false;
    if (date && e.date < date) return false;
    if (cat && e.category !== cat) return false;
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = '<p class="empty-state">No events found matching your filters.</p>';
    return;
  }

  container.innerHTML = filtered.map(e => {
    const d = new Date(e.date);
    const day = d.getDate();
    const mon = d.toLocaleString('en', { month: 'short' }).toUpperCase();
    const isInterested = interestedEvents.includes(e.id);
    return `
      <div class="event-list-item">
        <div class="event-list-date">
          <div class="day">${day}</div>
          <div class="mon">${mon}</div>
        </div>
        <div class="event-list-info" onclick="openEventDetail(${e.id})" style="cursor:pointer;">
          <h4>${e.name}</h4>
          <p>📍 ${e.location} &nbsp;|&nbsp; 🏷️ ${e.category}</p>
        </div>
        <div class="event-list-actions">
          <span class="tag-badge">${e.status}</span>
          <button class="btn-interest ${isInterested ? 'active' : ''}" onclick="toggleInterest(${e.id})">
            ${isInterested ? '❤️ Interested' : '🤍 Interest'}
          </button>
          <button class="btn-view" onclick="openEventDetail(${e.id})">View Details</button>
        </div>
      </div>
    `;
  }).join('');
}

function clearFilters() {
  document.getElementById('eventsSearch').value = '';
  document.getElementById('filterCity').value = '';
  document.getElementById('filterState').value = '';
  document.getElementById('filterDate').value = '';
  document.getElementById('filterCategory').value = '';
  renderEvents();
}

function toggleInterest(id) {
  if (!currentUser) { showModal('loginModal'); return; }
  if (interestedEvents.includes(id)) {
    interestedEvents = interestedEvents.filter(i => i !== id);
    showToast('Removed from interested events');
  } else {
    interestedEvents.push(id);
    showToast('Marked as interested!');
  }
  renderEvents();
}

// ============================================================
// EVENT DETAIL PAGE
// ============================================================

function openEventDetail(id) {
  const e = eventsData.find(ev => ev.id === id);
  if (!e) return;
  currentEventId = id;

  document.getElementById('detailBreadcrumb').textContent = `Home › Events › ${e.name}`;

  const d1 = new Date(e.date);
  const d2 = new Date(e.endDate);
  const fmt = d => d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

  const exhibitorRows = e.exhibitors.length > 0
    ? `<table class="dash-table">
        <thead><tr><th>Company</th><th>Booth</th></tr></thead>
        <tbody>${e.exhibitors.map(ex => `<tr><td>${ex.name}</td><td>${ex.booth}</td></tr>`).join('')}</tbody>
      </table>`
    : '<p style="color:var(--text-muted)">No exhibitor information available yet.</p>';

  const speakerRows = e.speakers.length > 0
    ? e.speakers.map(s => `<div style="padding:12px 0;border-bottom:1px solid var(--border)">
        <strong>${s.name}</strong><br><span style="font-size:13px;color:var(--text-muted)">${s.topic}</span>
      </div>`).join('')
    : '<p style="color:var(--text-muted)">No speaker information available yet.</p>';

  const feedbackHtml = `
    <div id="feedbackList">${e.feedback.length === 0 ? '<p style="color:var(--text-muted)">No feedback yet.</p>' : e.feedback.map(f => `<div style="padding:12px;background:var(--light-gray);border-radius:8px;margin-bottom:10px"><strong>${f.user}</strong>: ${f.text}</div>`).join('')}</div>
    <div style="margin-top:16px;display:flex;gap:10px">
      <input type="text" id="feedbackInput" placeholder="Leave your feedback..." style="flex:1;border:1px solid var(--border);border-radius:8px;padding:10px;outline:none;font-size:13px" />
      <button onclick="submitFeedback(${id})" style="padding:10px 18px;background:var(--saffron);color:white;border:none;border-radius:8px;font-weight:700;cursor:pointer">Submit</button>
    </div>
  `;

  document.getElementById('detailContent').innerHTML = `
    <div class="detail-main">
      <div class="detail-hero-img">${e.icon}</div>
      <div style="display:flex;gap:10px;align-items:center;margin-bottom:12px">
        <span class="status-badge status-${e.status.toLowerCase()}">${e.status}</span>
        <span class="tag-badge">${e.category}</span>
      </div>
      <h1 class="detail-title">${e.name}</h1>
      <div class="detail-meta">
        <span class="detail-meta-item">📅 ${fmt(d1)} – ${fmt(d2)}</span>
        <span class="detail-meta-item">🕐 ${e.time}</span>
        <span class="detail-meta-item">📍 ${e.location}</span>
        <span class="detail-meta-item">⭐ ${e.rating}/5</span>
      </div>
      <div class="detail-tabs">
        <div class="detail-tab active" onclick="switchDetailTab('about-tab', this)">About</div>
        <div class="detail-tab" onclick="switchDetailTab('exhibitors-tab', this)">Exhibitors</div>
        <div class="detail-tab" onclick="switchDetailTab('speakers-tab', this)">Speakers</div>
        <div class="detail-tab" onclick="switchDetailTab('feedback-tab', this)">Feedback</div>
      </div>
      <div class="detail-tab-content active" id="about-tab">
        <p style="line-height:1.8;color:var(--text-muted)">${e.about}</p>
        <div class="tags-row">${e.tags.map(t => `<span class="tag-chip">${t}</span>`).join('')}</div>
      </div>
      <div class="detail-tab-content" id="exhibitors-tab">${exhibitorRows}</div>
      <div class="detail-tab-content" id="speakers-tab">${speakerRows}</div>
      <div class="detail-tab-content" id="feedback-tab">${feedbackHtml}</div>
    </div>
    <div class="detail-sidebar">
      <div class="sidebar-card">
        <button class="btn-booth" onclick="openBoothRequest(${e.id})">🏪 Request a Booth</button>
        <button class="btn-interest-full" onclick="toggleInterest(${e.id})" id="detailInterestBtn">
          ${interestedEvents.includes(e.id) ? '❤️ Interested' : '🤍 Mark Interested'}
        </button>
      </div>
      <div class="sidebar-card">
        <h4>Event Info</h4>
        <div class="sidebar-info-row"><strong>Event Type</strong><span>${e.type}</span></div>
        <div class="sidebar-info-row"><strong>Expected Visitors</strong><span>${e.visitors}</span></div>
        <div class="sidebar-info-row"><strong>Organizer</strong><span>${e.organizer}</span></div>
        <div class="sidebar-info-row"><strong>Phone</strong><span>${e.phone}</span></div>
        <div class="sidebar-info-row"><strong>Email</strong><span>${e.email}</span></div>
        <div class="sidebar-info-row"><strong>Website</strong><span><a href="#" style="color:var(--saffron)">${e.website}</a></span></div>
      </div>
      <div class="sidebar-card">
        <h4>Share Event</h4>
        <div style="display:flex;gap:10px;font-size:22px">
          <a href="#" onclick="shareEvent('facebook')">📘</a>
          <a href="#" onclick="shareEvent('twitter')">🐦</a>
          <a href="#" onclick="shareEvent('linkedin')">💼</a>
          <a href="#" onclick="shareEvent('whatsapp')">💬</a>
        </div>
      </div>
    </div>
  `;

  showPage('detail');
}

function switchDetailTab(tabId, el) {
  document.querySelectorAll('.detail-tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.detail-tab').forEach(t => t.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
  el.classList.add('active');
}

function submitFeedback(eventId) {
  if (!currentUser) { showModal('loginModal'); return; }
  const input = document.getElementById('feedbackInput');
  if (!input.value.trim()) return;
  const ev = eventsData.find(e => e.id === eventId);
  ev.feedback.push({ user: currentUser.name, text: input.value.trim() });
  showToast('Feedback submitted!');
  openEventDetail(eventId);
}

function shareEvent(platform) {
  showToast(`Sharing on ${platform}... (demo)`);
}

function openBoothRequest(eventId) {
  if (!currentUser) {
    showToast('Please login to request a booth');
    showModal('loginModal');
    return;
  }
  const ev = eventsData.find(e => e.id === eventId);
  document.getElementById('boothEventName').textContent = 'Event: ' + ev.name;
  showModal('boothModal');
}

function submitBoothRequest() {
  const company = document.getElementById('boothCompany').value;
  const email = document.getElementById('boothEmail').value;
  const size = document.getElementById('boothSize').value;
  if (!company || !email) { showToast('Please fill all required fields'); return; }

  const ev = eventsData.find(e => e.id === currentEventId);
  const newReq = {
    id: boothRequests.length + 1,
    exhibitor: company,
    event: ev.name,
    eventId: currentEventId,
    date: new Date().toLocaleDateString('en-IN'),
    status: 'Pending',
    boothSize: size
  };
  boothRequests.push(newReq);
  closeModal('boothModal');
  showToast('Booth request submitted successfully!');

  // Clear form
  document.getElementById('boothCompany').value = '';
  document.getElementById('boothEmail').value = '';
  document.getElementById('boothMessage').value = '';
}

// ============================================================
// AUTH
// ============================================================

function doLogin() {
  const email = document.getElementById('loginUsername').value.trim();
  const pass = document.getElementById('loginPassword').value;

  if (!email || !pass) { showToast('Please enter email and password'); return; }

  const user = usersData.find(u => (u.email === email || u.name === email) && u.password === pass);
  if (!user) { showToast('Invalid credentials. Try again.'); return; }

  currentUser = user;
  closeModal('loginModal');
  showToast(`Welcome back, ${user.name}!`);
  updateNavForUser();

  // Redirect based on role
  setTimeout(() => {
    if (user.role === 'admin') showPage('admin');
    else showPage('dashboard');
  }, 500);
}

function doRegister() {
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const pass = document.getElementById('regPassword').value;
  const company = document.getElementById('regCompany').value.trim();
  const role = document.getElementById('regRole').value;

  if (!name || !email || !pass) { showToast('Please fill all required fields'); return; }
  if (usersData.find(u => u.email === email)) { showToast('Email already registered!'); return; }

  const newUser = { id: usersData.length + 1, name, email, password: pass, company, role };
  usersData.push(newUser);
  currentUser = newUser;
  closeModal('registerModal');
  showToast(`Account created! Welcome, ${name}!`);
  updateNavForUser();

  setTimeout(() => {
    if (role === 'admin') showPage('admin');
    else showPage('dashboard');
  }, 500);
}

function logoutUser() {
  currentUser = null;
  interestedEvents = [];
  updateNavForUser();
  showPage('home');
  showToast('Logged out successfully');
}

function updateNavForUser() {
  const actions = document.querySelector('.nav-actions');
  if (currentUser) {
    actions.innerHTML = `
      <span style="font-size:13px;font-weight:600;color:var(--text-muted)">${currentUser.name.split(' ')[0]}</span>
      <a href="#" class="btn-login" onclick="${currentUser.role === 'admin' ? "showPage('admin')" : "showPage('dashboard')"}">Dashboard</a>
      <a href="#" class="btn-register" onclick="logoutUser()">Logout</a>
    `;
  } else {
    actions.innerHTML = `
      <a href="#" class="btn-login" onclick="showModal('loginModal')">Login</a>
      <a href="#" class="btn-register" onclick="showModal('registerModal')">Register</a>
      <button class="hamburger" id="hamburger" onclick="toggleMenu()">&#9776;</button>
    `;
  }
}

// ============================================================
// DASHBOARD (Exhibitor / User)
// ============================================================

function initDashboard() {
  if (!currentUser) { showPage('home'); return; }

  document.getElementById('dashWelcome').textContent = `Welcome back, ${currentUser.name}`;

  const myReqs = boothRequests.filter(r => r.exhibitor === currentUser.name || r.exhibitor === currentUser.company);

  document.getElementById('kpiSubmitted').textContent = myReqs.length;
  document.getElementById('kpiApproved').textContent = myReqs.filter(r => r.status === 'Approved').length;
  document.getElementById('kpiPending').textContent = myReqs.filter(r => r.status === 'Pending').length;
  document.getElementById('kpiRejected').textContent = myReqs.filter(r => r.status === 'Rejected').length;

  renderDashRequestsTable('myRequestsTable', myReqs, false);
  renderDashRequestsTable('allRequestsTable', myReqs, false);

  // Dash events grid
  const dashEvGrid = document.getElementById('dashEventsGrid');
  if (dashEvGrid) dashEvGrid.innerHTML = eventsData.slice(0, 4).map(e => eventCard(e)).join('');
}

function renderDashRequestsTable(tableId, rows, isAdmin) {
  const tbl = document.getElementById(tableId);
  if (!tbl) return;
  const actionCol = isAdmin ? '<th>Action</th>' : '<th>Action</th>';
  tbl.innerHTML = `
    <thead><tr><th>Event Name</th><th>Date</th><th>Status</th>${actionCol}</tr></thead>
    <tbody>
      ${rows.length === 0 ? '<tr><td colspan="4" style="text-align:center;color:var(--text-muted);padding:20px">No requests found</td></tr>' :
        rows.map(r => `
          <tr>
            <td>${r.event}</td>
            <td>${r.date}</td>
            <td><span class="status-badge status-${r.status.toLowerCase()}">${r.status}</span></td>
            <td>
              ${isAdmin
                ? `<button class="action-btn approve" onclick="updateRequestStatus(${r.id}, 'Approved')">✓ Approve</button>
                   <button class="action-btn reject" onclick="updateRequestStatus(${r.id}, 'Rejected')">✕ Reject</button>`
                : `<button class="action-btn view" onclick="openEventDetail(${r.eventId})">View</button>`}
            </td>
          </tr>
        `).join('')}
    </tbody>
  `;
}

function switchTab(tabId) {
  document.querySelectorAll('#page-dashboard .tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('#page-dashboard .sidebar li').forEach(l => l.classList.remove('active'));
  const tab = document.getElementById(tabId);
  if (tab) tab.classList.add('active');
  event.currentTarget.classList.add('active');
}

// ============================================================
// ADMIN DASHBOARD
// ============================================================

function initAdmin() {
  renderAdminTable('adminRequestsTable', boothRequests.slice(0, 5), true);
  renderAdminTable('adminAllRequestsTable', boothRequests, true);
  renderAdminEventsTable();
  renderAdminExhibitorsTable();
  renderAdminUsersTable();
  document.getElementById('adminPending').textContent = boothRequests.filter(r => r.status === 'Pending').length;
}

function renderAdminTable(tableId, rows, withActions) {
  const tbl = document.getElementById(tableId);
  if (!tbl) return;
  tbl.innerHTML = `
    <thead><tr><th>Exhibitor</th><th>Event</th><th>Date</th><th>Status</th>${withActions ? '<th>Action</th>' : ''}</tr></thead>
    <tbody>
      ${rows.map(r => `
        <tr>
          <td>${r.exhibitor}</td>
          <td>${r.event}</td>
          <td>${r.date}</td>
          <td><span class="status-badge status-${r.status.toLowerCase()}">${r.status}</span></td>
          ${withActions ? `<td>
            <button class="action-btn approve" onclick="updateRequestStatus(${r.id},'Approved');initAdmin()">✓</button>
            <button class="action-btn reject" onclick="updateRequestStatus(${r.id},'Rejected');initAdmin()">✕</button>
          </td>` : ''}
        </tr>
      `).join('')}
    </tbody>
  `;
}

function renderAdminEventsTable() {
  const tbl = document.getElementById('adminEventsTable');
  if (!tbl) return;
  tbl.innerHTML = `
    <thead><tr><th>Event Name</th><th>Date</th><th>Category</th><th>Location</th><th>Status</th><th>Action</th></tr></thead>
    <tbody>
      ${eventsData.map(e => `
        <tr>
          <td>${e.name}</td>
          <td>${e.date}</td>
          <td>${e.category}</td>
          <td>${e.location}</td>
          <td><span class="status-badge status-${e.status.toLowerCase()}">${e.status}</span></td>
          <td>
            <button class="action-btn view" onclick="openEventDetail(${e.id})">View</button>
            <button class="action-btn reject" onclick="deleteEvent(${e.id})">Delete</button>
          </td>
        </tr>
      `).join('')}
    </tbody>
  `;
}

function renderAdminExhibitorsTable() {
  const exhibitors = usersData.filter(u => u.role === 'exhibitor');
  const tbl = document.getElementById('adminExhibitorsTable');
  if (!tbl) return;
  tbl.innerHTML = `
    <thead><tr><th>Name</th><th>Email</th><th>Company</th></tr></thead>
    <tbody>
      ${exhibitors.map(u => `<tr><td>${u.name}</td><td>${u.email}</td><td>${u.company}</td></tr>`).join('')}
    </tbody>
  `;
}

function renderAdminUsersTable() {
  const tbl = document.getElementById('adminUsersTable');
  if (!tbl) return;
  tbl.innerHTML = `
    <thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead>
    <tbody>
      ${usersData.map(u => `<tr><td>${u.name}</td><td>${u.email}</td><td><span class="tag-badge">${u.role}</span></td></tr>`).join('')}
    </tbody>
  `;
}

function updateRequestStatus(reqId, newStatus) {
  const req = boothRequests.find(r => r.id === reqId);
  if (req) {
    req.status = newStatus;
    showToast(`Request ${newStatus.toLowerCase()}`);
    initAdmin();
  }
}

function addEvent() {
  const name = document.getElementById('newEventName').value.trim();
  const date = document.getElementById('newEventDate').value;
  const cat = document.getElementById('newEventCat').value;
  const location = document.getElementById('newEventLocation').value.trim();
  const about = document.getElementById('newEventAbout').value.trim();
  const tags = document.getElementById('newEventTags').value.split(',').map(t => t.trim()).filter(Boolean);

  if (!name || !date || !location) { showToast('Please fill required fields'); return; }

  const icons = { 'Health': '🏥', 'Food & Bev': '🍽️', 'Printer & Publishing': '🖨️', 'Packaging': '📦', 'Medical Devices': '💊', 'Education': '📚' };

  const newEvent = {
    id: eventsData.length + 1,
    name, date, endDate: date, time: '10:00 AM – 06:00 PM',
    location, city: location.split(',').pop()?.trim() || '',
    state: '', category: cat,
    organizer: currentUser?.name || 'Admin',
    website: '', phone: '', email: '',
    visitors: 'TBD', type: 'Exhibition',
    icon: icons[cat] || '🎪',
    about: about || `${name} is an upcoming ${cat} event in India.`,
    tags, rating: 0, status: 'Upcoming',
    exhibitors: [], speakers: [], feedback: []
  };

  eventsData.push(newEvent);
  closeModal('addEventModal');
  showToast('Event added successfully!');
  renderAdminEventsTable();

  // Clear form
  ['newEventName', 'newEventDate', 'newEventLocation', 'newEventAbout', 'newEventTags'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
}

function deleteEvent(id) {
  if (!confirm('Delete this event?')) return;
  eventsData = eventsData.filter(e => e.id !== id);
  renderAdminEventsTable();
  showToast('Event deleted');
}

function switchAdminTab(tabId) {
  document.querySelectorAll('#page-admin .tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('#page-admin .sidebar li').forEach(l => l.classList.remove('active'));
  const tab = document.getElementById(tabId);
  if (tab) tab.classList.add('active');
  event.currentTarget.classList.add('active');
}

// ============================================================
// MODALS
// ============================================================

function showModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('open');
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('open');
}

function switchModal(closeId, openId) {
  closeModal(closeId);
  setTimeout(() => showModal(openId), 200);
}

// Close modal on overlay click
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('open');
  }
});

// Close modal on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
  }
});

// ============================================================
// TOAST
// ============================================================

let toastTimer = null;

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}

// ============================================================
// HAMBURGER MENU
// ============================================================

function toggleMenu() {
  const links = document.getElementById('navLinks');
  links.classList.toggle('open');
}

// ============================================================
// NAVBAR SCROLL EFFECT
// ============================================================

window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (window.scrollY > 10) {
    nav.style.boxShadow = '0 4px 30px rgba(0,0,0,0.14)';
  } else {
    nav.style.boxShadow = '0 4px 24px rgba(0,0,0,0.08)';
  }
});

// ============================================================
// INIT
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  showPage('home');
});