+++
title = "Equazioni di grado superiore al secondo"
disciplina = 'matematica'
anno = 3
classi = [3]
weight = 30
+++

1. Come si applica la legge di annullamento del prodotto?
    > Un prodotto vale zero se e solo se almeno uno dei fattori vale zero: si porta tutto al primo membro, si scompone in fattori e si pone uguale a zero ciascun fattore, risolvendo equazioni di grado più basso.
1. Quale è la strategia generale per risolvere un'equazione di grado superiore al secondo?
    > Si porta l'equazione nella forma $P(x) = 0$, si scompone $P(x)$ (raccoglimenti, prodotti notevoli, Ruffini provando gli zeri $\pm\dfrac{p}{q}$) e si applica la legge di annullamento del prodotto. Per le forme particolari (monomie, binomie, trinomie) ci sono metodi diretti.
    * Come si risolve un'equazione monomia?
        > L'equazione $a x^n = 0$ con $a \ne 0$ ha come unica soluzione $x = 0$.
    * Come si risolve un'equazione trinomia?
        > Nell'equazione $a x^{2n} + b x^n + c = 0$ si pone $t = x^n$, si risolve $a t^2 + b t + c = 0$ e poi le binomie $x^n = t_1$ e $x^n = t_2$. Nella biquadratica ($n = 2$) si accettano solo le soluzioni $t \ge 0$, da cui $x = \pm\sqrt{t}$.

{{< formulario >}}
**Scomposizione in fattori**

| Relazione | Formula |
|---|---|
| Legge di annullamento del prodotto | $A(x) \cdot B(x) = 0 \iff A(x) = 0 \ \lor \ B(x) = 0$ |
| Teorema di Ruffini | $P(\alpha) = 0 \iff P(x) = (x - \alpha)\,Q(x)$ |
| Zeri razionali da provare ($p$ divisore del termine noto, $q$ divisore del coefficiente direttivo) | $\alpha = \pm\dfrac{p}{q}$ |

**Equazioni particolari**

| Relazione | Formula |
|---|---|
| Equazione monomia ($a \ne 0$) | $a x^n = 0 \iff x = 0$ |
| Equazione binomia $x^n = k$ con $n$ dispari | $x = \sqrt[n]{k}$ |
| Equazione binomia $x^n = k$ con $n$ pari | $k > 0:\ x = \pm\sqrt[n]{k} \qquad k = 0:\ x = 0 \qquad k < 0:\ \text{impossibile}$ |
| Equazione trinomia: sostituzione $t = x^n$, poi si risolvono le binomie $x^n = t_1$ e $x^n = t_2$ | $a x^{2n} + b x^n + c = 0 \implies a t^2 + b t + c = 0$ |
| Equazione biquadratica ($n = 2$): si accettano solo le soluzioni $t \ge 0$ | $a x^4 + b x^2 + c = 0 \qquad t = x^2 \qquad x = \pm\sqrt{t}$ |
{{< /formulario >}}
