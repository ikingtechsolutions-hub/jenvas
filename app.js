/* ==========================================================================
   JENVAS DYNAMIC E-COMMERCE & INTERACTIVE CHATBOT LOGIC
   ========================================================================== */

// Product Database with Real Images, Attributes, and Origin Regions
const products = [
  {
    id: 1,
    name: "Palmyra Hand-Woven Utility Basket",
    price: 12.00,
    category: "handcrafts",
    imageSrc: "images/staff.jpg",
    rating: 5,
    reviews: 24,
    description: "Extremely strong, reusable, and biodegradable storage basket hand-woven from natural split Palmyra fronds.",
    badge: "Fair Trade",
    region: "jaffna"
  },
  {
    id: 2,
    name: "Palmyrah Odial Flour (500g)",
    price: 3.50,
    category: "ambient",
    imageSrc: "images/odial.png",
    rating: 4,
    reviews: 16,
    description: "Nutrient-rich, fiber-dense heritage flour milled from dried Palmyra tubers. A traditional soup thickener.",
    badge: "",
    region: "jaffna"
  },
  {
    id: 3,
    name: "Palmyra Palm Jaggery (Block)",
    price: 4.50,
    category: "ready-to-eat",
    imageSrc: "images/ready.jpg",
    rating: 4.5,
    reviews: 31,
    description: "Unrefined organic palm sugar made by boiling fresh palm tree sap. An excellent iron-rich sweetener.",
    badge: "Highly Popular",
    region: "mannar"
  },
  {
    id: 4,
    name: "Traditional Clay Earthenware Pot",
    price: 15.00,
    category: "pottery",
    imageSrc: "images/pottery.png",
    rating: 5,
    reviews: 12,
    description: "Authentic hand-made clay pot for cooking. Imparts natural earthy flavor and retains heat perfectly.",
    badge: "",
    region: "trinco"
  },
  {
    id: 5,
    name: "Sweet Palmyra Fruit Sap Drink",
    price: 2.80,
    category: "drinks",
    imageSrc: "images/drinks.jpg",
    rating: 3,
    reviews: 8,
    description: "A cooling, refreshing, low-glycemic beverage extracted from live Palmyra flower inflorescence.",
    badge: "",
    region: "mannar"
  },
  {
    id: 6,
    name: "Traditional Baked Paniyaram Mix",
    price: 14.50,
    category: "ready-to-eat",
    imageSrc: "images/paniyaram.png",
    rating: 4.5,
    reviews: 19,
    description: "Authentic ready-to-bake dry formulation for delicious, soft palm-jaggery paniyarams.",
    badge: "New Arrival",
    region: "mannar"
  }
];

// Cooperative Database for Interactive Origin Map
const cooperatives = {
  jaffna: {
    name: "Jaffna Palmyra Weavers Union",
    desc: "Preserving a 1000-year-old weaving heritage, this cooperative empowers over 35 local women. Using wild-harvested Palmyra palm leaves, they weave ultra-durable utility baskets, creating financial stability for families affected by post-tsunami reconstruction.",
    category: "handcrafts",
    metric1Val: "35+",
    metric1Lbl: "Weavers Supported",
    metric2Val: "100%",
    metric2Lbl: "Biodegradable",
    actionBtn: "View Palmyra Handcrafts"
  },
  mannar: {
    name: "Mannar Palm Sap Cooperative",
    desc: "Harvesting fresh palm inflorescence sap daily, Mannar's wild-harvesters produce natural palm drinks and boil sap into traditional unrefined jaggery blocks. This protects natural palms and prevents land clearing.",
    category: "drinks",
    metric1Val: "15+",
    metric1Lbl: "Wild Harvesters",
    metric2Val: "Low GI",
    metric2Lbl: "Natural Sweetener",
    actionBtn: "View Palm Drinks"
  },
  trinco: {
    name: "Trincomalee Clay potters Guild",
    desc: "Sourcing mineral-rich local clay from estuaries, this guild hand-throws traditional cooking pots and fires them in wood-fired earthen kilns, bringing non-toxic thermal cookware into modern homes.",
    category: "pottery",
    metric1Val: "12+",
    metric1Lbl: "Master Potters",
    metric2Val: "Organic",
    metric2Lbl: "Hand-Thrown Clay",
    actionBtn: "View Earthen Pottery"
  }
};

