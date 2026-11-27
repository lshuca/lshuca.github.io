+++
title = "Limiti e continuità"
disciplina = 'matematica'
anno = 5
classi = [5]
weight = 10
ripasso = ['/vademecum/matematica/funzioni', '/vademecum/matematica/disequazioni', '/vademecum/matematica/esponenziali-logaritmi', '/vademecum/matematica/goniometria']
+++

1. Cosa sono un intervallo, un intorno di un punto e un punto di accumulazione?
    > Un intervallo è l'insieme dei numeri reali compresi tra due estremi, ad esempio $(a, b)$ o $[a, b]$. Un intorno di $x_0$ è un intervallo aperto che contiene $x_0$, come $(x_0 - \delta,\ x_0 + \delta)$. $x_0$ è punto di accumulazione di un insieme se in ogni suo intorno cadono infiniti punti dell'insieme.
1. Cosa significa $\lim_{x \to x_0} f(x) = l$? Come si interpreta sul grafico?
    > Significa che $f(x)$ si avvicina quanto si vuole a $l$ pur di prendere $x$ abbastanza vicino a $x_0$ (con $x \ne x_0$): $\forall \varepsilon > 0 \ \exists\, \delta > 0 : 0 < \lvert x - x_0 \rvert < \delta \implies \lvert f(x) - l \rvert < \varepsilon$. Sul grafico: vicino a $x_0$ la curva resta nella striscia orizzontale tra $l - \varepsilon$ e $l + \varepsilon$.
    * Come cambia la definizione se il limite è infinito o se $x \to \pm\infty$?
        > Se il limite è $+\infty$, $f(x)$ supera qualsiasi numero $M$ per $x$ abbastanza vicino a $x_0$. Se $x \to +\infty$, l'intorno di $x_0$ è sostituito dalla condizione $x > N$ con $N$ abbastanza grande (e $x < -N$ per $x \to -\infty$).
    * Cosa sono il limite destro e il limite sinistro? Quando il limite esiste?
        > Il limite sinistro si calcola per $x \to x_0^-$ (solo $x < x_0$), quello destro per $x \to x_0^+$ (solo $x > x_0$). Il limite esiste se esistono entrambi e sono uguali.
    * È necessario che la funzione sia definita in $x_0$ perché esista il limite per $x \to x_0$?
        > No: basta che $x_0$ sia un punto di accumulazione del dominio, perché il limite descrive cosa succede vicino a $x_0$, non in $x_0$. Ad esempio $\dfrac{\sin x}{x}$ non è definita in $0$ ma il suo limite per $x \to 0$ è $1$.
1. Come si verifica un limite usando la definizione, in casi semplici?
    > Si scrive la disequazione $\lvert f(x) - l \rvert < \varepsilon$, la si risolve rispetto a $x$ e si controlla che l'insieme delle soluzioni contenga un intorno di $x_0$ (escluso al più $x_0$): se è così, il limite è verificato.
1. Cosa affermano i teoremi di unicità del limite, della permanenza del segno e del confronto?
    > Unicità: se il limite esiste, è unico. Permanenza del segno: se il limite è $l \ne 0$, in un intorno di $x_0$ la funzione ha lo stesso segno di $l$. Confronto: se $g(x) \le f(x) \le h(x)$ e $g$ e $h$ tendono allo stesso limite $l$, anche $f$ tende a $l$.
1. Come si calcola il limite di somma, prodotto e quoziente di funzioni?
    > Il limite di una somma, di un prodotto o di un quoziente è la somma, il prodotto o il quoziente dei limiti, purché non si ottenga una forma indeterminata.
    * Come si opera con $\pm\infty$? Quanto valgono, ad esempio, $\dfrac{1}{0^+}$ e $\dfrac{k}{\infty}$?
        > Con l'aritmetica dell'infinito: $l + \infty = \infty$, $l \cdot \infty = \pm\infty$ se $l \ne 0$ (regola dei segni), $\dfrac{l}{\infty} = 0$. Ad esempio $\dfrac{1}{0^+} = +\infty$ e $\dfrac{k}{\infty} = 0$.
1. Quali sono le forme indeterminate? Come si risolvono i casi più comuni?
    > Sono $+\infty - \infty$, $0 \cdot \infty$, $\dfrac{0}{0}$, $\dfrac{\infty}{\infty}$, $1^\infty$, $0^0$, $\infty^0$: il risultato non dipende solo dai limiti delle singole parti. Si risolvono trasformando l'espressione (raccogliendo, scomponendo, razionalizzando) o con i limiti notevoli.
    * $+\infty - \infty$ con polinomi
        > Si raccoglie la potenza di grado massimo: il limite è quello del termine di grado massimo, $\lim_{x \to \pm\infty} a_n x^n$.
    * $\dfrac{0}{0}$ con funzioni razionali
        > Si scompongono numeratore e denominatore, si semplifica il fattore comune $x - x_0$ e si ricalcola il limite.
    * $\dfrac{\infty}{\infty}$ con funzioni razionali: come si confrontano i gradi di numeratore e denominatore?
        > Si confrontano il grado $n$ del numeratore e il grado $m$ del denominatore: se $n > m$ il limite è $\pm\infty$, se $n = m$ è il rapporto dei coefficienti di grado massimo $\dfrac{a_n}{b_m}$, se $n < m$ è $0$.
    * $+\infty - \infty$ con funzioni irrazionali
        > Si razionalizza, moltiplicando e dividendo per la somma delle radici: $\sqrt{A} - \sqrt{B} = \dfrac{A - B}{\sqrt{A} + \sqrt{B}}$; poi si raccoglie la potenza di grado massimo.
