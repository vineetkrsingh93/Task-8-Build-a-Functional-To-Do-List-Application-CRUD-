const form = document.getElementById("form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm");


// reusable functions
function showError(input, message){
    const small = input.nextElementSibling;
    small.textContent = message;
    input.classList.add("error-input");
    input.classList.remove("success");
}

function showSuccess(input){
    const small = input.nextElementSibling;
    small.textContent = "";
    input.classList.remove("error-input");
    input.classList.add("success");
}

// regex email check
function validEmail(email){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// password strength
function validPassword(pass){
    return pass.length >= 6;
}


// main validation
form.addEventListener("submit", function(e){
    e.preventDefault(); // stop submit

    let valid = true;

    // name
    if(nameInput.value.trim()===""){
        showError(nameInput,"Name required");
        valid=false;
    } else showSuccess(nameInput);

    // email
    if(!validEmail(emailInput.value)){
        showError(emailInput,"Invalid email");
        valid=false;
    } else showSuccess(emailInput);

    // password
    if(!validPassword(passInput.value)){
        showError(passInput,"Min 6 characters");
        valid=false;
    } else showSuccess(passInput);

    // confirm
    if(confirmInput.value !== passInput.value){
        showError(confirmInput,"Passwords not match");
        valid=false;
    } else showSuccess(confirmInput);

    if(valid){
        alert("Form submitted successfully!");
        form.reset();
    }
});


// realtime validation
[nameInput,emailInput,passInput,confirmInput].forEach(input=>{
    input.addEventListener("keyup", ()=> {
        if(input.value.trim() !== ""){
            input.classList.remove("error-input");
        }
    });
});
