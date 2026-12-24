---
title: Why pulses spread
topic: chromatic dispersion
time: 30
needs: shapes-that-travel how-still-waves-move
goals:
- Say why a short flash holds many colours.
- Say why it grows longer in a fibre.
- Find how long it has become.
---

::: lead
A short flash goes into 100 km of fibre and comes out more than twice as long. Nothing scattered it. What stretched it?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[A laser gives one short flash, which runs through fibre to a detector. Below: the flash as it passes the end, enlarged. The stripes stand for colours very close together, all of them infrared; stripes stacked on each other pass at the same moment.]{.soft}
:::

::: txt
Runners start together. Each runs evenly, yet after a while the group is long.

**Guess first.** You make the flash shorter. Does it arrive shorter too?

<details><summary>Check your guess</summary>

Not always. A shorter flash holds more colours, and they drift further apart.

</details>

Change the length of the fibre and watch the colours. Then change the flash.
:::
:::::

## The physics

**A flash holds many colours.** A short burst of wave cannot be one pure colour: it is [many steady waves added](../how-still-waves-move/index.html). The shorter the burst, the wider the band of colours.

**In glass each colour has its own speed.** This is *dispersion*. In ordinary fibre at 1550 nm the shorter wavelengths run faster. So they lead, and the longer ones trail.

**No colour is lost.** None is made or taken away. They only change their order in time.

### Long lines

Ordinary fibre hardly spreads a flash at 1310 nm. But glass takes away least light at 1550 nm. Special *dispersion-shifted* fibres move the quiet point there.

### A spread you can hear

Lightning sends out a click of radio waves. Some of it runs far through the thin charged gas above the air, where high frequencies go faster. A suitable receiver turns it into a falling whistle, called a *whistler*.

## The shortest flash at the far end

::::: two
::: fig
<div id="fig2"></div>

[Ordinary fibre at 1550 nm, 100 km long. Red: how long each flash is when it arrives. The two flashes at the right share one time scale.]{.soft}
:::

::: txt
**Guess first.** To arrive as short as possible, should a flash start as short as possible?

<details><summary>Check your guess</summary>

No. A very short flash spreads so much that it arrives longer than a longer one.

</details>

Find the start that gives the shortest arrival.
:::
:::::

## The maths

::::: two
::: txt
### 1. The colours

A bell-shaped (*Gaussian*) flash $T$ long holds a band of frequencies about $\Delta\nu=0.44/T$ wide, a band of wavelengths $\Delta\lambda=\lambda^2\Delta\nu/c$. For 50 ps at 1550 nm that is 0.07 nm. (1 ps, a picosecond, is a thousandth of a nanosecond.)

The fibre's *dispersion* $D$ says how much longer one wavelength takes than another in a fibre of length $L$ (this $D$ is not the $D$ of spreading heat):
$$\Delta t=D\,L\,\Delta\lambda.$$
With $D=17$ ps/(nm km), light 1 nm wide is spread over 1.7 ns by 100 km.
:::

::: txt
### 2. The whole flash

A Gaussian flash stays Gaussian and grows:
$$T(L)=T\sqrt{1+(L/L_D)^2},\qquad L_D=\frac{T^2}{1.665^2\,|\beta_2|},$$
with $\beta_2=-D\lambda^2/2\pi c=-21.7$ ps²/km. For 50 ps, $L_D=41.6$ km: 78 ps after 50 km and 130 ps after 100 km. A 25 ps flash is 242 ps after 100 km.
:::
:::::

### What this picture leaves out

$D$ itself changes a little with colour, so at 1310 nm and in shifted fibre a little spreading is left. Many lasers give a wider band of colours than the flash needs, and then it spreads more. Widths are taken at half height. The heights here leave out the light the glass takes: after 100 km about 1% is left. The stripes are only a picture: in a short flash no colour has a sharp time of arrival.

## Say it back

Why does a shorter flash spread more?

<details><summary>One possible answer</summary>

It holds a wider band of colours, so their arrival times differ more. And that difference is large beside a short flash.

</details>

::: card
A flash holds many colours, and glass makes them drift apart. The shorter the flash, the more colours it holds and the more it spreads.
:::

## Check yourself

::: quiz
A flash has spread out in a long fibre. Its colours have

- only changed their order in time. => Only their arrival times differ.
- been made by the glass. -> No new colour appears.
- partly been lost. -> Loss is another matter; spreading loses nothing.
:::

::: quiz
At 1310 nm ordinary fibre hardly spreads a flash because

- there the colours in it all go at nearly one speed. => Then they stay together.
- light there is slower. -> A slow flash could still spread.
- the flash has only one colour there. -> A short flash always holds many.
:::

::: quiz
A very short flash has spread a lot in 100 km. You start with one half as long. At the far end it is

- longer, nearly twice as long. => Twice the band of colours.
- half as long. -> Only for flashes that hardly spread.
- the same. -> The band of colours has changed.
:::

## Try it on paper

::::: two
::: txt
**1.** A 100 ps flash goes 80 km in ordinary fibre at 1550 nm. How long is it then?

<details><summary>Worked answer</summary>

$L_D=(100/1.665)^2/21.7=166$ km, so $100\sqrt{1+(80/166)^2}=111$ ps.

</details>
:::

::: txt
**2.** A source gives light 0.10 nm wide. How far apart in time are its edges after 60 km?

<details><summary>Worked answer</summary>

$\Delta t=17\times60\times0.10=102$ ps.

</details>
:::
:::::

## Sources

- Wikipedia, [Dispersion (optics)](https://en.wikipedia.org/wiki/Dispersion_(optics)). Colours at different speeds, and pulses that broaden.
- FiberOptics4Sale, [Single-mode fibers for communications](https://www.fiberoptics4sale.com/blogs/wave-optics/single-mode-fibers-for-communications). 17 ps/(nm km) at 1550 nm, and the quiet point near 1310 nm.
- [Dispersion compensation using high-positive dispersive optical fibers](https://arxiv.org/abs/1609.00934), arXiv 1609.00934. $D=17$ ps/(nm km).
- Wikipedia, [Dispersion-shifted fiber](https://en.wikipedia.org/wiki/Dispersion-shifted_fiber). The quiet point moved to 1550 nm.
- Wikipedia, [Whistler](https://en.wikipedia.org/wiki/Whistler_(radio)). Lightning, the thin gas above the air and the falling whistle.

## Go further

- **Do:** listen to [recordings of whistlers](https://space.physics.uiowa.edu/plasma-wave/mcgreevy) made by Stephen McGreevy.
- **Read:** [How still waves move](../how-still-waves-move/index.html), where adding steady waves makes moving shapes.
