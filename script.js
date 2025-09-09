
// ===== FONCTIONS UTILITAIRES =====
document.addEventListener('DOMContentLoaded', function() {
  // Initialisation des composants
  initMobileMenu();
  initHelpBar();
  initSearchBar();
  initBookNavigation();
  initForms();
  initTestimonialCarousel();
  initScrollAnimations();
  initFormationPopup();
});

// ===== MENU MOBILE =====
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function() {
      navMenu.classList.toggle('active');
      hamburger.classList.toggle('active');
    });

    // Fermer le menu en cliquant sur un lien
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
      });
    });
  }
}

// ===== BARRE D'AIDE FLOTTANTE =====
function initHelpBar() {
  const helpButton = document.querySelector('.help-button');
  const helpOptions = document.querySelector('.help-options');

  if (helpButton && helpOptions) {
    helpButton.addEventListener('click', function() {
      helpOptions.classList.toggle('active');
    });

    // Fermer les options en cliquant ailleurs
    document.addEventListener('click', function(event) {
      if (!helpButton.contains(event.target) && !helpOptions.contains(event.target)) {
        helpOptions.classList.remove('active');
      }
    });

    // Gérer les options d'aide
    const helpOptionChat = document.querySelector('.help-option[data-help="chat"]');
    const helpOptionCall = document.querySelector('.help-option[data-help="call"]');
    const helpOptionWhatsapp = document.querySelector('.help-option[data-help="whatsapp"]');

    if (helpOptionChat) {
      helpOptionChat.addEventListener('click', function() {
        openChatWidget();
        helpOptions.classList.remove('active');
      });
    }

    if (helpOptionCall) {
      helpOptionCall.addEventListener('click', function() {
        openCallForm();
        helpOptions.classList.remove('active');
      });
    }

    if (helpOptionWhatsapp) {
      helpOptionWhatsapp.addEventListener('click', function() {
        openWhatsApp();
        helpOptions.classList.remove('active');
      });
    }
  }
}

function openChatWidget() {
  // Simuler l'ouverture d'un widget de chat
  alert('Chat en direct - Un conseiller vous répondra rapidement');
}

function openCallForm() {
  // Simuler l'ouverture d'un formulaire de rappel
  const name = prompt('Veuillez entrer votre nom :');
  if (name) {
    const phone = prompt('Veuillez entrer votre numéro de téléphone :');
    if (phone) {
      alert(`Merci ${name} ! Nous vous appellerons au ${phone} dans les plus brefs délais.`);
    }
  }
}

function openWhatsApp() {
  // Ouvrir WhatsApp (remplacer le numéro par le numéro réel)
  window.open('https://wa.me/237677114758', '_blank');
}

// ===== BARRE DE RECHERCHE =====
function initSearchBar() {
  const searchForm = document.querySelector('.search-form');
  const filterSelects = document.querySelectorAll('.filter-select');

  if (searchForm) {
    searchForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Récupérer les valeurs des filtres
      const domain = document.getElementById('domain')?.value || '';
      const competence = document.getElementById('competence')?.value || '';
      const objectif = document.getElementById('objectif')?.value || '';
      
      // Simuler la recherche
      alert(`Recherche en cours...\nDomaine: ${domain}\nCompétence: ${competence}\nObjectif: ${objectif}`);
      
      // Rediriger vers la page des formations avec les filtres
      // window.location.href = `/formation.html?domain=${domain}&competence=${competence}&objectif=${objectif}`;
    });
  }

  // Gérer les changements de filtres
  filterSelects.forEach(select => {
    select.addEventListener('change', function() {
      // Mettre à jour les résultats en temps réel
      updateSearchResults();
    });
  });
}

function updateSearchResults() {
  // Simuler la mise à jour des résultats
  console.log('Mise à jour des résultats de recherche...');
}

