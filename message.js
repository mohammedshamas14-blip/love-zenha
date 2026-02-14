// Fade in effect
window.onload = function() {
    document.body.style.opacity = "0";
    document.body.style.transition = "1.5s";
    
    setTimeout(() => {
        document.body.style.opacity = "1";
    }, 100);
};