// Global Store State
let activeCategory = "all";
let searchQuery = "";
let sortCriteria = "default";
let selectedRegion = "jaffna";
let cart = [];

// ==========================================================================
// INITIALIZATION & EVENT LISTENERS
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  // Mobile Nav Toggle
  initMobileNav();
  
  // Sticky Header Scroll effect & Page Scroll Progress
  initStickyHeader();
  
  // Intersection Observer for scroll animations
  initScrollAnimations();
  
  // Render initial products catalog
  renderProducts();
  
  // Setup cart triggers
  initCartDrawer();
  
  // Initialize Map details
  selectRegion("jaffna");

  // Initialize Chatbot widget
  initChatBot();
  
  // Sync cart from sessionStorage if available
  if (sessionStorage.getItem("jenvas_cart")) {
    cart = JSON.parse(sessionStorage.getItem("jenvas_cart"));
    updateCartUI();
  }
});

// ==========================================================================
// RENDER PRODUCTS (Drives Search, Filter, & Sort States)
// ==========================================================================
function renderProducts() {
  const gridContainer = document.getElementById("products-grid");
  if (!gridContainer) return;

  // 1. Filter by Category
  let filteredProducts = products.filter(product => {
    return activeCategory === "all" || product.category === activeCategory;
  });

  // 2. Filter by Search Query
  if (searchQuery.trim() !== "") {
    const query = searchQuery.toLowerCase().trim();
    filteredProducts = filteredProducts.filter(product => {
      return product.name.toLowerCase().includes(query) || 
             product.description.toLowerCase().includes(query);
    });
  }

  // 3. Sort products
  if (sortCriteria === "price-low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortCriteria === "price-high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortCriteria === "popularity") {
    filteredProducts.sort((a, b) => b.reviews - a.reviews);
  } else {
    filteredProducts.sort((a, b) => a.id - b.id);
  }

  // Render Grid Content
  if (filteredProducts.length === 0) {
    gridContainer.innerHTML = `
      <div class="w-full text-center" style="grid-column: 1 / -1; padding: 60px 24px;">
        <i class="fa-solid fa-seedling" style="font-size: 3rem; color: var(--sand-dark); margin-bottom: 16px;"></i>
        <h4 style="color: var(--primary); font-size: 1.4rem;">No Earth-Goods Found</h4>
        <p style="color: var(--charcoal-muted);">Try adjusting your filters or search terms.</p>
      </div>
    `;
    return;
  }

  gridContainer.innerHTML = filteredProducts.map(product => {
    // Generate star reviews
    let starsHtml = "";
    const fullStars = Math.floor(product.rating);
    const hasHalf = product.rating % 1 !== 0;
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        starsHtml += `<i class="fa-solid fa-star"></i>`;
      } else if (i === fullStars + 1 && hasHalf) {
        starsHtml += `<i class="fa-solid fa-star-half-stroke"></i>`;
      } else {
        starsHtml += `<i class="fa-regular fa-star"></i>`;
      }
    }

    const badgeHtml = product.badge 
      ? `<div class="product-badge ${product.badge === 'New Arrival' || product.badge === 'Highly Popular' ? 'accent' : ''}">${product.badge}</div>` 
      : "";

    return `
      <div class="product-card" data-category="${product.category}">
        <div class="product-image-wrapper">
          ${badgeHtml}
          <img src="${product.imageSrc}" alt="${product.name}" class="product-image">
          <button class="btn-add-to-cart-overlay" onclick="addToCart(${product.id})">
            <i class="fa-solid fa-plus"></i> Add to Cart
          </button>
        </div>
        <div class="product-info">
          <div class="product-rating">
            ${starsHtml}
            <span>(${product.reviews} reviews)</span>
          </div>
          <h3 class="product-name">${product.name}</h3>
          <p class="product-desc">${product.description}</p>
          <div class="product-footer">
            <span class="product-price">£${product.price.toFixed(2)}</span>
            <button class="btn-add-to-cart-inline" onclick="addToCart(${product.id})" aria-label="Add to cart">
              <i class="fa-solid fa-bag-shopping"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// Search input callback
function handleSearch(val) {
  searchQuery = val;
  renderProducts();
}

// Sort dropdown callback
function handleSort(val) {
  sortCriteria = val;
  renderProducts();
}

// Category tabs click binding
function initCategoryFilters() {
  const filterTabs = document.querySelectorAll(".filter-tab");
  filterTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      filterTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      activeCategory = tab.getAttribute("data-filter");
      renderProducts();
    });
  });
}

// Footer Quick Links shortcut
function applyFilter(category) {
  activeCategory = category;
  const filterTabs = document.querySelectorAll(".filter-tab");
  filterTabs.forEach(tab => {
    tab.classList.remove("active");
    if (tab.getAttribute("data-filter") === category) {
      tab.classList.add("active");
    }
  });

  renderProducts();
  document.getElementById("store").scrollIntoView({ behavior: "smooth" });
}

// ==========================================================================
// INTERACTIVE REGION MAP LOGIC
// ==========================================================================
function selectRegion(regionId) {
  selectedRegion = regionId;
  const coop = cooperatives[regionId];
  if (!coop) return;

  const pins = document.querySelectorAll(".map-hotspot");
  pins.forEach(pin => pin.classList.remove("active"));

  const targetPin = document.getElementById(`pin-${regionId}`);
  if (targetPin) {
    targetPin.classList.add("active");
  }

  const coopName = document.getElementById("coop-name");
  const coopDesc = document.getElementById("coop-desc");
  const coopMetric1 = document.getElementById("coop-metric-1");
  const coopMetric1Lbl = coopMetric1.nextElementSibling;
  const coopMetric2 = document.getElementById("coop-metric-2");
  const coopMetric2Lbl = coopMetric2.nextElementSibling;
  const coopActionBtn = document.getElementById("coop-action-btn");

  const card = document.getElementById("coop-card");
  card.style.opacity = "0.4";
  card.style.transform = "translateY(5px)";

  setTimeout(() => {
    coopName.textContent = coop.name;
    coopDesc.textContent = coop.desc;
    coopMetric1.textContent = coop.metric1Val;
    coopMetric1Lbl.textContent = coop.metric1Lbl;
    coopMetric2.textContent = coop.metric2Val;
    coopMetric2Lbl.textContent = coop.metric2Lbl;
    coopActionBtn.textContent = coop.actionBtn;
    
    card.style.opacity = "1";
    card.style.transform = "translateY(0)";
  }, 150);
}

function filterByCoopCategory() {
  const coop = cooperatives[selectedRegion];
  if (!coop) return;
  
  applyFilter(coop.category);
  showToast(`Filtering store catalog to show ${coop.category} from ${coop.name}.`);
}

// ==========================================================================
// STICKY HEADER & NAV ACTIVE LINKS & SCROLL PROGRESS
// ==========================================================================
function initStickyHeader() {
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link, .mobile-link");
  const sections = document.querySelectorAll("section[id]");
  const progressLine = document.getElementById("scroll-progress");

  window.addEventListener("scroll", () => {
    // 1. Navbar Sticky shrink
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // 2. Scroll Progress indicator width
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
    if (progressLine) progressLine.style.width = scrolled + "%";

    // 3. Navigation active highlights
    let current = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (window.scrollY >= (sectionTop - 120)) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      const href = link.getAttribute("href");
      if (href === `#${current}` || (current === "" && href === "#")) {
        link.classList.add("active");
      }
    });
  });
}

