// ================= LOGIN FORM =================
document.getElementById('loginForm')?.addEventListener('submit', function (e) {
    e.preventDefault();
    const username = this.username.value.trim();
    const password = this.password.value.trim();
    if (!username || !password) {
        alert('Please enter both username and password.');
        return;
    }
    alert(`Welcome back, ${username}!`);
    this.reset();
});

// ================= BOOK APPOINTMENT =================
function bookAppointment() {
    const name = prompt("Enter your full name:");
    const date = prompt("Enter preferred appointment date (YYYY-MM-DD):");
    if (!name || !date) {
        alert("Please fill all the details to book an appointment.");
        return;
    }
    alert(`Appointment booked successfully for ${name} on ${date}.`);
}

// ================= VIDEO CALL =================
function initiateVideoCall() {
    alert("Starting video consultation. (Feature coming soon)");
}

// ================= EMERGENCY CONTACT =================
function contactEmergency() {
    alert("Calling emergency services... Please wait.");
}

// ================= HEALTH MONITORING =================
function trackHealth() {
    alert("Redirecting to your health dashboard. (Feature coming soon)");
}

// ================= DOCTOR Q&A =================
function askDoctor() {
    alert("Opening doctor Q&A session. (Feature coming soon)");
}

// ================= CONTACT FORM SUBMISSION =================
document.getElementById("contactForm")?.addEventListener("submit", async function (e) {
    e.preventDefault();

    const form = e.target;
    const payload = {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        message: form.message.value.trim(),
    };

    try {
        const res = await fetch("http://localhost:5000/api/contacts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });

        if (!res.ok) {
            const err = await res.text();
            alert("Failed to submit: " + err);
            return;
        }

        alert("Thank you for contacting us! We will get back to you shortly.");
        form.reset();
    } catch (err) {
        alert("Network error: " + err.message);
    }
});