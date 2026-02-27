document.addEventListener("DOMContentLoaded", function() {
    let currentHtml = window.location.pathname.split("/").pop();
    if (currentHtml === "") currentHtml = "index.html"; // default
    
    const links = document.querySelectorAll(".custom-navbar .nav-link");
    links.forEach(link => {
        if (link.getAttribute("href") === currentHtml) {
            link.classList.add("active");
        }
    });
});
