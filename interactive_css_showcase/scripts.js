let sampleArea = document.getElementById("sample-area");
let dashboard = document.getElementById("dashboard-wrapper");
let cssInput = document.getElementById("css-input");

/* CREATE LIVE STYLE TAG */
let liveStyle = document.createElement("style");
liveStyle.id = "live-style";
document.head.appendChild(liveStyle);

/* APPLY SCOPED CSS (ONLY TO SAMPLE AREA) */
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

/* LIVE EDITOR */
cssInput.addEventListener("input", function () {
    applyScopedCSS(cssInput.value);
});

/* APPLY THEME TO BOTH PANELS */
function applyTheme(className, cssText) {
    dashboard.classList.remove("theme1", "theme2", "theme3", "theme4");
    dashboard.classList.add(className);

    cssInput.value = cssText;
    applyScopedCSS(cssText);
}

/* THEMES */

function applyTheme1() {
    applyTheme("theme1", `
#content-wrapper {
    background: white;
    border: 2px solid #007acc;
    border-radius: 10px;
}
.preview-btn {
    background: #007acc;
    color: white;
}
    `);
}

function applyTheme2() {
    applyTheme("theme2", `
#content-wrapper {
    background: #fffaf0;
    padding: 40px;
}
.preview-btn {
    background: #8b4513;
    color: white;
}
    `);
}

function applyTheme3() {
    applyTheme("theme3", `
#content-wrapper {
    border: 1px dotted #444;
}
.preview-btn {
    background: black;
    color: white;
}
    `);
}

function applyTheme4() {
    applyTheme("theme4", `
#content-wrapper {
    box-shadow: 0 0 10px #ff3333;
}
.preview-btn {
    background: #ff00cc;
    color: white;
}
    `);
}

/* BUTTON EVENTS */

document.getElementById("theme1btn").onclick = applyTheme1;
document.getElementById("theme2btn").onclick = applyTheme2;
document.getElementById("theme3btn").onclick = applyTheme3;
document.getElementById("theme4btn").onclick = applyTheme4;