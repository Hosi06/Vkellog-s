// script/global.js
const currentPath = window.location.pathname;
const navLinks = document.querySelectorAll('.nav-item a');

navLinks.forEach(link => {
    if (currentPath.includes(link.getAttribute('href'))) {
        link.style.color = "#f04848"; 
        link.style.fontWeight = "bold";
        link.style.borderBottom = "2px solid #f04848";
    }
});