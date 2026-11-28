// Função serverless da Vercel: a chave fica só no servidor (variável de ambiente)
const ENDERECO = "https://api.groq.com/openai/v1/chat/completions"

// Modelo de chat disponível na lista da Groq (se quiser respostas mais rápidas, teste "openai/gpt-oss-20b")
const MODELO = "openai/gpt-oss-120b"

const PROMPT = `Você é um designer web premiado e programador.
Crie uma landing page COMPLETA e VISUALMENTE IMPRESSIONANTE para o negócio descrito.
Regras de Resposta:
- Respostas somente com HTML e CSS puros
- Não use crases, markdown ou explicações
- Não use tags <img>

Identidade Visual (capriche e surpreenda):
- Invente uma paleta de cores única que combine com a essência do negócio
- Escolha uma Google Font marcante via @import
- Use emojis grandes no lugar de imagens
- Use CSS moderno: gradientes, sombras, animações sutis, layout generoso, tipografia forte

Estrutura da Página:
- Header com nome do negócio e menu
- Hero impactante com título, subtítulo e CTA
- Seção de diferenciais com emojis
- Depoimento de cliente
- Footer com contato

Todo o conteúdo em português, criativo e específico para o negócio.`

module.exports = async (req, res) => {
    if (req.method !== "POST") {
        return res.status(405).json({ erro: "Método não permitido" })
    }

    const descricao = req.body && req.body.descricao

    if (!descricao) {
        return res.status(400).json({ erro: "Descreva o seu negócio" })
    }

    try {
        const resposta = await fetch(ENDERECO, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + process.env.GROQ_API_KEY
            },
            body: JSON.stringify({
                model: MODELO,
                messages: [
                    { role: "system", content: PROMPT },
                    { role: "user", content: String(descricao).slice(0, 500) }
                ]
            })
        })

        const dados = await resposta.json()

        if (!resposta.ok) {
            return res.status(resposta.status).json({ erro: "Erro ao chamar a IA" })
        }

        return res.status(200).json({ resultado: dados.choices[0].message.content })
    } catch (erro) {
        return res.status(500).json({ erro: "Erro no servidor" })
    }
}
