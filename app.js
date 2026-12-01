const CARS = [
  {
    id: "cruiser-x7",
    name: "Cruiser X7",
    type: "suv",
    typeLabel: "SUV",
    price: 4500,
    seats: 7,
    transmission: "Automatic",
    fuel: "Diesel",
    image: "assets/cruiser-x7.avif",
    badge: "Most popular",
    description: "A generous seven-seat SUV with the space and comfort for full-family escapes.",
    bestFor: "Family road trips",
    mileage: "250 km / day",
    deposit: "₹10,000 refundable deposit",
  },
  {
    id: "elite-range-v8",
    name: "Elite Range V8",
    type: "premium-suv",
    typeLabel: "Premium SUV",
    price: 8000,
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    image: "assets/elite-range-v8.avif",
    badge: "Luxury",
    description: "Refined road presence, a serene cabin, and effortless power for elevated journeys.",
    bestFor: "Luxury escapes",
    mileage: "200 km / day",
    deposit: "₹20,000 refundable deposit",
  },
  {
    id: "executive-class-s",
    name: "Executive Class S",
    type: "sedan",
    typeLabel: "Sedan",
    price: 3500,
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    image: "assets/executive-class-s.avif",
    badge: "City favourite",
    description: "Quiet, polished, and easy to place—ideal for city days and business travel.",
    bestFor: "City & business",
    mileage: "250 km / day",
    deposit: "₹8,000 refundable deposit",
  },
];

const PAGE_LINKS = [
  { key: "home", label: "Home", href: "index.html" },
  { key: "fleet", label: "Fleet", href: "fleet.html" },
  { key: "booking", label: "Book a Ride", href: "booking.html" },
  { key: "terms", label: "Rental Terms", href: "rental-terms.html" },
  { key: "contact", label: "Contact", href: "contact.html" },
];

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

const parseDate = (value) => (value ? new Date(`${value}T12:00:00`) : null);

const formatDate = (value, options = {}) => {
  const date = parseDate(value);
  if (!date || Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: options.year ? "numeric" : undefined,
  }).format(date);
};

const dayCount = (pickup, returned) => {
  const start = parseDate(pickup);
  const end = parseDate(returned);
  if (!start || !end) return 1;
  return Math.max(1, Math.ceil((end - start) / 86400000));
};

const getToday = () => {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};

const addDays = (dateValue, days) => {
  const date = parseDate(dateValue || getToday());
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
};

const randomReference = (prefix = "DE") => {
  const values = new Uint32Array(2);
  crypto.getRandomValues(values);
  return `${prefix}-${(values[0] % 900000) + 100000}`;
};

