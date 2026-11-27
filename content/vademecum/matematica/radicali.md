+++
title = "Radicali"
disciplina = 'matematica'
anno = 2
classi = [2]
weight = 30
draft = true
+++

1. Cos'è la radice $n$-esima di un numero? Quando esiste nei numeri reali?
    * Cosa cambia tra indice pari e indice dispari?
1. Cosa afferma la proprietà invariantiva? Come si semplifica un radicale?
1. Come si moltiplicano e si dividono due radicali?
    * Come si riducono allo stesso indice?
1. Come si porta un fattore fuori o dentro il segno di radice?
1. Quando due radicali sono simili? Come si sommano?
1. Come si eleva a potenza un radicale? Come si calcola la radice di un radicale?
1. Cosa significa razionalizzare il denominatore di una frazione?
    * Come si razionalizza nel caso di $\dfrac{1}{\sqrt{a}}$? E di $\dfrac{1}{\sqrt{a} + \sqrt{b}}$?
1. Come si risolve un'equazione di primo grado a coefficienti irrazionali?

{{< formulario >}}
**Definizione e proprietà invariantiva**

| Relazione | Formula |
|---|---|
| Radice $n$-esima | $\sqrt[n]{a} = b \iff b^n = a$ |
| Condizione di esistenza: indice pari | $\sqrt[n]{a} \text{ esiste} \iff a \ge 0 \qquad (\text{e } \sqrt[n]{a} \ge 0)$ |
| Condizione di esistenza: indice dispari | $\sqrt[n]{a} \text{ esiste } \forall a \in \mathbb{R} \qquad \sqrt[3]{-8} = -2$ |
| Proprietà invariantiva ($a \ge 0$) | $\sqrt[n]{a^m} = \sqrt[n \cdot p]{a^{m \cdot p}} \qquad \sqrt[6]{a^4} = \sqrt[3]{a^2}$ |
| Radice di indice pari di una potenza con lo stesso esponente | $\sqrt{a^2} = \lvert a \rvert$ |

**Operazioni** ($a, b \ge 0$)

| Relazione | Formula |
|---|---|
| Prodotto e quoziente (stesso indice) | $\sqrt[n]{a} \cdot \sqrt[n]{b} = \sqrt[n]{a b} \qquad \sqrt[n]{a} : \sqrt[n]{b} = \sqrt[n]{\dfrac{a}{b}} \quad b \neq 0$ |
| Riduzione allo stesso indice (il mcm degli indici) | $\sqrt{a} \cdot \sqrt[3]{b} = \sqrt[6]{a^3} \cdot \sqrt[6]{b^2} = \sqrt[6]{a^3 b^2}$ |
| Trasporto fuori o dentro il segno di radice | $\sqrt[n]{a^n b} = a \sqrt[n]{b} \qquad \sqrt{12} = \sqrt{4 \cdot 3} = 2\sqrt{3}$ |
| Somma di radicali simili (stesso indice e stesso radicando) | $h\sqrt[n]{a} + k\sqrt[n]{a} = (h + k)\sqrt[n]{a}$ |
| Potenza di un radicale | $\left(\sqrt[n]{a}\right)^m = \sqrt[n]{a^m}$ |
| Radice di un radicale | $\sqrt[m]{\sqrt[n]{a}} = \sqrt[m \cdot n]{a}$ |

**Razionalizzazione** ($a, b > 0$)

| Relazione | Formula |
|---|---|
| Denominatore $\sqrt{a}$: si moltiplica per $\sqrt{a}$ | $\dfrac{1}{\sqrt{a}} = \dfrac{\sqrt{a}}{a}$ |
| Denominatore $\sqrt{a} + \sqrt{b}$: si moltiplica per $\sqrt{a} - \sqrt{b}$ (somma per differenza) | $\dfrac{1}{\sqrt{a} + \sqrt{b}} = \dfrac{\sqrt{a} - \sqrt{b}}{a - b} \qquad a \neq b$ |
| Equazione a coefficienti irrazionali: si divide per il coefficiente e si razionalizza | $\sqrt{2}\,x = 3 \;\Rightarrow\; x = \dfrac{3}{\sqrt{2}} = \dfrac{3\sqrt{2}}{2}$ |
{{< /formulario >}}
