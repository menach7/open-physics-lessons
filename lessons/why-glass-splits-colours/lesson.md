---
title: Why glass splits colours
topic: refraction and dispersion
time: 30
needs:
colour: n=violet E=red
goals:
- Say why blue bends more than red in glass.
- Work out the least bend of a prism.
- Explain why a street lamp gives lines and the Sun a full rainbow.
---

::: lead
White light goes into a prism, and a rainbow comes out. The prism adds nothing. It only slows every colour by a slightly different amount.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Rays traced through a 60° prism with measured values for each material. The strip shows where the light lands on a screen one metre away.]{.soft}
:::

::: txt
Change the angle at which the light comes in, and watch how far it is bent in total.

**Guess first.** Is there a limit? If you turn the prism further and further, does the light bend more and more?

<details><summary>Check your guess</summary>

There is a *least* bend. Come from one side and the bend shrinks, stops, and grows again. At the least bend the ray crosses the prism evenly, parallel to its base.

</details>

**One more guess.** Choose the **mercury lamp**, the light inside many old street lamps. What will the rainbow look like?

<details><summary>Check your guess</summary>

A few thin lines with dark between them. Mercury atoms send out only certain colours, for the reason in [How an atom makes light](../how-atoms-make-light/index.html). A prism turns this into a way to tell what a lamp is made of. The Sun is different. Its surface is hot gas, thinner than air but so deep that no light passes straight through. It takes in and gives out light of every colour, like any glowing body, so it gives a full rainbow. See [Why hot things glow](../why-hot-things-glow/index.html).

</details>
:::
:::::

## The physics

**Light is slower in glass.** The *refractive index* $n$ says how much: in glass with $n=1.5$ light moves at two thirds of its usual speed. Where it changes speed at a slant, it bends. This is *refraction*.

**Blue is slower than red.** So blue bends more. The difference is small, about one per cent of the index, but over a metre you can see it. A speed that depends on the colour is called *dispersion*.

**Why slower at all?** The light shakes the electrons in the glass, and they send out light of their own, a little late. The sum of the two lags behind. The closer the light's rhythm is to the electrons' own, the more they join in.

### Shake an electron

::::: two
::: fig
<div id="fig2"></div>

[An electron on a spring, shaken by light. Slowed down enormously. The curve is the index that follows from it, fitted to ordinary glass.]{.soft}
:::

::: txt
The electrons in glass have their own rhythm far in the ultraviolet, near 100 nm. Visible light is much slower than that.

Slide from red towards the ultraviolet. The electron swings wider as you get closer to its own rhythm, and the index climbs.

**What if** the light has just the right rhythm? Then the electrons take its energy, and the glass is no longer transparent. Ordinary glass begins to soak up light well before that, just beyond violet. It stops most of the light that burns your skin. The same shaken electron, in a molecule of air, explains [why the sky is blue](../why-the-sky-is-blue/index.html).
:::
:::::

## The maths

::::: two
::: txt
### 1. Bending at one surface

Along the surface the crests inside and outside must keep in step. A wave of length $\lambda$ at angle $\theta$ has crests $\lambda/\sin\theta$ apart along the surface. Inside, the wavelength is $\lambda/n$. So
$$\sin\theta_1=n\sin\theta_2 .$$

### 2. Through a prism

Light enters at $i_1$ and is bent to $r_1$. It meets the second face at $r_2$ and leaves at $i_2$. From the triangle with top angle $A$,
$$r_1+r_2=A,\qquad D=i_1+i_2-A .$$

### 3. The least bend

Running the light backwards gives the same $D$ with $i_1$ and $i_2$ swapped. If there is only one smallest $D$, it must be where $i_1=i_2$. Then $r_1=r_2=A/2$ and $i_1=(A+D)/2$:
$$n=\frac{\sin\frac{A+D}2}{\sin\frac A2}.$$
For acrylic, $n=1.492$ in yellow light and $A=60^\circ$:
$$D=2\arcsin(1.492\times0.5)-60^\circ=36.5^\circ .$$
For water, $n=1.333$, it is $23.6^\circ$. One angle, read off a turntable, gives the index.
:::

::: txt
### 4. How wide the rainbow is

Differentiate step 3:
$$\frac{dD}{dn}=\frac{2\sin\frac A2}{\cos\frac{A+D}2}.$$
For acrylic this is $1/\cos48.2^\circ=1.50$. Between red (656 nm) and blue (486 nm) $n$ grows by 0.0086, so the light spreads by 0.0129 rad, which is 0.74° or 13 mm at one metre.

