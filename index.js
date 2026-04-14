const precosLivros = require('./listalivros');
const selectionSort = require('./selectionSort');


const livrosOrdenados = selectionSort(precosLivros);

console.log("--- Lista de Livros (Do MAIOR para o MENOR valor) ---");
console.log(livrosOrdenados);


console.log(`\nO livro mais caro é "${livrosOrdenados[0].titulo}" e custa R$ ${livrosOrdenados[0].preco}`);




