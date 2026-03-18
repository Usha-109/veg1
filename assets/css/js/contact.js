document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault(); // prevent page reload

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const contact = document.getElementById("contact").value;
  const newsletter = document.getElementById("newsletter").checked;

  let message = `Thank you, ${name}!\nEmail: ${email}\nContact: ${contact}`;
  if (newsletter) {
    message += "\nYou have subscribed to our newsletter.";
  } else {
    message += "\nYou did not subscribe to the newsletter.";
  }

  alert(message);
});
