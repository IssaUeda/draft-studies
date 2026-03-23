function cadastrarProduto() {
     const nome = document.getElementById("nome").value;
     const descricao = document.getElementById("descricao").value;
     const quantidade = document.getElementById("quantidade").value;

     if(!nome || !descricao || !quantidade) {
        alert("Preencha todos os campos!");
        return;

     }

     const produto = {
        nome,
        descricao,
        quantidade

};

let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

produtos.push(produto);

localStorage.setItem("produtos", JSON.stringify(produtos));

listarProdutos();

// limpar campos
document.getElementById("nome").value = "";
document.getElementById("descricao").value = "";
document.getElementById("quantidade").value = "";

}

function listarProdutos() {
    const lista = document.getElementById("lista-produtos");
    lista.innerHTML = "";

    const produtos = JSON.parse(localStorage.getItem("produtos")) || [];

 produtos.forEach((produto) => {
        lista.innerHTML += `
            <p>
                <strong>${produto.nome}</strong> - 
                ${produto.descricao} 
                (Quantidade ${produto.quantidade})
            </p>
        `;
    });
}

window.onload = listarProdutos;

// localStorage.clear() 

