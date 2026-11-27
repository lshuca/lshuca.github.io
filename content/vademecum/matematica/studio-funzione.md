+++
title = "Studio di funzione"
disciplina = 'matematica'
anno = 5
classi = [5]
weight = 30
ripasso = ['/vademecum/matematica/funzioni', '/vademecum/matematica/limiti', '/vademecum/matematica/derivate', '/vademecum/matematica/disequazioni', '/strumenti/derivata']
+++

1. Quali sono, in ordine, i passi per studiare una funzione?
    > Dominio, simmetrie, intersezioni con gli assi e segno; limiti agli estremi del dominio e asintoti; derivata prima per monotonia, massimi e minimi; derivata seconda per concavità e flessi; infine il grafico.
    * Dominio, simmetrie, intersezioni con gli assi, segno
        > Si scrivono le condizioni di esistenza, si controlla se $f(-x) = f(x)$ o $f(-x) = -f(x)$, si calcolano $(0,\ f(0))$ e le soluzioni di $f(x) = 0$ e si risolve $f(x) > 0$.
    * Limiti agli estremi del dominio e asintoti
        > Si calcolano i limiti agli estremi di ogni intervallo del dominio: se in un punto $x_0$ il limite è infinito c'è l'asintoto verticale $x = x_0$; per $x \to \pm\infty$ si cerca l'asintoto orizzontale e, se manca, quello obliquo.
    * Derivata prima: crescenza, decrescenza, massimi e minimi
        > Si calcola $f'(x)$ e se ne studia il segno: $f$ cresce dove $f'(x) > 0$ e decresce dove $f'(x) < 0$; dove $f'$ passa da $+$ a $-$ c'è un massimo relativo, da $-$ a $+$ un minimo relativo.
    * Derivata seconda: concavità e flessi
        > Si calcola $f''(x)$ e se ne studia il segno: concavità verso l'alto dove $f''(x) > 0$, verso il basso dove $f''(x) < 0$; i flessi sono i punti in cui $f''$ cambia segno.
1. Perché conviene riportare sul grafico le informazioni man mano che si ottengono?
    > Perché ogni informazione restringe le zone in cui può passare la curva: il grafico prende forma un poco alla volta e ci si accorge subito di eventuali errori o contraddizioni.
1. Come si usa il segno della derivata prima per trovare gli intervalli di crescenza e decrescenza?
    > Si risolve la disequazione $f'(x) > 0$ e si riporta il risultato in uno schema con le frecce: dove $f'(x) > 0$ la funzione è crescente, dove $f'(x) < 0$ è decrescente.
1. Cosa sono massimi e minimi relativi e assoluti? Come si trovano?
    > $x_0$ è un massimo (minimo) relativo se $f(x_0)$ è il valore più grande (più piccolo) in un intorno di $x_0$, assoluto se lo è in tutto il dominio. Si cercano tra i punti in cui $f'$ cambia segno, senza dimenticare i punti di non derivabilità.
    * Perché la condizione $f'(x_0) = 0$ è necessaria ma non sufficiente?
        > Necessaria: in un estremo interno in cui $f$ è derivabile la tangente è orizzontale, quindi $f'(x_0) = 0$. Non sufficiente: $f(x) = x^3$ ha $f'(0) = 0$, ma in $0$ non ha né un massimo né un minimo.
    * Cosa succede in un punto in cui la derivata si annulla ma non cambia segno?
        > La funzione continua a crescere (o a decrescere) da entrambe le parti: il punto non è un estremo ma un flesso a tangente orizzontale.
    * Come si trovano massimo e minimo assoluti di una funzione continua in un intervallo chiuso?
        > Esistono per il teorema di Weierstrass: si calcolano i valori $f(a)$, $f(b)$ e $f(x_i)$ nei punti interni in cui $f'(x_i) = 0$ o non esiste, e si sceglie il più grande e il più piccolo.
