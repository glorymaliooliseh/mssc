document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  // Current year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Static GitHub Pages cannot send mail directly from a server.
  // These forms create a ready-to-send email in the visitor's email app.
  const storyEmail = "stories@mysafespacecommunity.org";
  const generalEmail = "info@mysafespacecommunity.org";

  function openEmail(destinationEmail, subject, body, statusElement) {
    const mailtoUrl =
      `mailto:${destinationEmail}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    if (statusElement) {
      statusElement.textContent = "Opening your email app…";
    }

    window.location.href = mailtoUrl;
  }

  const storyForm = document.getElementById("storyForm");
  if (storyForm) {
    storyForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("storyName").value.trim() || "Anonymous";
      const email = document.getElementById("storyEmail").value.trim() || "Not provided";
      const story = document.getElementById("storyText").value.trim();
      const permission = document.getElementById("storyPermission").checked
        ? "Yes — may be considered for publication."
        : "No — private submission.";

      if (!story) return;

      const body = [
        "MYSafESPACE COMMUNITY — STORY SUBMISSION",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Publication permission: ${permission}`,
        "",
        "STORY:",
        story,
        "",
        "---",
        "Submitted through mysafespacecommunity.org"
      ].join("\n");

      openEmail(storyEmail, "New mysafespacecommunity story submission", body, document.getElementById("storyStatus"));
    });
  }

  const volunteerForm = document.getElementById("volunteerForm");
  if (volunteerForm) {
    volunteerForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("volunteerName").value.trim();
      const email = document.getElementById("volunteerEmail").value.trim();
      const interest = document.getElementById("volunteerInterest").value;
      const message = document.getElementById("volunteerMessage").value.trim();

      const body = [
        "MYSafESPACE COMMUNITY — VOLUNTEER INTEREST",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Area of interest: ${interest}`,
        "",
        "ABOUT THE VOLUNTEER:",
        message
      ].join("\n");

      openEmail(
        generalEmail,
        `Volunteer interest — ${name || "Website visitor"}`,
        body,
        document.getElementById("volunteerStatus")
      );
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("contactName").value.trim();
      const email = document.getElementById("contactEmail").value.trim();
      const subject = document.getElementById("contactSubject").value.trim();
      const message = document.getElementById("contactMessage").value.trim();

      const body = [
        "MYSafESPACE COMMUNITY — GENERAL ENQUIRY",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        "",
        "MESSAGE:",
        message
      ].join("\n");

      openEmail(
        generalEmail,
        subject || `General enquiry — ${name || "Website visitor"}`,
        body,
        document.getElementById("contactStatus")
      );
    });
  }
});
