
/**
 * Funzione che restuisce una stringa rigirata al contrario
 * @param {string} stringa La stringa da invertire
 * @returns {string} La stringa invertita
 */
function reverseString(stringa) {
    let stringaReversed = "";

    // stringaReversed = stringa.split("").reverse().join("")

    for (let i = stringa.length - 1; i >= 0; i--) {
        const character = stringa.charAt(i);
        stringaReversed += character;
    }

    return stringaReversed;
}

/**
 * Verifica se una stringa è palindroma
 * @param {string} stringa la stringa da verificare
 * @returns {boolean} se la stringa è palindroma (true) oppure no (false)
 */
function isPalindroma(stringa) {

    let stringaReversed = reverseString(stringa);

    // let risultato = false;
    // if(stringaReversed == stringa) {
    //     risultato = true;
    // }

    return (stringaReversed == stringa);
}

/**
 * Restituisce numero casuale
 */
function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

/**
 * Controlliamo se il numero e pari o dispari
 */
function isEvenOrOdd(numero) {
    if (numero % 2 != 0) {
        return "dispari";
    }

    return "pari";
}