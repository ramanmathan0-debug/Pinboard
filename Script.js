// ---------- Interactive menu ----------
var menuToggle = document.getElementById("menuToggle");
var menuList = document.getElementById("menuList");
if (menuToggle && menuList) {
  menuToggle.addEventListener("click", function () {
    var isOpen = menuList.classList.toggle("show");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });
}

// ---------- Search and filter notices ----------
var currentCategory = "all";
function filterNotices() {
  var searchBox = document.getElementById("searchBox");
  var cards = document.querySelectorAll(".notice-card");
  var query = searchBox ? searchBox.value.toLowerCase() : "";
  var shown = 0;
  for (var i = 0; i < cards.length; i++) {
    var title = cards[i].querySelector("h3").textContent.toLowerCase();
    var category = cards[i].getAttribute("data-category");
    var matchesText = title.indexOf(query) !== -1;
    var matchesCategory = currentCategory === "all" || category === currentCategory;
    if (matchesText && matchesCategory) {
      cards[i].style.display = "block";
      shown++;
    } else {
      cards[i].style.display = "none";
    }
  }
  var message = document.getElementById("noResult");
  if (message) {
    message.style.display = shown === 0 ? "block" : "none";
  }
}
var filterButtons = document.querySelectorAll(".filter-btn");
for (var j = 0; j < filterButtons.length; j++) {
  filterButtons[j].addEventListener("click", function () {
    currentCategory = this.getAttribute("data-filter");
    for (var k = 0; k < filterButtons.length; k++) {
      filterButtons[k].classList.remove("active");
    }
    this.classList.add("active");
    filterNotices();
  });
}
var searchInput = document.getElementById("searchBox");
if (searchInput) {
  searchInput.addEventListener("input", filterNotices);
}

// ---------- Expand / collapse notice details ----------
var toggleButtons = document.querySelectorAll(".toggle-btn");
for (var t = 0; t < toggleButtons.length; t++) {
  toggleButtons[t].addEventListener("click", function () {
    var card = this.parentElement;
    var open = card.classList.toggle("open");
    this.textContent = open ? "Show less" : "Read more";
  });
}

// ---------- Contact form validation ----------
function showError(id, text) {
  document.getElementById(id).textContent = text;
}
function validateForm(event) {
  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var msg = document.getElementById("msg").value.trim();
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var valid = true;
  showError("nameError", "");
  showError("emailError", "");
  showError("msgError", "");
  if (name.length < 3) {
    showError("nameError", "Please enter your full name (min 3 letters).");
    valid = false;
  }
  if (!emailPattern.test(email)) {
    showError("emailError", "Please enter a valid email address.");
    valid = false;
  }
  if (msg.length < 10) {
    showError("msgError", "Message must be at least 10 characters.");
    valid = false;
  }
  event.preventDefault();
  if (valid) {
    alert("Thank you, " + name + "! Your query has been submitted.");
    document.getElementById("contactForm").reset();
  }
}
var contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", validateForm);
}

// ---------- Exam countdown (calculation) ----------
function daysLeft(dateString) {
  var target = new Date(dateString);
  var today = new Date();
  var diff = target - today;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}
var countdown = document.getElementById("countdown");
if (countdown) {
  var days = daysLeft("2026-11-23");
  if (days > 0) {
    countdown.textContent = days + " days left for mid-semester exams (demo date)";
  } else {
    countdown.textContent = "Mid-semester exams have started.";
  }
}
