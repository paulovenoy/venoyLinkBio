<div align="center">

# venoyLinkBio

**Todos os seus links em uma única página, com identidade própria.**

![HTML](https://img.shields.io/badge/HTML-4169E1?style=flat-square) ![CSS](https://img.shields.io/badge/CSS-111827?style=flat-square) ![JavaScript](https://img.shields.io/badge/JavaScript-4169E1?style=flat-square) ![Responsivo](https://img.shields.io/badge/Responsivo-111827?style=flat-square)

Uma página de links com dois temas e uma foto de perfil para cada um.

<img src=".github/Cover.png" alt="Prévia do perfil nos temas claro e escuro" width="850" />

</div>

---

## Visão geral

Uma página pessoal de links, leve e personalizável, com temas claro e escuro e imagens adaptadas ao tamanho da tela.

| Recurso | Experiência |
| :--- | :--- |
| **Identidade** | Personalize nome, foto e fundos. |
| **Links** | Organize seus principais destinos e redes sociais. |
| **Responsividade** | Confira versões para dispositivos móveis e desktop. |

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

---

<div align="center">

**VENOY STUDIO · PAULO VENOY**

[Perfil](https://github.com/paulovenoy) · [Venoy Studio](https://venoystudio.online/) · [Instagram](https://instagram.com/paulovenoy)

</div>
