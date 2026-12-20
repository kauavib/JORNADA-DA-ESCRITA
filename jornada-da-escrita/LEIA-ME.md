# Jornada da Escrita — pasta para Vercel

Esta é a versão estática completa da página atual: HTML, CSS, JavaScript e imagens WebP locais. Não precisa de React, instalação de dependências, senha ou chave de serviço. Não contém os PDFs vendidos; o acesso ao produto continua sendo entregue pela Lowify.

## Hospedar pelo painel da Vercel
1. Extraia o ZIP e abra a pasta jornada-da-escrita.
2. Crie um repositório no GitHub e envie os arquivos desta pasta, incluindo assets. index.html e vercel.json devem ficar na raiz do repositório.
3. Na Vercel, escolha Add New → Project e importe esse repositório.
4. Use Framework Preset: Other. Deixe o Build Command vazio (Override ativado) e Output Directory: . (um ponto). A configuração vercel.json já define esses valores.
5. Clique em Deploy e abra a URL gerada.

O painel importa um repositório; não envie o ZIP como se fosse um projeto. A publicação não foi realizada por esta entrega.

## Alternativa pelo terminal
Com Node.js instalado, abra o terminal nesta pasta e execute:

```sh
npx vercel --prod
```

Entre na sua conta Vercel e siga as perguntas. Confira Other e ausência de comando de build.

## Conferir após publicar
- Abra a página no celular e no computador.
- Teste as setas e o arraste das demonstrações e depoimentos.
- Amplie uma imagem; teste fechar, Escape e VER A OFERTA.
- Os botões QUERO AGORA levam à oferta. Somente o botão dentro dela abre https://pay.lowify.com.br/go.php?offer=b5574b32.
- O preço da página é R$ 9,90. Confira separadamente o preço e a entrega configurados na Lowify.

## Arquivos
- index.html: textos e estrutura da página.
- styles.css: visual e adaptação às telas.
- script.js: prévias ampliadas e fileiras laterais.
- assets/: todas as imagens exibidas e suas prévias grandes.
- analytics.js: integração Microsoft Clarity existente, ID zpf8lcfmnc. Não é uma configuração nova; revise se deseja mantê-la ao hospedar fora do Lovable. Para desativar, remova sua referência no final de index.html.
- vercel.json: configura a hospedagem estática.

As imagens do produto estão incluídas. A fonte Poppins é carregada do Google Fonts, com fonte do sistema como alternativa. O checkout continua na Lowify. Nenhum contador ou desconto fictício foi acrescentado.

Documentação: https://vercel.com/docs/builds/configure-a-build
