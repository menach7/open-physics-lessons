---
title: The belt of light
topic: whispering-gallery modes
time: 35
needs: light-in-circles the-shape-of-an-atom
goals:
- Say where in a glass ball the light is, and why.
- Name a belt of light by three whole numbers.
- Say why a ball that is not quite round has many colours close together.
---

::: lead
Whisper at the wall under a great dome, and a friend far round the wall can hear you. Light does the same in a glass bead: it clings to the rim. A thin fibre or a tiny speck must reach it there. So where exactly in the ball is it?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[A ball of radius 50 µm and light of 1550 nm. Left: the ball, with the belt to scale. Right: a cut through its rim, 8 µm across and 18 µm high.]{.soft}
:::

::: txt
The light runs round the ball, but inward and up and down it keeps a fixed shape, like the electron cloud of an atom. It can take only certain shapes.

**Guess first.** Does the light fill the whole ball?

<details><summary>Check your guess</summary>

No. It fills a thin belt just under the surface, at the equator. The simplest belt is about 5 µm high and 1.5 µm deep, in a ball 100 µm across.

</details>

Then choose how many lumps of light the belt has, going inward and going up and down.
:::
:::::

## The physics

**Pressed against the wall.** Light going round a curve would rather go straight. The wall keeps turning it back. So it crowds against the wall, like water in a swung bucket.

**Why not deeper.** A whole number of waves must fit round every circle inside the ball. A smaller circle is shorter. Too far in, it is too short for that many waves, and the light fades away there. It is brightest about 1 µm under the surface.

**Three whole numbers.** One counts the lumps going inward. One counts the lumps up and down. The third counts the waves round the ball, a few hundred here.

**Why the place matters.** A little of the light reaches just outside the glass. A thin fibre beside the belt can [pass light in](../getting-light-into-a-ring/index.html).

### A sensor for specks

Such beads are used as sensors for tiny specks in water. The water flows past the bead. A speck is noticed only if it comes within reach of the belt, a few hundred nanometres; near a pole there is hardly any light for it to meet. The smaller the belt, the larger the share of its light one speck meets. So a smaller bead notices smaller specks, as long as it keeps its light as long. Too small, and the light leaks out round the bend, the sooner in water.

A speck on the belt [gives itself away](../a-ring-that-feels-a-speck/index.html). It sends a little light back round the other way, and the two ways together make waves that stand still. One with a crest on the speck is slowed, one with a gap there is not. So one colour splits into two. If the speck sits in the middle of the belt, the distance between the two colours tells its size.

### Many belts, many combs

::::: two
::: fig
<div id="fig2"></div>

[Six belts of one family, with 1 to 6 lumps up and down. Each extra lump goes with one wave less round the ball.]{.soft}
:::

::: txt
In a perfectly round ball, these six belts have the same colour.

**Guess first.** Stretch the ball a little towards its poles. Which of the six belts has the highest frequency?

<details><summary>Check your guess</summary>

The one with a single lump. Stretching makes the equator shorter, so its wave is shorter and its frequency higher. The others reach away from the equator and gain less.

</details>

No real ball is perfectly round, so a real bead shows many [combs of colours](../light-in-circles/index.html), not one tidy row.
:::
:::::

## The maths

::::: two
::: txt
### 1. Three numbers