// ==========================================================================
// MOBILE NAVIGATION
// ==========================================================================
function initMobileNav() {
  const mobileToggle = document.getElementById("mobile-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const toggleIcon = mobileToggle.querySelector("i");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  mobileToggle.addEventListener("click", () => {
    const isActive = mobileNav.classList.toggle("active");
    toggleIcon.className = isActive ? "fa-solid fa-xmark" : "fa-solid fa-bars";
  });

  mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("active");
      toggleIcon.className = "fa-solid fa-bars";
    });
  });
}

// ==========================================================================
// INTERSECTION OBSERVER FOR SCROLL REVEALS
// ==========================================================================
function initScrollAnimations() {
  const revealElements = document.querySelectorAll(".reveal-on-scroll");
  
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));
}

// ==========================================================================
// E-COMMERCE: CART DRAWER LOGIC & TRIGGER EFFECTS
// ==========================================================================
function initCartDrawer() {
  const cartToggleBtn = document.getElementById("cart-toggle-btn");
  const cartCloseBtn = document.getElementById("cart-close-btn");
  const overlay = document.getElementById("cart-drawer-overlay");

  cartToggleBtn.addEventListener("click", openCart);
  cartCloseBtn.addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
}

function openCart() {
  document.getElementById("cart-drawer").classList.add("active");
  document.getElementById("cart-drawer-overlay").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  document.getElementById("cart-drawer").classList.remove("active");
  document.getElementById("cart-drawer-overlay").classList.remove("active");
  document.body.style.overflow = "";
}