function injectSiteChrome() {
  const page = document.body.dataset.page || "home";
  const headerSlot = document.querySelector("[data-site-header]");
  const footerSlot = document.querySelector("[data-site-footer]");
  const navLinks = PAGE_LINKS.map(
    (link) =>
      `<a href="${link.href}"${page === link.key ? ' class="is-active" aria-current="page"' : ""}>${link.label}</a>`,
  ).join("");

  if (headerSlot) {
    headerSlot.outerHTML = `
      <header class="site-header" data-header>
        <div class="container nav-shell">
          <a class="brand" href="index.html" aria-label="DriveEase Rentals home">
            <img src="assets/logo.png" alt="DriveEase Rentals" />
          </a>
          <nav class="desktop-nav" aria-label="Primary navigation">${navLinks}</nav>
          <div class="header-actions">
            <a class="header-phone" href="tel:+91910108888" aria-label="Call DriveEase Rentals">
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 4h4l2 5-3 2c1.5 3 3 4.5 6 6l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 3 6c0-1 1-2 2-2Z" /></svg>
              +91 91010 8888
            </a>
            <a class="button button-primary" href="booking.html">Book now <span>→</span></a>
            <button class="mobile-menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-navigation" aria-label="Open navigation"><span></span></button>
          </div>
        </div>
      </header>
      <nav class="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">${navLinks}<a href="booking.html">Book your ride</a></nav>`;
  }

  if (footerSlot) {
    footerSlot.outerHTML = `
      <footer class="site-footer">
        <div class="container footer-main">
          <div class="footer-brand">
            <img src="assets/logo.png" alt="DriveEase Rentals" />
            <p>Premium self-drive rentals with honest pricing, verified vehicles, and people who pick up the phone.</p>
          </div>
          <div class="footer-column">
            <h3>Explore</h3>
            <a href="fleet.html">Our fleet</a>
            <a href="booking.html">Book a ride</a>
            <a href="rental-terms.html">Rental terms</a>
            <a href="contact.html">Contact</a>
          </div>
          <div class="footer-column">
            <h3>Services</h3>
            <a href="booking.html">Self-drive rentals</a>
            <a href="contact.html">Airport pickup</a>
            <a href="contact.html">Long-term rentals</a>
            <a href="contact.html">Corporate plans</a>
          </div>
          <div class="footer-column">
            <h3>Fleet hub</h3>
            <p>Alpha 1, Greater Noida<br />Uttar Pradesh 201310</p>
            <a href="tel:+91910108888">+91 91010 8888</a>
            <a href="mailto:hello@driveeaserentals.com">hello@driveeaserentals.com</a>
          </div>
        </div>
        <div class="container footer-bottom">
          <span>© ${new Date().getFullYear()} DriveEase Rentals. All rights reserved.</span>
          <span>Designed for the road ahead.</span>
          <div class="footer-socials" aria-label="Social links">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">IG</a>
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X">X</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
          </div>
        </div>
      </footer>`;
  }
}

function initNavigation() {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector(".mobile-menu-toggle");
  const mobileNav = document.querySelector(".mobile-nav");

  const syncHeader = () => header?.classList.toggle("is-scrolled", window.scrollY > 20);
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  toggle?.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    mobileNav?.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
  });

  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle?.setAttribute("aria-expanded", "false");
      mobileNav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
    });
  });
}

function initRevealMotion() {
  const elements = [...document.querySelectorAll(".reveal")];
  elements.forEach((element, index) => {
    element.style.transitionDelay = `${Math.min((index % 4) * 65, 195)}ms`;
  });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -35px" },
  );
  elements.forEach((element) => observer.observe(element));
}

function showToast(message, type = "success") {
  const toast = document.querySelector(".toast");
  if (!toast) return;
  clearTimeout(showToast.timeout);
  toast.textContent = message;
  toast.classList.toggle("is-error", type === "error");
  toast.classList.add("is-visible");
  toast.setAttribute("aria-hidden", "false");
  showToast.timeout = window.setTimeout(() => {
    toast.classList.remove("is-visible");
    toast.setAttribute("aria-hidden", "true");
  }, 4800);
}

function setDateBounds(scope = document) {
  const pickup = scope.querySelector('input[name="pickup"]');
  const returned = scope.querySelector('input[name="return"]');
  if (!pickup || !returned) return;
  const today = getToday();
  pickup.min = today;
  returned.min = addDays(pickup.value || today, 1);

  pickup.addEventListener("change", () => {
    returned.min = addDays(pickup.value || today, 1);
    if (!returned.value || returned.value <= pickup.value) returned.value = addDays(pickup.value, 1);
  });
}

function validateForm(form, feedback) {
  const fields = [...form.querySelectorAll("input, select, textarea")].filter(
    (field) => field.type !== "hidden",
  );
  fields.forEach((field) => field.classList.remove("is-invalid"));
  const invalid = fields.find((field) => !field.checkValidity());
  if (!invalid) return true;
  invalid.classList.add("is-invalid");
  invalid.focus();
  if (feedback) feedback.textContent = invalid.validity.typeMismatch ? "Please enter a valid email address." : "Please complete the highlighted field.";
  return false;
}

