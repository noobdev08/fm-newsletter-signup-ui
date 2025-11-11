const myForm = document.querySelector(".my-form");
const signupContainer = document.querySelector(".container")
const emailInput= document.getElementById("email")
const submitBtn = document.getElementById("btn")
const successScreen = document.querySelector(".success")
const errorMsg = document.querySelector(".error-msg")
const emailMsg = document.querySelector(".email-msg")
const returnBtn = document.querySelector(".dismiss")

myForm.addEventListener("submit", (e) => {
    e.preventDefault();
    checkEmailValidity();
})

function checkEmailValidity() {
     if(emailInput.value === "" || !emailInput.checkValidity()) {
        errorMsg.textContent = "Valid email required"
        emailInput.style.border = "1px solid red"
        emailInput.style.backgroundColor= "rgba(255, 0, 0, 0.08)"
    } else {
        successScreen.classList.add("show")
        signupContainer.classList.add("hide")
        emailMsg.innerHTML = `A confirmation email has been sent to <strong>${emailInput.value}</strong>. Please open it and click the button inside to confirm your subscription.`

        if (window.innerWidth <= 768) {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }
    }
}

returnBtn.addEventListener("click", () => {
    emailInput.value = "";
    errorMsg.textContent = "";
    emailInput.style.border = "1px solid hsl(0, 0%, 58%)";
    emailInput.style.backgroundColor = "white";
    successScreen.classList.remove("show")
    signupContainer.classList.remove("hide")
})