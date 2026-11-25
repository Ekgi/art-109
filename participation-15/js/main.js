// console.log("javascript")


// select html elements
const produceFirstButton = document.querySelector("#produce-first-button");
const produceSecondButton = document.querySelector("#produce-second-button")
const produceThirdButton = document.querySelector("#produce-third-button")


const img1 = document.querySelector("#img1");
const img2 = document.querySelector("#img2");
const img3 = document.querySelector("#img3");

// chagne header with button click
produceFirstButton.addEventListener("click", () => {
    img1.classList.remove("hidden");
    produceSecondButton.classList.remove("hidden");
    
})

produceSecondButton.addEventListener("click", () => {
    img2.classList.remove("hidden");
    produceThirdButton.classList.remove("hidden");

})

produceThirdButton.addEventListener("click", () => {
    img3.classList.remove("hidden");

})

// img1.addEventListener("click", () => {
//     img2.classList.remove("hidden");
// })


