// olá, mundo!
const mensagem = "olá eu"

{
    // essa constante só existe dentro do bloco (escopo local)
    const mensagem = "olá, mundo!"
    console.log(mensagem);
}

// aqui vale a constante de fora do bloco (escopo global)
console.log(mensagem);

// tentar mudar uma constante dá erro: TypeError: Assignment to constant variable.
// mensagem = "olá de novo"