function initHomeSearch() {
  const form = document.querySelector("#home-search-form");
  if (!form) return;
  setDateBounds(form);
  const feedback = form.querySelector("[data-form-feedback]");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.textContent = "";
    if (!validateForm(form, feedback)) return;
    const data = new FormData(form);
    if (data.get("return") <= data.get("pickup")) {
      feedback.textContent = "Return date must be after pick-up.";
      form.elements.return.classList.add("is-invalid");
      form.elements.return.focus();
      return;
    }
    const params = new URLSearchParams({
      location: data.get("location"),
      pickup: data.get("pickup"),
      return: data.get("return"),
      type: data.get("type"),
    });
    const button = form.querySelector("button[type=submit]");
    button.disabled = true;
    button.innerHTML = "Finding cars…";
    window.setTimeout(() => {
      window.location.href = `fleet.html?${params}`;
    }, 380);
  });
}

function carCardTemplate(car, searchParams) {
  const params = new URLSearchParams(searchParams);
  params.set("vehicle", car.id);
  params.set("type", car.type);
  return `
    <article class="catalog-card" data-car-id="${car.id}" data-car-type="${car.type}">
      <div class="catalog-card-image">
        <span class="vehicle-badge">${car.badge}</span>
        <span class="availability-badge">Available</span>
        <img src="${car.image}" alt="${car.name} ${car.typeLabel}" />
      </div>
      <div class="catalog-card-body">
        <div class="catalog-card-title">
          <div><p class="micro-label">${car.typeLabel}</p><h3>${car.name}</h3></div>
          <p class="catalog-card-price"><strong>${formatCurrency(car.price)}</strong><span>per day</span></p>
        </div>
        <ul class="catalog-specs" aria-label="${car.name} specifications">
          <li><strong>${car.seats}</strong><span>Seats</span></li>
          <li><strong>${car.transmission}</strong><span>Gearbox</span></li>
          <li><strong>${car.fuel}</strong><span>Fuel</span></li>
        </ul>
        <p class="catalog-card-description">${car.description}</p>
        <div class="catalog-card-actions">
          <a class="button button-primary" href="booking.html?${params}">Book this car</a>
          <button class="button button-outline" type="button" data-view-car="${car.id}" aria-label="View ${car.name} details">↗</button>
        </div>
      </div>
    </article>`;
}

function initFleet() {
  const grid = document.querySelector("[data-fleet-grid]");
  if (!grid) return;
  const tabs = [...document.querySelectorAll("[data-filter]")];
  const sort = document.querySelector("#fleet-sort");
  const count = document.querySelector("[data-result-count]");
  const empty = document.querySelector("[data-empty-state]");
  const reset = document.querySelector("[data-reset-filters]");
  const dialog = document.querySelector("#vehicle-dialog");
  const dialogContent = dialog?.querySelector("[data-vehicle-dialog-content]");
  const query = new URLSearchParams(window.location.search);
  const initialType = query.get("type") || "all";
  let activeType = ["all", "suv", "premium-suv", "sedan"].includes(initialType) ? initialType : "all";

  const summary = document.querySelector("[data-search-summary]");
  if (summary && (query.get("location") || query.get("pickup"))) {
    summary.hidden = false;
    summary.querySelector("[data-search-location]").textContent = query.get("location") || "Your selected location";
    summary.querySelector("[data-search-dates]").textContent = `${formatDate(query.get("pickup"))} – ${formatDate(query.get("return"), { year: true })}`;
  }

  const render = () => {
    let cars = CARS.filter((car) => activeType === "all" || car.type === activeType);
    const sortValue = sort?.value || "recommended";
    if (sortValue === "price-low") cars.sort((a, b) => a.price - b.price);
    if (sortValue === "price-high") cars.sort((a, b) => b.price - a.price);
    if (sortValue === "seats") cars.sort((a, b) => b.seats - a.seats);
    grid.innerHTML = cars.map((car) => carCardTemplate(car, query)).join("");
    count.textContent = String(cars.length);
    empty.hidden = cars.length > 0;
    grid.hidden = cars.length === 0;
    grid.querySelectorAll(".catalog-card").forEach((card, index) => {
      card.style.animationDelay = `${index * 80}ms`;
    });
  };

  const setFilter = (type) => {
    activeType = type;
    tabs.forEach((tab) => {
      const active = tab.dataset.filter === type;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-pressed", String(active));
    });
    render();
  };

  tabs.forEach((tab) => tab.addEventListener("click", () => setFilter(tab.dataset.filter)));
  sort?.addEventListener("change", render);
  reset?.addEventListener("click", () => setFilter("all"));
  setFilter(activeType);

  grid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-view-car]");
    if (!button || !dialog || !dialogContent) return;
    const car = CARS.find((item) => item.id === button.dataset.viewCar);
    if (!car) return;
    const params = new URLSearchParams(query);
    params.set("vehicle", car.id);
    params.set("type", car.type);
    dialogContent.innerHTML = `
      <div class="vehicle-dialog-grid">
        <div class="vehicle-dialog-image"><img src="${car.image}" alt="${car.name} ${car.typeLabel}" /></div>
        <div class="vehicle-dialog-copy">
          <p class="micro-label">${car.typeLabel}</p>
          <h2 id="vehicle-dialog-title">${car.name}</h2>
          <p>${car.description}</p>
          <p class="dialog-price"><strong>${formatCurrency(car.price)}</strong><span>per day</span></p>
          <ul class="dialog-features">
            <li>${car.seats} comfortable seats</li><li>${car.transmission} transmission</li>
            <li>${car.fuel} engine</li><li>${car.mileage}</li>
            <li>Standard protection</li><li>24/7 roadside help</li>
          </ul>
          <p class="micro-label">${car.deposit}</p>
          <a class="button button-primary button-large" href="booking.html?${params}">Book ${car.name} <span>→</span></a>
        </div>
      </div>`;
    dialog.showModal();
    document.body.classList.add("dialog-open");
  });

  dialog?.querySelector("[data-close-dialog]")?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog?.addEventListener("close", () => document.body.classList.remove("dialog-open"));
}

