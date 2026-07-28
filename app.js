/* ==========================================================================
   RIDGEWELL SUPPLY CO., LLC - INTERACTIVE APP LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initRevenueCalculator();
  initScrollReveal();
});

/* Scroll Reveal Observer */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    reveals.forEach(el => observer.observe(el));
  } else {
    // Fallback for older browsers
    reveals.forEach(el => el.classList.add('active'));
  }
}

/* Navbar Scroll Glass Effect */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  
  const handleScroll = () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* Revenue Share & Commission Estimator */
function initRevenueCalculator() {
  const revRange = document.getElementById('revRange');
  const growthRange = document.getElementById('growthRange');

  const revVal = document.getElementById('revVal');
  const growthVal = document.getElementById('growthVal');
  const projRev = document.getElementById('projRev');
  const netProfitAdd = document.getElementById('netProfitAdd');
  const commTier = document.getElementById('commTier');

  function calculate() {
    const currentRev = parseInt(revRange.value, 10);
    const growthPercent = parseInt(growthRange.value, 10);

    const additionalRev = Math.round(currentRev * (growthPercent / 100));
    const projectedTotal = currentRev + additionalRev;

    // Calculate commission tier rate based on revenue volume
    let tierRate = 15;
    if (projectedTotal >= 500000) {
      tierRate = 8;
    } else if (projectedTotal >= 250000) {
      tierRate = 10;
    } else if (projectedTotal >= 100000) {
      tierRate = 12;
    }

    // Format currencies
    revVal.textContent = '$' + currentRev.toLocaleString();
    growthVal.textContent = '+' + growthPercent + '%';
    projRev.textContent = '$' + projectedTotal.toLocaleString();
    netProfitAdd.textContent = '+$' + additionalRev.toLocaleString();
    commTier.textContent = tierRate + '% Commission';
  }

  if (revRange && growthRange) {
    revRange.addEventListener('input', calculate);
    growthRange.addEventListener('input', calculate);
    calculate();
  }
}

/* Legal Modal System */
function openLegalModal(tabId = 'terms') {
  const backdrop = document.getElementById('legalModalBackdrop');
  if (backdrop) {
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
    switchLegalTab(tabId);
  }
}

function closeLegalModal() {
  const backdrop = document.getElementById('legalModalBackdrop');
  if (backdrop) {
    backdrop.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

function closeModalOnBackdrop(event) {
  if (event.target.id === 'legalModalBackdrop') {
    closeLegalModal();
  }
}

function switchLegalTab(tabId) {
  // Update Buttons
  const buttons = document.querySelectorAll('.modal-tab-btn');
  buttons.forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('onclick').includes(tabId)) {
      btn.classList.add('active');
    }
  });

  // Update Content Sections
  const sections = document.querySelectorAll('.legal-section');
  sections.forEach(sec => {
    sec.classList.remove('active');
  });

  const targetSec = document.getElementById('legal-' + tabId);
  if (targetSec) {
    targetSec.classList.add('active');
  }
}

/* Partner Form Handling */
function handleFormSubmit(e) {
  e.preventDefault();
  const form = document.getElementById('partnerForm');
  if (form) {
    showToast('Application submitted! Our team will contact you within 24 hours.');
    form.reset();
  }
}

/* Toast Message */
function showToast(message) {
  const toast = document.getElementById('toast');
  if (toast) {
    toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${message}`;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  }
}

/* Mobile Menu Toggle */
function toggleMobileMenu() {
  const navLinks = document.querySelector('.nav-links');
  if (navLinks) {
    if (navLinks.style.display === 'flex') {
      navLinks.style.display = 'none';
    } else {
      navLinks.style.display = 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '100%';
      navLinks.style.left = '0';
      navLinks.style.width = '100%';
      navLinks.style.background = '#0d111a';
      navLinks.style.padding = '1.5rem';
      navLinks.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
    }
  }
}