// ===== NAVIGATION LIVRE 3D =====
function initBookNavigation() {
  const book = document.querySelector('.book');
  const prevBtn = document.querySelector('.book-prev');
  const nextBtn = document.querySelector('.book-next');
  const currentPageSpan = document.querySelector('.current-page');
  const totalPagesSpan = document.querySelector('.total-pages');
  
  if (!book) return;

  let currentPage = 0;
  const totalPages = 6; // Nombre total de pages

  if (totalPagesSpan) {
    totalPagesSpan.textContent = totalPages;
  }

  function updateBook() {
    const rotation = currentPage * -60; // 60 degrés par page
    book.style.transform = `rotateY(${rotation}deg)`;
    
    if (currentPageSpan) {
      currentPageSpan.textContent = currentPage + 1;
    }
    
    // Désactiver/activer les boutons de navigation
    if (prevBtn) {
      prevBtn.disabled = currentPage === 0;
    }
    if (nextBtn) {
      nextBtn.disabled = currentPage >= totalPages - 1;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function() {
      if (currentPage > 0) {
        currentPage--;
        updateBook();
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function() {
      if (currentPage < totalPages - 1) {
        currentPage++;
        updateBook();
      }
    });
  }

  // Initialiser l'affichage
  updateBook();
}

// ===== FORMULAIRES =====
function initForms() {
  const forms = document.querySelectorAll('form');
  
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Valider le formulaire
      if (validateForm(form)) {
        // Simuler l'envoi du formulaire
        submitForm(form);
      }
    });
  });

  // Validation en temps réel
  const inputs = document.querySelectorAll('.form-input, .form-textarea, .form-select');
  inputs.forEach(input => {
    input.addEventListener('blur', function() {
      validateField(input);
    });
  });
}

function validateForm(form) {
  let isValid = true;
  const requiredFields = form.querySelectorAll('[required]');
  
  requiredFields.forEach(field => {
    if (!validateField(field)) {
      isValid = false;
    }
  });
  
  return isValid;
}

function validateField(field) {
  const value = field.value.trim();
  const fieldName = field.name || field.id;
  
  // Réinitialiser les erreurs précédentes
  field.classList.remove('error');
  
  // Vérifier si le champ est requis et vide
  if (field.hasAttribute('required') && !value) {
    showFieldError(field, 'Ce champ est obligatoire');
    return false;
  }
  
  // Validation spécifique par type de champ
  switch (field.type) {
    case 'email':
      if (value && !isValidEmail(value)) {
        showFieldError(field, 'Veuillez entrer une adresse email valide');
        return false;
      }
      break;
      
    case 'tel':
      if (value && !isValidPhone(value)) {
        showFieldError(field, 'Veuillez entrer un numéro de téléphone valide');
        return false;
      }
      break;
  }
  
  return true;
}

