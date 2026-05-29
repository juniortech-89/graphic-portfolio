// =========================
// VIEW PORTFOLIO BUTTON
// =========================

const portfolioButton = document.querySelector(".hero .btn");

if (portfolioButton) {

    portfolioButton.addEventListener("click", () => {

        alert("Welcome to CreativeDesign portfolio press ok to continue ");

    });

}



// =========================
// HIRE ME BUTTON
// =========================

const hireButton = document.querySelector(".cta .btn");

if (hireButton) {

    hireButton.addEventListener("click", () => {

        alert("Redirecting to contact press ok to continue");

    });

}



// =========================
// SEND MESSAGE BUTTON
// =========================

const sendButton = document.querySelector(
    ".contact-form button"
);

if (sendButton) {

    sendButton.addEventListener("click", function(event) {

        event.preventDefault();

        alert("Message Sent Successfully!");

    });

}