### 5. An electron on a spring

Let the electron have its own rate $\omega_0$ and feel the field $E_0\cos\omega t$:
$$m\ddot x=-m\omega_0^2x-eE_0\cos\omega t\quad\Rightarrow\quad x=-\frac{eE_0/m}{\omega_0^2-\omega^2}\cos\omega t .$$

### 6. From one electron to the index

With $N$ electrons per volume the polarisation is $P=-Nex$, and $\varepsilon_0n^2E=\varepsilon_0E+P$:
$$n^2=1+\frac{Ne^2}{\varepsilon_0m}\,\frac1{\omega_0^2-\omega^2}.$$

### 7. In terms of colour

With $\omega=2\pi c/\lambda$ this becomes
$$n^2=1+\frac{S\lambda^2}{\lambda^2-\lambda_0^2}.$$
For common glass (BK7) $S=1.263$ and $\lambda_0=100$ nm reproduce the measured index to about 0.001 over the whole visible range. With $\lambda>\lambda_0$, a shorter wavelength always gives a larger $n$: blue bends more.
:::
:::::

### What this picture leaves out

Real glass has several rhythms, also in the infrared, so tables use a sum of three such terms. The figure uses measured tables like that. Each electron also feels the light from its neighbours, which changes $S$ but not the shape of the curve.

## Say it back

Why does a prism bend blue light more than red?

<details><summary>One possible answer</summary>

The electrons in glass have their own rhythm in the ultraviolet. Blue is closer to it than red, so the electrons join in more strongly. That slows blue light more, and what is slowed more is bent more.

</details>

::: card
Light bends because glass slows it. Blue shakes the electrons harder, so it is slowed and bent more.
:::

## Check yourself

::: quiz
Why does glass bend blue more than red?

- Blue photons hit the glass harder. -> No photon is knocked off course. The whole wave is slowed.
- Glass slows blue more, because its rhythm is closer to that of the charges in the glass. => They answer more strongly the nearer you push to their own rhythm, which lies in the ultraviolet.
- Blue light is slower than red everywhere. -> In empty space all colours go equally fast.
:::

::: quiz
Does the prism make the colours?

- No. They were all in the white light. => A second prism, turned over, puts them back together into white.
- Yes, the glass colours the light. -> Then red light would come out in many colours too. It comes out red.
- Yes, but only at the sharp edge. -> The bending happens at the two flat faces.
:::

::: quiz
Light goes from air into glass. What stays the same?

- Its speed. -> It is slower in the glass.
- Its wavelength. -> It is shorter in the glass: slower light, same rhythm.
- Its frequency. => The charges at the surface must keep one rhythm. This is why a red ball looks red under water.
:::

## Try it on paper

::::: two
::: txt
**1.** Yellow light of 589 nm enters glass with $n=1.50$. What are its speed and its wavelength there?

<details><summary>Worked answer</summary>

$v=c/n=2.0\times10^8$ m/s and $\lambda=589/1.50=393$ nm. Its frequency, and so its colour to your eye, has not changed.

</details>
:::

::: txt
**2.** A prism with 60° corners is made of glass with $n=1.60$. What is the least bend?

<details><summary>Worked answer</summary>

At the least bend the ray goes through evenly, so $\sin\frac{60°+D}2=n\sin30°=0.80$. Then $D=2\times53.13°-60°=46.3°$.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 3, [section 1.3](https://openstax.org/books/university-physics-volume-3/pages/1-3-refraction) and [section 1.5](https://openstax.org/books/university-physics-volume-3/pages/1-5-dispersion).
- HyperPhysics, [Prisms](http://hyperphysics.phy-astr.gsu.edu/hbase/geoopt/prism.html).
- Refractiveindex.info, measured values for [BK7](https://refractiveindex.info/?shelf=popular_glass&book=BK7&page=SCHOTT), [SF10](https://refractiveindex.info/?shelf=popular_glass&book=SF10&page=SCHOTT) and [water](https://refractiveindex.info/?shelf=main&book=H2O&page=Hale).
- *The Feynman Lectures on Physics*, volume I, [chapter 31](https://www.feynmanlectures.caltech.edu/I_31.html). Where the index comes from.

## Go further

- **Play:** [Bending light](https://phet.colorado.edu/en/simulations/bending-light), by PhET. Has a prism you can turn.
- **Play:** [Dispersion](https://www.falstad.com/dispersion/), by Paul Falstad.
- **Do:** stand a glass of water on a sheet of white paper in low sunlight and look for the coloured edge.
