+++
title = "Statica e forze"
disciplina = 'fisica'
anno = 3
classi = [3]
weight = 40
ripasso = ['/pages/pyphysics/equilibrium/intro_forces', '/pages/pyphysics/equilibrium/intro_eq', '/pages/pyphysics/equilibrium/eq_statico', '/pages/pyphysics/equilibrium/eq_piano_inclinato', '/pages/pyphysics/equilibrium/eq_guided']
+++

1. Qual è la condizione di equilibrio per un punto materiale?
1. Come si rappresenta il diagramma delle forze o di corpo libero?
1. Quali sono le caratteristiche (formula, direzione e verso) delle seguenti forze?
    * Forza peso
    * Forza elastica
    * Reazione vincolare normale
    * Forza di attrito

{{< formulario >}}
**Equilibrio del punto materiale**

| Relazione | Formula |
|---|---|
| Condizione di equilibrio | $\vec F_{\text{tot}} = \vec 0 \qquad F_{\text{tot},x} = 0 \qquad F_{\text{tot},y} = 0$ |
| Unità di misura della forza | $[\text{N}] = \text{kg} \cdot \text{m/s}^2$ |

**Forza peso e forza elastica**

| Relazione | Formula |
|---|---|
| Forza peso (verticale, verso il basso) | $\vec P = m\,\vec g \qquad P = m\,g \qquad g = 9{,}81\ \text{m/s}^2$ |
| Forza elastica (legge di Hooke, verso opposto alla deformazione) | $\vec F_e = -k\,\Delta\vec x \qquad F_e = k\,\Delta x \quad [k] = \text{N/m}$ |

**Reazione vincolare e attrito**

| Relazione | Formula |
|---|---|
| Reazione normale (perpendicolare alla superficie, uscente) su un piano orizzontale | $N = m\,g$ |
| Componenti del peso su un piano inclinato di angolo $\alpha$ | $P_\parallel = m\,g\sin\alpha \qquad P_\perp = m\,g\cos\alpha = N$ |
| Attrito statico (parallelo alla superficie, si oppone al moto incipiente) | $F_s \le \mu_s\,F_\perp$ |
| Attrito dinamico (parallelo alla superficie, opposto al moto) | $F_d = \mu_d\,F_\perp$ |
{{< /formulario >}}
