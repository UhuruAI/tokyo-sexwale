/* ================================================================
   TOKYO SEXWALE - MAIN JS
   Theme toggle, navigation, scroll reveals, chatbot, booking
   ================================================================ */

// --- Theme Toggle ---
(function initTheme() {
  const saved = localStorage.getItem('ts-theme');
  if (saved) document.documentElement.setAttribute('data-theme', saved);
  else if (window.matchMedia('(prefers-color-scheme: dark)').matches)
    document.documentElement.setAttribute('data-theme', 'dark');
})();

function toggleTheme() {
  const html = document.documentElement;
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('ts-theme', next);
}

// --- Mobile Nav ---
function toggleMobileNav() {
  const btn = document.querySelector('.nav-hamburger');
  const menu = document.querySelector('.nav-mobile');
  btn.classList.toggle('active');
  menu.classList.toggle('active');
  document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
}

// --- Scroll Reveal ---
function initReveal() {
  const els = document.querySelectorAll('.reveal-up');
  if (!els.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => observer.observe(el));
}

// --- Active Nav Link ---
function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html') || (path === '/' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

// --- Chatbot ---
const chatbotKnowledge = {
  greeting: "Welcome! I'm the digital assistant for Tokyo Sexwale's office. I can help with booking speaking engagements, learning about Mr Sexwale's biography, business career, or legacy. What would you like to know?",
  bio: "Mosima Gabriel 'Tokyo' Sexwale was born on 5 March 1953 in Orlando West, Johannesburg. The nickname 'Tokyo' comes from his childhood love of karate. He is a freedom fighter, former political leader, and business executive who spent 13 years on Robben Island.",
  robben: "Tokyo Sexwale was arrested in 1977 and sentenced to 18 years imprisonment. He spent 13 years on Robben Island (1978-1990), where he completed his BCom degree. He was released on 9 June 1990, shortly after Nelson Mandela's release.",
  premier: "Tokyo Sexwale served as the first Premier of Gauteng Province from 1994 to January 1998, following South Africa's first democratic elections.",
  business: "After leaving politics, Mr Sexwale became Executive Chairman of Mvelaphanda Holdings, with interests in diamonds, platinum, and energy. He also chairs Global Village Network, MOCOH Energy, and Arcus Gibb Engineering. He is a prominent advocate for Black Economic Empowerment.",
  mandela: "Tokyo Sexwale is a Trustee of the Nelson Mandela Foundation. He worked closely with Mandela during the anti-apartheid struggle and in the early years of democracy.",
  awards: "Mr Sexwale's honours include the French Legion d'Honneur, the Cross for Valour (Ruby class), the Paul Harris Fellow from Rotary International, the Order of Freedom from Havana, and an honorary Doctorate in Technology from the University of Nottingham.",
  fifa: "Tokyo Sexwale was a member of the 2010 FIFA World Cup Local Organising Committee in South Africa. He was also involved in FIFA governance discussions.",
  family: "Mr Sexwale has four children. He was married to Judy van Vuuren, a paralegal. He has resided in Boksburg and Houghton, Johannesburg.",
  education: "Mr Sexwale attended St Martins Primary School and Orlando West High School. He studied at the University of Botswana, Lesotho and Swaziland, received military and political training in the Soviet Union, and completed his BCom while imprisoned on Robben Island.",
  speaking: "To book Tokyo Sexwale for a speaking engagement, please visit the Speaking page and fill out the booking request form. His office will respond within 2 business days.",
  contact: "You can reach Mr Sexwale's office through the Contact page on this website, or by submitting a booking request on the Speaking page.",
  philanthropy: "Mr Sexwale is patron of the Johannesburg Child and Family Welfare Society, Streetwise South Africa, Save the Family Fund, and The Sky is No Limit. He also serves as Finland's Honorary Consul-General in South Africa.",
  foundation: "The Sexwale Family Foundation focuses on social development and community empowerment initiatives. More details will be available as the foundation's digital presence is established."
};

