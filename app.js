/* =============================================
   TWO LEAVES TEA — App JavaScript
   ============================================= */

/* --- Utility: Toast Notification --- */
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

/* =============================================
   ANNOUNCEMENT BAR
   ============================================= */
const announceClose = document.getElementById('announceBtnClose');
const announcementBar = document.getElementById('announcementBar');

if (announceClose && announcementBar) {
  announceClose.addEventListener('click', () => {
    announcementBar.style.maxHeight = announcementBar.offsetHeight + 'px';
    requestAnimationFrame(() => {
      announcementBar.style.transition = 'max-height 0.4s ease, opacity 0.4s ease, padding 0.4s ease';
      announcementBar.style.maxHeight = '0';
      announcementBar.style.opacity = '0';
      announcementBar.style.padding = '0';
      announcementBar.style.overflow = 'hidden';
    });
  });
}

/* =============================================
   STICKY HEADER — scroll shadow
   ============================================= */
const siteHeader = document.getElementById('siteHeader');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    siteHeader.classList.add('scrolled');
  } else {
    siteHeader.classList.remove('scrolled');
  }
}, { passive: true });

/* =============================================
   SEARCH OVERLAY
   ============================================= */
const searchBtn     = document.getElementById('searchBtn');
const searchOverlay = document.getElementById('searchOverlay');
const searchClose   = document.getElementById('searchClose');
const searchInput   = document.getElementById('searchInput');

function openSearch() {
  searchOverlay.classList.add('active');
  searchInput.focus();
}
function closeSearch() {
  searchOverlay.classList.remove('active');
  searchInput.value = '';
}

if (searchBtn)   searchBtn.addEventListener('click', openSearch);
if (searchClose) searchClose.addEventListener('click', closeSearch);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeSearch();
    closeMobileMenu();
    closeCart();
  }
  // Cmd/Ctrl + K shortcut for search
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault();
    openSearch();
  }
});

/* =============================================
   MOBILE MENU
   ============================================= */
const hamburgerBtn  = document.getElementById('hamburgerBtn');
const mobileMenu    = document.getElementById('mobileMenu');
const mobileOverlay = document.getElementById('mobileOverlay');

function openMobileMenu() {
  mobileMenu.classList.add('open');
  mobileOverlay.classList.add('active');
  hamburgerBtn.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  mobileOverlay.classList.remove('active');
  hamburgerBtn.classList.remove('active');
  document.body.style.overflow = '';
}

if (hamburgerBtn) {
  hamburgerBtn.addEventListener('click', () => {
    mobileMenu.classList.contains('open') ? closeMobileMenu() : openMobileMenu();
  });
}
if (mobileOverlay) mobileOverlay.addEventListener('click', closeMobileMenu);

/* =============================================
   CART SIDEBAR
   ============================================= */
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartCloseBtn = document.getElementById('cartClose');
const cartCountBadge = document.querySelector('.cart-count');
const cartItemCount  = document.getElementById('cartItemCount');

let cartData = [
  { name: 'Earl Grey Supreme', details: '15 sachets', price: 18.00, qty: 1, img: 'lifestyle.png' },
  { name: 'Himalayan Green',   details: '15 sachets', price: 22.00, qty: 2, img: 'collection.png' },
];

function openCart() {
  cartSidebar.classList.add('open');
  cartOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartSidebar.classList.remove('open');
  cartOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

// Open cart on cart-btn click
const cartBtn = document.querySelector('.cart-btn');
if (cartBtn) cartBtn.addEventListener('click', openCart);
if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);

