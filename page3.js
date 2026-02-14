function goNext() {
    window.location.href = "page4.html";
}
window.onload = function() {
    const video = document.getElementById("myVideo");

    document.body.addEventListener("click", function () {
        video.play();
    }, { once: true });
};
