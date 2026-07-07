// Nord Brew App Scripts

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide Icons
  lucide.createIcons();

  // 1. Loading Screen Fade Out
  const loader = document.getElementById("loader");
  window.addEventListener("load", () => {
    loader.classList.add("opacity-0");
    setTimeout(() => loader.remove(), 500);
  });
  // Fallback in case load event already fired
  if (document.readyState === "complete" || document.readyState === "interactive") {
    setTimeout(() => {
      loader.classList.add("opacity-0");
      setTimeout(() => loader.remove(), 500);
    }, 400);
  }

  // 2. Sticky Header & Back to Top Scroll Actions
  const header = document.getElementById("mainHeader");
  const backToTopBtn = document.getElementById("backToTop");
  const scrollProgress = document.getElementById("scrollProgress");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Header shadow/background toggle
    if (scrollY > 50) {
      header.classList.remove("bg-transparent", "py-6", "border-transparent");
      header.classList.add("bg-white/80", "dark:bg-nord-darkBg/80", "backdrop-blur-md", "py-4", "shadow-sm", "border-nord-charcoal/5", "dark:border-nord-slate/30");
    } else {
      header.classList.remove("bg-white/80", "dark:bg-nord-darkBg/80", "backdrop-blur-md", "py-4", "shadow-sm", "border-nord-charcoal/5", "dark:border-nord-slate/30");
      header.classList.add("bg-transparent", "py-6", "border-transparent");
    }

    // Back to top button show/hide
    if (scrollY > 500) {
      backToTopBtn.classList.remove("translate-y-20", "scale-0", "opacity-0");
      backToTopBtn.classList.add("translate-y-0", "scale-100", "opacity-100");
    } else {
      backToTopBtn.classList.add("translate-y-20", "scale-0", "opacity-0");
      backToTopBtn.classList.remove("translate-y-0", "scale-100", "opacity-100");
    }

    // Scroll progress update
    const scrollPercent = (scrollY / docHeight) * 100;
    scrollProgress.style.width = `${scrollPercent}%`;
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // 3. Mobile Navigation Menu Toggle
  const menuOpenBtn = document.getElementById("menuOpenBtn");
  const menuCloseBtn = document.getElementById("menuCloseBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  const openMobileMenu = () => {
    mobileMenu.classList.remove("translate-x-full");
  };

  const closeMobileMenu = () => {
    mobileMenu.classList.add("translate-x-full");
  };

  menuOpenBtn.addEventListener("click", openMobileMenu);
  menuCloseBtn.addEventListener("click", closeMobileMenu);
  mobileLinks.forEach(link => link.addEventListener("click", closeMobileMenu));

  // 4. Dark / Light Mode Toggle
  const themeToggle = document.getElementById("themeToggle");
  const mobileThemeToggle = document.getElementById("mobileThemeToggle");

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };

  themeToggle.addEventListener("click", toggleTheme);
  mobileThemeToggle.addEventListener("click", toggleTheme);

  // Restore Theme preference
  const savedTheme = localStorage.getItem("theme");
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }

  // 5. Cookie Consent Banner
  const cookieBanner = document.getElementById("cookieBanner");
  const acceptCookies = document.getElementById("acceptCookies");
  const declineCookies = document.getElementById("declineCookies");

  if (!localStorage.getItem("cookiesConsent")) {
    setTimeout(() => {
      cookieBanner.classList.remove("translate-y-20", "opacity-0");
      cookieBanner.classList.add("translate-y-0", "opacity-100");
    }, 2000);
  }

  const handleCookieChoice = (choice) => {
    localStorage.setItem("cookiesConsent", choice);
    cookieBanner.classList.add("translate-y-20", "opacity-0");
    setTimeout(() => cookieBanner.remove(), 500);
  };

  acceptCookies.addEventListener("click", () => handleCookieChoice("accepted"));
  declineCookies.addEventListener("click", () => handleCookieChoice("declined"));

  // 6. Favorites System (localStorage)
  const favCountBadge = document.getElementById("favCount");
  const mobileFavCountBadge = document.getElementById("mobileFavCount");
  const viewFavoritesBtn = document.getElementById("viewFavoritesBtn");
  const mobileFavBtn = document.getElementById("mobileFavBtn");
  const favModal = document.getElementById("favModal");
  const closeFavBtn = document.getElementById("closeFavBtn");
  const favItemsList = document.getElementById("favItemsList");
  const favHearts = document.querySelectorAll(".fav-heart-btn");

  let favorites = JSON.parse(localStorage.getItem("nord_favorites")) || [];

  const updateFavUI = () => {
    const totalFavs = favorites.length;
    [favCountBadge, mobileFavCountBadge].forEach(badge => {
      if (totalFavs > 0) {
        badge.textContent = totalFavs;
        badge.classList.remove("scale-0");
        badge.classList.add("scale-100");
      } else {
        badge.classList.add("scale-0");
        badge.classList.remove("scale-100");
      }
    });

    // Color active hearts
    favHearts.forEach(btn => {
      const itemId = btn.getAttribute("data-id");
      const icon = btn.querySelector("i");
      if (favorites.includes(itemId)) {
        icon.classList.remove("text-nord-slate/40", "dark:text-nord-lightBg/40");
        icon.classList.add("text-nord-accent", "fill-nord-accent");
      } else {
        icon.classList.add("text-nord-slate/40", "dark:text-nord-lightBg/40");
        icon.classList.remove("text-nord-accent", "fill-nord-accent");
      }
    });

    // Populate favorites list modal
    if (totalFavs === 0) {
      favItemsList.innerHTML = `<p class="text-nord-slate dark:text-nord-lightBg/60 text-sm italic">You haven't saved any items yet. Tap the heart icons on our menu!</p>`;
    } else {
      favItemsList.innerHTML = "";
      favorites.forEach(id => {
        // Find matching item in menu cards
        const matchingCard = document.querySelector(`.fav-heart-btn[data-id="${id}"]`)?.parentElement?.parentElement;
        if (matchingCard) {
          const name = matchingCard.querySelector("h3").textContent;
          const price = matchingCard.querySelector(".font-mono").textContent;
          const desc = matchingCard.querySelector("p").textContent;
          
          const favEl = document.createElement("div");
          favEl.className = "flex justify-between items-center bg-white dark:bg-nord-slate/10 p-4 border border-nord-charcoal/5 dark:border-nord-slate/30 rounded";
          favEl.innerHTML = `
            <div>
              <h4 class="font-serif text-sm font-semibold">${name}</h4>
              <span class="text-xs font-mono text-nord-accent mt-0.5 inline-block">${price}</span>
            </div>
            <button class="remove-fav-btn p-1.5 hover:text-red-500 transition" data-id="${id}">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          `;
          favItemsList.appendChild(favEl);
        }
      });
      lucide.createIcons();
      
      // Wire up remove buttons in drawer
      document.querySelectorAll(".remove-fav-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
          const itemId = btn.getAttribute("data-id");
          toggleFav(itemId);
        });
      });
    }
  };

  const toggleFav = (id) => {
    if (favorites.includes(id)) {
      favorites = favorites.filter(favId => favId !== id);
    } else {
      favorites.push(id);
    }
    localStorage.setItem("nord_favorites", JSON.stringify(favorites));
    updateFavUI();
  };

  favHearts.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const itemId = btn.getAttribute("data-id");
      toggleFav(itemId);
    });
  });

  const toggleFavModal = (open) => {
    if (open) {
      favModal.classList.remove("pointer-events-none", "opacity-0");
      favModal.querySelector("div").classList.remove("translate-x-full");
    } else {
      favModal.classList.add("pointer-events-none", "opacity-0");
      favModal.querySelector("div").classList.add("translate-x-full");
    }
  };

  [viewFavoritesBtn, mobileFavBtn].forEach(btn => btn.addEventListener("click", () => toggleFavModal(true)));
  [closeFavBtn, favModal].forEach(btn => btn.addEventListener("click", (e) => {
    if (e.target === favModal || e.currentTarget === closeFavBtn) toggleFavModal(false);
  }));

  updateFavUI();

  // 7. Dynamic Menu Filter & Search
  const tabs = document.querySelectorAll(".menu-tab");
  const menuSearch = document.getElementById("menuSearch");
  const menuCards = document.querySelectorAll(".menu-card");

  const filterMenu = () => {
    const activeTab = document.querySelector(".menu-tab.active").getAttribute("data-cat");
    const searchQuery = menuSearch.value.toLowerCase().trim();

    menuCards.forEach(card => {
      const cardCategory = card.getAttribute("data-category");
      const cardName = card.getAttribute("data-name");
      
      const matchesCategory = activeTab === "all" || cardCategory === activeTab;
      const matchesSearch = !searchQuery || cardName.includes(searchQuery);

      if (matchesCategory && matchesSearch) {
        card.classList.remove("hidden");
        // Trigger small animation fade in
        card.style.opacity = "0";
        setTimeout(() => card.style.opacity = "1", 50);
      } else {
        card.classList.add("hidden");
      }
    });
  };

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      filterMenu();
    });
  });

  menuSearch.addEventListener("input", filterMenu);

  // 8. Coffee Recommendation Quiz
  const quizPrevBtn = document.getElementById("quizPrevBtn");
  const quizQuestionBody = document.getElementById("quizQuestionBody");
  const quizStepText = document.getElementById("quizStepText");
  const barStep1 = document.getElementById("barStep1");
  const barStep2 = document.getElementById("barStep2");
  const barStep3 = document.getElementById("barStep3");

  const quizQuestions = [
    {
      question: "How do you prefer the body and acidity of your coffee?",
      options: [
        { text: "Light, crisp, tea-like acidity", val: "light" },
        { text: "Balanced, sweet, and complex", val: "medium" },
        { text: "Rich, full-bodied, low acidity", val: "heavy" }
      ]
    },
    {
      question: "What tasting notes sound most appealing to you?",
      options: [
        { text: "Citrus, jasmine, and floral honey", val: "fruity" },
        { text: "Apple, red grapes, and light caramel", val: "balanced" },
        { text: "Dark chocolate, roasted nuts, spice", val: "bold" }
      ]
    },
    {
      question: "How do you typically prepare or drink your coffee?",
      options: [
        { text: "Black / Filter Pour-Over (V60, Chemex)", val: "filter" },
        { text: "Espresso shot / Aeropress", val: "espresso" },
        { text: "With milk (Latte, Cappuccino, Flat White)", val: "milk" }
      ]
    }
  ];

  let currentQuizStep = 0;
  let quizAnswers = [];

  const updateQuizProgress = () => {
    quizStepText.textContent = `Question ${currentQuizStep + 1} of 3`;
    barStep1.className = currentQuizStep >= 0 ? "w-6 h-1 bg-nord-accent rounded-full transition-all" : "w-6 h-1 bg-nord-charcoal/10 rounded-full transition-all";
    barStep2.className = currentQuizStep >= 1 ? "w-6 h-1 bg-nord-accent rounded-full transition-all" : "w-6 h-1 bg-nord-charcoal/10 rounded-full transition-all";
    barStep3.className = currentQuizStep >= 2 ? "w-6 h-1 bg-nord-accent rounded-full transition-all" : "w-6 h-1 bg-nord-charcoal/10 rounded-full transition-all";
    
    quizPrevBtn.disabled = currentQuizStep === 0;
  };

  const renderQuizQuestion = () => {
    const qData = quizQuestions[currentQuizStep];
    quizQuestionBody.innerHTML = `
      <h3 class="font-serif text-xl font-semibold mb-6">${qData.question}</h3>
      <div class="grid grid-cols-1 gap-4">
        ${qData.options.map(opt => `
          <button class="quiz-option text-left px-5 py-4 border border-nord-charcoal/10 hover:border-nord-accent dark:border-nord-slate/30 dark:hover:border-nord-accent rounded transition text-sm flex justify-between items-center" data-val="${opt.val}">
            <span>${opt.text}</span>
            <i data-lucide="chevron-right" class="w-4 h-4 text-nord-accent opacity-0 transition-opacity"></i>
          </button>
        `).join('')}
      </div>
    `;
    lucide.createIcons();

    // Attach option listeners
    document.querySelectorAll(".quiz-option").forEach(btn => {
      btn.addEventListener("click", () => {
        btn.classList.add("selected");
        const val = btn.getAttribute("data-val");
        quizAnswers[currentQuizStep] = val;
        
        setTimeout(() => {
          if (currentQuizStep < 2) {
            currentQuizStep++;
            renderQuizQuestion();
            updateQuizProgress();
          } else {
            showQuizResults();
          }
        }, 300);
      });
    });
  };

  const showQuizResults = () => {
    quizStepText.textContent = "Your Coffee Match";
    [barStep1, barStep2, barStep3].forEach(bar => bar.className = "w-6 h-1 bg-nord-accent rounded-full");
    quizPrevBtn.style.display = "none";

    // Matching Algorithm
    const [body, flavor, prep] = quizAnswers;
    let coffeeMatch = {
      name: "Nordic Pour-Over (Ethiopian Sidama)",
      desc: "Lightly roasted with refreshing notes of citrus peel, jasmine and wild berries. Ideal for black V60 filter brew.",
      img: "https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=400&q=80"
    };

    if (body === "heavy" || flavor === "bold" || prep === "milk") {
      coffeeMatch = {
        name: "Fika House Espresso (Rwandan / Colombian Blend)",
        desc: "Medium body. Sweet, comforting apple acidity with a caramelised, toasted-hazelnut finish. Perfect with oat milk.",
        img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=400&q=80"
      };
    } else if (body === "medium" || flavor === "balanced") {
      coffeeMatch = {
        name: "Geisha Single Origin (Panama)",
        desc: "Tea-like body. Elegant, sweet apricot and stone fruit complexity with an aromatic white peach finish. Premium clean filter.",
        img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&q=80"
      };
    }

    quizQuestionBody.innerHTML = `
      <div class="flex flex-col md:flex-row gap-6 items-center">
        <img src="${coffeeMatch.img}" alt="${coffeeMatch.name}" class="w-32 h-32 md:w-40 md:h-40 object-cover rounded shadow-md filter grayscale hover:grayscale-0 transition duration-500">
        <div>
          <span class="text-[10px] uppercase tracking-widest bg-nord-accent/15 text-nord-accentDark px-2 py-0.5 rounded font-bold">Recommended Blend</span>
          <h3 class="font-serif text-2xl font-semibold mt-2 mb-3">${coffeeMatch.name}</h3>
          <p class="text-xs text-nord-slate dark:text-nord-lightBg/80 leading-relaxed">${coffeeMatch.desc}</p>
        </div>
      </div>
      <div class="flex justify-end gap-3 mt-8 pt-6 border-t border-nord-charcoal/10 dark:border-nord-slate/30">
        <button id="quizRestartBtn" class="px-5 py-2.5 border border-nord-charcoal/10 hover:border-nord-accent text-xs font-semibold uppercase tracking-widest transition rounded">Retake Quiz</button>
        <a href="#menu" class="px-5 py-2.5 bg-nord-charcoal text-white dark:bg-nord-lightBg dark:text-nord-darkBg text-xs font-semibold uppercase tracking-widest transition rounded hover:bg-nord-accent dark:hover:bg-nord-accent">View on Menu</a>
      </div>
    `;

    document.getElementById("quizRestartBtn").addEventListener("click", () => {
      currentQuizStep = 0;
      quizAnswers = [];
      quizPrevBtn.style.display = "inline-flex";
      renderQuizQuestion();
      updateQuizProgress();
    });
  };

  quizPrevBtn.addEventListener("click", () => {
    if (currentQuizStep > 0) {
      currentQuizStep--;
      renderQuizQuestion();
      updateQuizProgress();
    }
  });

  // Start quiz on mount
  renderQuizQuestion();

  // 9. Interactive Stats Counter Animation
  const stats = document.querySelectorAll("[id^='stat-']");
  const animateStats = () => {
    stats.forEach(stat => {
      const target = +stat.getAttribute("data-target");
      const count = +stat.textContent;
      const speed = target / 100;
      
      const updateCount = () => {
        const current = +stat.textContent;
        if (current < target) {
          stat.textContent = Math.ceil(current + speed);
          setTimeout(updateCount, 15);
        } else {
          stat.textContent = target.toLocaleString();
        }
      };
      
      if (count === 0) updateCount();
    });
  };

  const statsSection = document.querySelector("#stat-cups")?.parentElement?.parentElement;
  if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateStats();
        observer.unobserve(statsSection);
      }
    }, { threshold: 0.5 });
    observer.observe(statsSection);
  }

  // 10. Lightbox Zoom Gallery
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const closeLightbox = document.getElementById("closeLightbox");
  const galleryItems = document.querySelectorAll("#galleryGrid div");

  galleryItems.forEach(item => {
    item.addEventListener("click", () => {
      const imgSrc = item.querySelector("img").getAttribute("src");
      lightboxImg.setAttribute("src", imgSrc);
      lightbox.classList.remove("pointer-events-none", "opacity-0");
    });
  });

  const hideLightbox = () => {
    lightbox.classList.add("pointer-events-none", "opacity-0");
  };

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.currentTarget === closeLightbox) hideLightbox();
  });
  closeLightbox.addEventListener("click", hideLightbox);

  // 11. Testimonials / Reviews Carousel
  const track = document.getElementById("carouselTrack");
  const prevBtn = document.getElementById("prevReviewBtn");
  const nextBtn = document.getElementById("nextReviewBtn");
  let currentIndex = 0;
  const slideCount = track.children.length;

  const updateCarousel = () => {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
  };

  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex > 0) ? currentIndex - 1 : slideCount - 1;
    updateCarousel();
  });

  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex < slideCount - 1) ? currentIndex + 1 : 0;
    updateCarousel();
  });

  // Auto slide reviews every 8s
  setInterval(() => {
    currentIndex = (currentIndex < slideCount - 1) ? currentIndex + 1 : 0;
    updateCarousel();
  }, 8000);

  // 12. FAQ Accordions
  const faqTriggers = document.querySelectorAll(".faq-trigger");

  faqTriggers.forEach(trigger => {
    trigger.addEventListener("click", () => {
      const content = trigger.nextElementSibling;
      const isOpen = content.style.maxHeight && content.style.maxHeight !== "0px";
      const icon = trigger.querySelector("i");

      // Close all open ones
      faqTriggers.forEach(t => {
        t.nextElementSibling.style.maxHeight = "0px";
        t.querySelector("i").style.transform = "rotate(0deg)";
      });

      if (!isOpen) {
        content.style.maxHeight = content.scrollHeight + "px";
        icon.style.transform = "rotate(45deg)";
      }
    });
  });

  // 13. Form Valdiation & Booking Simulation
  const reservationForm = document.getElementById("reservationForm");
  const bookingSuccess = document.getElementById("bookingSuccess");
  const bookingResetBtn = document.getElementById("bookingResetBtn");

  reservationForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let isFormValid = true;

    // Validate inputs
    reservationForm.querySelectorAll("input, select").forEach(input => {
      input.classList.add("touched");
      if (!input.checkValidity()) {
        isFormValid = false;
      }
    });

    if (isFormValid) {
      // Simulate booking submission
      bookingSuccess.classList.remove("pointer-events-none", "opacity-0");
      bookingSuccess.classList.add("opacity-100");
    }
  });

  bookingResetBtn.addEventListener("click", () => {
    reservationForm.reset();
    reservationForm.querySelectorAll("input, select").forEach(input => {
      input.classList.remove("touched");
    });
    bookingSuccess.classList.add("pointer-events-none", "opacity-0");
    bookingSuccess.classList.remove("opacity-100");
  });

  // Contact Form Validation
  const contactForm = document.getElementById("contactForm");
  const contactSuccess = document.getElementById("contactSuccess");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let isFormValid = true;

    contactForm.querySelectorAll("input, textarea").forEach(input => {
      input.classList.add("touched");
      if (!input.checkValidity()) {
        isFormValid = false;
      }
    });

    if (isFormValid) {
      contactSuccess.classList.remove("pointer-events-none", "opacity-0");
      contactSuccess.classList.add("opacity-100");
    }
  });

  // Newsletter Subscription Form
  const newsletterForm = document.getElementById("newsletterForm");
  const newsSuccess = document.getElementById("newsSuccess");

  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = document.getElementById("newsEmail");
    if (emailInput.checkValidity()) {
      newsSuccess.classList.remove("opacity-0");
      emailInput.value = "";
      setTimeout(() => newsSuccess.classList.add("opacity-0"), 5000);
    }
  });

  // 14. Loyalty Stamps simulation
  const addStampBtn = document.getElementById("addStampBtn");
  const loyaltyStamps = document.getElementById("loyaltyStamps");

  addStampBtn.addEventListener("click", () => {
    const emptyStamp = Array.from(loyaltyStamps.children).find(stamp => !stamp.classList.contains("bg-nord-accent"));
    if (emptyStamp) {
      const idx = Array.from(loyaltyStamps.children).indexOf(emptyStamp) + 1;
      emptyStamp.className = "w-6 h-6 rounded-full border border-nord-accent flex items-center justify-center text-[10px] bg-nord-accent text-white font-bold";
      emptyStamp.innerHTML = idx === 8 ? '<i data-lucide="gift" class="w-3 h-3 text-white"></i>' : idx;
      lucide.createIcons();
    } else {
      // Reset stamps if full
      Array.from(loyaltyStamps.children).forEach((stamp, idx) => {
        if (idx < 3) {
          stamp.className = "w-6 h-6 rounded-full border border-nord-accent flex items-center justify-center text-[10px] bg-nord-accent text-white font-bold";
          stamp.innerHTML = idx + 1;
        } else {
          stamp.className = "w-6 h-6 rounded-full border border-nord-accent/30 flex items-center justify-center text-[10px]";
          stamp.innerHTML = idx === 7 ? '<i data-lucide="gift" class="w-3 h-3 text-nord-accent"></i>' : "";
        }
      });
      lucide.createIcons();
    }
  });

  // Gift Card Voucher Picker Selector
  const giftButtons = document.querySelectorAll(".gift-val-btn");
  giftButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      giftButtons.forEach(b => {
        b.className = "gift-val-btn px-4 py-2 bg-white dark:bg-nord-charcoal border border-nord-charcoal/10 text-[10px] font-mono text-nord-slate rounded";
      });
      btn.className = "gift-val-btn px-4 py-2 bg-white dark:bg-nord-charcoal border border-nord-accent text-[10px] font-mono font-bold rounded";
    });
  });

  const buyGiftBtn = document.getElementById("buyGiftBtn");
  buyGiftBtn.addEventListener("click", () => {
    alert("Voucher purchase simulated! Gift card code sent.");
  });
});
