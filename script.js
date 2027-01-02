const typingElement = document.getElementById("typing");

const roles = [
    "Web Developer",
    "Full Stack Developer",
    "CSE Student"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];

    typingElement.textContent =
        currentRole.substring(0, charIndex);

    if (!deleting) {
        charIndex++;

        if (charIndex > currentRole.length) {
            deleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }
    } else {
        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, deleting ? 60 : 100);
}

if (typingElement) {
    typeEffect();
}



emailjs.init({
    publicKey: "eJ-iDWqn1g7kkeOi9"
});

const form = document.getElementById("contactForm");
const response = document.getElementById("response");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        response.textContent = "Sending message...";

        emailjs.send(
            "service_sjs8efq",
            "template_6hmlg4g",
            {
                from_name: document.getElementById("name").value,
                from_email: document.getElementById("email").value,
                message: document.getElementById("message").value
            }
        )
        .then(function () {
            response.textContent = "Message sent successfully!";
            form.reset();
        })
        .catch(function (error) {
            response.textContent =
                "Message could not be sent. Please try again.";

            console.log("EmailJS Error:", error);
        });
    });
}


const sections = document.querySelectorAll(
    "#about, #skills, #projects, #contact"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show-section");
            }
        });
    });

    sections.forEach((section) => {
        section.classList.add("hidden-section");
        observer.observe(section);
    });
}


const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
    if (topBtn) {
        topBtn.style.display =
            window.scrollY > 300 ? "block" : "none";
    }
});

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
