function showMessage(){

    alert("Thank you for volunteering with She Can Foundation!");

}
window.onload = function(){

    alert("Welcome to She Can Foundation Website");

}
const button = document.querySelector("button");

button.addEventListener("click", function(){

    button.innerHTML = "Joined Successfully!";

    button.style.background = "green";

});