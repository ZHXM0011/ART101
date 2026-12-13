
let count = 0;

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
    }
    else if (clicks == 2) {
        $("#output").html("It seems nervous.");
    }
    else if (clicks == 3) {
        $("#output").html("The creature begins to glow.");
        $("#needy-button").css("background-color", "#d8c9a7");
    }
    else if (clicks == 4) {
        $("#output").html("MORE CLICKS, PLEASE!");
    }
    else if (clicks == 5) {
        $("#output").html("It looks at you hopefully.");
    }
    else if (clicks == 6) {
        $("#output").html("It wonders why you are still here.");
    }
    else {
        $("#output").html("The creature is full. Let it rest.");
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

function resetCreature() {

    count = 0;

    $("#output").html("The creature has fallen asleep.");
    $("#mood").html("Mood: sleepy");
    $("#count").html("Clicks: 0");
    $("#needy-button").css("background-color", "");

}

$("#reset-button").click(function () {

    resetCreature();

});
