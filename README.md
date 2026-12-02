# TripBus 🚌

Site demonstrativo de uma agência fictícia de viagens rodoviárias, feito com HTML, CSS e JavaScript puros. O destaque é um miniônibus 3D, feito com Three.js, que desce pela página acompanhando a rolagem.

🔗 **Demo:** https://sousathali.github.io/TripBus/

> ⚠️ Projeto de estudo. A agência, os depoimentos, o endereço e o número de WhatsApp são **fictícios**.

## Funcionalidades

- Miniônibus 3D animado pelo scroll (Three.js), com tamanho adaptado para celular
- Header fixo com menu responsivo (hambúrguer no celular)
- Carrossel de destinos com setas, rolagem por toque e navegação pelo teclado
- Formulário de contato que monta a mensagem e abre uma conversa no WhatsApp (`wa.me`)
- Botão flutuante do WhatsApp
- Animações de entrada ao rolar a página e efeitos de hover
- Layout responsivo, HTML semântico, textos alternativos nas imagens e suporte a `prefers-reduced-motion`

## Tecnologias

- HTML5 e CSS3 (Grid, Flexbox, variáveis CSS)
- JavaScript (ES6+)
- [Three.js](https://threejs.org/) r128, carregado via CDN

## Estrutura do projeto

```
tripbus/
  index.html
  css/
    style.css
  js/
    script.js
  assets/
    images/
    models/
```

## Como rodar localmente

1. Baixe ou clone este repositório.
2. Abra a pasta no VS Code.
3. Instale a extensão **Live Server**.
4. Clique com o botão direito em `index.html` e escolha **Open with Live Server**.

É preciso ter internet para o Three.js carregar.

## Personalização

- **WhatsApp:** no topo de `js/script.js`, troque o valor de `WHATSAPP_NUMBER` pelo seu número (código do país + DDD + número, só dígitos).
- **Destinos e depoimentos:** edite as listas `destinos` e `avaliacoes` em `js/script.js`.
- **Imagens:** coloque os arquivos em `assets/images/` com os mesmos nomes usados no código.
- **Ônibus 3D:** o tamanho, a posição e a altura inicial ficam na função `frame()` de `js/script.js`.

## Aprendizados

- Sincronizar uma cena 3D com o scroll da página
- Montar um carrossel acessível sem bibliotecas
- Construir mensagens dinâmicas para o WhatsApp com `encodeURIComponent`
- Ajustar layouts para telas pequenas

## Créditos

Fotos: adicione aqui os créditos dos autores e os links das imagens que você usou (Unsplash, Pexels etc.).

## Autora

Feita por [Thalita](https://github.com/SousaThali).
