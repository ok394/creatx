// ===== consolidated script.js =====
// combines your existing behaviors + 8 added animations

document.addEventListener("DOMContentLoaded", () => {
  // --- hover cards (your original) ---
  const cards = document.querySelectorAll(".card");
  cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
      card.style.transform = "scale(1.05)";
      card.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "scale(1)";
      card.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
    });
  });

  // --- typing effect (keeps your original) ---
  const typingEls = document.querySelectorAll(".typing-effect");
  typingEls.forEach(el => {
    const text = el.textContent.trim();
    el.textContent = "";
    let index = 0;
    const typingSpeed = 40;
    function type(){
      if(index < text.length){
        el.textContent += text.charAt(index);
        index++;
        setTimeout(type, typingSpeed);
      }
    }
    type();
  });

  // --- image hover zoom ---
  const zoomImgs = document.querySelectorAll(".img-hover-zoom");
  zoomImgs.forEach(img => {
    img.addEventListener("mouseenter", () => {
      img.style.transition = "transform 0.3s ease";
      img.style.transform = "scale(1.1)";
    });
    img.addEventListener("mouseleave", () => {
      img.style.transform = "scale(1)";
    });
  });

  // --- slide-fade-in reveal (improved) ---
  const slideFadeEls = document.querySelectorAll(".slide-fade-in");
  const observerSlide = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("slide-visible");
        observerSlide.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12});
  slideFadeEls.forEach(el => observerSlide.observe(el));

  // --- ACCORDION ---
  const accordions = document.querySelectorAll(".accordion");
  accordions.forEach((acc, i) => {
    acc.addEventListener('click', () => {
      acc.classList.toggle('active');
      const panel = acc.nextElementSibling;
      if(panel.style.maxHeight){
        panel.style.maxHeight = null;
      } else {
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  // --- PARALLAX (simple) ---
  window.addEventListener('scroll', () => {
    document.querySelectorAll('.parallax').forEach(el => {
      const speed = parseFloat(el.dataset.speed) || 0.2;
      el.style.transform = `translateY(${window.scrollY * speed}px)`;
    });
  }, {passive: true});

  // --- COUNTERS (multiple) ---
  const counters = document.querySelectorAll('.counter');
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        const el = entry.target;
        const end = parseInt(el.dataset.target) || 100;
        const duration = 1600; // ms
        let start = null;
        function step(timestamp){
          if(!start) start = timestamp;
          const progress = timestamp - start;
          const value = Math.min(Math.floor((progress / duration) * end), end);
          el.textContent = value;
          if(value < end) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        counterObserver.unobserve(el);
      }
    });
  }, {threshold: 0.45});
  counters.forEach(c => counterObserver.observe(c));

  // --- MODAL ---
  const modal = document.querySelector('.modal');
  const openModalBtns = document.querySelectorAll('.open-modal'); // if any
  const closeModalBtn = document.querySelector('.close-modal');
  if(modal){
    openModalBtns.forEach(btn => btn.addEventListener('click', () => {
      modal.classList.add('show');
      document.body.style.overflow = 'hidden';
    }));
    if(closeModalBtn){
      closeModalBtn.addEventListener('click', () => {
        modal.classList.remove('show');
        document.body.style.overflow = '';
      });
    }
    modal.addEventListener('click', (e) => {
      if(e.target === modal){
        modal.classList.remove('show');
        document.body.style.overflow = '';
      }
    });
  }

  // --- SCROLL PROGRESS BAR ---
  const progressBar = document.querySelector('.scroll-progress');
  if(progressBar){
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = percent + '%';
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, {passive: true});
  }

  // --- RIPPLE EFFECT ---
  document.querySelectorAll('.ripple').forEach(btn => {
    btn.addEventListener('click', function(e){
      const circle = document.createElement('span');
      circle.className = 'ripple-effect';
      const rect = this.getBoundingClientRect();
      const diameter = Math.max(rect.width, rect.height);
      circle.style.width = circle.style.height = diameter + 'px';
      circle.style.left = (e.clientX - rect.left - diameter/2) + 'px';
      circle.style.top = (e.clientY - rect.top - diameter/2) + 'px';
      this.appendChild(circle);
      setTimeout(()=> circle.remove(), 700);
    });
  });

  // --- back to top button (small helper) ---
  const backBtn = document.querySelector('[data-back-top-btn]');
  if(backBtn){
    window.addEventListener('scroll', () => {
      if(window.scrollY > 400) backBtn.classList.add('active');
      else backBtn.classList.remove('active');
    });
    backBtn.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
  }

  // --- make burger toggle work with your nav ---
  const menuToggleBtn = document.querySelector('[data-menu-toggle-btn]');
  const navbar = document.querySelector('[data-header] .header-nav');
  const headerEl = document.querySelector('[data-header]');
  if(menuToggleBtn){
    menuToggleBtn.addEventListener('click', function(){
      this.classList.toggle('active');
      const burger = document.querySelector('.burger');
      if(burger) burger.classList.toggle('active');
      if(navbar) navbar.classList.toggle('active');
    });
  }

});

// If your original file had other navbar code at bottom, keep it but ensure no duplication

// --- Анимация "View More" в Our Events ---
document.querySelectorAll('.view-more').forEach(button => {
  button.addEventListener('click', () => {
    const card = button.closest('.card');
    const moreBlock = card.querySelector('.event-more');

    if (moreBlock.classList.contains('active')) {
      moreBlock.classList.remove('active');
      button.textContent = 'View More';
    } else {
      moreBlock.classList.add('active');
      button.textContent = 'Hide';
    }
  });
});
