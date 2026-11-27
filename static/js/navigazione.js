// Indice "In questa pagina" per gli articoli con almeno tre titoli di sezione.
(function () {
    "use strict";
    var articolo = document.querySelector("#main.post > article.content");
    if (!articolo || articolo.querySelector(".salta-sezioni")) return;
    var titoli = Array.prototype.filter.call(articolo.querySelectorAll("h2"), function (h) {
        return !h.closest(".strumento, .vecsim, .collegati");
    });
    if (titoli.length < 3) return;

    var usati = {};
    function slug(testo) {
        var s = testo.normalize("NFD").replace(/[̀-ͯ]/g, "")
            .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "sezione";
        var base = s, k = 2;
        while (usati[s] || (document.getElementById(s) && !titoli.some(function (h) { return h.id === s; }))) s = base + "-" + k++;
        usati[s] = true;
        return s;
    }

    var nav = document.createElement("nav");
    nav.className = "indice-pagina";
    nav.setAttribute("aria-label", "In questa pagina");
    var dettagli = document.createElement("details");
    dettagli.open = window.matchMedia("(min-width: 600px)").matches;
    var sommario = document.createElement("summary");
    sommario.textContent = "In questa pagina";
    var lista = document.createElement("ol");
    titoli.forEach(function (h) {
        // il testo visibile, senza la sorgente LaTeX che KaTeX tiene nascosta
        var testo = h.cloneNode(true);
        testo.querySelectorAll(".katex-mathml, annotation").forEach(function (n) { n.remove(); });
        if (!h.id) h.id = slug(testo.textContent);
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.className = "link";
        a.href = "#" + h.id;
        a.innerHTML = testo.innerHTML;
        li.appendChild(a);
        lista.appendChild(li);
    });
    dettagli.appendChild(sommario);
    dettagli.appendChild(lista);
    nav.appendChild(dettagli);
    articolo.parentNode.insertBefore(nav, articolo);
})();
