+++
title = "Moto parabolico e moto circolare"
disciplina = 'fisica'
anno = 3
classi = [3, 4]
weight = 60
ripasso = ['/vademecum/fisica/vettori', '/vademecum/fisica/cinematica', '/vademecum/matematica/parabola', '/pages/pyphysics/vectors/vec_scomp', '/strumenti/moto-parabolico', '/strumenti/moto-armonico']
+++

1. Come si descrive un moto nel piano con i vettori posizione, spostamento, velocità e accelerazione?
1. Come si compongono due moti? Come si sommano due velocità (ad esempio una barca che attraversa un fiume)?
1. Perché il moto di un proiettile si può studiare come composizione di due moti? Quali?
    * Quali sono le equazioni del moto lungo $x$ e lungo $y$?
    * Come si scompone la velocità iniziale lungo gli assi?
1. Come si ricava l'equazione della traiettoria? Perché è una parabola?
1. Come si calcolano il tempo di volo, la gittata e l'altezza massima?
    * Per quale angolo di lancio la gittata è massima?
    * Perché due angoli complementari danno la stessa gittata?
1. Come si risolve il caso di un corpo lanciato orizzontalmente da un'altezza $h$?
    * Arriva prima a terra un corpo lanciato orizzontalmente o uno lasciato cadere dalla stessa altezza?
1. Quanto vale la velocità di un proiettile nel punto più alto della traiettoria? E l'accelerazione?
1. Cosa sono periodo e frequenza di un moto circolare uniforme? Come sono legati? Quali sono le loro unità di misura?
1. Come si definiscono velocità tangenziale e velocità angolare? Che relazione c'è tra le due?
    * Come si misura un angolo in radianti?
1. Perché nel moto circolare uniforme c'è un'accelerazione anche se il modulo della velocità non cambia?
    * Com'è diretta l'accelerazione centripeta e quanto vale?

{{< formulario >}}
**Moto nel piano e composizione dei moti**

| Relazione | Formula |
|---|---|
| Velocità media e accelerazione media | $\vec v_m = \dfrac{\Delta\vec r}{\Delta t} \qquad \vec a_m = \dfrac{\Delta\vec v}{\Delta t}$ |
| Composizione delle velocità (barca sul fiume) | $\vec v_{\text{barca/terra}} = \vec v_{\text{barca/acqua}} + \vec v_{\text{acqua/terra}}$ |

**Moto del proiettile (lancio dal suolo con angolo $\theta$, asse $y$ verso l'alto)**

| Relazione | Formula |
|---|---|
| Componenti della velocità iniziale | $v_{0x} = v_0\cos\theta \qquad v_{0y} = v_0\sin\theta$ |
| Lungo $x$: moto rettilineo uniforme | $x(t) = v_{0x}\,t \qquad v_x = v_{0x}$ |
| Lungo $y$: moto uniformemente accelerato | $y(t) = v_{0y}\,t - \dfrac{1}{2}\,g\,t^2 \qquad v_y(t) = v_{0y} - g\,t \qquad g = 9{,}81\ \text{m/s}^2$ |
| Equazione della traiettoria (parabola) | $y = \tan\theta \cdot x - \dfrac{g}{2\,v_0^2\cos^2\theta}\,x^2$ |
| Tempo di volo | $t_v = \dfrac{2\,v_0\sin\theta}{g}$ |
| Gittata (massima per $\theta = 45^\circ$) | $G = \dfrac{v_0^2 \sin(2\theta)}{g} \qquad G_{\max} = \dfrac{v_0^2}{g}$ |
| Altezza massima | $h_{\max} = \dfrac{v_0^2 \sin^2\theta}{2g}$ |
| Lancio orizzontale da un'altezza $h$ | $t = \sqrt{\dfrac{2h}{g}} \qquad x_{\text{max}} = v_0\sqrt{\dfrac{2h}{g}}$ |

**Moto circolare uniforme**

| Relazione | Formula |
|---|---|
| Periodo e frequenza | $f = \dfrac{1}{T} \quad [\text{s}],\ [\text{Hz} = \text{s}^{-1}]$ |
| Angolo in radianti (arco $\ell$, raggio $r$) | $\theta = \dfrac{\ell}{r} \qquad 360^\circ = 2\pi\ \text{rad}$ |
| Velocità tangenziale e velocità angolare | $v = \dfrac{2\pi r}{T} \qquad \omega = \dfrac{2\pi}{T} = 2\pi f \quad [\text{rad/s}] \qquad v = \omega\,r$ |
| Accelerazione centripeta (diretta verso il centro) | $a_c = \dfrac{v^2}{r} = \omega^2 r$ |
{{< /formulario >}}
