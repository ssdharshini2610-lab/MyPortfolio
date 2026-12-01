const contactForm = document.getElementById("contactForm");
const statusMessage = document.getElementById("formStatus");

contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    try {
        const response = await fetch("http://127.0.0.1:5000/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                message: message
            })
        });

        const result = await response.json();

        statusMessage.textContent = result.message;

        if (response.ok) {
            contactForm.reset();
        }
    } catch (error) {
        statusMessage.textContent = "Unable to connect to backend.";
    }
});