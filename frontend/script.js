const BACKEND_URL = "http://localhost:5000"; // your backend

document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value,
  };

  const status = document.getElementById("status");
  status.innerText = "Sending...";

  try {
    const res = await fetch(`${BACKEND_URL}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      status.innerText = "Message sent successfully!";
      document.getElementById("contactForm").reset();
    } else {
      status.innerText = "Failed to send message.";
    }
  } catch (err) {
    status.innerText = "Error connecting to backend.";
  }
});