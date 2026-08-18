// =========================
// ELEMENTS
// =========================

const startButton =
    document.querySelector(".start-screen button");

const startScreen =
    document.querySelector(".start-screen");


const scene =
    document.querySelector(".scene");

const sceneTwo =
    document.querySelector(".scene-two");

const sceneThree =
    document.querySelector(".scene-three");

const sceneFour =
    document.querySelector(".scene-four");


const gameWorld =
    document.querySelector(".game-world");


const levelOne =
    document.querySelector("#levelOne");

const levelTwo =
    document.querySelector("#levelTwo");

const levelThree =
    document.querySelector("#levelThree");


// =========================
// FINAL SCENE
// =========================

const finalScene =
    document.querySelector("#finalScene");


// =========================
// SCENE BUTTONS
// =========================

const nextButton =
    document.querySelector("#nextButton");

const nextButtonTwo =
    document.querySelector("#nextButtonTwo");

const nextButtonThree =
    document.querySelector("#nextButtonThree");

const nextButtonFour =
    document.querySelector("#nextButtonFour");


// =========================
// LEVEL 1
// =========================

const player =
    document.querySelector(".player");

const goal =
    document.querySelector(".goal");

const storyMessage =
    document.querySelector("#storyMessage");

const storyContinue =
    document.querySelector("#storyContinue");


// =========================
// LEVEL 2
// =========================

const playerTwo =
    document.querySelector(".player-two");

const goalTwo =
    document.querySelector(".goal-two");

const storyMessageTwo =
    document.querySelector("#storyMessageTwo");

const storyContinueTwo =
    document.querySelector("#storyContinueTwo");


// =========================
// LEVEL 3
// =========================

const playerThree =
    document.querySelector(".player-three");

const goalThree =
    document.querySelector(".goal-three");

const storyMessageThree =
    document.querySelector("#storyMessageThree");

const storyContinueThree =
    document.querySelector("#storyContinueThree");


// =========================
// CURRENT LEVEL
// =========================

let currentLevel = 0;


// =========================
// PLAYER POSITIONS
// =========================

let playerX = 50;
let playerY = 50;

let playerTwoX = 10;
let playerTwoY = 50;

let playerThreeX = 10;
let playerThreeY = 50;


// =========================
// START
// =========================

startButton.addEventListener("click", function () {

    startScreen.style.display = "none";

    scene.style.display = "block";
});


// =========================
// SCENE 1 → SCENE 2
// =========================

nextButton.addEventListener("click", function () {

    scene.style.display = "none";

    sceneTwo.style.display = "block";
});


// =========================
// SCENE 2 → SCENE 3
// =========================

nextButtonTwo.addEventListener("click", function () {

    sceneTwo.style.display = "none";

    sceneThree.style.display = "block";
});


// =========================
// SCENE 3 → SCENE 4
// =========================

nextButtonThree.addEventListener("click", function () {

    sceneThree.style.display = "none";

    sceneFour.style.display = "block";
});


// =========================
// SCENE 4 → LEVEL 1
// =========================

nextButtonFour.addEventListener("click", function () {

    sceneFour.style.display = "none";

    gameWorld.style.display = "block";

    levelOne.style.display = "block";

    currentLevel = 1;
});


// =========================
// KEYBOARD MOVEMENT
// =========================

