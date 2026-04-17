// Skills
const skills = ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MongoDB"];
const skillsList = document.getElementById("skills-list");

skills.forEach(skill => {
  const li = document.createElement("li");
  li.textContent = skill;
  skillsList.appendChild(li);
});

// Form
const form = document.getElementById("form");
const message = document.getElementById("message");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value,
  };

  message.textContent = "Submitting...";

  try {
    const res = await fetch("http://localhost:5000/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await res.json();

    if (!res.ok) throw new Error(result.message);

    message.textContent = result.message;
    form.reset();

  } catch (err) {
    message.textContent = err.message || "Error connecting to server";
  }
});