+++
title = "Probabilità"
disciplina = 'matematica'
anno = 2
classi = [2]
weight = 40
draft = true
+++

1. Cosa sono un esperimento aleatorio, lo spazio campionario e un evento?
    * Cosa sono l'evento certo e l'evento impossibile?
1. Come si definisce la probabilità classica di un evento?
    * Tra quali valori è compresa la probabilità?
1. Cos'è l'evento contrario? Come si calcola la sua probabilità?
1. Cosa sono l'unione e l'intersezione di due eventi?
    * Quando due eventi sono incompatibili?
    * Come si calcola la probabilità dell'unione di due eventi?
1. Che differenza c'è tra probabilità classica e frequenza relativa? Cosa dice la legge dei grandi numeri?

{{< formulario >}}
**Probabilità classica**

| Relazione | Formula |
|---|---|
| Probabilità di un evento $E$ (casi tutti ugualmente possibili) | $P(E) = \dfrac{\text{numero di casi favorevoli}}{\text{numero di casi possibili}}$ |
| Valori della probabilità | $0 \le P(E) \le 1$ |
| Evento certo $\Omega$ ed evento impossibile $\emptyset$ | $P(\Omega) = 1 \qquad P(\emptyset) = 0$ |
| Evento contrario | $P(\overline{E}) = 1 - P(E)$ |

**Unione e intersezione**

| Relazione | Formula |
|---|---|
| Eventi incompatibili: non possono verificarsi insieme | $A \cap B = \emptyset$ |
| Unione di eventi incompatibili | $P(A \cup B) = P(A) + P(B)$ |
| Unione di eventi qualsiasi | $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ |

**Frequenza**

| Relazione | Formula |
|---|---|
| Frequenza relativa: l'evento si verifica $k$ volte su $n$ prove | $f(E) = \dfrac{k}{n}$ |
| Legge dei grandi numeri: per un numero di prove molto grande la frequenza si avvicina alla probabilità | $f(E) \approx P(E) \qquad n \text{ grande}$ |
{{< /formulario >}}
