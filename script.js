const prompt = require('prompt-sync')();

/*
function calculadora (a,b, operador) {
    a = Number(prompt("Digite o primeiro número: "));
    b = Number(prompt("Digite o segundo número: "))
    operador = prompt("Digite qual operação: +, -, / ou *: ")

    switch (operador) {
        case '+':
            resultado = a + b; 
                break;
        case '-':
            resultado = a - b;
                break;
        case '/':
            resultado = a / b;
                break;
        case '*':
            resultado = a * b;
                break;
    }
    console.log(resultado);
}
calculadora();
*/
/*
function lista () {
    let numeros = [1, 3, 5, 7, 9];
    let soma = 0;
    let maior = numeros[0];
    let menor = numeros[0];

  for (let i = 0; i < numeros.length; i++) {
    soma += numeros[i];

    if (numeros[i] > maior) {
      maior = numeros[i];
    }

    if (numeros[i] < menor) {
      menor = numeros[i];
    }

  }
let media = soma / numeros.length;

console.log(`Soma: ${soma}`)
console.log(`Média: ${media}`);
console.log(`Maior número: ${maior}`);
console.log(`Menor número: ${menor}`);
}
lista();
*/
/*
function compararIdades () {
let idades = [14, 16, 18, 20, 22, 24, 26];

let maioresdeIdade = idades.filter(idade => idade >= 18)
console.log(`Maiores de idade: ${ maioresdeIdade}`);

let menoresdeIdade = idades.filter(idade => idade < 18);
console.log(`Menores de idade: ${ menoresdeIdade }`)

}

compararIdades();
*/
/*
let carro = {
    marca:"Toyota",
    modelo: "corola",
    ano: 2022,
    velocidade: 80,
    acelerar() {
        this.velocidade += 10;
        console.log(this.velocidade)
    },
    frear() {
        this.velocidade -= 10;
        console.log(this.velocidade);
    }
}
carro.acelerar();
carro.frear();
*/
/*
let estoque = [
    {produto: "arroz", quantidade: 10, preco: 8},
    {produto: "feijao", quantidade: 15, preco: 10},
    {produto: "sabonete", quantidade: 35, preco: 3},
]
function valorTotal () {
    let soma = 0;
    for (let i = 0; i < estoque.length; i++) {
  soma += estoque[i].quantidade * estoque[i].preco;
  // return estoque.reduce((soma, item) => soma + item.quantidade * item.preco, 0);
}
console.log(soma)
}

function venda () {

}
valorTotal();
*/
 
/*
function contarVogais(texto) {
  let contador = 0;
  const vogais = "aeiouAEIOU";

  for (let i = 0; i < texto.length; i++) {
    if (vogais.includes(texto[i])) {
      contador++;
    }
  }

  return contador;
}


console.log(contarVogais("Olá, tudo bem?")); 
*/
/*
function validarSenha(senha) {
  const temNumero = /\d/.test(senha);    // \d verifica se tem algum dígito (0-9)
  const temLetra = /[a-zA-Z]/.test(senha); // verifica se tem alguma letra (maiúscula ou minúscula)

  return temNumero && temLetra;
}

const senha = prompt("Digite sua senha: ")

if (senha === null) {
  console.log("Entrada cancelada.");
} else {
  console.log("Senha válida?", validarSenha(senha));
}
*/

let numeros = [2, 4, 6, 8, 10]

const numerosDobrados = numeros.map((num) => {
  return num * 2;
});

console.log(numerosDobrados);