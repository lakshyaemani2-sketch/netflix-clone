// SEARCH FUNCTION

function searchMovie() {

    let input = document.getElementById("search").value.toLowerCase();

    let movies = document.querySelectorAll(".card");

    movies.forEach(function(card) {

        let title = card.querySelector("h2").innerText.toLowerCase();

        if(title.includes(input)) {
            card.style.display = "block";
        }
        else {
            card.style.display = "none";
        }
    });
}

function playMovie(moviePath) {

    let player = document.getElementById("moviePlayer");

    let source = document.getElementById("movieSource");

    source.src = moviePath;

    player.load();

    player.play();

}
}


// STREAM NOW BUTTON

let buttons = document.querySelectorAll(".stream-btn");

buttons.forEach(function(btn) {

    btn.addEventListener("click", function() {

        alert("Movie is starting now 🎬");

    });

});


// NAVBAR CLICK EFFECT

let navItems = document.querySelectorAll(".nav-item");

navItems.forEach(function(item) {

    item.addEventListener("click", function() {

        alert(item.innerText + " page opened");

    });

});


// CARD HOVER EFFECT

let cards = document.querySelectorAll(".card");

cards.forEach(function(card) {

    card.addEventListener("mouseover", function() {

        card.style.transform = "scale(1.05)";
        card.style.transition = "0.3s";

    });

    card.addEventListener("mouseout", function() {

        card.style.transform = "scale(1)";

    });

});