function renderCart() {
  const cartItemsEl = document.getElementById('cartItems');
  const cartTotalEl = document.getElementById('cartTotal');
  if (!cartItemsEl) return;

  let total = 0;
  let count = 0;

  cartItemsEl.innerHTML = cartData.map((item, idx) => {
    total += item.price * item.qty;
    count += item.qty;
    return `
      <div class="cart-item" id="cart-item-${idx}">
        <img src="${item.img}" alt="${item.name}" class="cart-item-img" />
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-details">${item.details}</div>
          <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
        </div>
        <div class="cart-item-qty">
          <button onclick="updateQty(${idx}, -1)">−</button>
          <span class="qty-value">${item.qty}</span>
          <button onclick="updateQty(${idx}, 1)">+</button>
        </div>
      </div>
    `;
  }).join('');

  if (cartTotalEl) cartTotalEl.textContent = `$${total.toFixed(2)}`;
  if (cartCountBadge) cartCountBadge.textContent = count;
  if (cartItemCount)  cartItemCount.textContent  = count;
}

function updateQty(idx, delta) {
  cartData[idx].qty = Math.max(0, cartData[idx].qty + delta);
  if (cartData[idx].qty === 0) {
    cartData.splice(idx, 1);
  }
  renderCart();

  // Animate count badge
  if (cartCountBadge) {
    cartCountBadge.style.transform = 'scale(1.4)';
    setTimeout(() => { cartCountBadge.style.transform = 'scale(1)'; }, 200);
  }
}

// Legacy handler kept for inline HTML buttons
function changeQty(btn, delta) {
  const qtyEl = btn.parentElement.querySelector('.qty-value');
  let qty = parseInt(qtyEl.textContent) + delta;
  if (qty < 1) qty = 1;
  qtyEl.textContent = qty;
}

function addToCart(btn) {
  const name = btn.dataset.name || 'Tea';
  cartData.push({ name, details: '15 sachets', price: 18.00, qty: 1, img: 'lifestyle.png' });
  renderCart();
  openCart();
  showToast(`🍃 ${name} added to cart!`);

  // Button animation
  const original = btn.textContent;
  btn.textContent = '✓ Added!';
  btn.style.background = '#3d7a4f';
  btn.style.color = '#fff';
  setTimeout(() => {
    btn.textContent = original;
    btn.style.background = '';
    btn.style.color = '';
  }, 1500);
}

/* Initial render */
renderCart();

/* =============================================
   WISHLIST TOGGLE
   ============================================= */
document.querySelectorAll('.product-wishlist').forEach(btn => {
  btn.addEventListener('click', () => {
    const isWished = btn.textContent === '♥';
    btn.textContent = isWished ? '♡' : '♥';
    btn.style.color  = isWished ? '' : '#e74c3c';
    showToast(isWished ? 'Removed from wishlist' : '❤️ Added to wishlist!');
  });
});

/* =============================================
   NEWSLETTER FORM
   ============================================= */
function handleNewsletter(e) {
  e.preventDefault();
  const email   = document.getElementById('emailInput').value;
  const success = document.getElementById('newsletterSuccess');
  if (!email) return;

  // Simulate async submission
  const btn = e.target.querySelector('.newsletter-btn');
  const orig = btn.textContent;
  btn.textContent = 'Subscribing...';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = '✓ Subscribed!';
    success.classList.add('show');
    document.getElementById('emailInput').value = '';

    setTimeout(() => {
      btn.textContent = orig;
      btn.disabled = false;
      success.classList.remove('show');
    }, 4000);
  }, 1000);
}

/* =============================================
   SCROLL-IN ANIMATIONS (Intersection Observer)
   ============================================= */
const animStyles = `
  .anim-hidden {
    opacity: 0;
    transform: translateY(40px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }
  .anim-visible {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
`;
const styleTag = document.createElement('style');
styleTag.textContent = animStyles;
document.head.appendChild(styleTag);

const animTargets = [
  '.product-card',
  '.cat-card',
  '.testimonial-card',
  '.journal-card',
  '.value-item',
  '.sust-stat',
  '.section-header',
  '.story-content',
  '.story-visual',
  '.gift-content',
  '.gift-visual',
];

const allAnimEls = document.querySelectorAll(animTargets.join(', '));
allAnimEls.forEach((el, i) => {
  el.classList.add('anim-hidden');
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('anim-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

allAnimEls.forEach(el => observer.observe(el));

/* =============================================
   SMOOTH HERO PARALLAX
   ============================================= */
const heroBg = document.querySelector('.hero-bg-img');
if (heroBg) {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      heroBg.style.transform = `scale(1.05) translateY(${scrollY * 0.25}px)`;
    }
  }, { passive: true });
}