async function sendNotification(payload) {
  try {
    const response = await fetch("/api/notify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.message || "Email delivery failed.");
    return result;
  } catch (error) {
    const local = ["localhost", "127.0.0.1", ""].includes(window.location.hostname);
    if (local) return { ok: true, demo: true, local: true };
    throw error;
  }
}

function initBooking() {
  const stage = document.querySelector("[data-booking-stage]");
  if (!stage) return;
  const query = new URLSearchParams(window.location.search);
  const tripForm = document.querySelector("#trip-form");
  const driverForm = document.querySelector("#driver-form");
  const steps = [...document.querySelectorAll("[data-booking-step]")];
  const indicators = [...document.querySelectorAll("[data-step-indicator]")];
  const carList = document.querySelector("[data-booking-car-list]");
  const continueButton = document.querySelector("[data-continue-details]");
  const state = {
    step: 1,
    trip: {},
    selectedCar: CARS.find((car) => car.id === query.get("vehicle")) || null,
    customer: {},
    reference: "",
  };

  setDateBounds(tripForm);
  ["location", "pickup", "return", "type"].forEach((name) => {
    if (query.get(name) && tripForm.elements[name]) tripForm.elements[name].value = query.get(name);
  });
  tripForm.elements.type.value = query.get("type") || state.selectedCar?.type || "all";

  const showStep = (nextStep) => {
    state.step = nextStep;
    steps.forEach((section) => {
      const active = Number(section.dataset.bookingStep) === nextStep;
      section.hidden = !active;
      section.classList.toggle("is-active", active);
    });
    indicators.forEach((indicator) => {
      const number = Number(indicator.dataset.stepIndicator);
      indicator.classList.toggle("is-active", number === nextStep);
      indicator.classList.toggle("is-complete", number < nextStep);
      const marker = indicator.querySelector("span");
      marker.textContent = number < nextStep ? "✓" : String(number);
    });
    const changeCar = document.querySelector("[data-change-car]");
    if (changeCar) changeCar.hidden = nextStep === 4;
    window.scrollTo({ top: document.querySelector(".booking-workspace").offsetTop - 82, behavior: "smooth" });
  };

  const renderCarChoices = () => {
    const available = CARS.filter((car) => state.trip.type === "all" || car.type === state.trip.type);
    if (state.selectedCar && !available.some((car) => car.id === state.selectedCar.id)) state.selectedCar = null;
    carList.innerHTML = available
      .map(
        (car) => `
          <button class="booking-car-option${state.selectedCar?.id === car.id ? " is-selected" : ""}" type="button" data-select-car="${car.id}">
            <img src="${car.image}" alt="${car.name} ${car.typeLabel}" />
            <span class="booking-car-option-copy"><span class="micro-label">${car.typeLabel}</span><h3>${car.name}</h3><p>${car.seats} seats · ${car.transmission} · ${car.fuel}</p></span>
            <span class="booking-car-option-price"><strong>${formatCurrency(car.price)}</strong><span>per day</span><i class="booking-car-option-radio" aria-hidden="true"></i></span>
          </button>`,
      )
      .join("");
    continueButton.disabled = !state.selectedCar;
    updateSummary();
  };

  const updateSummary = () => {
    const empty = document.querySelector("[data-summary-empty]");
    const content = document.querySelector("[data-summary-content]");
    if (!state.selectedCar || !state.trip.pickup) {
      empty.hidden = false;
      content.hidden = true;
      return;
    }
    const days = dayCount(state.trip.pickup, state.trip.return);
    const rental = state.selectedCar.price * days;
    const tax = Math.round(rental * 0.18);
    const total = rental + tax;
    empty.hidden = true;
    content.hidden = false;
    content.querySelector("[data-summary-car-image]").src = state.selectedCar.image;
    content.querySelector("[data-summary-car-image]").alt = state.selectedCar.name;
    content.querySelector("[data-summary-car-type]").textContent = state.selectedCar.typeLabel;
    content.querySelector("[data-summary-car-name]").textContent = state.selectedCar.name;
    content.querySelector("[data-summary-pickup]").textContent = `${formatDate(state.trip.pickup, { year: true })} · ${state.trip.pickupTime || "—"}`;
    content.querySelector("[data-summary-return]").textContent = `${formatDate(state.trip.return, { year: true })} · ${state.trip.returnTime || "—"}`;
    content.querySelector("[data-summary-location]").textContent = state.trip.location || "—";
    content.querySelector("[data-summary-days]").textContent = String(days);
    content.querySelector("[data-summary-rental]").textContent = formatCurrency(rental);
    content.querySelector("[data-summary-tax]").textContent = formatCurrency(tax);
    content.querySelector("[data-summary-total]").textContent = formatCurrency(total);
  };

  tripForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const feedback = document.querySelector("[data-trip-feedback]");
    feedback.textContent = "";
    if (!validateForm(tripForm, feedback)) return;
    const data = new FormData(tripForm);
    if (data.get("return") <= data.get("pickup")) {
      feedback.textContent = "Return date must be after pick-up.";
      tripForm.elements.return.classList.add("is-invalid");
      tripForm.elements.return.focus();
      return;
    }
    state.trip = Object.fromEntries(data.entries());
    renderCarChoices();
    showStep(2);
  });

  carList.addEventListener("click", (event) => {
    const option = event.target.closest("[data-select-car]");
    if (!option) return;
    state.selectedCar = CARS.find((car) => car.id === option.dataset.selectCar);
    carList.querySelectorAll(".booking-car-option").forEach((card) => card.classList.toggle("is-selected", card === option));
    continueButton.disabled = false;
    document.querySelector("[data-car-feedback]").textContent = `${state.selectedCar.name} selected.`;
    document.querySelector("[data-car-feedback]").classList.add("is-success");
    updateSummary();
  });

  continueButton.addEventListener("click", () => {
    if (!state.selectedCar) return;
    showStep(3);
  });

  document.querySelectorAll("[data-booking-back]").forEach((button) => {
    button.addEventListener("click", () => showStep(Number(button.dataset.bookingBack)));
  });
  document.querySelector("[data-change-car]")?.addEventListener("click", () => showStep(2));

  driverForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const feedback = document.querySelector("[data-driver-feedback]");
    feedback.textContent = "";
    if (!validateForm(driverForm, feedback)) return;
    state.customer = Object.fromEntries(new FormData(driverForm).entries());
    state.reference = randomReference();
    const days = dayCount(state.trip.pickup, state.trip.return);
    const rental = state.selectedCar.price * days;
    const tax = Math.round(rental * 0.18);
    const total = rental + tax;
    const submit = driverForm.querySelector("button[type=submit]");
    const original = submit.innerHTML;
    submit.disabled = true;
    submit.innerHTML = "Confirming…";

    try {
      const result = await sendNotification({
        type: "booking",
        requestId: state.reference,
        company: "",
        customer: {
          firstName: state.customer.firstName,
          lastName: state.customer.lastName,
          email: state.customer.email,
          phone: state.customer.phone,
        },
        booking: {
          reference: state.reference,
          vehicleId: state.selectedCar.id,
          vehicleName: state.selectedCar.name,
          vehicleType: state.selectedCar.typeLabel,
          location: state.trip.location,
          pickupDate: state.trip.pickup,
          pickupTime: state.trip.pickupTime,
          returnDate: state.trip.return,
          returnTime: state.trip.returnTime,
          days,
          rental,
          tax,
          total,
          specialRequest: state.customer.request || "",
        },
      });

      document.querySelector("[data-confirmation-email]").textContent = state.customer.email;
      document.querySelector("[data-booking-reference]").textContent = state.reference;
      document.querySelector("[data-confirmation-details]").innerHTML = `
        <div><small>Vehicle</small><strong>${state.selectedCar.name}</strong></div>
        <div><small>Pick-up</small><strong>${formatDate(state.trip.pickup, { year: true })} · ${state.trip.pickupTime}</strong></div>
        <div><small>Estimated total</small><strong>${formatCurrency(total)}</strong></div>`;
      showStep(4);
      showToast(result.demo ? "Reservation confirmed. Email delivery is ready for your Resend configuration." : "Reservation confirmed. The email is on its way.");
    } catch (error) {
      feedback.textContent = error.message || "We couldn’t confirm the reservation. Please try again.";
      showToast(feedback.textContent, "error");
    } finally {
      submit.disabled = false;
      submit.innerHTML = original;
    }
  });

  document.querySelector("[data-copy-reference]")?.addEventListener("click", async () => {
    await navigator.clipboard.writeText(state.reference);
    showToast("Booking reference copied.");
  });
}