A belt is named by $q$, $l$ and $m$. There are $q$ lumps going inward and $l-|m|+1$ lumps up and down. About $m$ waves fit round the equator. The up and down shapes are the same family as [the atom's](../the-shape-of-an-atom/index.html). The inward shapes are not: an atom's electron is pulled to the middle, and light is pressed against a wall.

### 2. Going inward

Near the wall the push is almost even. A wave pressed by an even push has the shape of the *Airy function*, $\mathrm{Ai}$. At depth $u$ under the surface the field is
$$\mathrm{Ai}\!\left(\frac{u+0.235\ \mu\text{m}}{0.920\ \mu\text{m}}-a_q\right),$$
where $a_q=2.338,\ 4.088,\ 5.521$ are where $\mathrm{Ai}(-a)=0$. The 0.235 µm is the reach of the field outside the glass, where it fades away. Deep inside it fades too. A smaller circle is shorter, and too far in it is too short for that many waves: the light is turned back, and beyond that the field only fades, as [inside a wall](../through-the-wall/index.html).

### 3. Up and down

At a small angle $\theta$ from the equator the field is
$$e^{-l\theta^2/2}\,H_{l-|m|}\!\left(\sqrt{l}\,\theta\right),$$
with $H$ the Hermite polynomials $1,\ 2z,\ 4z^2-2,\dots$ For one lump the brightness is $e^{-l\theta^2}$. It falls to half at $\theta=\sqrt{\ln 2/l}$. With $l=283$ the belt is $2R\theta=4.9$ µm high.
:::

::: txt
### 4. Which $l$ for which colour

For light of wavelength $\lambda$, with $\nu=l+\tfrac12$ and $n=1.45$,
$$\frac{2\pi Rn}{\lambda}\approx\nu+a_q\left(\frac\nu2\right)^{1/3}-\frac{n}{\sqrt{n^2-1}}.$$
The left side is 294. So $l=283$, 274 or 267 for $q=1$, 2 or 3. All are less than 294, since the light runs inside the edge.

### 5. Not quite round

Let $e$ be the polar radius minus the equator radius, divided by $R$. To a good approximation the frequency $f$ shifts by
$$\frac{\delta f}{f}=-\frac e6\left(1-\frac{3m^2}{l^2}\right).$$
Near the equator, $m$ is close to $l$, and neighbours differ by about $e\,f/l$. For $e=1\%$ that is 6.8 GHz.
:::
:::::

### What this picture leaves out

Light has two polarisations, with slightly different colours. These numbers are for the electric field along the axis. The shapes here are very good approximations near the equator, not exact solutions.

## Say it back

Why is the light not spread through the whole ball?

<details><summary>One possible answer</summary>

It crowds against the wall as it goes round. Deeper in, the circles are too short to fit its waves, so it fades away there.

</details>

::: card
Light circling in a ball fills a thin belt just under the surface. Three whole numbers say which belt.
:::

## Check yourself

::: quiz
You could see the light inside a glowing bead with one of these simple modes. What would you see?

- The whole ball lit evenly. -> The light cannot sit near the middle: the circles there are too short.
- A thin bright band just under the surface at the equator. => That is the belt.
- One bright line along the path of a single ray. -> A mode is a wave of fixed shape that fills the whole belt, all the way round.
:::

::: quiz
What does the number $q$ count?

- The lumps of light going inward from the surface. => One lump hugs the wall. More lumps reach deeper.
- How many times the light has gone round. -> A mode is a steady shape. It does not count trips.
- How bright the light is. -> Any shape can be faint or bright.
:::

::: quiz
Why does a slightly stretched bead show more colours than a perfectly round one?

- The glass changes inside. -> Only the shape changed.
- Belts with different numbers of lumps up and down now have different path lengths. => In a round ball they were all the same.
- The light makes new light of new colours. -> No new light is made. These are colours that fit.
:::

## Try it on paper

::::: two
::: txt
**1.** The ball's radius is doubled to 100 µm, with the same light. About how high is the simplest belt now?

<details><summary>Worked answer</summary>

$l$ roughly doubles, and the height is $2R\sqrt{\ln2/l}$. So it grows as $\sqrt R$: $4.9\times\sqrt2\approx7.0$ µm.

</details>
:::

::: txt
**2.** A ball is 0.5% longer from pole to pole than across the equator. For $l=283$ and light of 193 THz, how far apart are neighbouring lines?

<details><summary>Worked answer</summary>

$e\,f/l=0.005\times193\ \text{THz}/283=3.4$ GHz.

</details>
:::
:::::

## Sources

- G. Schunk and others, [Identifying modes of large whispering-gallery mode resonators](https://arxiv.org/abs/1408.5071) (2014). The three mode numbers, the Airy shape inward and the Hermite shape up and down.
- M. L. Gorodetsky and A. E. Fomin, [Geometrical theory of whispering gallery modes](https://arxiv.org/abs/physics/0509226) (2005). The colours of round and stretched balls.
- Wikipedia, [Airy function](https://en.wikipedia.org/wiki/Airy_function). The function and its zeros.
- M. Cai, O. Painter and K. J. Vahala, "Observation of critical coupling in a fiber taper to a silica-microsphere whispering-gallery mode system", *Physical Review Letters* 85, 74 (2000), [abstract](https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.85.74). A thin fibre beside the ball passes light in.
- J. Zhu and others, [On-chip single nanoparticle detection and sizing by mode splitting](https://arxiv.org/abs/0912.0078) (2009). A speck is felt according to how much of the light reaches it.
- X. Jiang and others, [Whispering gallery microsensors: a review](https://arxiv.org/abs/1805.00062) (2018). Specks in water, and why one counts for more when the light fills less room.
- W. Kim and others, [Mode splitting in microsphere resonators in water](https://arxiv.org/abs/1103.2398) (2011). In water small beads lose their light much faster than large ones; a bead 90 µm across still found a speck that one of 200 µm missed.

## Go further

- **Do:** find a large round wall, a dome or a big empty round pool. Whisper along the wall while a friend listens across from you, then steps towards the middle. The sound stays close to the wall.
- **Read:** Wikipedia, [Whispering-gallery wave](https://en.wikipedia.org/wiki/Whispering-gallery_wave). The same belts, in sound and elsewhere.
