const photo = document.querySelector(".photo")
const all = document.querySelector("html")
photo.addEventListener("click",()=>{
    all.classList.toggle("darken");
    console.log("shoot");
})