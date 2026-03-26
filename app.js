
const state = {
  dep: { airline: 'Air India Express', dep: '11:30', arr: '18:55', price: 105300 },
  ret: { airline: 'Air India Express', dep: '12:05', arr: '13:30', price: 105300 },
};
function formatINR(amount) {
  const s = amount.toLocaleString('en-IN');
  return '₹' + (s.includes('.') ? s : s + '.00');
}
function updateSummaryBar() {
  document.getElementById('sumDepAirline').textContent = state.dep.airline;
  document.getElementById('sumDepDep').textContent     = state.dep.dep;
  document.getElementById('sumDepArr').textContent     = state.dep.arr;
  document.getElementById('sumDepPrice').textContent   = formatINR(state.dep.price);

  document.getElementById('sumRetAirline').textContent = state.ret.airline;
  document.getElementById('sumRetDep').textContent     = state.ret.dep;
  document.getElementById('sumRetArr').textContent     = state.ret.arr;
  document.getElementById('sumRetPrice').textContent   = formatINR(state.ret.price);

  const total   = state.dep.price + state.ret.price;
  const totalEl = document.getElementById('totalFare');
  totalEl.textContent = formatINR(total);

  totalEl.style.transition = 'none';
  totalEl.style.color = '#2563eb';
  setTimeout(() => {
    totalEl.style.transition = 'color 0.6s ease';
    totalEl.style.color = '#1a2744';
  }, 50);
}
function initFlightCards() {
  document.querySelectorAll('.fcard').forEach(card => {
    card.addEventListener('click', function () {
      const col     = this.dataset.col;
      const price   = parseInt(this.dataset.price, 10);
      const airline = this.dataset.airline;
      const dep     = this.dataset.dep;
      const arr     = this.dataset.arr;

      document.querySelectorAll(`.fcard[data-col="${col}"]`).forEach(c => {
        c.classList.remove('selected');
        const inc = c.querySelector('.p-inc');
        if (inc) inc.classList.remove('sel-inc');
      });

      this.classList.add('selected');
      const thisInc = this.querySelector('.p-inc');
      if (thisInc) thisInc.classList.add('sel-inc');

      state[col] = { airline, dep, arr, price };

      updateSummaryBar();
    });
  });
}
function initSidebarAccordion() {
  document.querySelectorAll('.sb-toggler').forEach(toggler => {
    toggler.addEventListener('click', function (e) {
      e.preventDefault();
      const sub  = document.getElementById(this.dataset.target);
      if (!sub) return;
      const chev   = this.querySelector('.sb-chev');
      const isOpen = sub.classList.contains('open');
      sub.classList.toggle('open', !isOpen);
      if (chev) chev.classList.toggle('open', !isOpen);
    });
  });
}

function initSidebarToggle() {
  const sidebar   = document.getElementById('sidebar');
  const overlay   = document.getElementById('sbOverlay');
  const hamburger = document.getElementById('hamburger');

  function openSidebar()  {
    sidebar.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (hamburger) hamburger.addEventListener('click', openSidebar);
  if (overlay)   overlay.addEventListener('click', closeSidebar);
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) closeSidebar();
  });
}

function initStarButtons() {
  document.querySelectorAll('.star-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.star-btn').forEach(b => b.classList.remove('star-active'));
      this.classList.add('star-active');
    });
  });
}

function initTabs(selector) {
  document.querySelectorAll(selector).forEach(tab => {
    tab.addEventListener('click', function () {
      document.querySelectorAll(selector).forEach(t => t.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

function initNavItems() {
  document.querySelectorAll('.sb-item:not(.sb-toggler)').forEach(item => {
    item.addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelectorAll('.sb-item').forEach(i => i.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initFlightCards();
  initSidebarAccordion();
  initSidebarToggle();
  initStarButtons();
  initTabs('.htab');
  initTabs('.ptab');
  initNavItems();
  updateSummaryBar();
});
