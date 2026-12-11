# Maicon Lanches — protótipo de site (NÃO OFICIAL, NÃO PUBLICADO)

Site estático de uma página (HTML + CSS + JS puro), mobile-first, em português.
Abra `index.html` direto no navegador ou sirva a pasta (`python3 -m http.server`).

## Estrutura
- `index.html` — conteúdo, SEO e JSON-LD (Restaurant). O cardápio é HTML estático gerado a partir do pedidosite.
- `assets/css/style.css` — cores nas variáveis `:root` (vermelho `#B02326`, preto `#191919`, branco `#FEFEFE`, tirados do logo).
- `assets/js/config.js` — WhatsApp, Instagram, endereço e busca do mapa. `main.js` aplica nos links.
- `assets/img/` — logo, fotos (webp), `og-capa.jpg`.

## Antes de publicar (pendências)
1. Obter aval do dono do Maicon Lanches para usar nome, logo, fotos e cardápio.
2. Confirmar horários (Google/exa diz terça–sábado 18h–23h45 e domingo 11h–14h + 18h–23h45; a Galera Mix diz terça a domingo 18h–meia-noite).
3. Confirmar preços (o cardápio do pedidosite parece pouco atualizado — ver CREDITOS.md).
4. Trocar `noindex` por `index` na `<meta name="robots">` e remover o aviso de protótipo.
5. Substituir as fotos do artigo por fotos autorizadas pelo cliente (as de 250 px do pedidosite são pequenas).