function showFieldError(field, message) {
  field.classList.add('error');
  
  // Créer ou mettre à jour le message d'erreur
  let errorElement = field.parentNode.querySelector('.error-message');
  if (!errorElement) {
    errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.style.color = '#ef4444';
    errorElement.style.fontSize = '0.875rem';
    errorElement.style.marginTop = '0.25rem';
    field.parentNode.appendChild(errorElement);
  }
  errorElement.textContent = message;
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function isValidPhone(phone) {
  const phoneRegex = /^[\d\s\+\-\(\)]+$/;
  return phoneRegex.test(phone) && phone.length >= 8;
}

function submitForm(form) {
  // Simuler l'envoi du formulaire
  const formData = new FormData(form);
  const formName = form.id || form.className || 'Formulaire';
  
  console.log(`Envoi du formulaire: ${formName}`, Object.fromEntries(formData));
  
  // Afficher un message de succès
  showSuccessMessage('Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.');
  
  // Réinitialiser le formulaire
  form.reset();
}

function showSuccessMessage(message) {
  // Créer un élément pour afficher le message
  const successDiv = document.createElement('div');
  successDiv.className = 'success-message';
  successDiv.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background-color: #22c55e;
    color: white;
    padding: 15px 20px;
    border-radius: 8px;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    z-index: 10000;
    animation: slideIn 0.3s ease-out;
  `;
  successDiv.textContent = message;
  
  document.body.appendChild(successDiv);
  
  // Supprimer le message après 5 secondes
  setTimeout(() => {
    successDiv.style.animation = 'slideOut 0.3s ease-out';
    setTimeout(() => {
      document.body.removeChild(successDiv);
    }, 300);
  }, 5000);
}

// ===== CAROUSEL DE TÉMOIGNAGES =====
function initTestimonialCarousel() {
  const carousel = document.querySelector('.testimonial-carousel');
  if (!carousel) return;
  
  const slides = carousel.querySelectorAll('.testimonial-slide');
  const prevBtn = carousel.querySelector('.carousel-prev');
  const nextBtn = carousel.querySelector('.carousel-next');
  const dotsContainer = carousel.querySelector('.carousel-dots');
  
  let currentSlide = 0;
  
  // Créer les indicateurs (dots)
  if (dotsContainer) {
    slides.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot';
      dot.addEventListener('click', () => goToSlide(index));
      dotsContainer.appendChild(dot);
    });
  }
  
  const dots = dotsContainer?.querySelectorAll('.carousel-dot') || [];
  
  function updateCarousel() {
    slides.forEach((slide, index) => {
      slide.style.display = index === currentSlide ? 'block' : 'none';
    });
    
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === currentSlide);
    });
  }
  
  function goToSlide(slideIndex) {
    currentSlide = slideIndex;
    updateCarousel();
  }
  
  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    updateCarousel();
  }
  
  function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateCarousel();
  }
  
  if (prevBtn) {
    prevBtn.addEventListener('click', prevSlide);
  }
  
  if (nextBtn) {
    nextBtn.addEventListener('click', nextSlide);
  }
  
  // Auto-play
  setInterval(nextSlide, 5000);
  
  // Initialiser l'affichage
  updateCarousel();
}

// ===== ANIMATIONS AU DÉFILEMENT =====
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.animate-on-scroll');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });
  
  animatedElements.forEach(element => {
    observer.observe(element);
  });
}

// ===== FILTRES DE FORMATION =====
function initFormationFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const formationCards = document.querySelectorAll('.formation-card');
  
  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      const filter = this.getAttribute('data-filter');
      
      // Mettre à jour l'état actif des boutons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');
      
      // Filtrer les cartes
      formationCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// ===== GESTION DES MODALES =====
function initModals() {
  const modalTriggers = document.querySelectorAll('[data-modal]');
  const modals = document.querySelectorAll('.modal');
  const closeButtons = document.querySelectorAll('.modal-close');
  
  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', function() {
      const modalId = this.getAttribute('data-modal');
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
      }
    });
  });
  
  closeButtons.forEach(button => {
    button.addEventListener('click', function() {
      const modal = this.closest('.modal');
      if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
      }
    });
  });
  
  // Fermer la modale en cliquant en dehors
  modals.forEach(modal => {
    modal.addEventListener('click', function(e) {
      if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
      }
    });
  });
}

// ===== AJOUT DE STYLES CSS DYNAMIQUES =====
const dynamicStyles = document.createElement('style');
dynamicStyles.textContent = `
  .error {
    border-color: #ef4444 !important;
  }
  
  .success-message {
    animation: slideIn 0.3s ease-out;
  }
  
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
  
  .carousel-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: #d1d5db;
    border: none;
    margin: 0 5px;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .carousel-dot.active {
    background-color: #22c55e;
    transform: scale(1.2);
  }
  
  .filter-btn {
    padding: 8px 16px;
    margin: 0 5px;
    border: 1px solid #d1d5db;
    background-color: white;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .filter-btn.active {
    background-color: #22c55e;
    color: white;
    border-color: #22c55e;
  }
  
  .modal {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: 1000;
    justify-content: center;
    align-items: center;
  }
  
  .modal-content {
    background-color: white;
    padding: 30px;
    border-radius: 8px;
    max-width: 500px;
    width: 90%;
    max-height: 80vh;
    overflow-y: auto;
  }
  
  .modal-close {
    float: right;
    font-size: 24px;
    cursor: pointer;
    color: #6b7280;
  }
  
  .modal-close:hover {
    color: #1f2937;
  }
  
  .animate-on-scroll {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.6s ease;
  }
  
  .animate-on-scroll.animated {
    opacity: 1;
    transform: translateY(0);
  }
  
  .hamburger.active span:nth-child(1) {
    transform: rotate(-45deg) translate(-5px, 6px);
  }
  
  .hamburger.active span:nth-child(2) {
    opacity: 0;
  }
  
  .hamburger.active span:nth-child(3) {
    transform: rotate(45deg) translate(-5px, -6px);
  }
`;

document.head.appendChild(dynamicStyles);

// ===== POPUP DES FORMATIONS =====
function initFormationPopup() {
    const popup = document.getElementById('formationsPopup');
    const closeBtn = document.querySelector('.popup-close-btn');
    
    // Afficher le popup après 5 secondes
    setTimeout(function() {
        if (popup) {
            popup.style.display = 'flex';
        }
    }, 5000);
    
    // Fermer le popup avec le bouton de fermeture
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            if (popup) {
                popup.style.display = 'none';
            }
        });
    }
    
    // Fermer le popup en cliquant en dehors du contenu
    if (popup) {
        popup.addEventListener('click', function(e) {
            if (e.target === popup) {
                popup.style.display = 'none';
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const slider = document.querySelector('.testimonial-slider');
    const items = document.querySelectorAll('.testimonial-item');
    const prevBtn = document.getElementById('testimonial-prev');
    const nextBtn = document.getElementById('testimonial-next');
    
    let currentIndex = 0;
    let itemsPerView = getItemsPerView();
    let totalItems = items.length;
    let maxIndex = Math.max(0, totalItems - itemsPerView);
    
    // Initialiser les boutons
    updateButtons();
    
    // Écouteurs d'événements
    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateSlider();
            updateButtons();
        }
    });
    
    nextBtn.addEventListener('click', () => {
        if (currentIndex < maxIndex) {
            currentIndex++;
            updateSlider();
            updateButtons();
        }
    });
    
    // Redimensionnement de la fenêtre
    window.addEventListener('resize', () => {
        const newItemsPerView = getItemsPerView();
        if (newItemsPerView !== itemsPerView) {
            itemsPerView = newItemsPerView;
            maxIndex = Math.max(0, totalItems - itemsPerView);
            
            // Ajuster l'index actuel si nécessaire
            if (currentIndex > maxIndex) {
                currentIndex = maxIndex;
            }
            
            updateSlider();
            updateButtons();
        }
    });
    
    // Fonction pour déterminer le nombre d'éléments visibles
    function getItemsPerView() {
        if (window.innerWidth >= 992) {
            return 2;
        } else if (window.innerWidth >= 768) {
            return 2;
        } else {
            return 1;
        }
    }
    
    // Fonction pour mettre à jour la position du slider
    function updateSlider() {
        const slideWidth = 100 / itemsPerView;
        const offset = currentIndex * slideWidth;
        slider.style.transform = `translateX(-${offset}%)`;
    }
    
    // Fonction pour mettre à jour l'état des boutons
    function updateButtons() {
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex >= maxIndex;
    }
    
    // Ajouter un défilement automatique (optionnel)
    let autoScrollInterval;
    
    function startAutoScroll() {
        autoScrollInterval = setInterval(() => {
            if (currentIndex < maxIndex) {
                currentIndex++;
            } else {
                currentIndex = 0;
            }
            updateSlider();
            updateButtons();
        }, 5000);
    }
    
    function stopAutoScroll() {
        clearInterval(autoScrollInterval);
    }
    
    // Démarrer le défilement automatique
    startAutoScroll();
    
    // Arrêter le défilement automatique lorsque l'utilisateur interagit
    slider.addEventListener('mouseenter', stopAutoScroll);
    slider.addEventListener('touchstart', stopAutoScroll);
    
    prevBtn.addEventListener('mouseenter', stopAutoScroll);
    nextBtn.addEventListener('mouseenter', stopAutoScroll);
    
    // Redémarrer le défilement automatique lorsque l'utilisateur arrête d'interagir
    slider.addEventListener('mouseleave', startAutoScroll);
    slider.addEventListener('touchend', startAutoScroll);
    
    prevBtn.addEventListener('mouseleave', startAutoScroll);
    nextBtn.addEventListener('mouseleave', startAutoScroll);
});
