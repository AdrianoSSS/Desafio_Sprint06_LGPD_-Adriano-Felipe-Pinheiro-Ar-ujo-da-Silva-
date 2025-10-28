function Post(form) {
    event.preventDefault();

    const data = {
        nome: form.nome.value,
        sobrenome: form.sobrenome.value,
        email: form.email.value,
        cpf: form.cpf.value,
        telefone: form.telefone.value,
        contato: form.contato.value,
        novidades: document.getElementById('novidades').checked
    };

    console.log("Dados enviados:", data);
    alert("Obrigado pelo contato! Seus dados foram enviados com sucesso.");

    form.reset();
    document.getElementById('enviarBtn').disabled = true;
}

window.onload = () => {
    const termos = document.getElementById('termos');
    const btn = document.getElementById('enviarBtn');

    termos.addEventListener('change', () => {
        btn.disabled = !termos.checked;
    });
};

