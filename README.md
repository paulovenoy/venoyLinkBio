<div align="center">

# venoyLinkBio

Uma página de links com dois temas e uma foto de perfil para cada um.

<img src=".github/Cover.png" alt="Prévia do perfil nos temas claro e escuro" width="850" />

</div>

## Faça a primeira troca

Em [index.html](index.html), edite o título da página e o nome dentro de `#profile`. Procure a lista `<ul>` e substitua os destinos `#` pelos seus links. Cada item segue este formato.

```html
<li>
  <a href="https://github.com/paulovenoy" target="_blank" rel="noopener">
    Meus projetos
  </a>
</li>
```

Confira também os ícones sociais e o rodapé antes de publicar.

| Imagem em [assets](assets) | Tema escuro | Tema claro |
| :--- | :--- | :--- |
| Perfil | `avatar.png` | `avatar-light.png` |
| Fundo no celular | `bg-mobile.jpg` | `bg-mobile-light.jpg` |
| Fundo no computador | `bg-desktop.jpg` | `bg-desktop-light.jpg` |

## Conferir os dois temas

```sh
git clone https://github.com/paulovenoy/venoyLinkBio.git
cd venoyLinkBio
python -m http.server 8000 --bind 127.0.0.1
```

Abra [a página local](http://127.0.0.1:8000), acione o seletor abaixo da foto e reduza a largura da janela. O [script](script.js) troca a foto e a classe `light`. O [CSS](style.css) escolhe o fundo de acordo com a largura da tela.


<!-- Pair Extraordinaire Contribution -->
Co-authored session at 2026-12-31T13:47:02.110Z

<!-- Pull Shark Contribution #1 -->
Merged PR #1 at 2026-12-31T13:49:54.340Z

<!-- Pull Shark Contribution #2 -->
Merged PR #2 at 2026-12-31T13:52:06.606Z