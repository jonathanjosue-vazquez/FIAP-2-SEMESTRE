
/* let mensagem = localStorage.getItem('Boas vindas');
console.log(mensagem);
let tipo = localStorage.getItem('Valido');
console.log(mensagem);

sessionStorage.setItem('selecionados', [1,2,3]);
let lista = sessionStorage.getItem('selecionados').split(",");
console.log(lista);

localStorage.removeItem('Boas vindas');
localStorage.clear();
 */
/* const produto1 = {
    id: 2,
    produto: "arroz"

}
localStorage.setItem("chaveProduto", produto1);

const produto2 = {
    id: 2,
    produto: "arroz"

};

const emJSON = JSON.stringify(produto2);
localStorage.setItem("chaveProduto" , emJSON);


let produtos = localStorage.getItem("chaveProduto");
const emObjeto = JSON.parse(produtos);
console.log(emObjeto); */

const listaProdutos = [
    {id: 1, produto: "arroz", preco: 125},
    {id: 2, produto: "Macarrao", preco: 70 },
    {id: 3, produto: "Pão", preco: 50 },
    {id: 4, produto: "Pudim", preco: 100},
];

const armazenarLocal = (chave, valor) => {
    localStorage.setItem(chave, valor)
} ;

/* for (const produto of listaProdutos){
    armazenarLocal(produto.id, JSON.stringify(produto));
}; */ 


//Obter a lista armazenada
class Produto {
    constructor(obj) {
        this.nome = obj.produto.toUpperCase();
        this.preco = parseFloat(obj.preco);
    }
    somaICMS(){
        this.preco = this.preco * 1.21;
    }
}

const armazenados = JSON.parse(localStorage.getItem('ListaProdutos'));
const produtos = [];
for (const objeto of armazenados) {
    produtos.push(new Produto(objeto));
}
