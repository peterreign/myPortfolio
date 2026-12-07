console.log("Welcome to my personal portfolio!");

alert("Welcome to my website!");
function showProjects() {

    document.getElementById("projects").scrollIntoView({
        behavior: "smooth"
    });

}
// Contact Form
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    const myEmail = "yourname@email.com";

    const emailSubject = encodeURIComponent(subject);

    const emailBody = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );

    const emailLink =
        "mailto:" + myEmail +
        "?subject=" + emailSubject +
        "&body=" + emailBody;

    window.location.href = emailLink;

});
