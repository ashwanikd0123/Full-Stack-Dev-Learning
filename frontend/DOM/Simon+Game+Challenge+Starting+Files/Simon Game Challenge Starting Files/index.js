function pressBtn(btn) {
    btn.classList.toggle("pressed");
    setTimeout(function() {
        btn.classList.toggle("pressed");
    }, 100);
}

function animButton(btn) {
    btn.fadeOut(100).fadeIn(100);
}

function playSound(color) {
    var audio = new Audio("sounds/" + color + ".mp3");
    audio.play();
}

function wrongAnim() {
    var audio = new Audio("sounds/wrong.mp3");
    audio.play();
    $("body").addClass("game-over");
    setTimeout(function() {
        $("body").removeClass("game-over");
    }, 200);
}

pattern = [];

colors = ["blue", "green", "red", "yellow"];

var curIdx = -1;

function createAndShowPattern() {
    function showNextPattern(i) {
        animButton($("div." + pattern[i]));
        playSound(pattern[i]);
        if (i < pattern.length - 1) {
            setTimeout(function() {
                showNextPattern(i + 1);
            }, 500);
        }
    }

    pattern.push(colors[Math.floor(Math.random() * 4)]);
    setTimeout(function() { 
        showNextPattern(0);
    }, 1000);
}

function gameStart(color) {
    if (curIdx == -1) {
        $("h1#level-title").removeClass("game-over");
        $("h1#level-title").text("Level 1");
        createAndShowPattern();
        curIdx = 0;
    } else if (color == pattern[curIdx]) {
        playSound(color);
        if (curIdx == pattern.length - 1) {
            $("h1#level-title").text("Level " + (pattern.length + 1));
            curIdx = 0;
            createAndShowPattern();
        } else {
            curIdx++;
        }
    } else {
        wrongAnim();
        $("h1#level-title").text("Game over! Score: " + (pattern.length));
        curIdx = -1;
        pattern = [];
    }    
    console.log(pattern);
}


$("div.blue").on("click", function() {
    pressBtn(this);
    gameStart("blue");
});

$("div.green").on("click", function() {
    pressBtn(this);
    gameStart("green");
});

$("div.red").on("click", function() {
    pressBtn(this);
    gameStart("red");
});

$("div.yellow").on("click", function() {
    pressBtn(this);
    gameStart("yellow");
});