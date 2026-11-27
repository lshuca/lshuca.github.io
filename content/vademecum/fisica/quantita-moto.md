+++
title = "Quantità di moto e urti"
disciplina = 'fisica'
anno = 4
classi = [4]
weight = 30
ripasso = ['/vademecum/fisica/dinamica', '/vademecum/fisica/lavoro-energia', '/vademecum/fisica/vettori', '/pages/pyphysics/vectors/gen_vec_sum', '/pages/pyphysics/vectors/vec_cartesian']
+++

1. Come si definisce la quantità di moto di un corpo? È una grandezza scalare o vettoriale? Qual è la sua unità di misura?
1. Come si definisce l'impulso di una forza? Qual è la sua unità di misura?
    * Cosa afferma il teorema dell'impulso?
    * Come si calcola l'impulso dal grafico forza-tempo?
    * Perché airbag e caschi riducono la forza dell'urto?
1. Come si scrive il secondo principio della dinamica usando la quantità di moto?
1. Cos'è un sistema isolato? Cosa afferma il principio di conservazione della quantità di moto?
    * Che legame c'è con il terzo principio della dinamica?
1. Come si spiegano con la conservazione della quantità di moto il rinculo di un fucile e la propulsione di un razzo?
1. Che differenza c'è tra urto elastico e urto anelastico?
    * In quale tipo di urto si conserva la quantità di moto? E l'energia cinetica?
    * Cosa caratterizza un urto completamente anelastico?
1. Come si risolve un urto completamente anelastico in una dimensione?
    * Dove finisce l'energia cinetica che non si conserva?
1. Come si risolve un urto elastico in una dimensione?
    * Cosa succede se un corpo urta elasticamente un corpo fermo di uguale massa?
1. Come si studia un urto in due dimensioni?
    * Perché bisogna scrivere la conservazione della quantità di moto separatamente lungo $x$ e lungo $y$?
1. Cos'è il centro di massa di un sistema? Come si muove se il sistema è isolato?

{{< formulario >}}
**Quantità di moto e impulso**

| Relazione | Formula |
|---|---|
| Quantità di moto (vettore) | $\vec p = m\,\vec v \quad [\text{kg} \cdot \text{m/s}]$ |
| Impulso di una forza costante | $\vec I = \vec F\,\Delta t \quad [\text{N} \cdot \text{s}]$ |
| Teorema dell'impulso | $\vec I = \Delta\vec p = \vec p_f - \vec p_i$ |
| Impulso dal grafico forza-tempo | $I = \text{area sottesa al grafico } F\text{-}t$ |
| Secondo principio della dinamica | $\vec F_{\text{tot}} = \dfrac{\Delta\vec p}{\Delta t}$ |

**Conservazione e urti**

| Relazione | Formula |
|---|---|
| Conservazione della quantità di moto (sistema isolato) | $\vec p_{\text{tot}, i} = \vec p_{\text{tot}, f}$ |
| Rinculo (sistema inizialmente fermo) | $m_1\,\vec v_1 + m_2\,\vec v_2 = \vec 0 \qquad v_2 = -\dfrac{m_1}{m_2}\,v_1$ |
| Urto completamente anelastico (i corpi restano uniti) | $m_1 v_1 + m_2 v_2 = (m_1 + m_2)\,V \qquad V = \dfrac{m_1 v_1 + m_2 v_2}{m_1 + m_2}$ |
| Energia cinetica dissipata in un urto anelastico | $K_i - K_f > 0$ |
| Urto elastico: si conservano quantità di moto ed energia cinetica | $m_1 v_1 + m_2 v_2 = m_1 v_1' + m_2 v_2' \qquad \dfrac{1}{2} m_1 v_1^2 + \dfrac{1}{2} m_2 v_2^2 = \dfrac{1}{2} m_1 v_1'^2 + \dfrac{1}{2} m_2 v_2'^2$ |
| Urto elastico con il secondo corpo fermo | $v_1' = \dfrac{m_1 - m_2}{m_1 + m_2}\,v_1 \qquad v_2' = \dfrac{2\,m_1}{m_1 + m_2}\,v_1$ |
| Urto in due dimensioni | $p_{x,i} = p_{x,f} \qquad p_{y,i} = p_{y,f}$ |

**Centro di massa**

| Relazione | Formula |
|---|---|
| Posizione del centro di massa | $x_{cm} = \dfrac{m_1 x_1 + m_2 x_2 + \dots}{m_1 + m_2 + \dots}$ |
| Velocità del centro di massa (costante se il sistema è isolato) | $\vec v_{cm} = \dfrac{\vec p_{\text{tot}}}{M}$ |
{{< /formulario >}}
