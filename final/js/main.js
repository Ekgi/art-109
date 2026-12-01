const input = document.getElementById("textboxInput");
const space = document.getElementById("background");
const imgVeins = document.getElementById("imgVeins");
const resetButton = document.getElementById("resetButton");
const resetTransitionRectangle = document.getElementById("resetTransitionRectangle");


let thoughtCount = 0;

console.log("JS LOADED");

input.addEventListener("keydown", function (event) {

    if (event.key !== "Enter") return;

    const text = input.value.trim();

    if (!text) return;

    const thought = document.createElement("div");

    thought.className = "thought";
    thought.textContent = text;

    const rect = input.getBoundingClientRect();

    thought.style.left =
        rect.left + (rect.width / 2) + "px";

    thought.style.top =
        rect.top + (rect.height / 2) + "px";

    space.appendChild(thought);

    const destinationX =
        (Math.random() - 0.5) * window.innerWidth;

    const destinationY =
        (Math.random() - 0.5) * window.innerHeight;

    requestAnimationFrame(() => {
        thought.style.transform = "translate(" + destinationX + "px, " + destinationY + "px)";

    });

    thoughtCount++;

    console.log("Thought Count:", thoughtCount);

    if (thoughtCount >= 10) {
        console.log("veins appear");
        imgVeins.style.opacity = "0.3";
        document.body.classList.add("pulsing");
    }

    if (thoughtCount >= 15) {
        resetButton.classList.remove("hidden");
    }
    input.value = "";
});



// particles for background of background

for (let i = 0; i < 150; i++) {

    const particle = document.createElement("div");

    particle.className = "particle";

    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";

    space.appendChild(particle);
}

resetButton.addEventListener("click", function () {
    console.log("reset button clicked");
});



resetButton.addEventListener("click", function () {

    resetTransitionRectangle.style.opacity = "1";

    setTimeout(function () {

        const thoughts =
            document.getElementsByClassName("thought");

        while (thoughts.length > 0) {
            thoughts[0].remove();
        }

        thoughtCount = 0;

        imgVeins.style.opacity = "0";

        document.body.classList.remove("pulsing");

        resetButton.classList.add("hidden");

    }, 2000);

    setTimeout(function () {

        resetTransitionRectangle.style.opacity = "0";

    }, 5000);

});
