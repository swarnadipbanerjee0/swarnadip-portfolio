var typed=new Typed("#typing",{
    strings:["Full Stack Web Developer","Cybersecurity Student","Front-End Developer","Python Developer","programmer"],
    typeSpeed:70,
    backSpeed:40,
    loop:true,
    smartBackspace:true
});
const toggle = document.getElementById("theme-toggle");

toggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        toggle.innerHTML = "☀️";
    }else{
        toggle.innerHTML = "🌙";
    }

});
// Load Saved Theme
if(localStorage.getItem("theme") === "light"){
    document.body.classList.add("light-mode");
    toggle.innerHTML = "☀️";
}

toggle.addEventListener("click", () => {

    if(document.body.classList.contains("light-mode")){
        localStorage.setItem("theme","light");
    }else{
        localStorage.setItem("theme","dark");
    }

});
emailjs.init({
    publicKey: "ByAY2KnTrHnS2zrcf",
});

const form = document.getElementById("contact-form");
const status = document.getElementById("status");

form.addEventListener("submit", function(e){

    e.preventDefault();

    emailjs.sendForm(
        "service_d2g6chx",
        "template_axrzn15",
        this
    )
    .then(() => {

        status.innerHTML = "✅ Message sent successfully!";
        status.style.color = "#00ff88";

        form.reset();

    })
    .catch((error) => {

        status.innerHTML = "❌ Failed to send message.";
        status.style.color = "red";

        console.error(error);

    });

});