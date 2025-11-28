
// NAVIGATION SYSTEM


const navLinks = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("main section");

function setActiveSection(sectionId) {
  // Show selected section and hide others
  sections.forEach(sec => {
    if (sec.id === sectionId) {
      sec.classList.add("active");
    } else {
      sec.classList.remove("active");
    }
  });

  // Update nav active class
  navLinks.forEach(link => {
    if (link.dataset.section === sectionId) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // Scroll to top (better UX)
  window.scrollTo(0, 0);
}

// Add click event on navbar links
navLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const sectionName = e.target.dataset.section;
    setActiveSection(sectionName);
  });
});


// HOME BUTTONS (Order Now & Contact)


document.getElementById("orderNowBtn").addEventListener("click", () => {
  setActiveSection("order");
});

document.getElementById("contactUsBtn").addEventListener("click", () => {
  setActiveSection("contact");
});


// ORDER FORM SUBMISSION


const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const type = document.getElementById("coffeeType").value;
  const quantity = document.getElementById("quantity").value;

  alert(`☕ Order Placed Successfully!\n\nCoffee: ${type}\nQuantity: ${quantity}`);

  orderForm.reset();
});


// CONTACT FORM SUBMISSION


const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;

  alert(`📩 Thank you, ${name}! Your message has been sent successfully.`);

  contactForm.reset();
});



// SOCIAL MEDIA LINKS (FOOTER)


document.getElementById("fbIcon").addEventListener("click", () => {
  window.open("https://www.facebook.com/", "_blank");
});

document.getElementById("instaIcon").addEventListener("click", () => {
  window.open("https://www.instagram.com/", "_blank");
});

document.getElementById("linkedinIcon").addEventListener("click", () => {
  window.open("https://www.linkedin.com/", "_blank");
});

document.getElementById("githubIcon").addEventListener("click", () => {
  window.open("https://www.github.com/", "_blank");
});



// QUICK LINKS → SCROLL TO / OPEN SECTIONS


document.getElementById("qlHome").addEventListener("click", () => {
  setActiveSection("home");
});

document.getElementById("qlAbout").addEventListener("click", () => {
  setActiveSection("about");
});

document.getElementById("qlOrder").addEventListener("click", () => {
  setActiveSection("order");
});

document.getElementById("qlContact").addEventListener("click", () => {
  setActiveSection("contact");
});
