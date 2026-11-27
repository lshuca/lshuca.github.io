+++
title = "Moto armonico"
disciplina = 'fisica'
anno = 4
classi = [4]
weight = 50
ripasso = ['/vademecum/fisica/moto-piano', '/vademecum/fisica/dinamica', '/vademecum/fisica/lavoro-energia', '/vademecum/matematica/goniometria', '/strumenti/moto-armonico', '/strumenti/funzioni-goniometriche']
draft = true
+++

1. Come si ottiene il moto armonico come proiezione di un moto circolare uniforme?
1. Quali sono le leggi orarie di posizione, velocità e accelerazione?
    * Cosa sono ampiezza, pulsazione, periodo, frequenza e fase iniziale?
    * Che relazione c'è tra pulsazione, periodo e frequenza?
1. Che relazione c'è tra accelerazione e spostamento nel moto armonico?
    * Perché l'accelerazione è sempre diretta verso il centro di oscillazione?
1. Come sono fatti i grafici posizione-tempo, velocità-tempo e accelerazione-tempo?
    * In quali punti la velocità è massima? E l'accelerazione?
    * Quanto valgono la velocità massima e l'accelerazione massima?
1. Perché un corpo attaccato a una molla compie un moto armonico?
    * Da cosa dipende il periodo di oscillazione? Dipende dall'ampiezza?
1. Come si muove un pendolo semplice?
    * Perché si può considerare armonico solo per piccole oscillazioni?
    * Da cosa dipende il periodo? Dipende dalla massa?
    * Come si può usare un pendolo per misurare $g$?
1. Come si trasforma l'energia durante un'oscillazione?
    * Dove è massima l'energia cinetica? Dove è massima l'energia potenziale?
    * Quanto vale l'energia meccanica totale di un oscillatore armonico?
1. Cosa succede a un'oscillazione in presenza di attrito? Cos'è un'oscillazione smorzata?
1. Cosa sono le oscillazioni forzate? Cos'è la risonanza? Quali esempi conoscete?

{{< formulario >}}
**Leggi orarie**

| Relazione | Formula |
|---|---|
| Posizione ($A$ ampiezza, $\varphi_0$ fase iniziale) | $x(t) = A\cos(\omega t + \varphi_0)$ |
| Velocità | $v(t) = -\omega A\sin(\omega t + \varphi_0)$ |
| Accelerazione | $a(t) = -\omega^2 A\cos(\omega t + \varphi_0)$ |
| Pulsazione, periodo e frequenza | $\omega = \dfrac{2\pi}{T} = 2\pi f \qquad f = \dfrac{1}{T} \quad [\text{rad/s}],\ [\text{s}],\ [\text{Hz}]$ |
| Relazione tra accelerazione e spostamento | $a = -\omega^2 x$ |
| Valori massimi (velocità al centro, accelerazione agli estremi) | $v_{\max} = \omega A \qquad a_{\max} = \omega^2 A$ |

**Oscillatori**

| Relazione | Formula |
|---|---|
| Massa attaccata a una molla (non dipende dall'ampiezza) | $\omega = \sqrt{\dfrac{k}{m}} \qquad T = 2\pi\sqrt{\dfrac{m}{k}}$ |
| Pendolo semplice, piccole oscillazioni (non dipende dalla massa) | $T = 2\pi\sqrt{\dfrac{\ell}{g}}$ |
| Misura di $g$ con il pendolo | $g = \dfrac{4\pi^2\,\ell}{T^2}$ |

**Energia**

| Relazione | Formula |
|---|---|
| Energia meccanica di un oscillatore (molla) | $E = \dfrac{1}{2}\,m\,v^2 + \dfrac{1}{2}\,k\,x^2 = \dfrac{1}{2}\,k\,A^2$ |
| Energia cinetica massima (al centro) ed energia potenziale massima (agli estremi) | $K_{\max} = \dfrac{1}{2}\,m\,v_{\max}^2 = \dfrac{1}{2}\,k\,A^2 = U_{\max}$ |
| Frequenza propria (risonanza quando la forzante ha questa frequenza) | $f_0 = \dfrac{1}{2\pi}\sqrt{\dfrac{k}{m}}$ |
{{< /formulario >}}
