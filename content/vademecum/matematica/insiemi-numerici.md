+++
title = "Insiemi numerici"
disciplina = 'matematica'
anno = 1
classi = [1]
weight = 10
draft = true
+++

1. Quali sono gli insiemi $\mathbb{N}$, $\mathbb{Z}$ e $\mathbb{Q}$ e che relazione c'è tra loro?
    * Perché in $\mathbb{N}$ non è sempre possibile la sottrazione? E in $\mathbb{Z}$ la divisione?
1. Come si rappresenta un numero intero o razionale sulla retta orientata?
1. Quali sono le proprietà delle operazioni (commutativa, associativa, distributiva)?
1. Come si calcolano MCD e mcm tra due numeri?
1. Come si semplifica una frazione? Quando due frazioni sono equivalenti?
1. Come si eseguono le operazioni tra frazioni?
1. Quali sono le proprietà delle potenze?
    * Quanto vale una potenza con esponente zero? E con esponente negativo?
1. Qual è l'ordine con cui si svolgono le operazioni in un'espressione?
1. Come si traduce una frase dal linguaggio naturale in un'espressione numerica?

{{< formulario >}}
**Insiemi e operazioni**

| Relazione | Formula |
|---|---|
| Inclusione degli insiemi numerici | $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q}$ |
| Proprietà commutativa | $a + b = b + a \qquad a \cdot b = b \cdot a$ |
| Proprietà associativa | $(a + b) + c = a + (b + c) \qquad (a \cdot b) \cdot c = a \cdot (b \cdot c)$ |
| Proprietà distributiva | $a \cdot (b + c) = a \cdot b + a \cdot c$ |
| Ordine delle operazioni | parentesi $\to$ potenze $\to$ moltiplicazioni e divisioni $\to$ addizioni e sottrazioni (da sinistra a destra) |
| MCD: fattori primi comuni, ciascuno con l'esponente minore | $12 = 2^2 \cdot 3 \qquad 18 = 2 \cdot 3^2 \qquad \text{MCD} = 2 \cdot 3 = 6$ |
| mcm: fattori primi comuni e non comuni, ciascuno con l'esponente maggiore | $\text{mcm}(12, 18) = 2^2 \cdot 3^2 = 36$ |

**Frazioni** (denominatori diversi da zero)

| Relazione | Formula |
|---|---|
| Proprietà invariantiva (semplificazione) | $\dfrac{a}{b} = \dfrac{a \cdot k}{b \cdot k} \qquad k \neq 0$ |
| Frazioni equivalenti | $\dfrac{a}{b} = \dfrac{c}{d} \iff a \cdot d = b \cdot c$ |
| Somma e differenza | $\dfrac{a}{b} \pm \dfrac{c}{d} = \dfrac{a d \pm b c}{b d}$ |
| Prodotto | $\dfrac{a}{b} \cdot \dfrac{c}{d} = \dfrac{a c}{b d}$ |
| Quoziente (si moltiplica per il reciproco) | $\dfrac{a}{b} : \dfrac{c}{d} = \dfrac{a}{b} \cdot \dfrac{d}{c} \qquad c \neq 0$ |

**Potenze** (basi diverse da zero dove serve)

| Relazione | Formula |
|---|---|
| Prodotto e quoziente di potenze con la stessa base | $a^m \cdot a^n = a^{m+n} \qquad a^m : a^n = a^{m-n}$ |
| Potenza di potenza | $\left(a^m\right)^n = a^{m \cdot n}$ |
| Potenza di un prodotto e di un quoziente | $(a \cdot b)^n = a^n \cdot b^n \qquad \left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n}$ |
| Esponente zero | $a^0 = 1 \qquad a \neq 0$ |
| Esponente negativo | $a^{-n} = \dfrac{1}{a^n} \qquad \left(\dfrac{a}{b}\right)^{-n} = \left(\dfrac{b}{a}\right)^n$ |
{{< /formulario >}}
