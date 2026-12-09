const loginForm = document.getElementById("loginForm");
if(loginForm){
    loginForm.addEventListener("submit", function(event){
        event.preventDefault();
        const email = loginForm.querySelector("input[type = 'email']").value;
        const password = loginForm.querySelector("input[type = 'password']").value;
        if (email == "" || password == ""){
            alert("Ju lutem plotësoni të gjitha fushat!")
        }
        else {
            alert("Kyçja u krye me sukses!")
        }
    });
}