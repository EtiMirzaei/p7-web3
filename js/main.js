let captchaContainer = document.querySelector("#captcha");
let changeBtn = document.querySelector("#changeBtn");
let username = document.querySelector("#username");
let password = document.querySelector("#password");
let captcha = document.querySelector("#captchaInput");
let loginBtn = document.querySelector("#loginBtn");
let errorBox = document.querySelector(".error");

let captchaString =
  "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0987654321";

let generatedCaptcha = null;

function generateCaptcha() {
  generatedCaptcha =
    captchaString.charAt(Math.round(Math.random() * captchaString.length)) +
    captchaString.charAt(Math.round(Math.random() * captchaString.length)) +
    captchaString.charAt(Math.round(Math.random() * captchaString.length)) +
    captchaString.charAt(Math.round(Math.random() * captchaString.length));
  captchaContainer.innerHTML = generatedCaptcha;
}
generateCaptcha();

changeBtn.addEventListener("click",function(e){
  e.preventDefault();
  generateCaptcha();
});

loginBtn.addEventListener("click",function(e){
  e.preventDefault();
  console.dir(username.value);
  console.dir(password.value);
  console.dir(captcha.value);
  console.dir(generatedCaptcha);

  if(captcha.value === generatedCaptcha) {
    if (username.value === "eti" && password.value === "eti12345") {
      location.href = "https://digikala.com"
    }else{
      errorBox.innerHTML = "<h1>your username or password is incorrect</h1>";
      errorBox.classList.add("active");
      generateCaptcha();
      captcha.value = "";
      username.value = "";
      password.value = "";
    }
  }else{
    errorBox.innerHTML = "<h1>your captcha is incorrect</h1>";
    errorBox.classList.add("active");
    generateCaptcha();
    captcha.value = "";
  }
});
