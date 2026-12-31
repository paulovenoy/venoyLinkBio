const themeButton = document.querySelector("#switch button")
const themeImage = document.querySelector("#profile img")

function applyTheme(theme) {
    const light = theme === "light"
    document.documentElement.classList.toggle("light", light)
    themeImage.setAttribute("src", light ? "./assets/avatar-light.png" : "./assets/avatar.png")
    themeImage.setAttribute("alt", light ? "Foto de Perfil - Modo Claro" : "Foto de Perfil - Modo Escuro")
    themeButton.setAttribute("aria-pressed", String(light))
}

function toogleMode() {
    const theme = document.documentElement.classList.contains("light") ? "dark" : "light"
    applyTheme(theme)
    try {
        localStorage.setItem("venoy-theme", theme)
    } catch {
        // A troca continua disponível quando o armazenamento está bloqueado.
    }
}

let initialTheme = "dark"
try {
    initialTheme = localStorage.getItem("venoy-theme") === "light" ? "light" : "dark"
} catch {
    // Usa o tema padrão quando o armazenamento está bloqueado.
}
applyTheme(initialTheme)
themeButton.addEventListener("click", toogleMode)
