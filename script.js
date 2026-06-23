/* =====================================
   DATEN
===================================== */

const concepts = {

    "Polarisierung": {
        explanation:
        "Gruppen werden gegeneinander gestellt.",
        example:
        "„Die da oben kümmern sich nicht um normale Bürger.“",
        tip:
        "Achte auf Formulierungen wie 'wir gegen sie', 'die Elite' oder 'die da oben'."
    },

    "Übertreibungen": {
        explanation:
        "Aussagen werden extremer dargestellt als sie tatsächlich sind.",
        example:
        "„Alle Bürger werden betroffen sein.“",
        tip:
        "Suche nach Begriffen wie immer, niemals, alle oder jeder."
    },

    "Direkte Ansprache": {
        explanation:
        "Leser werden direkt angesprochen.",
        example:
        "„Du musst jetzt handeln!“",
        tip:
        "Achte auf Wörter wie du, dich, dein oder euch."
    },

    "Auffällige Formatierung": {
        explanation:
        "Visuelle Hervorhebungen sollen Aufmerksamkeit erzeugen.",
        example:
        "„UNGlaublich!!!“",
        tip:
        "Suche nach Großbuchstaben oder vielen Ausrufezeichen."
    },

    "Quellenangaben": {
        explanation:
        "Der Text verweist auf Studien oder Experten.",
        example:
        "„Laut einer Studie der Universität...“",
        tip:
        "Achte auf laut Studie, Forschende, Experten oder Untersuchungen."
    },

    "Meinung und Fakten vermischt": {
        explanation:
        "Wertungen werden als Fakten dargestellt.",
        example:
        "„Die völlig falsche Entscheidung.“",
        tip:
        "Suche nach wertenden Formulierungen."
    },

    "Einseitige Darstellung": {
        explanation:
        "Nur eine Perspektive wird gezeigt.",
        example:
        "Nur eine Seite eines Konflikts kommt zu Wort.",
        tip:
        "Überlege, welche Perspektiven fehlen könnten."
    },

    "Logische Schwächen": {
        explanation:
        "Schlussfolgerungen sind nicht nachvollziehbar.",
        example:
        "„Es regnet, deshalb funktioniert die Politik nicht.“",
        tip:
        "Prüfe, ob Ursache und Wirkung logisch zusammenpassen."
    }

};

/* =====================================
   MARKIERUNGSSEITE
===================================== */

let selectedConcept = "";

let highlights =
JSON.parse(
localStorage.getItem("highlights")
) || [];

function loadArticle(){

    const article =
    localStorage.getItem(
        "articleText"
    ) || "Kein Text vorhanden.";

    const articleElement =
    document.getElementById(
        "articleText"
    );

    if(articleElement){

        articleElement.innerText =
        article;
    }
}

function selectConcept(name){

    selectedConcept = name;

    const title =
    document.getElementById(
        "conceptTitle"
    );

    const explanation =
    document.getElementById(
        "conceptExplanation"
    );

    const example =
    document.getElementById(
        "conceptExample"
    );

    const tip =
    document.getElementById(
        "conceptTip"
    );

    if(title){
        title.innerText = name;
    }

    if(explanation){
        explanation.innerText =
        concepts[name].explanation;
    }

    if(example){
        example.innerText =
        concepts[name].example;
    }

    if(tip){
        tip.innerText =
        concepts[name].tip;
    }
}

function saveSelectedText(){

    const selectedText =
    window.getSelection()
    .toString()
    .trim();

    if(!selectedConcept){

        alert(
            "Bitte zuerst ein Merkmal auswählen."
        );

        return;
    }

    if(!selectedText){

        alert(
            "Bitte zuerst Text markieren."
        );

        return;
    }

    highlights.push({

        concept:
        selectedConcept,

        text:
        selectedText

    });

    localStorage.setItem(
        "highlights",
        JSON.stringify(highlights)
    );

    updateHighlights();

    const message =
    document.getElementById(
        "saveMessage"
    );

    if(message){

        message.innerHTML =

        "<strong>✓ Markierung gespeichert</strong><br>" +

        selectedConcept +

        ": \"" +

        selectedText +

        "\"";
    }
}

function updateHighlights(){

    const count =
    document.getElementById(
        "highlightCount"
    );

    if(count){

        count.innerText =
        highlights.length;
    }

    const list =
    document.getElementById(
        "highlightList"
    );

    if(list){

        let html = "";

        highlights.forEach(item => {

            html +=

            "<div class='card'>" +

            "<strong>" +

            item.concept +

            "</strong><br>" +

            item.text +

            "</div>";

        });

        if(html === ""){

            html =
            "Noch keine Markierungen.";
        }

        list.innerHTML =
        html;
    }

    updateProgress();
}

