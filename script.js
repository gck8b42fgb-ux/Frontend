// @ts-nocheck

let currentConcept = null;

// ===========================
// AKKORDEON INDEX.HTML
// ===========================

function toggleConcept(id) {

    const allBoxes =
        document.querySelectorAll(
            ".concept-info"
        );

    allBoxes.forEach(function(box) {

        if (box.id !== id) {
            box.style.display = "none";
        }

    });

    const currentBox =
        document.getElementById(id);

    if (!currentBox) return;

    if (
        currentBox.style.display === "block"
    ) {
        currentBox.style.display = "none";
    } else {
        currentBox.style.display = "block";
    }

}

// ===========================
// TEXT SPEICHERN
// ===========================

function saveAnalysisText() {

    const input =
        document.getElementById(
            "inputText"
        );

    if (!input) return;

    const text =
        input.value.trim();

    if (text.length === 0) {

        alert(
            "Bitte zuerst einen Text eingeben."
        );

        return;
    }

    localStorage.setItem(
        "analysisText",
        text
    );

    localStorage.removeItem(
        "highlights"
    );

    window.location.href =
        "markieren.html";

}

// ===========================
// MARKIEREN.HTML
// ===========================

function selectConcept(concept) {

    currentConcept = concept;

    const title =
        document.getElementById(
            "currentConcept"
        );

    if (title) {
        title.textContent =
            concept;
    }

}

function loadText() {

    const article =
        document.getElementById(
            "articleText"
        );

    if (!article) return;

    const text =
        localStorage.getItem(
            "analysisText"
        );

    if (!text) {

        article.innerHTML =
            "<p>Kein Text vorhanden.</p>";

        return;

    }

    article.textContent =
        text;

}

function getHighlights() {

    const saved =
        localStorage.getItem(
            "highlights"
        );

    if (!saved) {
        return [];
    }

    return JSON.parse(saved);

}

function saveSelectedText() {

    if (!currentConcept) {

        alert(
            "Bitte zuerst ein Merkmal auswaehlen."
        );

        return;

    }

    const selectedText =
        window.getSelection()
        .toString()
        .trim();

    if (selectedText === "") {

        alert(
            "Bitte zuerst Text markieren."
        );

        return;

    }

    const highlights =
        getHighlights();

    highlights.push({
        concept: currentConcept,
        text: selectedText
    });

    localStorage.setItem(
        "highlights",
        JSON.stringify(
            highlights
        )
    );

    renderHighlights();

}

function renderHighlights() {

    const container =
        document.getElementById(
            "highlightList"
        );

    if (!container) return;

    const highlights =
        getHighlights();

    const counter =
        document.getElementById(
            "highlightCount"
        );

    if (counter) {
        counter.textContent =
            highlights.length;
    }

    if (highlights.length === 0) {

        container.innerHTML =
            "<p>Noch keine Markierungen vorhanden.</p>";

        return;

    }

    let html = "";

    highlights.forEach(function(
        item,
        index
    ) {

        html +=
            "<div class='learning-card'>" +
            "<strong>" +
            item.concept +
            "</strong>" +
            "<p>" +
            item.text +
            "</p>" +
            "<button class='btn' onclick='removeHighlight(" +
            index +
            ")'>Entfernen</button>" +
            "</div>";

    });

    container.innerHTML =
        html;

}

function removeHighlight(index) {

    const highlights =
        getHighlights();

    highlights.splice(
        index,
        1
    );

    localStorage.setItem(
        "highlights",
        JSON.stringify(
            highlights
        )
    );

    renderHighlights();

}

// ===========================
// NAVIGATION
// ===========================

function goToComparison() {

    window.location.href =
        "vergleich.html";

}

function restartAnalysis() {

    localStorage.clear();

    window.location.href =
        "index.html";

}

// ===========================
// REFLEXION SPEICHERN
// ===========================

function saveReflection() {

    const selected =
        document.querySelector(
            'input[name="reflection"]:checked'
        );

    if (!selected) {

        alert(
            "Bitte zuerst eine Option auswaehlen."
        );

        return;

    }

    localStorage.setItem(
        "reflection",
        selected.value
    );

    const hinweise = {
        "Ich habe neue Dinge gelernt.":
            "Super! Du hast heute neue Analysefaehigkeiten entwickelt. Wende sie beim naechsten Text wieder an!",
        "Manche Merkmale waren schwierig.":
            "Kein Problem! Schau dir die Konzepte auf der Startseite nochmal in Ruhe an.",
        "Die Analyse war einfach.":
            "Stark! Du hast ein gutes Gespu\u00fcr f\u00fcr manipulative Texte. Probiere einen schwierigeren Text!",
        "Ich bin mir oft unsicher gewesen.":
            "\u00dcbe weiter! Mit jedem Text wirst du sicherer. Die Konzepte auf der Startseite helfen dir dabei."
    };

    const hinweisText =
        hinweise[selected.value];

    const hinweisBox =
        document.getElementById(
            "reflexionHinweis"
        );

    if (hinweisBox && hinweisText) {

        hinweisBox.innerHTML =
            "<div class='tip-box'>" +
            "<h3>\uD83D\uDCA1 Dein persoenliches Feedback</h3>" +
            "<p>" + hinweisText + "</p>" +
            "</div>";

        hinweisBox.style.display = "block";

        hinweisBox.scrollIntoView({
            behavior: "smooth"
        });

    }

}

// ===========================
// VERGLEICH.HTML
// ===========================

function renderStudentHighlights() {

    const container =
        document.getElementById(
            "studentHighlights"
        );

    if (!container) return;

    const highlights = getHighlights();

    if (highlights.length === 0) {

        container.innerHTML =
            "<p>Keine Markierungen vorhanden.</p>";

        return;

    }

    let html = "";

    highlights.forEach(function(item) {

        html +=
            "<div class='learning-card'>" +
            "<strong>" + item.concept + "</strong>" +
            "<p>" + item.text + "</p>" +
            "</div>";

    });

    container.innerHTML = html;

}

// ===========================
// START
// ===========================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        loadText();
        renderHighlights();
        renderStudentHighlights();

    }
);