function initChatbot() {
  const trigger = document.querySelector('.chatbot-trigger');
  const panel = document.querySelector('.chatbot-panel');
  const close = document.querySelector('.chatbot-close');
  const input = document.querySelector('.chatbot-input');
  const send = document.querySelector('.chatbot-send');
  const msgs = document.querySelector('.chatbot-messages');
  if (!trigger || !panel) return;

  trigger.addEventListener('click', () => {
    panel.classList.toggle('active');
    if (panel.classList.contains('active') && msgs.children.length === 0) {
      addBotMessage(chatbotKnowledge.greeting);
    }
  });
  close.addEventListener('click', () => panel.classList.remove('active'));

  function sendMessage() {
    const text = input.value.trim();
    if (!text) return;
    addUserMessage(text);
    input.value = '';
    setTimeout(() => {
      const reply = getReply(text);
      addBotMessage(reply);
    }, 600);
  }
  send.addEventListener('click', sendMessage);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(); });

  function addBotMessage(text) {
    const div = document.createElement('div');
    div.className = 'chat-msg bot';
    div.textContent = text;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }
  function addUserMessage(text) {
    const div = document.createElement('div');
    div.className = 'chat-msg user';
    div.textContent = text;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function getReply(q) {
    const lq = q.toLowerCase();
    if (/\b(hi|hello|hey|howzit|good (morning|afternoon|evening))\b/.test(lq)) return chatbotKnowledge.greeting;
    if (/\b(born|birth|age|old|dob|birthday|orlando)\b/.test(lq)) return chatbotKnowledge.bio;
    if (/\b(robben|island|prison|imprison|arrested|jail|sentence)\b/.test(lq)) return chatbotKnowledge.robben;
    if (/\b(premier|gauteng|governor|province)\b/.test(lq)) return chatbotKnowledge.premier;
    if (/\b(business|mvelaphanda|company|chairman|diamond|mining|energy|bee|empowerment)\b/.test(lq)) return chatbotKnowledge.business;
    if (/\b(mandela|foundation|trustee|madiba)\b/.test(lq)) return chatbotKnowledge.mandela;
    if (/\b(award|honour|honor|legion|medal|doctorate|recognition)\b/.test(lq)) return chatbotKnowledge.awards;
    if (/\b(fifa|world cup|football|soccer|2010)\b/.test(lq)) return chatbotKnowledge.fifa;
    if (/\b(family|wife|children|kids|judy|married)\b/.test(lq)) return chatbotKnowledge.family;
    if (/\b(education|school|university|degree|bcom|study|studied)\b/.test(lq)) return chatbotKnowledge.education;
    if (/\b(speak|book|engage|event|keynote|lecture|appearance)\b/.test(lq)) return chatbotKnowledge.speaking;
    if (/\b(contact|email|phone|reach|office)\b/.test(lq)) return chatbotKnowledge.contact;
    if (/\b(philanthrop|patron|charity|welfare|community)\b/.test(lq)) return chatbotKnowledge.philanthropy;
    if (/\b(sexwale foundation|family foundation)\b/.test(lq)) return chatbotKnowledge.foundation;
    if (/\b(karate|nickname|tokyo|name)\b/.test(lq)) return "The nickname 'Tokyo' comes from his childhood passion for karate. His birth name is Mosima Gabriel Sexwale.";
    if (/\b(anc|politics|political|party|president)\b/.test(lq)) return "Tokyo Sexwale has been a lifelong member of the ANC. He served on the ANC executive committee and as head of several ANC departments after his release from Robben Island in 1990.";
    if (/\b(consul|finland|honorary)\b/.test(lq)) return "Mr Sexwale serves as Finland's Honorary Consul-General in South Africa, reflecting the strong ties between the two nations.";
    return "I can help with questions about Mr Sexwale's biography, political career, business ventures, legacy, awards, or booking speaking engagements. Could you rephrase your question?";
  }
}