function updateProgress(){

    const progress =
    document.getElementById(
        "progressOverview"
    );

    if(!progress){
        return;
    }

    const foundConcepts =
    [...new Set(
        highlights.map(
            h => h.concept
        )
    )];

    let html = "";

    Object.keys(concepts)
    .forEach(concept => {

        if(
            foundConcepts.includes(
                concept
            )
        ){

            html +=
            "✅ " +
            concept +
            "<br>";

        }else{

            html +=
            "⬜ " +
            concept +
            "<br>";
        }

    });

    progress.innerHTML =
    html;
}

/* =====================================
   VERGLEICHSSEITE
===================================== */

function loadComparison(){

    const studentContainer =
    document.getElementById(
        "studentHighlights"
    );

    const aiContainer =
    document.getElementById(
        "aiHighlights"
    );

    if(
        !studentContainer ||
        !aiContainer
    ){
        return;
    }

    const studentHighlights =
    JSON.parse(
        localStorage.getItem(
            "highlights"
        )
    ) || [];

    const aiHighlights = [

        {
            concept:"Polarisierung",
            text:"die da oben"
        },

        {
            concept:"Übertreibungen",
            text:"alle Bürger"
        },

        {
            concept:"Direkte Ansprache",
            text:"du musst handeln"
        }

    ];

    localStorage.setItem(
        "aiHighlights",
        JSON.stringify(aiHighlights)
    );

    studentContainer.innerHTML =
    studentHighlights.map(item =>

        `<div class="card">
            <strong>${item.concept}</strong><br>
            ${item.text}
        </div>`

    ).join("");

    aiContainer.innerHTML =
    aiHighlights.map(item =>

        `<div class="card">
            <strong>${item.concept}</strong><br>
            ${item.text}
        </div>`

    ).join("");

    compareResults(
        studentHighlights,
        aiHighlights
    );
}

function compareResults(
    student,
    ai
){

    const matching =
    document.getElementById(
        "matchingHighlights"
    );

    const missing =
    document.getElementById(
        "missingHighlights"
    );

    const percentage =
    document.getElementById(
        "matchPercentage"
    );

    if(
        !matching ||
        !missing ||
        !percentage
    ){
        return;
    }

    const studentConcepts =
    student.map(
        x => x.concept
    );

    const aiConcepts =
    ai.map(
        x => x.concept
    );

    const matches =
    aiConcepts.filter(
        x =>
        studentConcepts.includes(x)
    );

    const missed =
    aiConcepts.filter(
        x =>
        !studentConcepts.includes(x)
    );

    matching.innerHTML =

    matches.length

    ?

    "<ul>" +

    matches.map(
        x => "<li>" + x + "</li>"
    ).join("")

    +

    "</ul>"

    :

    "Keine Übereinstimmungen.";

    missing.innerHTML =

    missed.length

    ?

    "<ul>" +

    missed.map(
        x => "<li>" + x + "</li>"
    ).join("")

    +

    "</ul>"

    :

    "Keine übersehenen Merkmale.";

    const score =
    Math.round(
        (
            matches.length /
            aiConcepts.length
        ) * 100
    );

    percentage.innerText =
    score + "%";

    localStorage.setItem(
        "matchScore",
        score
    );
}

/* =====================================
   ERGEBNISSEITE
===================================== */

function calculateRisk(){

    const highlights =
    JSON.parse(
        localStorage.getItem(
            "highlights"
        )
    ) || [];

    return Math.min(
        highlights.length * 12,
        100
    );
}

function restartAnalysis(){

    localStorage.clear();

    window.location.href =
    "index.html";
}

/* =====================================
   REFLEXION
===================================== */

function saveReflection(){

    const selected =
    document.querySelector(
        'input[name="reflection"]:checked'
    );

    if(!selected){

        alert(
            "Bitte eine Antwort auswählen."
        );

        return;
    }

    localStorage.setItem(
        "reflection",
        selected.value
    );

    const result =
    document.getElementById(
        "reflectionResult"
    );

    if(result){

        result.innerHTML =

        "<strong>✓ Gespeichert:</strong><br>" +

        selected.value;
    }
}

/* =====================================
   INITIALISIERUNG
===================================== */

document.addEventListener(
"DOMContentLoaded",
function(){

    loadArticle();

    updateHighlights();

    loadComparison();

});