// Uppgift 4 – Hämta HTML-element

// Checkboxen hämtas via sitt id
const styleCheckbox = document.getElementById("divStyle");

// Båda textfälten hämtas som en samling via klassnamnet
const allTextFields = document.getElementsByClassName("textfield");

// Knappen hämtas med CSS-väljaren för id
const deleteBtn = document.querySelector("#removeButton");

// Diven hämtas med querySelectorAll, [0] plockar ut första elementet
const colorBox = document.querySelectorAll("#box")[0];

// Test – syns elementen i konsolen är allt rätt
console.log(styleCheckbox);
console.log(allTextFields);
console.log(deleteBtn);
console.log(colorBox);

// Uppgift 5 – Fördefinierad funktion (eventlyssnare för textfälten)
function handleTextInput(e) {
    // Skriver ut vilket element som triggade eventet
    console.log(e.target);

    // Om det är innehållsfältet skrivs dess värde ut i diven
    if (e.target.id === "content") {
        colorBox.innerHTML = e.target.value;
    }
}


// Uppgift 6 – Koppla eventlyssnare

// Checkboxen: när den ändras får diven bakgrundsfärgen från färgfältet
styleCheckbox.addEventListener("change", function () {
    const colorInput = document.getElementById("color");
    colorBox.style.backgroundColor = colorInput.value;
});

// Textfälten: kör handleTextInput när någon skriver i ett fält
for (const field of allTextFields) {
    field.addEventListener("input", handleTextInput);
}

// Knappen: när man klickar tas diven bort ur DOM-trädet
deleteBtn.addEventListener("click", function () {
    colorBox.remove();
});
