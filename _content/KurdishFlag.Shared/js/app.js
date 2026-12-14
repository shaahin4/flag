window.__splashStart = performance.now();
window.kurdFlag = {
    /** Applies language, text direction and theme to the document. */
    setDocument: function (lang, dir, theme) {
        const html = document.documentElement;
        if (lang) html.lang = lang;
        html.dir = dir || "ltr";
        if (theme) html.dataset.theme = theme;
        else delete html.dataset.theme;
    },
    /** Fades out the animated splash from index.html, keeping it up long enough for the intro to play. */
    hideSplash: function () {
        const splash = document.getElementById("splash");
        if (!splash || splash.classList.contains("splash--out")) return;
        const shownFor = performance.now() - (window.__splashStart || 0);
        const wait = Math.max(0, 1400 - shownFor);
        setTimeout(() => {
            splash.classList.add("splash--out");
            splash.addEventListener("transitionend", () => splash.remove(), { once: true });
            setTimeout(() => splash.remove(), 900);
        }, wait);
    },
    /** Copies text to the clipboard (with a fallback for browsers that refuse navigator.clipboard). */
    copyText: async function (text) {
        try {
            await navigator.clipboard.writeText(text);
            return;
        } catch { }
        const area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        try { document.execCommand("copy"); } finally { area.remove(); }
    },
    scrollTop: function (id) {
        const el = document.getElementById(id);
        if (!el) return;
        el.scrollTop = 0;
        requestAnimationFrame(() => { el.scrollTop = 0; });
    }
};
