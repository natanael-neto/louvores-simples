# Louvores simples

Site estático com louvores simples, do Ministério de Louvor da Catedral Pedra Viva.

- `public/index.html`: página pública
- `public/louvores.js`: a lista de louvores
- `public/gerenciar.html`: tela para cadastrar, editar e remover louvores
- `public/estilo.css`: estilo comum às duas páginas

## Adicionar um louvor

1. Abra `public/gerenciar.html` no navegador e cadastre o louvor.
2. Clique em **Baixar lista**.
3. Substitua o `public/louvores.js` pelo arquivo baixado e publique.

O `gerenciar.html` não altera o site sozinho: só gera o arquivo. O rascunho fica no navegador de quem está editando.

## Publicação

O Cloudflare publica a pasta `public` a cada envio para a branch `main`, com o comando `npx wrangler deploy`. A configuração está em `wrangler.jsonc`.
