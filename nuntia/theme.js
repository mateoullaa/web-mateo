// Runs before the page is painted, so a dark page never flashes white. Without storage it's just light, in Spanish.
try { if (localStorage.getItem("nuntia-theme") === "dark") document.documentElement.dataset.theme = "dark"; if (localStorage.getItem("nuntia-lang") === "en") document.documentElement.lang = "en"; } catch { }
