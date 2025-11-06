let input = prompt("Inserisci una parola");

let inputIsPalindroma = isPalindroma(input);

alert("La parola è palindroma: " + inputIsPalindroma);

// --------------------------------------------------------------

let puntata = prompt("Scegli: pari o dispari").toLowerCase();
let numeroUtente = parseInt(prompt("Scegli un numero tra 0 e 5"));

let numeroComputer = getRandomNumber(0, 5);

console.log("puntata su: ", puntata);
console.log("numeri: ", numeroUtente, numeroComputer);

let risultato = isEvenOrOdd(numeroUtente + numeroComputer);

if (puntata == risultato) {
    console.log("Hai vinto un mappamondo");
} else {
    console.log("Hai perso");
}