async function gerarcodigo() {
    let textarea = document.querySelector(".texto-pagina").value

    let espacoCodigo = document.querySelector(".bloco_codigo")
    let espacoSite = document.querySelector(".bloco_site")

    espacoCodigo.textContent = "Gerando seu site... ✨"

    try {
        let resposta = await fetch("/api/gerar", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ descricao: textarea })
        })

        let dados = await resposta.json()

        if (!resposta.ok) {
            espacoCodigo.textContent = dados.erro || "Não foi possível gerar o site."
            return
        }

        espacoCodigo.textContent = dados.resultado
        espacoSite.srcdoc = dados.resultado
    } catch (erro) {
        espacoCodigo.textContent = "Erro de conexão. Tente novamente."
    }
}
