let amigos = [];

function adicionar(){
    let amigo = document.getElementById('nome-amigo');
    if(amigo.value == ''){
        alert('Informe o nome do amigo!');
        return;
    }
if (amigos.includes(amigo.value)){
    alert('Nome já adicionado!');
        return;
}
    let lista = document.getElementById('lista-amigos');
amigos.push(amigo.value);
if (lista.textContent == ''){
 lista.textContent = amigo.value;
}else {
    lista.textContent = lista.textContent + ',' + amigo.value;
}
amigo.value = '';

}
function sortear() {
    if (amigos.length < 4){
    alert('Adiciona pelo menos 4 amigos!')
        return;
    }
    embaralhar(amigos);
let sorteio = document.getElementById('lista-sorteio');

for (let i = 0; i < amigos.length; i++) {
    if (i == amigos.length - 1) {
        sorteio.innerHTML = sorteio.innerHTML + amigos[i] +' --> ' +amigos[0] + '<br/>';
    } else {
        sorteio.innerHTML = sorteio.innerHTML + amigos[i] +' --> ' +amigos[i + 1] + '<br/>';
    }


  }
}

//Criar uma funcionalidade no Projeto Amigo Secreto que permita ao usuário clicar em um amigo na lista e removê-lo. Atualizar a visualização da lista após a remoção.

function excluirAmigos(index){
    amigos.splice(index,1);
    atualizarLista();
    atualizarSorteio();

}

function embaralhar(lista) {
    for (let indice = lista.length; indice; indice--) {

        const indiceAleatorio = Math.floor(Math.random() * indice);

        [lista[indice - 1], lista[indiceAleatorio]] = [lista[indiceAleatorio], lista[indice - 1]];
    }
}

function atualizarSorteio(){
    let = sorteio = document.getElementById('lista-sorteio');
    sorteio.innerHTML = '';
}

function atualizarLista(){
    let lista = document.getElementById('lista-amigos');
    lista.innerHTML = '';

    for(let i = 0; i < amigos.length; i++){
        //criar um elemento de paragrafo para cada amigo
        let paragrafo = document.createElement('p');
        paragrafo.textContent = amigos[i];

        //adiciona um evento de clique para excluir o amigo
        paragrafo.addEventListener('click', function() {
            excluirAmigos(i);
        });

        //adiciona o paragrafo a lista
        lista.appendChild(paragrafo);
    
    }
}

function reiniciar (){
    amigos = [];
    document.getElementById('lista-amigos').innerHTML = '';
    document.getElementById('lista-sorteio').innerHTML = '';

}

//Declarando uma variavel do tipo array
let minhaLista = [];

//adicionando elementos com push
minhaLista.push(1,2,3);
console.log("Adicionndo elementos:", minhaLista);

//criando uma nova variavel
let outrosNumeros = [4,5,6];

//conectando arrays
let novaLista = minhaLista.concat(outrosNumeros);
console.log("Juntando arrays:", novaLista);

//removendo o ultimo elemento
novaLista.pop();
console.log("Desafio 4:", novaLista);

