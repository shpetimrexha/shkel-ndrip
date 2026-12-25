// Faqja Kontakti: validimi i formës, ruajtja e mesazheve dhe orari.

const form = document.querySelector("#contactForm");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const subjectInput = document.querySelector("#subject");
const messageInput = document.querySelector("#message");

// ---------- Validimi ----------

function checkName() {
    if (nameInput.value.trim().length < 3) {
        return showFieldError("name", "Shkruani emrin dhe mbiemrin, së paku 3 karaktere.");
    }

    return showFieldError("name", "");
}

function checkEmail() {
    const email = emailInput.value.trim();

    if (email === "") {
        return showFieldError("email", "Shkruani adresën e email-it.");
    } else if (!email.includes("@") || !email.includes(".")) {
        return showFieldError("email", "Email-i duhet të duket si emri@shembull.com.");
    }

    return showFieldError("email", "");
}

function checkSubject() {
    if (subjectInput.value === "") {
        return showFieldError("subject", "Zgjidhni temën e mesazhit.");
    }

    return showFieldError("subject", "");
}

function checkMessage() {
    if (messageInput.value.trim().length < 10) {
        return showFieldError("message", "Mesazhi duhet të ketë së paku 10 karaktere.");
    }

    return showFieldError("message", "");
}

function updateMessageCount() {
    document.querySelector("#messageCount").textContent = messageInput.value.length + " nga 300 karaktere";
}

nameInput.addEventListener("change", checkName);
emailInput.addEventListener("change", checkEmail);
subjectInput.addEventListener("change", checkSubject);
messageInput.addEventListener("change", checkMessage);
messageInput.addEventListener("input", updateMessageCount);

// ---------- Dërgimi ----------

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const results = [checkName(), checkEmail(), checkSubject(), checkMessage()];

    if (results.includes(false)) {
        showFormMessage("#formMessage", "Mesazhi nuk u dërgua. Plotësoni fushat e shënuara me të kuqe.", "error");
        return;
    }

    // Projekti nuk ka server, prandaj mesazhet ruhen në Local Storage.
    let messages = [];
    const savedMessages = localStorage.getItem("messages");

    if (savedMessages !== null) {
        messages = JSON.parse(savedMessages);
    }

    messages.push({
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        subject: subjectInput.value,
        message: messageInput.value.trim()
    });
    localStorage.setItem("messages", JSON.stringify(messages));
    console.log("Mesazhet e ruajtura:", messages);

    showFormMessage("#formMessage", "Faleminderit, " + nameInput.value.trim() + ". Mesazhi u ruajt me sukses.", "success");
    form.reset();
    updateMessageCount();
});

// ---------- A është dyqani i hapur tani? ----------

function isShopOpen(date) {
    const day = date.getDay();
    const hour = date.getHours();

    if (day === 0) {
        return false;
    } else if (day === 6) {
        return hour >= 10 && hour < 18;
    } else {
        return hour >= 10 && hour < 20;
    }
}

const openStatus = document.querySelector("#openStatus");

if (isShopOpen(new Date())) {
    openStatus.textContent = "Dyqani është i hapur tani.";
    openStatus.classList.add("success");
} else {
    openStatus.textContent = "Dyqani është i mbyllur tani.";
    openStatus.classList.add("error");
}
