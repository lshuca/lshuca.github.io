+++
title = "Studio di funzione"
disciplina = 'matematica'
anno = 5
classi = [5]
weight = 30
ripasso = ['/vademecum/matematica/funzioni', '/vademecum/matematica/limiti', '/vademecum/matematica/derivate', '/vademecum/matematica/disequazioni', '/strumenti/derivata']
+++

1. Quali sono, in ordine, i passi per studiare una funzione?
    * Dominio, simmetrie, intersezioni con gli assi, segno
    * Limiti agli estremi del dominio e asintoti
    * Derivata prima: crescenza, decrescenza, massimi e minimi
    * Derivata seconda: concavità e flessi
1. Perché conviene riportare sul grafico le informazioni man mano che si ottengono?
1. Come si usa il segno della derivata prima per trovare gli intervalli di crescenza e decrescenza?
1. Cosa sono massimi e minimi relativi e assoluti? Come si trovano?
    * Perché la condizione $f'(x_0) = 0$ è necessaria ma non sufficiente?
    * Cosa succede in un punto in cui la derivata si annulla ma non cambia segno?
    * Come si trovano massimo e minimo assoluti di una funzione continua in un intervallo chiuso?
1. Cosa sono concavità e flessi? Come si studiano con la derivata seconda?
    * Cos'è un flesso a tangente orizzontale? E a tangente obliqua?
1. Come si mettono insieme tutte le informazioni per disegnare il grafico?
    * Come si controlla che le informazioni ottenute siano coerenti tra loro?
1. Come si studia una funzione razionale fratta? Quali particolarità ha rispetto a una funzione polinomiale?
1. Come si studiano semplici funzioni esponenziali, logaritmiche o irrazionali?
1. Dato un grafico, come si ricavano le informazioni su dominio, segno, limiti, derivata?
    * Come si disegna il grafico della derivata a partire dal grafico della funzione?
1. Come si determinano i parametri di una funzione in modo che il grafico soddisfi condizioni assegnate (passaggio per un punto, massimo in un punto, asintoto dato)?
1. Come si risolve un problema di massimo e minimo (ottimizzazione)?
    * Come si sceglie la variabile e si scrive la funzione da ottimizzare? Come si individua il suo dominio?

{{< formulario >}}
**Prime informazioni e asintoti**

| Relazione | Formula |
|---|---|
| Simmetrie: funzione pari; dispari | $f(-x) = f(x) \qquad f(-x) = -f(x)$ |
| Intersezioni con gli assi | $(0,\ f(0)) \qquad f(x) = 0$ |
| Asintoto verticale | $x = x_0 \quad \text{se} \ \lim_{x \to x_0^\pm} f(x) = \pm\infty$ |
| Asintoto orizzontale | $y = l \quad \text{se} \ \lim_{x \to \pm\infty} f(x) = l$ |
| Asintoto obliquo $y = mx + q$ ($m \ne 0$ e $q$ finiti) | $m = \lim_{x \to \pm\infty} \dfrac{f(x)}{x} \qquad q = \lim_{x \to \pm\infty} [f(x) - mx]$ |
| Funzione razionale fratta $\dfrac{N(x)}{D(x)}$: asintoto orizzontale; obliquo | $\deg N \le \deg D \qquad \deg N = \deg D + 1$ |

**Derivata prima: monotonia ed estremi**

| Relazione | Formula |
|---|---|
| Crescente; decrescente in un intervallo | $f'(x) > 0 \qquad f'(x) < 0$ |
| Condizione necessaria (non sufficiente) per un estremo relativo in un punto interno, se $f$ è derivabile | $f'(x_0) = 0$ |
| Massimo relativo; minimo relativo (cambio di segno di $f'$ in $x_0$) | $f':\ + \to - \qquad f':\ - \to +$ |
| Punto stazionario in cui $f'$ non cambia segno: flesso a tangente orizzontale | $f'(x_0) = 0 \quad \text{senza cambio di segno}$ |
| Massimo e minimo assoluti di $f$ continua in $[a, b]$: si confrontano i valori | $f(a) \qquad f(b) \qquad f(x_i) \ \text{con} \ f'(x_i) = 0 \ \text{o non esistente}$ |

**Derivata seconda: concavità e flessi**

| Relazione | Formula |
|---|---|
| Concavità verso l'alto; verso il basso | $f''(x) > 0 \qquad f''(x) < 0$ |
| Flesso: $f''$ cambia segno in $x_0$ | $f''(x_0) = 0$ |
| Flesso a tangente orizzontale; obliqua | $f'(x_0) = 0 \qquad f'(x_0) \ne 0$ |
{{< /formulario >}}