function embaralharArray(array){
    for (let i = array.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}
// embaralhando novaLista
novaLista = embaralharArray(novaLista);
console.log("Embaralhando a Lista:", novaLista);


// Função para remover duplicatas de um array
function removerDuplicatas(array) {
  return [...new Set(array)];
}

// Testando a função com novaLista
let novaListaSemDuplicatas = removerDuplicatas(novaLista);
console.log("Remover duplicatas:", novaListaSemDuplicatas);

//Desafio 1: Crie uma função que valide se um número é positivo, negativo ou zero.

function validarNumero(){
    if (numero > 0 ){
        return "Positivo";
    }else if (numero <0){
        return "Negativo";
    }else {
        return "zero";

    }
    }
    console.log(validarNumero(-1))

    //Desafio 2: Implemente uma função que verifique se uma pessoa é maior de idade.

    function verificarIdade(idade){
        return idade >=18 ? "Maior de ideade" : "Menor de idade";
    }
    console.log(verificarIdade(18))

    //Desafio 3: Desenvolva uma função que valide se uma string é vazia ou não.

    function validarString(texto) {
        return texto === "" ? "String vazia" : "String não vazia";
      }
      console.log(validarString("Aqui há um  texto"))
      console.log(validarString(""))

      //Desafio 4: Crie uma função que determine se um ano é bissexto
      function verificarAnoBissexto(ano) {
        if ((ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0){
            return "Ano bissexto";
        }else {
            return "Não é bissexto";
        }
      }

      //Desafio 5. Implemente uma função que calcule a média de dois números, interrompendo a: execução se algum dos números não for válido.

      function calcularMedia (num1, num2){
        if (isNaN(num1) || isNaN(num2)){
            return "Um dos números não é valido.";
        }
        return (num1 + num2) / 2;
      }
      console.log(calcularMedia(8,5))

      //Desafio 6. Desenvolva uma função que receba um array como parâmetro e retorne o seu tamanho

      function obterTamanhoArray(arr){
        return arr.length;
      }

      //exemplo de uso
      const minhaLista = [1,2,3,4,5,6,7,8,9,10]
      console.log(obterTamanhoArray(minhaLista))

      //Desafio 7: Crie um array e utilize a função includes para verificar se um elemento específico está presente

      const meuArray = [10,20,30,40,50];
      console.log("O array contém o número 30?", meuArray.includes(30));
      //saida esperada: "O array contém o número 30?" true

      //Desafio 8: Implemente uma função que receba um array e um elemento, e retorne se o elemento está presente no array.

      //Função que verifica se um elemento está presente no array
      function verificarElementoNoArray(arr, elemento){
        return arr.includes(elemento)
      }
      //exemplo de uso
      const meuArray = [10,20,30,40,50];
      const elementoProcurado = 30;

      //Utilizando a função para verificar a presença do elemento no array
      const elementoEstaPresente = verificarElementoNoArray(meuArray, elementoProcurado);

      //exibindo o resultado
      if(elementoEstaPresente){
        console.log(`O elemento ${elementoProcurado} está presente no array.`);
} else {
    console.log(`O elemento ${elementoProcurado} não está presente no array.`);
}

//Desafio 9: Crie um array de strings e utilize includes para verificar se uma determinada string está presente.

const palavras = ["Apple", "Banana", "Orange", "Grape"];
console.log("A palavra 'banana' está no array?", palavras.includes("Banana"));
//saida esperada: "A palavra 'banana esta no arrar?" true

//Desafio 10: Desenvolva uma função que receba um array de objetos representando estudantes de um curso e um objeto que representa um estudante procurado. Depois retorne se o objeto está presente no array.

// Função que verifica se um objeto está presente no array
function verificarObjetoNoArray(arr, objeto) {
    return arr.some(item => JSON.stringify(item) === JSON.stringify(objeto));
}

// Array de objetos representando alunos
const alunos = [
    { id: 1, nome: 'João', idade: 20 },
    { id: 2, nome: 'Maria', idade: 22 },
    { id: 3, nome: 'Pedro', idade: 21 },
    { id: 4, nome: 'Ana', idade: 19 }
];

// Objeto que queremos verificar se está presente no array
const alunoProcurado = { id: 2, nome: 'Maria', idade: 22 };

// Utilizando a função para verificar a presença do objeto no array
const objetoEstaPresente = verificarObjetoNoArray(alunos, alunoProcurado);

// Exibindo o resultado
if (objetoEstaPresente) {
    console.log('O aluno está presente no array.');
} else {
    console.log('O aluno não está presente no array.');
}

//Desafio 11: Crie uma função que receba um array de números e retorne a soma dos elementos pares e o produto dos elementos ímpares.

function calcularSomaProduto(array) {
    let somaPares = 0;
    let produtoImpares = 1;

    for (let numero of array) {
        if (numero % 2 === 0) {
            somaPares += numero;
        } else {
            produtoImpares *= numero;
        }
    }

    return {
        somaPares,
        produtoImpares
    };
}

const numeros = [1, 2, 3, 4, 5];
const resultado = calcularSomaProduto(numeros);
console.log("Soma dos pares:", resultado.somaPares);
console.log("Produto dos ímpares:", resultado.produtoImpares);