// Add Item
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  
  const existingItem = cart.find(item => item.id === productId);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      imageSrc: product.imageSrc,
      quantity: 1
    });
  }
  
  sessionStorage.setItem("jenvas_cart", JSON.stringify(cart));
  updateCartUI();
  
  // Cart bump animation trigger
  const cartBtn = document.getElementById("cart-toggle-btn");
  if (cartBtn) {
    cartBtn.classList.add("cart-bump");
    setTimeout(() => {
      cartBtn.classList.remove("cart-bump");
    }, 450);
  }
  
  // Custom message connecting back to vision: Jaffna support notice!
  let regionSupport = "";
  if (product.region === "jaffna") regionSupport = " Jaffna weavers union supported.";
  if (product.region === "mannar") regionSupport = " Mannar sap harvesters supported.";
  if (product.region === "trinco") regionSupport = " Trinco clay potters supported.";

  showToast(`Added "${product.name}" to basket.${regionSupport}`);
}

// Quantity Adjustments
function updateQuantity(productId, delta) {
  const item = cart.find(item => item.id === productId);
  if (!item) return;
  
  item.quantity += delta;
  
  if (item.quantity <= 0) {
    cart = cart.filter(item => item.id !== productId);
  }
  
  sessionStorage.setItem("jenvas_cart", JSON.stringify(cart));
  updateCartUI();
}

// Remove Item
function removeItem(productId) {
  cart = cart.filter(item => item.id !== productId);
  sessionStorage.setItem("jenvas_cart", JSON.stringify(cart));
  updateCartUI();
  showToast("Item removed from basket.");
}

