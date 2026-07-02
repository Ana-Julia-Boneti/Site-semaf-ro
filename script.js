const formulario = document.getElementById("cadastro");

formulario.addEventListener("submit", function(e) {

    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const cpf = document.getElementById("cpf").value;
    const cidade = document.getElementById("cidade").value;
    const categoria = document.getElementById("categoria").value;

    document.getElementById("resultado").style.display = "block";

    document.getElementById("rNome").textContent = nome;
    document.getElementById("rCidade").textContent = cidade;
    document.getElementById("rCategoria").textContent = categoria;

    let docs = "";

    if(categoria === "Idoso"){
        docs = `
            <h3>Documentos Necessários</h3>
            <ul>
                <li>RG</li>
                <li>CPF</li>
                <li>Comprovante de residência</li>
            </ul>
        `;
    } else if(categoria === "Gestante"){
        docs = `
            <h3>Documentos Necessários</h3>
            <ul>
                <li>RG</li>
                <li>CPF</li>
                <li>Comprovante de residência</li>
                <li>Cartão da Gestante ou Laudo</li>
            </ul>
        `;
    } else {
        docs = `
            <h3>Documentos Necessários</h3>
            <ul>
                <li>RG</li>
                <li>CPF</li>
                <li>Comprovante de residência</li>
                <li>Laudo Médico</li>
            </ul>
        `;
    }

    document.getElementById("docs").innerHTML = docs;

    document.getElementById("retirada").innerHTML = `
        <h3>Locais para retirar o cartão</h3>
        <ul>
            <li>Prefeitura Municipal</li>
            <li>CRAS Central</li>
            <li>Secretaria de Assistência Social</li>
        </ul>
    `;

    document.getElementById("qrcode").innerHTML = "";

    new QRCode(document.getElementById("qrcode"), {
        text: `Nome: ${nome}
CPF: ${cpf}
Cidade: ${cidade}
Categoria: ${categoria}`,
        width: 180,
        height: 180
    });

});