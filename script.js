// 1. **Alterar o Nome:**
//     - Selecione o campo de input `#nome-input` e o `<h3>` com id `#cartao-nome`.
//     - Adicione um evento `input` ao campo de texto. Toda vez que o usuário digitar algo, o texto dentro do `#cartao-nome` deve ser atualizado em tempo real.

const nomeInput = document.getElementById('nome-input');
const cartaoNome = document.getElementById('cartao-nome');

nomeInput.addEventListener('input', () =>{
    cartaoNome.innerText = nomeInput.value;
});

// 2. **Mudar a Cor de Fundo:**
//     - Selecione o cartão (`#cartao`) e os botões de cor (`#btn-azul` e `#btn-verde`).
//     - Adicione um evento de `click` ao botão azul que remove a classe `fundo-verde` (se existir) e adiciona a classe `fundo-azul` ao cartão.
//     - Faça o mesmo para o botão verde, adicionando a classe `fundo-verde` e removendo `fundo-azul`.

const corCartao = document.getElementById('cartao');
const botaoCorAzul = document.getElementById('btn-azul');
const botaoCorVerde = document.getElementById('btn-verde');

botaoCorAzul.addEventListener('click', () => {
    corCartao.classList.remove('fundo-verde');
    corCartao.classList.add('fundo-azul');
});

botaoCorVerde.addEventListener('click', () => {
    corCartao.classList.remove('fundo-azul');
    corCartao.classList.add('fundo-verde');
});

// 3. **Alternar o Estilo da Fonte:**
//     - Selecione o botão `#btn-fonte`.
//     - Adicione um evento de `click` que usa `classList.toggle()` para adicionar/remover a classe `fonte-alternativa` do cartão.

const botaoFonte = document.getElementById('btn-fonte')


// 4. **Mudar o Ícone:**
//     - Selecione o `<select>` com id `#imagem-select` e a imagem `#cartao-img`.
//     - Adicione um evento `change` ao `<select>`. Quando o usuário escolher uma nova opção, use `setAttribute()` para mudar o `src` da imagem para o valor da opção selecionada.

const imagem = document.getElementById('imagem-select');
const cartaoImg = document.getElementById('cartao-img');

imagem.addEventListener('change', () =>{
    
})