// --- Booking Form ---
function initBooking() {
  const form = document.getElementById('bookingForm');
  if (!form) return;
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const data = new FormData(form);
    const booking = Object.fromEntries(data.entries());
    // Store in localStorage for admin demo
    const bookings = JSON.parse(localStorage.getItem('ts-bookings') || '[]');
    booking.id = Date.now();
    booking.status = 'pending';
    booking.submitted = new Date().toISOString();
    bookings.push(booking);
    localStorage.setItem('ts-bookings', JSON.stringify(bookings));
    // Show success
    form.innerHTML = '<div style="text-align:center;padding:3rem 0;"><div style="font-size:2.5rem;margin-bottom:1rem;">&#10003;</div><h3>Booking Request Submitted</h3><p class="body-lg mt-2">Thank you. Mr Sexwale\'s office will review your request and respond within 2 business days.</p></div>';
  });
}

// --- Admin Dashboard ---
function initAdmin() {
  const table = document.getElementById('bookingsTable');
  if (!table) return;
  renderBookings();
}

function renderBookings() {
  const tbody = document.getElementById('bookingsBody');
  if (!tbody) return;
  const bookings = JSON.parse(localStorage.getItem('ts-bookings') || '[]');
  // Add demo data if empty
  if (!bookings.length) {
    const demoBookings = [
      { id: 1, name: 'Johannesburg Business Forum', email: 'events@jbf.co.za', type: 'Keynote', date: '2026-07-15', status: 'confirmed', submitted: '2026-05-28T10:00:00Z' },
      { id: 2, name: 'University of Cape Town', email: 'lectures@uct.ac.za', type: 'Lecture', date: '2026-08-22', status: 'pending', submitted: '2026-06-01T14:30:00Z' },
      { id: 3, name: 'Mandela Day Committee', email: 'info@mandeladay.org', type: 'Panel', date: '2026-07-18', status: 'confirmed', submitted: '2026-05-20T09:15:00Z' },
      { id: 4, name: 'Mining Indaba', email: 'speakers@miningindaba.com', type: 'Keynote', date: '2026-09-10', status: 'pending', submitted: '2026-06-02T08:00:00Z' },
      { id: 5, name: 'SABC Interview', email: 'bookings@sabc.co.za', type: 'Interview', date: '2026-06-20', status: 'cancelled', submitted: '2026-05-15T11:45:00Z' }
    ];
    localStorage.setItem('ts-bookings', JSON.stringify(demoBookings));
    renderBookings();
    return;
  }
  tbody.innerHTML = bookings.sort((a, b) => new Date(b.submitted) - new Date(a.submitted)).map(b => `
    <tr>
      <td><strong>${b.name || 'N/A'}</strong></td>
      <td>${b.email || 'N/A'}</td>
      <td>${b.type || 'General'}</td>
      <td>${b.date ? new Date(b.date).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' }) : 'TBD'}</td>
      <td><span class="badge badge-${b.status}">${b.status}</span></td>
      <td>
        <select onchange="updateBookingStatus(${b.id}, this.value)" style="padding:4px 8px;border-radius:4px;border:1px solid var(--border);background:var(--input-bg);color:var(--text);font-size:0.8rem;">
          <option value="pending" ${b.status==='pending'?'selected':''}>Pending</option>
          <option value="confirmed" ${b.status==='confirmed'?'selected':''}>Confirmed</option>
          <option value="cancelled" ${b.status==='cancelled'?'selected':''}>Cancelled</option>
        </select>
      </td>
    </tr>
  `).join('');

  // Update stats
  const stats = {
    total: bookings.length,
    pending: bookings.filter(b => b.status === 'pending').length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
    cancelled: bookings.filter(b => b.status === 'cancelled').length
  };
  const statEls = document.querySelectorAll('.admin-stat .value');
  if (statEls.length >= 4) {
    statEls[0].textContent = stats.total;
    statEls[1].textContent = stats.pending;
    statEls[2].textContent = stats.confirmed;
    statEls[3].textContent = stats.cancelled;
  }
}

function updateBookingStatus(id, status) {
  const bookings = JSON.parse(localStorage.getItem('ts-bookings') || '[]');
  const idx = bookings.findIndex(b => b.id === id);
  if (idx !== -1) {
    bookings[idx].status = status;
    localStorage.setItem('ts-bookings', JSON.stringify(bookings));
    renderBookings();
  }
}

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
  setActiveNav();
  initReveal();
  initChatbot();
  initBooking();
  initAdmin();
});
