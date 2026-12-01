
    
    function logar() {
    var email = document.getElementById("email").value;

    if (email === "gustavom@") {
        alert("SUCESSO");
    } else {
        alert("E-mail incorreto!");
    }
    }

    function conta() {
    location.href = "cadastro.html";
    } 

let quantidade = 0;

const cartCount = document.getElementById("cartCount");

const botoes = document.querySelectorAll(".addToCart");

botoes.forEach((botao) => {

    botao.addEventListener("click", () => {

        quantidade++;

        cartCount.textContent = quantidade;

        const produto = botao.closest(".product-card");

        const mensagem = produto.querySelector(".message");

        mensagem.textContent = "Produto adicionado ao carrinho!";

    });

});

    
    