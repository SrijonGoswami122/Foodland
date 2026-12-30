const newsletterForm = document.getElementById("newsletterForm");
const toastMessage = document.getElementById("toastMessage");

if (newsletterForm && toastMessage) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const emailInput = document.getElementById("emailInput");
    if (!emailInput.checkValidity()) {
      emailInput.reportValidity();
      return;
    }
    toastMessage.textContent = "Thanks for subscribing! (Demo form)";
    toastMessage.classList.add("show");
    newsletterForm.reset();
    window.setTimeout(() => toastMessage.classList.remove("show"), 2800);
  });
}
