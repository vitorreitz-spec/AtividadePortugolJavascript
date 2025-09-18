function verificarParImpar(numero) {
    if (numero % 2 === 0) {
        return numero + " Par";
    } else {
        return numero + " Ímpar";
    }
}

// Testar função
console.log(verificarParImpar(8));  // deve retornar "par"
console.log(verificarParImpar(7));  // deve retornar "ímpar"