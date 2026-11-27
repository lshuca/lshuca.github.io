+++
title = "Fluidostatica"
disciplina = 'fisica'
anno = 4
classi = [4]
weight = 70
ripasso = ['/vademecum/fisica/forze-equilibrio', '/vademecum/fisica/grandezze-misure', '/pages/pyphysics/equilibrium/intro_forces', '/pages/pyphysics/equilibrium/intro_eq']
draft = true
+++

1. Cos'è un fluido? Che differenza c'è tra liquidi e gas?
1. Come si definisce la densità? Qual è la sua unità di misura nel SI?
1. Come si definisce la pressione? Qual è la sua unità di misura nel SI?
    * Perché con le racchette da neve non si affonda?
    * Quali altre unità di misura della pressione conoscete (atmosfera, bar, millimetro di mercurio)?
1. Cosa afferma la legge di Pascal? Come funziona il torchio idraulico?
    * Il torchio idraulico permette di risparmiare lavoro?
1. Cosa afferma la legge di Stevino?
    * Perché la pressione aumenta con la profondità e non dipende dalla forma del recipiente?
    * Come cambia la pressione se si tiene conto anche della pressione atmosferica?
1. Cos'è il principio dei vasi comunicanti?
    * Cosa succede se nei due rami ci sono liquidi diversi che non si mescolano?
1. Cos'è la pressione atmosferica? Come l'ha misurata Torricelli?
    * Perché la colonna di mercurio è alta circa $76\ \text{cm}$? Quanto sarebbe alta una colonna d'acqua?
    * Come varia la pressione atmosferica con l'altitudine?
1. Cosa afferma il principio di Archimede?
    * Da cosa dipende la spinta di Archimede? Dipende dalla densità del corpo immerso?
1. Quando un corpo galleggia, affonda o resta in equilibrio?
    * Come si calcola la frazione di volume immersa di un corpo che galleggia?
    * Perché una nave d'acciaio galleggia?
1. Cos'è il peso apparente di un corpo immerso in un fluido? Come si misura con un dinamometro?

{{< formulario >}}
**Densità e pressione**

| Relazione | Formula |
|---|---|
| Densità | $\rho = \dfrac{m}{V} \quad [\text{kg/m}^3] \qquad \rho_{\text{acqua}} = 1{,}00 \cdot 10^3\ \text{kg/m}^3$ |
| Pressione | $p = \dfrac{F_\perp}{S} \quad [\text{Pa} = \text{N/m}^2]$ |
| Altre unità di pressione | $1\ \text{atm} = 1{,}013 \cdot 10^5\ \text{Pa} = 760\ \text{mmHg} \qquad 1\ \text{bar} = 10^5\ \text{Pa}$ |

**Leggi della fluidostatica**

| Relazione | Formula |
|---|---|
| Torchio idraulico (legge di Pascal) | $\dfrac{F_1}{S_1} = \dfrac{F_2}{S_2} \qquad F_1\,s_1 = F_2\,s_2$ (stesso lavoro) |
| Legge di Stevino | $p = p_0 + \rho\,g\,h \qquad g = 9{,}81\ \text{m/s}^2$ |
| Vasi comunicanti con due liquidi non miscibili (altezze sopra la superficie di separazione) | $\rho_1\,h_1 = \rho_2\,h_2$ |
| Esperienza di Torricelli | $p_{\text{atm}} = \rho_{\text{Hg}}\,g\,h \qquad \rho_{\text{Hg}} = 13{,}6 \cdot 10^3\ \text{kg/m}^3 \qquad h = 0{,}76\ \text{m}$ |
| Colonna d'acqua equivalente alla pressione atmosferica | $h = \dfrac{p_{\text{atm}}}{\rho_{\text{acqua}}\,g} \approx 10{,}3\ \text{m}$ |

**Principio di Archimede**

| Relazione | Formula |
|---|---|
| Spinta di Archimede (volume immerso $V_{\text{imm}}$) | $F_A = \rho_{\text{fluido}}\,g\,V_{\text{imm}}$ |
| Galleggia, è in equilibrio, affonda | $\rho_{\text{corpo}} < \rho_{\text{fluido}} \qquad \rho_{\text{corpo}} = \rho_{\text{fluido}} \qquad \rho_{\text{corpo}} > \rho_{\text{fluido}}$ |
| Frazione di volume immersa di un corpo che galleggia | $\dfrac{V_{\text{imm}}}{V} = \dfrac{\rho_{\text{corpo}}}{\rho_{\text{fluido}}}$ |
| Peso apparente | $P_{\text{app}} = P - F_A$ |
{{< /formulario >}}