/* =============================================
   SMOOTH ACTIVE NAV LINK HIGHLIGHT
   ============================================= */
const navLinks  = document.querySelectorAll('.nav-links > li > a');
const sections  = ['hero', 'shop', 'story', 'sustainability', 'blog'];

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) {
      current = el.id;
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active-link');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active-link');
    }
  });
}, { passive: true });

/* Add active-link style */
const linkStyle = document.createElement('style');
linkStyle.textContent = `.active-link { color: var(--navy) !important; background: var(--cream) !important; }`;
document.head.appendChild(linkStyle);

/* =============================================
   PRODUCT CARD — image zoom on touch devices
   ============================================= */
document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('touchstart', () => {
    card.style.transform = 'translateY(-4px)';
    card.style.boxShadow = '0 24px 64px rgba(26,26,62,0.18)';
  }, { passive: true });
  card.addEventListener('touchend', () => {
    card.style.transform = '';
    card.style.boxShadow = '';
  }, { passive: true });
});

/* =============================================
   CATEGORY CARDS — ripple effect on click
   ============================================= */
document.querySelectorAll('.cat-card').forEach(card => {
  card.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect   = card.getBoundingClientRect();
    ripple.style.cssText = `
      position: absolute;
      width: 80px; height: 80px;
      border-radius: 50%;
      background: rgba(255,255,255,0.3);
      transform: translate(-50%, -50%) scale(0);
      left: ${e.clientX - rect.left}px;
      top:  ${e.clientY - rect.top}px;
      animation: rippleEffect 0.6s ease forwards;
      pointer-events: none;
      z-index: 10;
    `;
    card.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });
});

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes rippleEffect {
    to { transform: translate(-50%, -50%) scale(6); opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);

/* =============================================
   COUNTER ANIMATION — sustainability stats
   ============================================= */
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 1800;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const sustSection = document.querySelector('.sustainability');
if (sustSection) {
  const sustObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      const nums = sustSection.querySelectorAll('.sust-num');
      nums.forEach(el => {
        const text = el.textContent.trim();
        if (text === '100%') animateCounter(el, 100, '%');
        else if (text === '50+') animateCounter(el, 50, '+');
        // B Corp stays static
      });
      sustObserver.disconnect();
    }
  }, { threshold: 0.4 });
  sustObserver.observe(sustSection);
}

/* =============================================
   BACK TO TOP (add dynamically)
   ============================================= */
const backToTop = document.createElement('button');
backToTop.innerHTML = '↑';
backToTop.setAttribute('aria-label', 'Back to top');
backToTop.style.cssText = `
  position: fixed;
  bottom: 32px;
  right: 32px;
  width: 44px;
  height: 44px;
  background: var(--navy-dark);
  color: var(--white);
  border-radius: 50%;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 500;
  box-shadow: 0 4px 16px rgba(26,26,62,0.3);
  border: none;
  cursor: pointer;
  opacity: 0;
  transform: translateY(16px);
  transition: opacity 0.3s, transform 0.3s, background 0.2s;
`;
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
backToTop.addEventListener('mouseenter', () => { backToTop.style.background = 'var(--gold)'; backToTop.style.color = 'var(--navy-dark)'; });
backToTop.addEventListener('mouseleave', () => { backToTop.style.background = 'var(--navy-dark)'; backToTop.style.color = 'var(--white)'; });
document.body.appendChild(backToTop);

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.style.opacity = '1';
    backToTop.style.transform = 'translateY(0)';
  } else {
    backToTop.style.opacity = '0';
    backToTop.style.transform = 'translateY(16px)';
  }
}, { passive: true });

/* =============================================
   INIT
   ============================================= */
console.log('🍃 Two Leaves Tea — Premium Website Ready');
