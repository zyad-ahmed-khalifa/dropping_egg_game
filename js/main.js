let brokenEggs = $(".broken-eggs img"),
    lifeScore = 10,
    life = $("nav span.life").text(lifeScore),
    score = 0,
    scoreSpan = $("nav span.score").text(score),
    scoreBasket = $(".basket h2").text(score)
    highest = 0;
    
    
if (localStorage.getItem("highestScore") == null) {
        localStorage.setItem("highestScore", highest)
} else {
    highest = Number(localStorage.getItem("highestScore"))
    highestSpan = $("nav span.highest").text(highest);
}



$(".start-game").click(function () {
    $(this).slideUp(1000, function () {
        restGame()
        start()
    })
})

$(window).mousemove(function (e) {
    (e.pageX > $(".basket").outerWidth(true) / 2 && e.pageX < $(window).outerWidth() - $(".basket").outerWidth(true) / 2) ? $(".basket").offset({ left: e.pageX - ($(".basket").outerWidth(true) / 2) }):""
})

let level = 30;
function start() {
    moveEgg($(".egg").eq(0), Math.round((Math.random()* level++)+1))
    moveEgg($(".egg").eq(1), Math.round((Math.random()* level++)+1))
    moveEgg($(".egg").eq(2), Math.round((Math.random()* level++)+1))
    calcScore($(".egg").eq(0))
    calcScore($(".egg").eq(1))
    calcScore($(".egg").eq(2))

    let startGame = requestAnimationFrame(start)

    level = level > 35 ? 10 : level

    if (lifeScore <= 0) {
        cancelAnimationFrame(startGame)
        $(".start-game").text("game over try again").slideDown("slow")
        highestScore(score)
        life = $("nav span.life").text(0)
    }
}

let x = 1, y = 1, red = 0, green = 255;
function moveEgg(egg, distance) {
    let eggTop = $(egg).offset().top,
        brokenEggIndex = $(".egg").index(egg);
    if (x % 2000 == 0) {
        y += 5
        console.log(true, x)
        $("p.level").animate({ left: "-5px" }, "fast").delay(2000).animate({ left: "-200px" }, "fast")
        $("p.level").css({
            background: `rgb(${red}, ${green}, 0)`
        })
        red += 60
        if (red >= 255) {
            green -= 60
        }
        if (red >= 255 && green <= 0) {
            $("p.level").text("max level")
        }
        lifeScore += 1
        life = $("nav span.life").text(lifeScore)
    }

    $(egg).offset({ top: eggTop + Math.round((Math.random() * distance)) + y})


    if (eggTop > $(".basket").offset().top + $(".basket").outerHeight(true)) {
        $(egg).offset({ top: 100 })
        brokenEggs.eq(brokenEggIndex).css('display', "block").delay(400).fadeOut();
        --lifeScore;
        life = $("nav span.life").text(lifeScore);
    } 
    x++;
}

function restGame() {
    lifeScore = 10
    life = $("nav span.life").text(lifeScore)
    score = 0;
    scoreSpan = $("nav span.score").text(score)
    scoreBasket = $(".basket h2").text(score)
    $(".egg").offset({ top: 100 })
    level = 10
    x = 1
    y = 1
    red = 0
    green = 255
}

function calcScore(egg) {
    let top = $(egg).offset().top,
        right = $(egg).offset().left+ $(egg).outerWidth(true),
        bottom = $(egg).offset().top+ $(egg).outerHeight(true),
        left = $(egg).offset().left
    
    let basket_top = $(".basket").offset().top,
        basket_right = $(".basket").offset().left+ $(".basket").outerWidth(true),
        basket_bottom = $(".basket").offset().top+ $(".basket").outerHeight(true),
        basket_left = $(".basket").offset().left
    
    if (bottom > basket_top && bottom < basket_bottom && right < basket_right && left > basket_left) {
        $(egg).offset({ top: 100 })
        score += 1;
        scoreSpan = $("nav span.score").text(score)
        scoreBasket = $(".basket h2").text(score)
    }
}

function highestScore(score) {
    if (score > highest) {
        highest = score
    }
    $("nav span.highest").text(highest)
    localStorage.setItem("highestScore", highest)
}