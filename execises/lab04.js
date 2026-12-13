
let count = 0;
let following = false;

let buttonCreature = {
    name: "Needy Button",
    species: "interface creature",
    favoriteFood: "clicks",
    moods: ["sleepy", "nervous", "glowing", "dramatic", "hopeful", "confused"]
};

function updateCreature(clicks) {

    let arrayPosition = clicks - 1;
    let currentMood = buttonCreature.moods[arrayPosition];

    if (clicks == 1) {
        $("#output").html("The creature is waking up.");
        $(".face").html("－ ᴗ －");
    }
    else if (clicks == 2) {
        $("#output").html("It seems nervous.");
        $(".face").html("• ﹏ •");
    }
    else if (clicks == 3) {
        $("#output").html("The creature begins to glow.");
        $("#needy-button").css("background-color", "#d8c9a7");
        $(".face").html("✦ ᴗ ✦");
    }
    else if (clicks == 4) {
        $("#output").html("MORE CLICKS, PLEASE!");
        $(".face").html("⊙ Д ⊙");
    }
    else if (clicks == 5) {
        $("#output").html("It looks at you hopefully.");
        $(".face").html("• ᴗ •");
    }
    else if (clicks == 6) {
        $("#output").html("It wonders why you are still here.");
        $(".face").html("? _ ?");
    }
    else {
        $("#output").html("The creature is full. Let it rest.");
        $(".face").html("－ ᴗ －");
        currentMood = "satisfied";
    }

    $("#mood").html("Mood: " + currentMood);
    $("#count").html("Clicks: " + clicks);

    console.log(clicks);
    console.log(currentMood);
}

$("#needy-button").click(function () {

    count = count + 1;

    updateCreature(count);

});


$(document).keydown(function (event) {

    if (event.key === " " || event.code === "Space") {

        event.preventDefault();

        if (event.repeat) {
            return;
        }

        following = !following;

        $(".creature-symbol").toggleClass("following");

        if (following === true) {

            $("#output").html(
                "The creature wants to stay close to you."
            );

        }
        else {

            $("#output").html(
                "The creature stopped following you."
            );

        }
    }
});

$(document).mousemove(function (event) {

    if (following === true) {

        $(".creature-symbol").css({

            left: event.clientX + 30,
            top: event.clientY + 30

        });

    }
});


function resetCreature() {

    count = 0;
    following = false;

    $("#output").html("The creature has fallen asleep.");
    $("#mood").html("Mood: sleepy");
    $("#count").html("Clicks: 0");

    $("#needy-button").css("background-color", "");

    $(".face").html("• ᴗ •");

    $(".creature-symbol").removeClass("following");

    $(".creature-symbol").css({
        left: "",
        top: ""
    });

}

$("#reset-button").click(function () {

    resetCreature();

});
