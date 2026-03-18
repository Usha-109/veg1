
/* LOGIN IMAGE */

document.getElementById("loginImage").src = "images/image 2.jpg";


/* PASSWORD SHOW HIDE */

const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");

togglePassword.addEventListener("click", function(){

if(passwordInput.type === "password"){
passwordInput.type = "text";
togglePassword.textContent = "🙈";
}
else{
passwordInput.type = "password";
togglePassword.textContent = "👁";
}

});


/* LOGIN VALIDATION */

const form = document.getElementById("loginForm");

form.addEventListener("submit", function(e){

e.preventDefault();

const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

const emailError = document.getElementById("emailError");
const passError = document.getElementById("passError");

emailError.textContent="";
passError.textContent="";

let valid = true;


/* EMAIL CHECK */

if(email === ""){
emailError.textContent="Email required";
valid=false;
}
else if(!email.includes("@")){
emailError.textContent="Enter valid email";
valid=false;
}


/* PASSWORD CHECK */

if(password === ""){
passError.textContent="Password required";
valid=false;
}
else if(password.length < 6){
passError.textContent="Minimum 6 characters";
valid=false;
}


/* LOGIN SUCCESS */

if(valid){

alert("Login Successful!");

window.location.href="index.html";

}

});