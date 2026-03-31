let sampleArea = document.getElementById("sample-area");
let dashboard = document.getElementById("dashboard-wrapper");
let cssInput = document.getElementById("css-input");

const STORAGE_KEY = "cssTrainerProgress";

/* ========================= */
/* DEFAULT + THEME TEMPLATES */
/* ========================= */

const DEFAULT_TEMPLATE = `#content-wrapper {

}

h1 {

}

p {

}

.preview-btn {

}

img {

}`;

/* Per-theme guided hints */
const THEMES = {
    theme1: `#content-wrapper {
    /* Try: background, border, border-radius, color */
}

h1 {
    /* Try: color */
}

.preview-btn {
    /* Try: background, color */
}`,

    theme2: `#content-wrapper {
    /* Try: background, padding */
}

h1 {
    /* Try: color */
}

p {
    /* Try: color */
}

.preview-btn {
    /* Try: background, border, border-color */
}`,

    theme3: `#content-wrapper {
    /* Try: border, background-color */
}

body, p, h1 {
    /* Try: color */
}

.preview-btn {
    /* Try: background, color, border */
}`,

    theme4: `#content-wrapper {
    /* Try: box-shadow, border, font-family (Orbitron?), background, color */
}

h1 {
    /* Try: color */
}

.preview-btn {
    /* Try: background, color */
}`
};

/* ========================= */
/* LIVE STYLE TAG */
/* ========================= */

let liveStyle = document.createElement("style");
document.head.appendChild(liveStyle);

/* APPLY CSS TO SAMPLE AREA ONLY */
function applyScopedCSS(css) {
    liveStyle.innerHTML = prefixCSS("#sample-area", css);
}

/* PREFIX SELECTORS */
function prefixCSS(scope, css) {
    return css
        .split("}")
        .map(rule => {
            let parts = rule.split("{");
            if (parts.length < 2) return "";

            let selector = parts[0].trim();
            let body = parts[1].trim();

            let scopedSelector = selector
                .split(",")
                .map(sel => `${scope} ${sel.trim()}`)
                .join(", ");

            return `${scopedSelector} { ${body} }`;
        })
        .join("\n");
}

/* ========================= */
/* LIVE EDITOR + AUTOSAVE */
/* ========================= */

cssInput.addEventListener("input", function () {
    let css = cssInput.value;
    applyScopedCSS(css);

    localStorage.setItem(STORAGE_KEY, css);
});

/* ========================= */
/* THEME HANDLING */
/* ========================= */

function applyTheme(className) {
    dashboard.classList.remove("theme1", "theme2", "theme3", "theme4");
    dashboard.classList.add(className);

    /* Load guided template */
    let template = THEMES[className] || DEFAULT_TEMPLATE;

    cssInput.value = template;
    applyScopedCSS(template);

    localStorage.setItem(STORAGE_KEY, template);
}

/* BUTTON EVENTS */
document.getElementById("theme1btn").onclick = () => applyTheme("theme1");
document.getElementById("theme2btn").onclick = () => applyTheme("theme2");
document.getElementById("theme3btn").onclick = () => applyTheme("theme3");
document.getElementById("theme4btn").onclick = () => applyTheme("theme4");


/* ========================= */
/* INITIAL LOAD */
/* ========================= */

window.onload = function () {
    let saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
        cssInput.value = saved;
        applyScopedCSS(saved);
    } else {
        cssInput.value = DEFAULT_TEMPLATE;
        applyScopedCSS(DEFAULT_TEMPLATE);
    }
};
