const aboutSectionLinks = {
    "linkedin" : "https://www.linkedin.com/in/arindam1012/",
    "leetcode" : "https://leetcode.com/u/charindam/",
    "github" : "https://github.com/ArindamChakraborty1012"
};

function openLink(button) {

    const platform = ["linkedin", "leetcode", "github"]
        .find(name => button.classList.contains(name));

    if (platform) {
        window.open(aboutSectionLinks[platform], "_blank");
    }
}

emailjs.init({
    publicKey: "0BurMLExbawi-74fU"
});
const contactForm = document.getElementById("contact-form");
contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    emailjs.sendForm(
        "personal_portfolio",
        "template_i4rwchw",
        this
    )
    .then(() => {
        alert("Email sent successfully!");
        contactForm.reset();
    })
    .catch((error) => {
        alert("Failed to send email. Please try again.");
        console.error("EmailJS Error:", error);
    });

});