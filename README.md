# Detetive Academy — projeto para GitHub/Vercel

Este projeto usa o bundle JavaScript e a folha CSS originais que vieram no arquivo saveweb2zip, com um shell HTML e rotas configuradas para a Vercel.

## Publicar

1. Envie **o conteúdo desta pasta** para a raiz de um repositório GitHub.
2. Importe o repositório na Vercel usando o preset **Other** e sem comando de build.
3. Publique o projeto. A raiz redireciona para `/v4/quiz`.

## Dependências atuais

- A Vercel encaminha arquivos que não vieram no ZIP para `verdadeja.com`. Isso permite que as imagens ausentes sejam carregadas enquanto o site original continuar online.
- As chamadas de API são encaminhadas para `api.detetive-spygram.com`.
- O reprodutor da VSL foi desativado neste pacote; a etapa da VSL fica sem vídeo.
- O ZIP fornecido tinha apenas `hero-duo.webp` entre as imagens do app. Para tornar o projeto autossuficiente, ainda é necessário copiar a pasta `/assets` completa do servidor original para esta pasta e remover o rewrite externo de fallback.

Este projeto requer Vercel para as regras de `vercel.json`. GitHub Pages, sozinho, não aplica essas regras.
