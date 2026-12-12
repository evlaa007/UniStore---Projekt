const registerForm = document.getElementById("registerForm");

if(registerForm){
    registerForm.addEventListener("submit", function(event){
        event.preventDefault();
        const password = registerForm.querySelector("input[type='pasword']").value;
if(password.length<6){
    alert("Fjalëkalimi duhet të ketë së paku 6 karaktere!");

}
else{
    this.ariaValueText("Regjistrimi u krye me sukses!");
}

    });
}