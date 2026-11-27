+++
title = "Grandezze e misure"
disciplina = 'fisica'
anno = 3
classi = [3]
weight = 10
+++

1. Come si scrive un numero in notazione scientifica? Come si determina l'ordine di grandezza?
    > Si scrive come $a \cdot 10^n$ con $1 \le a < 10$ e $n$ intero (es. $0{,}00052 = 5{,}2 \cdot 10^{-4}$). L'ordine di grandezza è la potenza di 10 più vicina: $10^n$ se $a < 3{,}16$, altrimenti $10^{n+1}$.
    * Come si eseguono le operazioni (prodotto, divisione, somma, sottrazione) tra numeri in notazione scientifica?
        > Nel prodotto si moltiplicano le mantisse e si sommano gli esponenti, nella divisione si dividono le mantisse e si sottraggono gli esponenti. Per somma e sottrazione prima si portano i numeri allo stesso esponente, poi si sommano o sottraggono le mantisse.
1. Qual è la procedura per effettuare un'equivalenza tra unità di misura?
    > Si moltiplica il valore per il fattore di conversione tra le due unità, ricavato dai prefissi (es. $1\ \text{km} = 10^3\ \text{m}$, quindi $2{,}5\ \text{km} = 2{,}5 \cdot 10^3\ \text{m}$). Per superfici e volumi il fattore va elevato al quadrato o al cubo.
1. Cosa è una grandezza fisica?
    > È una proprietà di un corpo o di un fenomeno che si può misurare, cioè confrontare con un'unità di misura campione. Si esprime con un numero (la misura) seguito dall'unità di misura.

{{< formulario >}}
**Notazione scientifica**

| Relazione | Formula |
|---|---|
| Forma del numero ($n$ intero) | $x = a \cdot 10^n \qquad 1 \le a < 10$ |
| Ordine di grandezza | $10^n$ se $a < \sqrt{10} \approx 3{,}16 \qquad 10^{n+1}$ se $a \ge \sqrt{10}$ |
| Prodotto | $(a \cdot 10^m)(b \cdot 10^n) = (a\,b) \cdot 10^{m+n}$ |
| Quoziente | $\dfrac{a \cdot 10^m}{b \cdot 10^n} = \dfrac{a}{b} \cdot 10^{m-n}$ |
| Somma e differenza (prima si porta allo stesso esponente) | $a \cdot 10^n \pm b \cdot 10^n = (a \pm b) \cdot 10^n$ |
| Potenza | $(a \cdot 10^m)^k = a^k \cdot 10^{m\,k}$ |

**Unità di misura ed equivalenze**

| Relazione | Formula |
|---|---|
| Grandezze fondamentali del SI | $\text{m} \quad \text{kg} \quad \text{s} \quad \text{A} \quad \text{K} \quad \text{mol} \quad \text{cd}$ |
| Prefissi | $\text{G} = 10^9 \quad \text{M} = 10^6 \quad \text{k} = 10^3 \quad \text{c} = 10^{-2} \quad \text{m} = 10^{-3} \quad \mu = 10^{-6} \quad \text{n} = 10^{-9}$ |
| Superfici e volumi (il fattore va elevato al quadrato o al cubo) | $1\ \text{m}^2 = 10^4\ \text{cm}^2 \qquad 1\ \text{m}^3 = 10^6\ \text{cm}^3 = 10^3\ \text{L}$ |
| Velocità | $1\ \text{m/s} = 3{,}6\ \text{km/h}$ |
{{< /formulario >}}