1. Cosa sono concavità e flessi? Come si studiano con la derivata seconda?
    > La concavità dice se il grafico curva verso l'alto (come una coppa) o verso il basso; un flesso è un punto in cui la concavità cambia. Si studia il segno di $f''$: concavità verso l'alto dove $f''(x) > 0$, verso il basso dove $f''(x) < 0$, flessi dove $f''$ cambia segno.
    * Cos'è un flesso a tangente orizzontale? E a tangente obliqua?
        > In un flesso a tangente orizzontale anche $f'(x_0) = 0$ (come $y = x^3$ in $0$); in un flesso a tangente obliqua $f'(x_0) \ne 0$.
1. Come si mettono insieme tutte le informazioni per disegnare il grafico?
    > Si tracciano prima gli asintoti, le intersezioni con gli assi e le zone escluse dallo studio del segno, poi si segnano massimi, minimi e flessi, e infine si traccia una curva che rispetti limiti, monotonia e concavità.
    * Come si controlla che le informazioni ottenute siano coerenti tra loro?
        > Si verifica che le informazioni non si contraddicano: ad esempio, il segno deve cambiare solo negli zeri o nei punti esclusi dal dominio, una funzione continua che sale e poi scende deve avere un massimo, i limiti devono essere compatibili con la monotonia trovata.
1. Come si studia una funzione razionale fratta? Quali particolarità ha rispetto a una funzione polinomiale?
    > Il dominio esclude gli zeri del denominatore, dove di solito ci sono asintoti verticali; il segno si studia con la tabella di numeratore e denominatore; può avere un asintoto orizzontale ($\deg N \le \deg D$) o obliquo ($\deg N = \deg D + 1$). Un polinomio invece è definito e continuo su tutto $\mathbb{R}$ e non ha asintoti.
1. Come si studiano semplici funzioni esponenziali, logaritmiche o irrazionali?
    > Con lo stesso schema, facendo attenzione al dominio (argomento del logaritmo positivo, radicando di indice pari non negativo), al segno ($e^x$ è sempre positivo) e ai limiti, usando i limiti notevoli o De L'Hôpital per le forme indeterminate.
1. Dato un grafico, come si ricavano le informazioni su dominio, segno, limiti, derivata?
    > Il dominio è la proiezione del grafico sull'asse $x$, il segno si legge da dove la curva sta sopra o sotto l'asse $x$, i limiti dagli asintoti e dall'andamento agli estremi; la derivata è positiva dove la funzione cresce, negativa dove decresce, nulla dove la tangente è orizzontale.
    * Come si disegna il grafico della derivata a partire dal grafico della funzione?
        > Nei massimi, minimi e flessi a tangente orizzontale di $f$ la derivata si annulla; $f'$ sta sopra l'asse $x$ dove $f$ cresce e sotto dove decresce; i massimi e minimi di $f'$ corrispondono ai flessi di $f$.
1. Come si determinano i parametri di una funzione in modo che il grafico soddisfi condizioni assegnate (passaggio per un punto, massimo in un punto, asintoto dato)?
    > Si traduce ogni condizione in un'equazione nei parametri: passaggio per $(x_0, y_0)$, $f(x_0) = y_0$; massimo o minimo in $x_0$, $f'(x_0) = 0$; asintoto dato, si impone il valore del limite corrispondente. Si risolve il sistema e si controlla che la funzione trovata soddisfi davvero le condizioni.
1. Come si risolve un problema di massimo e minimo (ottimizzazione)?
    > Si sceglie una variabile, si scrive la grandezza da ottimizzare come funzione di essa, si determina il dominio imposto dal problema e si cerca il massimo o minimo assoluto studiando il segno della derivata prima.
    * Come si sceglie la variabile e si scrive la funzione da ottimizzare? Come si individua il suo dominio?
        > Come variabile si sceglie una grandezza da cui dipendono tutte le altre (un lato, un angolo, una distanza) e con i dati del problema si esprime tutto in funzione di essa. Il dominio si ottiene imponendo che le lunghezze siano positive e che la figura esista.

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
