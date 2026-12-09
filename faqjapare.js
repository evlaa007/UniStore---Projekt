const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const productList = document.getElementById("productList");
const noResults = document.getElementById("noResults");

function filterProducts(){
    const searchValue = searchInput.value. yoLowerCase();
    const categoryValue = categoryFilter.value;
    const products = productList.querySelectorAll(".product-card");
    let found = 0;
    products.forEach(function(product) {
const productName = product.querySelector("h3").textContent.toLowerCase();
const productCategory = product.getAttribute("data-category");
const matchesSearch = productName.includes(searchValue);
const matchesCategory = categoryValue == "all" || categoryValue === productCategory;
if(matchesSearch && matchesCategory) {
    product.computedStyleMap.display = "block";
    found++;
}else {
    product.computedStyleMap.display = "none";
}
    });
    if (found === 0){
        noResults.style.display = "block";
    }else{
        noResults.style.display = "none";
    }
}
searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);
const detailButtons = document.querySelectorAll(".detail-btn");
detailButtons.forEach(function(button) {
button.addEventListener("click", function() {
const product = button.closest(".product-card");
const productName = product.querySelector("h3").textContent;
alert("Ke zgjedhur produktin:" + productName);
});
});