document.addEventListener("keydown", function (event) {

    const speed = 2;


    // =====================
    // LEVEL 1
    // =====================

    if (currentLevel === 1) {

        if (event.key === "w" || event.key === "W") {
            playerY -= speed;
        }

        if (event.key === "s" || event.key === "S") {
            playerY += speed;
        }

        if (event.key === "a" || event.key === "A") {
            playerX -= speed;
        }

        if (event.key === "d" || event.key === "D") {
            playerX += speed;
        }


        player.style.left = playerX + "%";
        player.style.top = playerY + "%";


        checkGoal();
    }


    // =====================
    // LEVEL 2
    // =====================

    if (currentLevel === 2) {

        if (event.key === "w" || event.key === "W") {
            playerTwoY -= speed;
        }

        if (event.key === "s" || event.key === "S") {
            playerTwoY += speed;
        }

        if (event.key === "a" || event.key === "A") {
            playerTwoX -= speed;
        }

        if (event.key === "d" || event.key === "D") {
            playerTwoX += speed;
        }


        playerTwo.style.left =
            playerTwoX + "%";

        playerTwo.style.top =
            playerTwoY + "%";


        checkGoalTwo();
    }


    // =====================
    // LEVEL 3
    // =====================

    if (currentLevel === 3) {

        if (event.key === "w" || event.key === "W") {
            playerThreeY -= speed;
        }

        if (event.key === "s" || event.key === "S") {
            playerThreeY += speed;
        }

        if (event.key === "a" || event.key === "A") {
            playerThreeX -= speed;
        }

        if (event.key === "d" || event.key === "D") {
            playerThreeX += speed;
        }


        playerThree.style.left =
            playerThreeX + "%";

        playerThree.style.top =
            playerThreeY + "%";


        checkGoalThree();
    }

});


// =========================
// LEVEL 1 GOAL
// =========================

function checkGoal() {

    const playerRect =
        player.getBoundingClientRect();

    const goalRect =
        goal.getBoundingClientRect();


    const playerCenterX =
        playerRect.left +
        playerRect.width / 2;

    const playerCenterY =
        playerRect.top +
        playerRect.height / 2;


    const goalCenterX =
        goalRect.left +
        goalRect.width / 2;

    const goalCenterY =
        goalRect.top +
        goalRect.height / 2;


    const distance =
        Math.hypot(
            playerCenterX - goalCenterX,
            playerCenterY - goalCenterY
        );


    if (distance < 70) {

        goal.style.display = "none";

        storyMessage.style.display = "block";
    }
}


// =========================
// LEVEL 1 → LEVEL 2
// =========================

storyContinue.addEventListener("click", function () {

    storyMessage.style.display = "none";

    levelOne.style.display = "none";

    levelTwo.style.display = "block";

    currentLevel = 2;

    playerTwo.style.display = "block";

    goalTwo.style.display = "block";
});


// =========================
// LEVEL 2 GOAL
// =========================

function checkGoalTwo() {

    const playerRect =
        playerTwo.getBoundingClientRect();

    const goalRect =
        goalTwo.getBoundingClientRect();


    const playerCenterX =
        playerRect.left +
        playerRect.width / 2;

    const playerCenterY =
        playerRect.top +
        playerRect.height / 2;


    const goalCenterX =
        goalRect.left +
        goalRect.width / 2;

    const goalCenterY =
        goalRect.top +
        goalRect.height / 2;


    const distance =
        Math.hypot(
            playerCenterX - goalCenterX,
            playerCenterY - goalCenterY
        );


    if (distance < 70) {

        goalTwo.style.display = "none";

        storyMessageTwo.style.display = "block";
    }
}


// =========================
// LEVEL 2 → LEVEL 3
// =========================

storyContinueTwo.addEventListener("click", function () {

    storyMessageTwo.style.display = "none";

    levelTwo.style.display = "none";

    levelThree.style.display = "block";

    currentLevel = 3;

    playerThree.style.display = "block";

    goalThree.style.display = "block";
});


// =========================
// LEVEL 3 GOAL
// =========================

function checkGoalThree() {

    const playerRect =
        playerThree.getBoundingClientRect();

    const goalRect =
        goalThree.getBoundingClientRect();


    const playerCenterX =
        playerRect.left +
        playerRect.width / 2;

    const playerCenterY =
        playerRect.top +
        playerRect.height / 2;


    const goalCenterX =
        goalRect.left +
        goalRect.width / 2;

    const goalCenterY =
        goalRect.top +
        goalRect.height / 2;


    const distance =
        Math.hypot(
            playerCenterX - goalCenterX,
            playerCenterY - goalCenterY
        );


    if (distance < 70) {

        goalThree.style.display = "none";

        storyMessageThree.style.display = "block";
    }
}


// =========================
// LEVEL 3 → FINAL SCENE
// =========================

storyContinueThree.addEventListener("click", function () {

    storyMessageThree.style.display = "none";

    playerThree.style.display = "none";

    levelThree.style.display = "block";

    currentLevel = 0;

    finalScene.style.display = "block";
});