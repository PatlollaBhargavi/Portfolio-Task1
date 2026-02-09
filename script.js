const form = document.getElementById("contactForm");
const statusText = document.getElementById("formStatus");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    statusText.style.color = "red";
    statusText.textContent = "Please fill in all fields.";
    return;
  }

  if (!validateEmail(email)) {
    statusText.style.color = "red";
    statusText.textContent = "Please enter a valid email address.";
    return;
  }

  statusText.style.color = "green";
  statusText.textContent = "Message sent successfully!";

  form.reset();
});

function validateEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}