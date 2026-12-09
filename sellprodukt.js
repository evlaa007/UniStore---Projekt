const sellForm = document.getElementById("sellForm");
if(sellForm){
    sellForm.addEventListener("submit", function(event){
        event.preventDefault();
        alert("Produkti u regjistrua me sukses!");
        sellForm.reset();
    });
}