+++
title = "Frazioni algebriche e scomposizioni"
disciplina = 'matematica'
anno = 3
classi = [3]
weight = 10
ripasso = ['/vademecum/matematica/prodotti-notevoli']
+++

1. Come si esegue la divisione tra due polinomi? Cosa sono quoziente e resto?
    > Si ordinano i polinomi secondo le potenze decrescenti della variabile (completando con zeri i termini mancanti) e si procede come nella divisione in colonna, dividendo ogni volta il termine di grado massimo. Si ottengono il quoziente $Q$ e il resto $R$, con $A(x) = B(x) \cdot Q(x) + R(x)$ e $\deg R < \deg B$.
1. Cosa dice il teorema del resto? E il teorema di Ruffini?
    > Teorema del resto: il resto della divisione $P(x) : (x - \alpha)$ è $R = P(\alpha)$. Teorema di Ruffini: $P(x)$ è divisibile per $(x - \alpha)$ se e solo se $P(\alpha) = 0$.
    * Come si usa la regola di Ruffini per scomporre un polinomio?
        > Si cerca uno zero $\alpha$ del polinomio ($P(\alpha) = 0$), si divide $P(x)$ per $(x - \alpha)$ con lo schema di Ruffini (il resto deve venire $0$) e si scrive $P(x) = (x - \alpha)\,Q(x)$. Poi si prova a scomporre ancora $Q(x)$.
    * Come si scelgono gli zeri da provare?
        > Gli zeri razionali vanno cercati tra le frazioni $\pm\dfrac{p}{q}$, con $p$ divisore del termine noto e $q$ divisore del coefficiente direttivo. Si comincia dai valori più semplici, come $\pm 1$ e $\pm 2$.
1. Quali metodi di scomposizione conoscete (raccoglimento totale e parziale, prodotti notevoli, trinomio di secondo grado, Ruffini)? In che ordine conviene provarli?
    > Conviene provarli in quest'ordine: raccoglimento totale, raccoglimento parziale, prodotti notevoli, trinomio di secondo grado, Ruffini. Dopo ogni passaggio si controlla se i fattori ottenuti si possono scomporre ancora.
    * Quando un polinomio si dice irriducibile?
        > Quando non si può scrivere come prodotto di polinomi di grado minore, ad esempio $x^2 + 1$ o un trinomio di secondo grado con $\Delta < 0$.
1. Come si calcolano MCD e mcm tra polinomi?
    > Si scompongono in fattori tutti i polinomi: il MCD è il prodotto dei fattori comuni presi con l'esponente minimo, il mcm è il prodotto dei fattori comuni e non comuni presi con l'esponente massimo.
1. Cos'è una frazione algebrica? Cosa sono le sue condizioni di esistenza?
    > È un quoziente di polinomi $\dfrac{A(x)}{B(x)}$. Le condizioni di esistenza escludono i valori della variabile che annullano il denominatore: $B(x) \ne 0$.
1. Come si semplifica una frazione algebrica?
    > Si scrivono le condizioni di esistenza, si scompongono numeratore e denominatore e si dividono entrambi per i fattori comuni. Si semplificano solo i fattori, mai i singoli addendi.
1. Come si eseguono somma, prodotto, divisione e potenza di frazioni algebriche?
    > Somma: si scompongono i denominatori, si prende il mcm come denominatore comune e si sommano i numeratori. Prodotto: numeratore per numeratore e denominatore per denominatore (semplificando prima); divisione: si moltiplica la prima per il reciproco della seconda; potenza: si elevano numeratore e denominatore.
1. Come si risolve un'equazione fratta di primo grado? Perché bisogna controllare le soluzioni alla fine?
    > Si scrivono le condizioni di esistenza (ogni denominatore $\ne 0$), si porta tutto al mcm, si eliminano i denominatori e si risolve l'equazione intera ottenuta. Eliminando i denominatori possono comparire soluzioni estranee: vanno scartate quelle che non rispettano le condizioni di esistenza.

{{< formulario >}}
**Divisione tra polinomi**

| Relazione | Formula |
|---|---|
| Divisione con quoziente $Q$ e resto $R$ | $A(x) = B(x) \cdot Q(x) + R(x) \qquad \deg R < \deg B$ |
| Teorema del resto: resto della divisione $P(x) : (x - \alpha)$ | $R = P(\alpha)$ |
| Teorema di Ruffini | $P(\alpha) = 0 \iff P(x) = (x - \alpha)\,Q(x)$ |
| Zeri razionali da provare ($p$ divisore del termine noto, $q$ divisore del coefficiente direttivo) | $\alpha = \pm\dfrac{p}{q}$ |

**Scomposizione** (si provano i metodi in quest'ordine)

| Relazione | Formula |
|---|---|
| Raccoglimento totale | $ab + ac = a\,(b + c)$ |
| Raccoglimento parziale | $ax + ay + bx + by = (a + b)(x + y)$ |
| Prodotti notevoli | $a^2 - b^2 = (a + b)(a - b) \qquad a^2 \pm 2ab + b^2 = (a \pm b)^2$ |
| Trinomio di secondo grado con radici $x_1$, $x_2$ | $ax^2 + bx + c = a\,(x - x_1)(x - x_2)$ |
| Ruffini: se $P(k) = 0$ allora | $P(x) = (x - k)\,Q(x)$ |

**Frazioni algebriche**

| Relazione | Formula |
|---|---|
| Condizioni di esistenza | $\dfrac{A(x)}{B(x)} \qquad \text{C.E.: } B(x) \ne 0$ |
| Semplificazione di un fattore comune $C \ne 0$ | $\dfrac{A \cdot C}{B \cdot C} = \dfrac{A}{B}$ |
| MCD (fattori comuni, esponente minimo) e mcm (fattori comuni e non comuni, esponente massimo), dopo aver scomposto | $\text{MCD}\big(x^2(x-1),\ x(x-1)^2\big) = x(x-1) \qquad \text{mcm} = x^2(x-1)^2$ |

**Operazioni ed equazioni fratte**

| Relazione | Formula |
|---|---|
| Somma (si usa come denominatore il mcm) | $\dfrac{A}{B} + \dfrac{C}{D} = \dfrac{AD + BC}{BD}$ |
| Prodotto | $\dfrac{A}{B} \cdot \dfrac{C}{D} = \dfrac{AC}{BD}$ |
| Divisione ($C \ne 0$) | $\dfrac{A}{B} : \dfrac{C}{D} = \dfrac{A}{B} \cdot \dfrac{D}{C}$ |
| Potenza | $\left(\dfrac{A}{B}\right)^n = \dfrac{A^n}{B^n}$ |
| Equazione fratta: si scartano le soluzioni che annullano un denominatore | $\dfrac{A(x)}{B(x)} = 0 \iff A(x) = 0 \ \land \ B(x) \ne 0$ |
{{< /formulario >}}
