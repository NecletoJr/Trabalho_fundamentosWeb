// Seleciona o formulário
const form = document.querySelector("form");

// Adiciona um evento ao enviar o formulário
form.addEventListener("submit", function(event) {
    event.preventDefault(); // Evita que o formulário recarregue a página

    // Captura os valores dos campos
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    // Validação simples
    if (nome === "" || email === "" || mensagem === "") {
        alert("Por favor, preencha todos os campos antes de enviar.");
        return;
    }

    // Exibe mensagem de confirmação
    alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`);

    // Limpa o formulário
    form.reset();
});
