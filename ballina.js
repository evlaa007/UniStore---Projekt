const slides =[
    {
        title: "Bli dhe shit produkte me studentë.",
        description: "Platforma ku studentët mund të blejnë dhe shesin libra, pajisje elektronike dhe produkte të tjera në mënyrë të lehtë.",
        image: "c:/Users/Admin/Desktop/uni supplies.jpg",
        alt: "Libra dhe materiale për studentë"
    },
    {
        title: "Gjej gjithçka që të nevojitet për studime.",
        description: "Eksploro libra, laptopë, kufje dhe shumë produkete të tjera të publikuara nga studentët.",
        image: "c:/Users/Admin/Desktop/Projekti/Laptop.jpg",
        alt: "Laptop dhe pajisje elektronike"
    },
    {
        title:"Shit produktet që nuk të nevojiten më",
        description: "Publiko produktin tënd dhe bëhu pjesë e komunitetit",
        image: "c:/Users/Admin/Desktop/Projekti/Qantë.jpg",
        alt: "Qantë dhe aksesorë të ndryshëm"
    },
];

const heroTitle=document.getElementById("heroTitle");
const heroDescription=document.getElementById("heroDescription");
const heroImage=document.getElementById("heroImage");

const nextSlide=document.getElementById("nextSlide");
const prevSlide=document.getElementById("prevSlide");
const dots=document.querySelectorAll(".slider-dot");
let curretSlide =0;
function showSlide(index){
    if(!heroTitle || !heroDescription || !heroImage){
        return;
    }
    curretSlide =index;
    heroTitle.textContent= slides[curretSlide].title;
    heroDescription.textContent=slides[curretSlide].description;
    heroImage.src =slides[curretSlide].image;
    heroImage.alt =slides[curretSlide].alt;

    dots.forEach(function(dot,i){
        dot.classList.remove("active-dot");
        if(i== curretSlide){
            dot.classList.add("active-dot");
                
            }
        });

}

if(nextButton){
    nextButton.addEventListener("click", function(){
        curretSlide++;
        if(curretSlide>= slides.length){
            curretSlide=0;
        }
        showSlide(curretSlide);
    });
}
if(prevButton){
    prevButton.addEventListener("click",function(){
        curretSlide--;
        if(curretSlide<0){
            curretSlide=slides.length -1;
        }
        showSlide(curretSlide);
    });
}
dots.forEach(function(dot){
    dot.addEventListener("click", function(){
        const slideNumber =Number(dot.getAttribute("data-slide"));
        showSlide(slideNumber);
    });
});
