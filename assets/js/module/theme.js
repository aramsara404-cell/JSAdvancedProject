function setTheme(mode) {
    document.body.setAttribute('data_theme', mode)
}

export function toggleTheme() {
    const current = document.body.getAttribute('data_theme')
    const newTheme = current === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
}