---
title: How many bits fit
topic: bit rate and dispersion limit
time: 30
needs: why-pulses-spread how-far-light-can-go
goals:
- Say why faster flashes reach less far.
- Read an eye pattern.
- Say why each flash needs enough photons.
---

::: lead
A film comes to you as flashes of light. Why not simply flash faster?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[A laser sends a film as flashes: on for 1, off for 0. Below, the light that reaches the receiver: bit after bit on the left, all bits laid on top of each other on the right. The light is drawn at full strength.]{.soft}
:::

::: txt
Speak fast in a church with an echo, and the words run into each other. Flashes in a fibre do the same, for [each one spreads](../why-pulses-spread/index.html).

**Guess first.** You send four times as many flashes each second. Is the longest line four times shorter?

<details><summary>Check your guess</summary>

Sixteen times shorter. The flashes stand four times closer, and a shorter flash holds more colours, so it also spreads four times as fast.

</details>

Change the rate and the length.
:::
:::::

## The physics

**Flashes run together.** As they spread, they spill into their neighbours.

**The eye.** Lay all the bits on top of each other. While a gap stays open in the middle, the receiver can tell 1 from 0. This picture is called an *eye pattern*.

**Each flash needs light.** [Light comes in photons](../light-comes-in-lumps/index.html), and their number in a flash varies by chance. A flash with none looks like dark.

How many bits pass each second is the *bit rate*.

### Many colours, one fibre

If one colour cannot go faster, send many at once, each with its own message: modern systems can carry 160 colours. Long lines also use the light's phase and both directions of its swing, to put more bits in each flash.

## Enough photons

::::: two
::: fig
<div id="fig2"></div>

[Twenty bits and the photons counted in each. The receiver reads 1 if it counts any. Below: how likely each count is for a flash. Half of the bits are dark, and those are always read rightly.]{.soft}
:::

::: txt
**Guess first.** A flash holds 10 photons on average. How often does one hold none at all?

<details><summary>Check your guess</summary>

About once in 22 000 flashes. With 20 photons on average, about once in 500 million.

</details>

Turn the light up until mistakes almost stop.
:::
:::::

## The maths

::::: two
::: txt
### 1. Before the flashes blur

With $D=17$ ps/(nm km), the spreading is set by $\beta_2=-D\lambda^2/2\pi c\approx-22$ ps²/km. A bell-shaped flash, sent at its best width, arrives with a width (standard deviation) of $\sqrt{|\beta_2|L}$. As a careful rule, with $B$ the bit rate and $L$ the length of the fibre, keep that within a quarter of one bit's time, $1/B$:
$$L=\frac{1}{16\,|\beta_2|\,B^2}.$$
That is 460 km at 2.5 Gbit/s, 29 km at 10, and 1.8 km at 40.
:::

::: txt
### 2. Counting photons

A laser flash with $N$ photons on average holds none with chance $e^{-N}$. Half the bits are dark, and here they are always read rightly, so the share of wrong bits is
$$\tfrac12 e^{-N}.$$
With $N=20$ that is about one in a thousand million. Average power $P$ brings $P/(hf\,B)$ photons for each bit: 1 µW at 10 Gbit/s brings 780. Half the bits are dark, so a flash holds twice as many.
:::
:::::

### What this picture leaves out

The rule in 1 is careful: in the first figure the eye is still half open about three times further. Real plain lines at 10 Gbit/s usually stop at 60 to 80 km. Special fibre or computing at the receiver reaches much further still. The first figure has spreading only, no loss and no noise. The second has a perfect counter that never counts a photon that is not there; a real receiver does worse.

## Say it back

Why does a line that is four times faster reach sixteen times less far?

<details><summary>One possible answer</summary>

Each bit has a quarter of the time, and each shorter flash holds more colours, so it spreads four times as fast.

</details>

::: card
Faster flashes run together sooner: the distance falls as the square of the rate. And each flash must hold enough photons.
:::

## Check yourself

::: quiz
When the eye has closed,

- the receiver can no longer tell 1 from 0 for sure. => Some ones are as low as some zeros.
- the fibre is broken. -> The light still arrives.
- the light has become too weak. -> Here spreading closes it, not weakness.
:::

::: quiz
You double the bit rate. Spreading now limits the line to

- a quarter of the length. => The square of the rate.
- half the length. -> Shorter flashes also spread faster.
- the same length. -> The flashes are closer now.
:::

::: quiz
A flash sent as 1 can be read as 0 because

- by chance it may hold no photon. => Rarely, if there are many on average.
- photons slow down on the way. -> All colours here arrive, only spread a little.
- its colour changes in the glass. -> The fibre makes no new colour here.
:::

## Try it on paper

::::: two
::: txt
**1.** With the same careful rule, how long may a 20 Gbit/s line be?

<details><summary>Worked answer</summary>

Twice the rate of 10 Gbit/s, so a quarter of 29 km: **7.2 km**.

</details>
:::

::: txt
**2.** 1 mW goes into 100 km of fibre that loses 0.20 dB/km. The rate is 10 Gbit/s. How many photons arrive for each bit, on average?

<details><summary>Worked answer</summary>

20 dB leaves 10 µW. One photon at 1550 nm carries $1.28\times10^{-19}$ J, so $\dfrac{10^{-5}}{1.28\times10^{-19}\times10^{10}}\approx$ **7800**.

</details>
:::
:::::

## Sources

- Wikipedia, [Eye pattern](https://en.wikipedia.org/wiki/Eye_pattern). The eye and its closing.
- Wikipedia, [Shot noise](https://en.wikipedia.org/wiki/Shot_noise) and [Coherent state](https://en.wikipedia.org/wiki/Coherent_state). Photon numbers of laser light vary as a Poisson distribution.
- [Dispersion compensation using high-positive dispersive optical fibers](https://arxiv.org/abs/1609.00934), arXiv 1609.00934. $D=17$ ps/(nm km).
- FiberOptics4Sale, [Single-mode fibers for communications](https://www.fiberoptics4sale.com/blogs/wave-optics/single-mode-fibers-for-communications). At 10 Gbit/s the limit of a plain line is usually reached at 60 to 80 km.
- Wikipedia, [Wavelength-division multiplexing](https://en.wikipedia.org/wiki/Wavelength-division_multiplexing) and [Fiber-optic communication](https://en.wikipedia.org/wiki/Fiber-optic_communication). Many colours, phase and two polarisations.

The eye in the first figure and the rule in the maths are worked out here.

## Go further

- **Do:** clap in a stairwell, faster and faster, until the claps blur into their echoes.
- **Read:** [Putting a pulse back together](../putting-a-pulse-back-together/index.html), how spreading is undone.
