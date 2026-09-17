import { gameStart } from "./api.js";

const ClassicStartGameButton = document.getElementById("start-game-classic");
const ClassicCheckboxes = document.getElementsByClassName("classic-category-checkbox");
let categoriesSelected = []

ClassicStartGameButton.addEventListener("click", () => {
    categoriesSelected = [];
    Array.from(ClassicCheckboxes).forEach(checkbox => {
        if (checkbox.checked) {categoriesSelected.push(checkbox.id);}
    });
    console.log(categoriesSelected);

    gameStart("classic", categoriesSelected);
});
