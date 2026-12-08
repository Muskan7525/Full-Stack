const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}

const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", function () {
  backToTop.style.display = window.scrollY > 400 ? "block" : "none";
});

backToTop.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

const revealElements = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
  },
);

revealElements.forEach(function (element) {
  observer.observe(element);
});

const navLinks = document.querySelectorAll(".nav-link");
const navbarCollapse = document.getElementById("navbarNav");

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    if (navbarCollapse.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
    }
  });
});

function showProfile(profile, button) {
  document.getElementById("github-profile").hidden = profile !== "github";
  document.getElementById("leetcode-profile").hidden = profile !== "leetcode";
  document.querySelectorAll(".profile-tab").forEach(function (tab) {
    tab.classList.remove("active");
  });

  button.classList.add("active");
}
