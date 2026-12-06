const slides = [...document.querySelectorAll(".slide")];
let current = 0;
for (const control of document.querySelectorAll("[data-step]")) {
  control.onclick = () => {
    slides[current].hidden = true;
    current =
      (current + Number(control.dataset.step) + slides.length) % slides.length;
    slides[current].hidden = false;
    document.querySelector("#counter").textContent =
      current + 1 + " / " + slides.length;
  };
}
const banner = document.querySelector("#cookie-settings");
try {
  banner.hidden = !!localStorage.getItem("ollennu-cookie-choice");
} catch {
  banner.hidden = false;
}
let returnTo;
for (const link of document.querySelectorAll('a[href="#cookie-settings"]')) {
  link.onclick = (event) => {
    event.preventDefault();
    returnTo = link;
    banner.hidden = false;
    banner.querySelector("button").focus();
  };
}
for (const button of banner.querySelectorAll("button"))
  button.onclick = () => {
    try {
      localStorage.setItem("ollennu-cookie-choice", button.dataset.choice);
    } catch {}
    banner.hidden = true;
    returnTo?.focus();
  };
if (
  "IntersectionObserver" in window &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries)
        if (e.isIntersecting) {
          e.target.classList.add("shown");
          observer.unobserve(e.target);
        }
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
  );
  for (const el of document.querySelectorAll(".reveal"))
    if (el.getBoundingClientRect().top > innerHeight) {
      el.classList.add("pending-reveal");
      observer.observe(el);
    }
}
const legacy = {
  ".new4792091": "about.html",
  ".new5478210": "services.html",
  ".new10834329": "index.html#reviews",
  ".new2693100": "faq.html",
  ".new5373141": "contact.html",
  ".new2394587": "consultation.html",
  ".new2153808": "about.html#interviews",
};
function followLegacy() {
  const target = legacy[location.hash.slice(1)];
  if (target) location.replace(target);
}
followLegacy();
addEventListener("hashchange", followLegacy);
const intake = document.querySelector("#intake");
if (intake) {
  const token = crypto.randomUUID();
  const narrative = intake.elements.summary;
  narrative.addEventListener("input", () => {
    narrative.setCustomValidity(narrative.value && !narrative.value.trim() ? "Describe your situation in a few words." : "");
  });
  intake.addEventListener("submit", async (event) => {
    event.preventDefault();
    const submit = intake.querySelector('button[type="submit"]'),
      status = intake.querySelector("output");
    submit.disabled = true;
    status.textContent = "Sending your request…";
    try {
      const response = await fetch(window.OLLENNU_API + "/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(new FormData(intake)),
          token,
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.receipt) throw new Error();
      location.assign("thank-you/#" + encodeURIComponent(result.receipt));
    } catch {
      status.textContent =
        "Your request could not be confirmed. Please try again.";
      submit.disabled = false;
    }
  });
}
const receipt = document.querySelector("#receipt");
if (receipt && /^[a-z0-9]{20,50}$/.test(location.hash.slice(1)))
  receipt.textContent =
    "Request received. Your reference is " + location.hash.slice(1) + ".";
