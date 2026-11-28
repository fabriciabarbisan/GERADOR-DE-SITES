# ✨ Gerador de Sites com IA

Aplicação web que cria uma landing page completa a partir de uma descrição. O usuário escreve sobre o negócio (por exemplo, "Confeitaria artesanal em Porto Alegre"), e a inteligência artificial devolve o código HTML e CSS do site, que já aparece ao lado, pronto para visualizar.

🔗 **[Testar o projeto online](https://geradordesites-sand.vercel.app/)**

## Funcionalidades

- Geração de uma landing page completa (header, hero, diferenciais, depoimento e footer) a partir de um prompt
- Paleta de cores, fonte e conteúdo criados pela IA de acordo com o tipo de negócio
- Visualização do site gerado em tempo real, dentro de um `iframe`
- Exibição do código gerado ao lado, para copiar e reaproveitar
- Mensagens de carregamento e de erro durante a geração

## Como funciona

1. O usuário descreve o negócio no campo de texto e clica em **Gerar**.
2. O front-end envia a descrição para uma função serverless (`/api/gerar`).
3. A função chama a API da Groq com o prompt de design e a descrição do negócio.
4. A resposta (HTML e CSS) volta para a página, que mostra o código e renderiza o site no `iframe`.

A chave da API fica guardada **somente no servidor**, em uma variável de ambiente, e nunca aparece no código do front-end.

## Tecnologias

- HTML5
- CSS3
- JavaScript (manipulação do DOM, eventos, `fetch` e `async/await`)
- Node.js (função serverless)
- [Groq API](https://console.groq.com/) com o modelo `openai/gpt-oss-120b`
- [Vercel](https://vercel.com/) para a hospedagem e as funções serverless

## Estrutura

```
├── api/
│   └── gerar.js      # função serverless que chama a Groq
├── index.html
├── style.css
└── scripts.js        # front-end: envia a descrição e mostra o resultado
```

## Como rodar localmente

1. Clone o repositório e entre na pasta do projeto.

2. Instale a CLI da Vercel:

```bash
npm i -g vercel
```

3. Crie um arquivo `.env.local` na raiz com a sua chave da Groq (gere uma em [console.groq.com](https://console.groq.com/keys)):

```
GROQ_API_KEY=sua_chave_aqui
```

4. Rode o projeto:

```bash
vercel dev
```

> O arquivo `.env.local` não deve ser enviado ao GitHub. Ele já deve estar listado no `.gitignore`.

## Publicação

O projeto está publicado na Vercel. Para publicar a sua versão, importe o repositório na Vercel e cadastre a variável de ambiente `GROQ_API_KEY` em *Settings → Environment Variables*.

## Observações

- Este é um projeto de estudo do curso de Desenvolvimento Web do DevClub.
- O resultado da IA pode variar a cada geração, e o site criado pode precisar de ajustes.

## Autora

**Fabrícia Barbisan**
[LinkedIn](https://www.linkedin.com/in/fabriciabarbisan) · [GitHub](https://github.com/fabriciabarbisan)
