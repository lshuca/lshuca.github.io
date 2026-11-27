// vademecum: risposte rapide nascoste, si aprono cliccando sulla domanda.
// Nel markdown ogni risposta è una citazione (> ...) subito sotto la sua domanda.
(function () {
    "use strict";
    var art = document.querySelector(".content.vademecum");
    if (!art) return;
    var risposte = [];

    art.querySelectorAll("li > blockquote").forEach(function (bq) {
        var li = bq.parentNode;
        // il testo della domanda: tutto ciò che precede la risposta
        var domanda = document.createElement("span");
        domanda.className = "domanda";
        domanda.setAttribute("role", "button");
        domanda.setAttribute("tabindex", "0");
        domanda.setAttribute("aria-expanded", "false");
        while (li.firstChild && li.firstChild !== bq) domanda.appendChild(li.firstChild);
        li.insertBefore(domanda, bq);
        bq.classList.add("risposta", "chiusa");
        li.classList.add("con-risposta");

        function apri(si) {
            bq.classList.toggle("chiusa", !si);
            domanda.setAttribute("aria-expanded", si ? "true" : "false");
        }
        domanda.addEventListener("click", function (e) {
            if (e.target.closest("a")) return;
            apri(bq.classList.contains("chiusa"));
        });
        domanda.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); apri(bq.classList.contains("chiusa")); }
        });
        risposte.push(apri);
    });

    if (!risposte.length) return;
    var barra = document.createElement("p");
    barra.className = "vademecum-comandi";
    var tutte = document.createElement("button");
    tutte.type = "button";
    var aperte = false;
    function etichetta() { tutte.textContent = aperte ? "Nascondi tutte le risposte" : "Mostra tutte le risposte"; }
    tutte.addEventListener("click", function () {
        aperte = !aperte;
        risposte.forEach(function (apri) { apri(aperte); });
        etichetta();
    });
    etichetta();
    barra.appendChild(document.createTextNode("Clicca su una domanda per vedere la risposta. "));
    barra.appendChild(tutte);
    art.insertBefore(barra, art.firstChild);
})();
