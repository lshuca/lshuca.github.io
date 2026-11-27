+++
title = "Errori di misura"
disciplina = 'fisica'
anno = 3
classi = [3]
weight = 20
draft = true
+++

1. Perché ogni misura è affetta da un'incertezza?
1. Che differenza c'è tra errori sistematici ed errori casuali?
1. Cosa sono la sensibilità e la portata di uno strumento?
1. Come si determina il valore attendibile di una serie di misure? E l'errore assoluto?
    * Quando si usa la semidispersione massima? E la sensibilità dello strumento?
1. Come si calcolano l'errore relativo e l'errore percentuale? A cosa servono?
1. Come si scrive correttamente il risultato di una misura?
    * Quante cifre significative si tengono?
1. Come si propagano gli errori nelle somme e nelle differenze? E nei prodotti e nei quozienti?

{{< formulario >}}
**Valore attendibile ed errori**

| Relazione | Formula |
|---|---|
| Valore medio di $n$ misure | $\bar x = \dfrac{x_1 + x_2 + \dots + x_n}{n}$ |
| Errore assoluto: semidispersione massima (più misure) | $e_a = \dfrac{x_{\max} - x_{\min}}{2}$ |
| Errore assoluto di una misura singola | $e_a = \text{sensibilità dello strumento}$ |
| Risultato della misura | $x = \bar x \pm e_a$ |
| Errore relativo ed errore percentuale | $e_r = \dfrac{e_a}{\bar x} \qquad e_{\%} = e_r \cdot 100\%$ |

**Propagazione degli errori**

| Relazione | Formula |
|---|---|
| Somma e differenza: si sommano gli errori assoluti | $e_a(x \pm y) = e_a(x) + e_a(y)$ |
| Prodotto e quoziente: si sommano gli errori relativi | $e_r(x \cdot y) = e_r\!\left(\dfrac{x}{y}\right) = e_r(x) + e_r(y)$ |
| Prodotto per una costante $k$ | $e_a(k\,x) = \lvert k \rvert\,e_a(x)$ |
{{< /formulario >}}