1. Quali sono i limiti notevoli? Come si usano?
    > I principali sono $\lim_{x \to 0} \dfrac{\sin x}{x} = 1$, $\lim_{x \to 0} \dfrac{1 - \cos x}{x^2} = \dfrac{1}{2}$, $\lim_{x \to \pm\infty} \left(1 + \dfrac{1}{x}\right)^x = e$, $\lim_{x \to 0} \dfrac{e^x - 1}{x} = 1$, $\lim_{x \to 0} \dfrac{\ln(1 + x)}{x} = 1$. Si usano trasformando il limite dato fino a far comparire una di queste forme.
1. Come si leggono i limiti dal grafico di una funzione? Come si disegna un grafico compatibile con limiti assegnati?
    > Si guarda a quale valore si avvicina l'ordinata della curva quando $x$ si avvicina a $x_0$ da sinistra e da destra, o quando $x \to \pm\infty$. Per disegnare un grafico compatibile con limiti assegnati si tracciano prima gli asintoti e i punti richiesti, poi si fa avvicinare la curva ai valori indicati.
1. Quando una funzione è continua in un punto? E in un intervallo?
    > È continua in $x_0$ se $x_0 \in D$ e $\lim_{x \to x_0} f(x) = f(x_0)$. È continua in un intervallo se è continua in ogni suo punto.
    * Quali funzioni elementari sono continue nel loro dominio?
        > Polinomi, funzioni razionali, radici, esponenziali, logaritmi, seno, coseno e tangente sono continue in tutto il loro dominio; lo sono anche somme, prodotti, quozienti e composte di funzioni continue.
    * Cosa affermano i teoremi di Weierstrass, dei valori intermedi e di esistenza degli zeri?
        > Per $f$ continua in un intervallo chiuso e limitato $[a, b]$: Weierstrass, $f$ ha massimo e minimo assoluti; valori intermedi, $f$ assume tutti i valori compresi tra il minimo e il massimo; esistenza degli zeri, se $f(a) \cdot f(b) < 0$ esiste $c \in (a, b)$ con $f(c) = 0$.
    * Come si usa il teorema di esistenza degli zeri per stabilire che un'equazione ha soluzioni?
        > Si scrive l'equazione nella forma $f(x) = 0$ e si cerca un intervallo $[a, b]$ in cui $f$ è continua e $f(a)$, $f(b)$ hanno segni opposti: allora l'equazione ha almeno una soluzione in $(a, b)$.
1. Quali sono i tipi di discontinuità? Come si riconoscono?
    > Prima specie (salto): limiti sinistro e destro finiti ma diversi. Seconda specie: almeno uno dei due limiti è infinito o non esiste. Terza specie (eliminabile): il limite esiste finito ma è diverso da $f(x_0)$, oppure $f$ non è definita in $x_0$.
    * Come si studia la continuità di una funzione definita a tratti?
        > Ogni tratto di solito è continuo nel suo intervallo; nei punti di raccordo si calcolano limite sinistro, limite destro e valore della funzione: se coincidono la funzione è continua, altrimenti si classifica la discontinuità.
1. Cosa sono gli asintoti verticali, orizzontali e obliqui? Come si trovano?
    > Verticale $x = x_0$ se $\lim_{x \to x_0^\pm} f(x) = \pm\infty$ (si cerca nei punti esclusi dal dominio o agli estremi); orizzontale $y = l$ se $\lim_{x \to \pm\infty} f(x) = l$; obliquo $y = mx + q$ con $m = \lim \dfrac{f(x)}{x}$ e $q = \lim [f(x) - mx]$ per $x \to \pm\infty$, entrambi finiti e $m \ne 0$.
    * Può una funzione avere contemporaneamente un asintoto orizzontale e uno obliquo per $x \to +\infty$?
        > No: se $\lim_{x \to +\infty} f(x) = l$ è finito, allora $m = \lim_{x \to +\infty} \dfrac{f(x)}{x} = 0$ e non c'è asintoto obliquo. Si può però avere un asintoto orizzontale da una parte e uno obliquo dall'altra ($x \to -\infty$).
    * Il grafico di una funzione può intersecare un suo asintoto orizzontale?
        > Sì: l'asintoto descrive il comportamento per $x \to \pm\infty$, e il grafico può attraversarlo anche infinite volte, come $y = \dfrac{\sin x}{x}$ con l'asintoto $y = 0$.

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