function initContact() {
  const form = document.querySelector("#contact-form");
  if (!form) return;
  const success = document.querySelector("[data-contact-success]");
  const feedback = document.querySelector("[data-contact-feedback]");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    feedback.textContent = "";
    if (!validateForm(form, feedback)) return;
    const data = Object.fromEntries(new FormData(form).entries());
    const submit = form.querySelector("button[type=submit]");
    const original = submit.innerHTML;
    submit.disabled = true;
    submit.innerHTML = "Sending…";

    try {
      const result = await sendNotification({
        type: "contact",
        requestId: randomReference("ENQ"),
        company: "",
        customer: {
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone || "",
        },
        inquiry: { subject: data.subject, message: data.message },
      });
      form.hidden = true;
      success.hidden = false;
      success.querySelector("[data-contact-name]").textContent = data.firstName;
      success.querySelector("[data-contact-success-message]").textContent = result.demo
        ? "Your enquiry has been captured in this demo. Resend will deliver both branded emails as soon as the Vercel environment variables are configured."
        : "Your enquiry has been sent to the DriveEase team, and a copy is on its way to your inbox.";
      showToast(result.demo ? "Enquiry captured in demo mode. Resend will deliver it once configured." : "Enquiry sent. We’ll be in touch shortly.");
    } catch (error) {
      feedback.textContent = error.message || "We couldn’t send your enquiry. Please try again.";
      showToast(feedback.textContent, "error");
    } finally {
      submit.disabled = false;
      submit.innerHTML = original;
    }
  });

  document.querySelector("[data-new-message]")?.addEventListener("click", () => {
    success.hidden = true;
    form.hidden = false;
    form.reset();
    form.querySelector("input")?.focus();
  });
}

document.documentElement.classList.add("js");
injectSiteChrome();
initNavigation();
initRevealMotion();
initHomeSearch();
initFleet();
initBooking();
initContact();
