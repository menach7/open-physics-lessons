---
title: Why a line is never sharp
topic: line broadening
time: 30
needs: how-atoms-make-light how-long-light-remembers
goals:
- Say three reasons why one atom's colour is spread out.
- Tell what widens every atom the same from what shifts each atom differently.
- Read a temperature from the width of a line.
---

::: lead
A choir whose singers are each a little off sings a wide note. Every sodium atom is the same, so why is its yellow light not one exact colour?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Top: the set-up, not to scale, with the line on the screen much magnified. Below left: atoms in the lamp; violet ones move towards the slit, red ones away. Right: thin lines from single atoms, and the thick line of all of them; its scale stretches to fit the line. K is degrees above absolute zero.]{.soft}
:::

::: txt
A *line* is one narrow colour in the light of a glowing gas. Look closely and it has a width. A colour is a number of beats a second, its *frequency*: a MHz is a million beats a second, a GHz a thousand million.

**Guess first.** You warm the lamp. Does the line get narrower, stay the same, or get wider?

<details><summary>Check your guess</summary>

Wider. The atoms fly faster, and each sends out a colour a little shifted by its own speed.

</details>

Change the gas, the temperature and how crowded the gas is.
:::
:::::

## The physics

**Motion.** An atom flying towards you sends light that arrives a little bluer; one flying away, a little redder. This is the *Doppler shift*. Each atom gets its own shift, and all together they make a bell shape. Heavy atoms fly slower, so their line is narrower.

**A short life.** An excited atom shines only for a short time. A tone that lasts only a moment has no exact pitch, and light is the same. This is *natural broadening*.

**Knocks.** In a crowded gas, atoms bump into each other and break the wave. A broken wave has a less exact colour too. This is *pressure broadening*, or collisional broadening.

**Two kinds of width.** A short life and knocks widen *every* atom's line in the same way. Motion shifts *each* atom's line differently. The next lesson needs this difference.

### Reading heat from far away

In a thin gas, with few atoms in it, most of the width comes from motion. So, if the gas is not churning, the width of a line tells how hot it is, from far away. Astronomers use this on glowing gas in the sky, and physicists on very hot gas in the laboratory, called *plasma*, where no thermometer could survive.

## One atom's wave

::::: two
::: fig
<div id="fig2"></div>

[The wave one atom sends out, and how its colour is spread. The beats are far fewer than real, and the graph's scale stretches to fit.]{.soft}
:::

::: txt
**Guess first.** The atom lives twice as long. What happens to the width from its life?

<details><summary>Check your guess</summary>

It halves. The longer the wave lasts, the more exact its colour.

</details>
:::
:::::

## The maths

::::: two
::: txt
### 1. The same for every atom

A life of $\tau$ gives a width of
$$\Delta f=\frac{1}{2\pi\tau}.$$
With knocks a time $T$ apart on average, add $1/\pi T$. For sodium's yellow line, $\tau=16.2$ ns: 9.8 MHz.
:::

::: txt
### 2. Different for each atom

An atom with speed $v$ along the view shifts by $f v/c$. The spread of speeds in a gas at temperature $T$ gives
$$\Delta f=\frac{2f}{c}\sqrt{\frac{2\ln2\,kT}{m}}.$$
Sodium at 300 K: 1320 MHz, 130 times more. The whole line is every atom's line, shifted, all added up.
:::
:::::

### What this picture leaves out

Sodium's yellow is really two lines, each split finer still; here it is one. Knocks also shift a line a little, not only widen it. In a real lamp the light is often swallowed and sent out again on its way through, which makes the line wider. Motion across the view hardly shifts anything. Streams and eddies in a gas widen a line too, so a width alone gives only the highest temperature it can have. In the picture every gas stays a gas; real sodium and mercury would be frozen at the coldest settings. The lives used here for the other three gases are rough; they hardly matter beside the motion.

## Say it back

Why is a cold, thin gas of heavy atoms the sharpest source?

<details><summary>One possible answer</summary>

Cold and heavy atoms move slowly, so their shifts are small, and in a thin gas few knocks break their waves. What is left is the width from the atom's short life.

</details>

::: card
A line is widened by a short life and by knocks, the same for every atom, and by motion, different for each. The width from motion tells the temperature.
:::

## Check yourself

::: quiz
The same gas gets hotter. Its line

- gets wider. => The atoms move faster, so the shifts are larger.
- gets narrower. -> Faster atoms give larger shifts.
- stays the same. -> Only if nothing moved.
:::

::: quiz
Which widens every atom's line in the same way?

- Its short life. => Every atom has it.
- Its motion. -> Each atom moves differently.
- The temperature of the gas. -> It sets the speeds, and each atom has its own speed.
:::

::: quiz
At the same temperature, the narrowest line comes from

- the heaviest atom. => It moves the slowest.
- the lightest atom. -> It moves the fastest.
- any atom: all the same. -> The speed depends on the mass.
:::

## Try it on paper

::::: two
::: txt
**1.** A state lives for 1.0 µs. How wide is its line from that alone?

<details><summary>Worked answer</summary>

$\Delta f=1/(2\pi\times10^{-6}\,\text{s})=0.16$ MHz.

</details>
:::

::: txt
**2.** How wide is sodium's line from motion at 600 K?

<details><summary>Worked answer</summary>

$\sqrt2$ times the width at 300 K: about 1860 MHz.

</details>
:::
:::::

## Sources

- D. A. Steck, [Sodium D line data](https://steck.us/alkalidata/sodiumnumbers.pdf). The life of the excited state and the natural width.
- Wikipedia, [Doppler broadening](https://en.wikipedia.org/wiki/Doppler_broadening). The width from motion, and reading temperatures.
- Wikipedia, [Spectral line](https://en.wikipedia.org/wiki/Spectral_line). Widths from a short life and from knocks.
- Wikipedia, [Helium–neon laser](https://en.wikipedia.org/wiki/Helium%E2%80%93neon_laser). The width of the red neon line.

## Go further

- **Do:** look at a street lamp through the shiny side of an old disc. A pure yellow (low-pressure) sodium lamp shows a few sharp images; the common orange one shows wide bands, because knocks widen its lines; a hot filament shows a whole rainbow.
- **Read:** [Spectral line](https://en.wikipedia.org/wiki/Spectral_line), on Wikipedia.
