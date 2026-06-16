// Navbar berubah saat discroll

const nav = document.querySelector("nav");

window.addEventListener("scroll",function(){

if(window.scrollY>80){

nav.classList.add("scrolled");

}else{

nav.classList.remove("scrolled");

}

});

// Smooth muncul saat halaman dibuka

window.onload=function(){

document.body.style.opacity="1";

}