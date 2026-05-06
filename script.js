function showDetails(id) {
    document.getElementById(id).style.display = "block";
    document.getElementById("overlay").style.display = "block";
}

function hideAll() {
    document.querySelectorAll(".details").forEach(div => {
        div.style.display = "none";
    });

    document.getElementById("overlay").style.display = "none";
}