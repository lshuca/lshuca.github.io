+++
title = "Limiti e continuità"
disciplina = 'matematica'
anno = 5
classi = [5]
weight = 10
ripasso = ['/vademecum/matematica/funzioni', '/vademecum/matematica/disequazioni', '/vademecum/matematica/esponenziali-logaritmi', '/vademecum/matematica/goniometria', '/vademecum/matematica/iperbole']
+++

1. Cosa sono un intervallo, un intorno di un punto e un punto di accumulazione?
1. Cosa significa $\lim_{x \to x_0} f(x) = l$? Come si interpreta sul grafico?
    * Come cambia la definizione se il limite è infinito o se $x \to \pm\infty$?
    * Cosa sono il limite destro e il limite sinistro? Quando il limite esiste?
    * È necessario che la funzione sia definita in $x_0$ perché esista il limite per $x \to x_0$?
1. Come si verifica un limite usando la definizione, in casi semplici?
1. Cosa affermano i teoremi di unicità del limite, della permanenza del segno e del confronto?
1. Come si calcola il limite di somma, prodotto e quoziente di funzioni?
    * Come si opera con $\pm\infty$? Quanto valgono, ad esempio, $\dfrac{1}{0^+}$ e $\dfrac{k}{\infty}$?
1. Quali sono le forme indeterminate? Come si risolvono i casi più comuni?
    * $+\infty - \infty$ con polinomi
    * $\dfrac{0}{0}$ con funzioni razionali
    * $\dfrac{\infty}{\infty}$ con funzioni razionali: come si confrontano i gradi di numeratore e denominatore?
    * $+\infty - \infty$ con funzioni irrazionali
1. Quali sono i limiti notevoli? Come si usano?
1. Come si leggono i limiti dal grafico di una funzione? Come si disegna un grafico compatibile con limiti assegnati?
1. Quando una funzione è continua in un punto? E in un intervallo?
    * Quali funzioni elementari sono continue nel loro dominio?
    * Cosa affermano i teoremi di Weierstrass, dei valori intermedi e di esistenza degli zeri?
    * Come si usa il teorema di esistenza degli zeri per stabilire che un'equazione ha soluzioni?
1. Quali sono i tipi di discontinuità? Come si riconoscono?
    * Come si studia la continuità di una funzione definita a tratti?
1. Cosa sono gli asintoti verticali, orizzontali e obliqui? Come si trovano?
    * Può una funzione avere contemporaneamente un asintoto orizzontale e uno obliquo per $x \to +\infty$?
    * Il grafico di una funzione può intersecare un suo asintoto orizzontale?

{{< formulario >}}
**Definizioni**

| Relazione | Formula |
|---|---|
| Limite finito per $x \to x_0$ | $\forall \varepsilon > 0 \ \ \exists\, \delta > 0 : 0 < \lvert x - x_0 \rvert < \delta \implies \lvert f(x) - l \rvert < \varepsilon$ |
| Il limite esiste se limite sinistro e destro coincidono | $\lim_{x \to x_0^-} f(x) = \lim_{x \to x_0^+} f(x) = l$ |
| Continuità in $x_0$ | $\lim_{x \to x_0} f(x) = f(x_0)$ |

**Operazioni con l'infinito** ($l$ numero reale)

| Relazione | Formula |
|---|---|
| Somme | $l + (\pm\infty) = \pm\infty \qquad (+\infty) + (+\infty) = +\infty$ |
| Prodotti | $l \cdot (+\infty) = +\infty \ (l > 0) \qquad l \cdot (+\infty) = -\infty \ (l < 0) \qquad (+\infty) \cdot (-\infty) = -\infty$ |
| Quozienti | $\dfrac{l}{0^+} = +\infty \ (l > 0) \qquad \dfrac{l}{\infty} = 0 \qquad \dfrac{\infty}{l} = \infty$ |
| Forme indeterminate | $+\infty - \infty \qquad 0 \cdot \infty \qquad \dfrac{0}{0} \qquad \dfrac{\infty}{\infty} \qquad 1^\infty \qquad 0^0 \qquad \infty^0$ |

**Forme indeterminate più comuni**

| Relazione | Formula |
|---|---|
| Polinomio per $x \to \pm\infty$: conta il termine di grado massimo | $\lim_{x \to \pm\infty} (a_n x^n + \dots + a_0) = \lim_{x \to \pm\infty} a_n x^n$ |
| $\dfrac{\infty}{\infty}$ razionale per $x \to \pm\infty$ (grado $n$ al numeratore, $m$ al denominatore) | $n > m:\ \pm\infty \qquad n = m:\ \dfrac{a_n}{b_m} \qquad n < m:\ 0$ |
| $\dfrac{0}{0}$ razionale: si scompone e si semplifica il fattore $x - x_0$ | $\dfrac{(x - x_0)\,A(x)}{(x - x_0)\,B(x)} = \dfrac{A(x)}{B(x)}$ |
| $+\infty - \infty$ irrazionale: si razionalizza | $\sqrt{A} - \sqrt{B} = \dfrac{A - B}{\sqrt{A} + \sqrt{B}}$ |

**Limiti notevoli**

| Relazione | Formula |
|---|---|
| Goniometrici | $\lim_{x \to 0} \dfrac{\sin x}{x} = 1 \qquad \lim_{x \to 0} \dfrac{1 - \cos x}{x^2} = \dfrac{1}{2}$ |
| Esponenziali e logaritmici | $\lim_{x \to \pm\infty} \left(1 + \dfrac{1}{x}\right)^x = e \qquad \lim_{x \to 0} \dfrac{e^x - 1}{x} = 1 \qquad \lim_{x \to 0} \dfrac{\ln(1 + x)}{x} = 1$ |

**Teorema degli zeri e asintoti**

| Relazione | Formula |
|---|---|
| Esistenza degli zeri: $f$ continua in $[a, b]$ con $f(a) \cdot f(b) < 0$ | $\exists\, c \in (a, b) : f(c) = 0$ |
| Asintoto verticale (basta il limite destro o sinistro) | $x = x_0 \quad \text{se} \ \lim_{x \to x_0^\pm} f(x) = \pm\infty$ |
| Asintoto orizzontale | $y = l \quad \text{se} \ \lim_{x \to \pm\infty} f(x) = l$ |
| Asintoto obliquo ($m \ne 0$ e $q$ finiti) | $y = mx + q \qquad m = \lim_{x \to \pm\infty} \dfrac{f(x)}{x} \qquad q = \lim_{x \to \pm\infty} [f(x) - mx]$ |
{{< /formulario >}}
