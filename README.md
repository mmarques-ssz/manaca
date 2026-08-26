# Manacá Ecoturismo — estrutura para deploy

Esta versão foi organizada a partir do HTML consolidado, sem alterar o conteúdo visual ou as rotas atuais.

## Estrutura

- `index.html` — ponto de entrada do site.
- `assets/css/styles.css` — todos os estilos.
- `assets/js/ui.js` — galerias, lightbox, abas e interações.
- `assets/js/router.js` — navegação/rotas do site.
- `assets/images/` — imagens antes embutidas no HTML, agora em arquivos independentes.
- `content/home/` — referência da página inicial.
- `content/destinos/` — páginas de Salesópolis e Bertioga.
- `content/experiencias/` — conteúdo separado de cada trilha/experiência.
- `content/pedagogico/` — conteúdo pedagógico.
- `content/agenda/` — agenda.
- `content/politicas/` — cancelamento, privacidade e termos.
- `docs/` — documentação da estrutura.

## Importante

O `index.html` continua contendo a composição das páginas para preservar 100% do funcionamento do roteador atual. Os arquivos em `content/` funcionam como módulos de conteúdo organizados para facilitar manutenção e uma futura migração para templates/SSG/framework sem desmontar o site agora. As imagens, CSS e JavaScript já estão efetivamente desacoplados do HTML.

## Deploy

Publique a pasta inteira mantendo a estrutura relativa. O arquivo inicial é `index.html`. Não envie somente o index, pois agora ele depende de `assets/`.
