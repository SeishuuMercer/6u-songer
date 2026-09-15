const startGameButton = document.getElementById("start-game-classic");
const allCheckboxes = document.getElementsByClassName("category-checkbox");
let categoriesSelected = []

startGameButton.addEventListener("click", () => {
    categoriesSelected = [];
    Array.from(allCheckboxes).forEach(checkbox => {
        if (checkbox.checked) {categoriesSelected.push(checkbox.id);}
    });
    console.log(categoriesSelected);
});