// Sync cart array with DOM elements
function updateCartUI() {
  const badge = document.getElementById("cart-badge");
  const cartItemsContainer = document.getElementById("cart-items");
  const emptyCartView = document.getElementById("empty-cart");
  const cartFooter = document.getElementById("cart-footer");
  
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  badge.textContent = totalCount;
  badge.style.display = totalCount > 0 ? "flex" : "none";
  
  if (cart.length === 0) {
    emptyCartView.style.display = "flex";
    cartItemsContainer.innerHTML = "";
    cartFooter.style.display = "none";
  } else {
    emptyCartView.style.display = "none";
    cartFooter.style.display = "block";
    
    cartItemsContainer.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.imageSrc}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-details">
          <div>
            <h4 class="cart-item-name">${item.name}</h4>
            <span class="cart-item-price">£${item.price.toFixed(2)}</span>
          </div>
          <div class="cart-item-controls">
            <div class="quantity-selector">
              <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)" aria-label="Decrease quantity">-</button>
              <span class="qty-val">${item.quantity}</span>
              <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)" aria-label="Increase quantity">+</button>
            </div>
            <button class="btn-remove" onclick="removeItem(${item.id})">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        </div>
      </div>
    `).join("");
  }
  
  // Calculate checkout metrics
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryText = subtotal > 30.00 ? "FREE" : "£3.50";
  const deliveryCost = subtotal > 30.00 || subtotal === 0 ? 0.00 : 3.50;
  const total = subtotal + deliveryCost;
  
  document.getElementById("cart-subtotal").textContent = `£${subtotal.toFixed(2)}`;
  
  const shippingEl = document.getElementById("cart-shipping");
  shippingEl.textContent = deliveryText;
  shippingEl.className = deliveryText === "FREE" ? "summary-val text-green" : "summary-val";
  
  document.getElementById("cart-total").textContent = `£${total.toFixed(2)}`;
}

// SECURE CHECKOUT SANDBOX
function triggerCheckout() {
  const total = document.getElementById("cart-total").textContent;
  showToast("Connecting with secure WooCommerce payment checkout...");
  
  setTimeout(() => {
    alert(`Secure Payment Demonstration\nTotal Amount: ${total}\n\nIn the final implementation, this will redirect the customer to a Stripe or PayPal checkout session connected to WooCommerce.`);
    cart = [];
    sessionStorage.removeItem("jenvas_cart");
    updateCartUI();
    closeCart();
  }, 1000);
}

// ==========================================================================
// TOAST BANNER NOTIFICATION
// ==========================================================================
function showToast(message) {
  const toast = document.getElementById("toast");
  const toastText = document.getElementById("toast-text");
  
  toastText.textContent = message;
  toast.classList.add("active");
  
  setTimeout(() => {
    toast.classList.remove("active");
  }, 3500);
}

// ==========================================================================
// AI CHATBOT INTERACTIVE SCRIPTING ("Liyana")
// ==========================================================================
function initChatBot() {
  const toggleBtn = document.getElementById("chatbot-toggle");
  const closeBtn = document.getElementById("chatbot-close-btn");
  const widget = document.getElementById("chatbot-widget");

  toggleBtn.addEventListener("click", () => {
    widget.classList.toggle("active");
  });

  closeBtn.addEventListener("click", () => {
    widget.classList.remove("active");
  });
}

// Pre-set Chatbot replies database
const botAnswers = {
  "what is palmyra?": "Palmyra (*Borassus flabellifer*) is a native palm tree in Northern Sri Lanka. It is a critical ecological resource. Local weavers harvest and dry the split leaves to weave beautiful, ultra-durable baskets. It is 100% natural and fully compostable, serving as a clean alternative to plastic!",
  "where do proceeds go?": "All sales proceeds go directly back to support our weaver cooperatives in Jaffna, Mannar, and Trincomalee. This guarantees fair-trade wages, supports local schools, and funds regional development.",
  "wholesale pricing": "We partner with zero-waste shops, ecological stores, and restaurants globally. Please scroll down to the **Wholesale Inquiry** form below to request a catalog, or email us directly at sales@jenvas.org.",
  "track my order": "Please enter your order number (e.g. **JV-1092**) and I will query the UK Royal Mail tracking database for you."
};

// Simulated typing delay responder
function replyFromBot(userText) {
  const chatMessages = document.getElementById("chatbot-messages");
  if (!chatMessages) return;

  // 1. Create typing indicator
  const typingBubble = document.createElement("div");
  typingBubble.className = "chat-message received typing-bubble";
  typingBubble.innerHTML = `
    <div class="typing-dots">
      <span></span>
      <span></span>
      <span></span>
    </div>
  `;
  chatMessages.appendChild(typingBubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  // Normalize search queries
  const cleanText = userText.toLowerCase().trim();
  let response = "";

  // Check matching predefined templates
  if (botAnswers[cleanText]) {
    response = botAnswers[cleanText];
  } else if (cleanText.includes("jv-") || /\d+/.test(cleanText)) {
    // Order tracking match
    const orderNum = userText.toUpperCase().match(/JV-\d+|\d+/)[0];
    response = `📦 **Order Status for ${orderNum}: In Transit**. Your package has been dispatched from Cricklewood, London and is expected to be delivered via Royal Mail within 24 hours. Tracking Reference: RM${Math.floor(10000000 + Math.random() * 90000000)}GB.`;
  } else if (cleanText.includes("basket") || cleanText.includes("weave") || cleanText.includes("handcraft")) {
    response = `🍃 Our Palmyra utility baskets are hand-woven in Jaffna from wild-harvested palm leaves. <a href="#store" onclick="applyFilter('handcrafts'); toggleChatWidget();">Click here to browse Baskets</a>.`;
  } else if (cleanText.includes("pot") || cleanText.includes("clay") || cleanText.includes("pottery")) {
    response = `🏺 Our cooking pots are hand-thrown by Trinco potters. They are non-toxic, lead-free, and wood-fired. <a href="#store" onclick="applyFilter('pottery'); toggleChatWidget();">Click here to browse Pottery</a>.`;
  } else if (cleanText.includes("jaggery") || cleanText.includes("sap") || cleanText.includes("drink")) {
    response = `🍯 We source natural palm sap jaggery blocks and drinks directly from Mannar. <a href="#store" onclick="applyFilter('drinks'); toggleChatWidget();">Click here to view Palm drinks</a>.`;
  } else {
    response = "I'd love to help you with that! You can learn more about our organic products by browsing our catalog or reaching out directly using the Contact form below.";
  }

  // 2. Resolve typing indicator after a simulated delay (1.2 seconds)
  setTimeout(() => {
    typingBubble.remove();
    
    const replyMsg = document.createElement("div");
    replyMsg.className = "chat-message received";
    replyMsg.innerHTML = `<p>${response}</p>`;
    chatMessages.appendChild(replyMsg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 1200);
}

// Click chip suggestion handler
function sendChatPrompt(promptText) {
  const chatMessages = document.getElementById("chatbot-messages");
  if (!chatMessages) return;

  // Add Sent Message Bubble
  const sentMsg = document.createElement("div");
  sentMsg.className = "chat-message sent";
  sentMsg.innerHTML = `<p>${promptText}</p>`;
  chatMessages.appendChild(sentMsg);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  // Trigger Response
  replyFromBot(promptText);
}

// Form text input handler
function handleChatSubmit(event) {
  event.preventDefault();
  const inputEl = document.getElementById("chatbot-input");
  const userText = inputEl.value.trim();
  if (!userText) return;

  inputEl.value = "";
  sendChatPrompt(userText);
}

// Utility to close chat drawer when navigating to shop via links
function toggleChatWidget() {
  document.getElementById("chatbot-widget").classList.remove("active");
}

// ==========================================================================
// CONTACT FORMS HANDLERS
// ==========================================================================
function handleFormSubmit(event) {
  event.preventDefault();
  
  const name = document.getElementById("form-name").value.trim();
  const email = document.getElementById("form-email").value.trim();
  const message = document.getElementById("form-message").value.trim();
  
  let isValid = true;
  
  document.querySelectorAll(".error-msg").forEach(el => el.classList.remove("active"));
  document.querySelectorAll(".form-group input, .form-group textarea").forEach(el => el.classList.remove("invalid"));
  
  if (!name) {
    document.getElementById("name-error").classList.add("active");
    document.getElementById("form-name").classList.add("invalid");
    isValid = false;
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    document.getElementById("email-error").classList.add("active");
    document.getElementById("form-email").classList.add("invalid");
    isValid = false;
  }
  
  if (!message) {
    document.getElementById("message-error").classList.add("active");
    document.getElementById("form-message").classList.add("invalid");
    isValid = false;
  }
  
  if (isValid) {
    const form = document.getElementById("contact-form");
    const successMsg = document.getElementById("form-success");
    const btnSubmit = document.getElementById("btn-submit");
    
    btnSubmit.disabled = true;
    btnSubmit.innerHTML = `Submitting... <i class="fa-solid fa-spinner fa-spin"></i>`;
    
    setTimeout(() => {
      form.style.display = "none";
      successMsg.style.display = "flex";
      successMsg.scrollIntoView({ behavior: "smooth" });
    }, 1200);
  }
}

function handleNewsletter(event) {
  event.preventDefault();
  const emailInput = document.getElementById("newsletter-email");
  const successMsg = document.getElementById("newsletter-success");
  const btn = event.target.querySelector("button");
  
  const originalText = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i>`;
  
  setTimeout(() => {
    emailInput.value = "";
    successMsg.style.display = "block";
    btn.disabled = false;
    btn.innerHTML = originalText;
    
    setTimeout(() => {
      successMsg.style.display = "none";
    }, 4000);
  }, 800);
}
