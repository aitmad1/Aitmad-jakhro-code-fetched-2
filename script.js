// Typing Effect for Header
const typingText = "Ready to extract source code";
let i = 0;
function typeWriter() {
    if (i < typingText.length) {
        document.getElementById("typing-text").textContent += typingText.charAt(i);
        i++;
        setTimeout(typeWriter, 80);
    }
}
typeWriter();

async function fetchCode() {
    const url = document.getElementById("url").value;
    if (!url) return alert("Please enter a URL");

    const output = document.getElementById("output");
    output.textContent = "Fetching source code...";

    try {
        const proxy = "https://api.allorigins.win/raw?url=";
        const response = await fetch(proxy + encodeURIComponent(url));

        if (!response.ok) throw new Error("Error: " + response.status);

        let html = await response.text();

        // Fix relative paths
        const base = new URL(url);
        html = html.replace(/(href|src)="(?!http)([^"]+)"/g, (match, attr, path) => {
            return `${attr}="${new URL(path, base).href}"`;
        });

        output.textContent = "";
        typeCode(html, output);
        document.getElementById("preview").srcdoc = html;
    } catch (error) {
        output.textContent = error;
    }
}

// Typing effect for code
function typeCode(text, element) {
    let idx = 0;
    function addChar() {
        if (idx < text.length) {
            element.textContent += text.charAt(idx);
            idx++;
            setTimeout(addChar, 5);
        }
    }
    addChar();
}

function copyCode() {
    const code = document.getElementById("output").textContent;
    navigator.clipboard.writeText(code);
    alert("Code copied to clipboard!");
}

function downloadCode() {
    const code = document.getElementById("output").textContent;
    const blob = new Blob([code], { type: "text/html" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "source.html";
    link.click();
}

function togglePreview() {
    const iframe = document.getElementById("preview");
    iframe.style.display = iframe.style.display === "none" ? "block" : "none";
}