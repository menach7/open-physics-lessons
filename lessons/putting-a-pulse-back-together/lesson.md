---
title: Putting a pulse back together
topic: dispersion compensation and chirped pulses
time: 30
needs: why-pulses-spread
goals:
- Say how spreading in a fibre can be undone.
- Choose the length of special fibre that undoes it.
- Say why strong flashes are stretched before they are made stronger.
---

::: lead
After 100 km of fibre a short flash has become a blur. Can the blur be undone?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[A flash runs through the line, then through a drum of special fibre, to a detector. Below: the flash at the ringed place. The stripes stand for colours very close together; stripes stacked on each other pass at the same moment.]{.soft}
:::

::: txt
Runners have spread out along a track. At a whistle all turn and run back. They reach the start together.

**Guess first.** A second fibre follows the first. Can it make the flash short again, or is the damage done?

<details><summary>Check your guess</summary>

It can. No colour was lost. The colours were only sorted, and glass that sorts the other way unsorts them.

</details>

Choose the drum, then look along the way.
:::
:::::

## The physics

**Spreading is sorting.** In the line the shorter wavelengths gain time and the longer ones fall behind. The flash is now *chirped*: its colour changes from its start to its end.

**Sort the other way.** A *dispersion-compensating* fibre treats colours the opposite way. In it the longer wavelengths gain time.

**A little goes a long way.** Such fibre often has $D$ near $-100$ ps/(nm km) at 1550 nm, against $+17$ in the line. So 17 km of it undo 100 km.

## Stretch, strengthen, squeeze

::::: two
::: fig
<div id="fig2"></div>

[One flash taken through three steps. Each level line marks a thousand times the peak power of the one below. Under each bar: how long the flash is, and its energy. The limit of 20 MW is chosen for this example.]{.soft}
:::

::: txt
The same trick makes the strongest laser flashes. A short flash made stronger directly would wreck the amplifier, because its power comes all at once.

**Guess first.** How can you give a flash a million times the energy and keep the amplifier safe?

<details><summary>Check your guess</summary>

Stretch it first. The same energy spread over a longer time has a lower peak power. Press it together afterwards.

</details>

Choose a stretch and a gain.

This is *chirped pulse amplification*. Donna Strickland and Gérard Mourou shared half of the 2018 Nobel Prize in Physics for it. Its short, strong flashes are used in eye surgery to correct sight. Strong lasers stretch and press with pairs of gratings (plates with fine, even lines that send each colour its own way), not with fibre.
:::
:::::

## The maths

::::: two
::: txt
### 1. Undoing the delay

A wavelength $\Delta\lambda$ from the middle arrives late by
$$\tau=(D_1L_1+D_2L_2)\,\Delta\lambda.$$
Every colour arrives together when
$$D_1L_1+D_2L_2=0.$$
The line gives $17\times100=1700$ ps/nm, so $L_2=1700/100=17$ km.
:::

::: txt
### 2. Peak power

The peak power is about the energy divided by the length in time:
$$P\approx E/T.$$
1.0 mJ in 100 fs is 10 GW. Stretched a thousand times, to 100 ps, it is 10 MW. Pressing it together again gives back the 10 GW.
:::
:::::

### What this picture leaves out

Light lost on the way is not given back, and noise is not removed. Strong light also changes the glass a little, which this undoing does not reverse. One drum fits all colours only roughly. $E/T$ is right to a small factor, set by the shape of the flash. Real amplifiers are limited by power on each bit of their area, so a wider beam allows more.

## Say it back

Why can spreading be undone?

<details><summary>One possible answer</summary>

No colour was lost; each was only delayed by a different amount. Delaying the others by just as much brings them together again.

</details>

::: card
Spreading only sorts colours, so glass that sorts them the other way undoes it.
:::

## Check yourself

::: quiz
After the special fibre the flash is short again because

- the colours that were ahead now wait for the others. => Their head start is taken back.
- the lost light is given back. -> Loss stays.
- the fibre squeezes the glass around the light. -> Only the travel times differ.
:::

::: quiz
You use far too much special fibre. The flash comes out

- spread again, with its colours in the other order. => The sorting has gone past zero.
- shorter than at the start. -> Its band of colours allows no shorter.
- unchanged. -> The extra fibre goes on sorting.
:::

::: quiz
A flash is stretched before it is made stronger so that

- its peak power stays low enough not to harm the amplifier. => The same energy, spread in time.
- it can hold more colours. -> Stretching moves colours and adds none.
- it travels more slowly. -> Its speed is not the point.
:::

## Try it on paper

::::: two
::: txt
**1.** A line of 80 km has $D=17$ ps/(nm km). The special fibre has $-85$. How long must it be?

<details><summary>Worked answer</summary>

$L_2=17\times80/85=16$ km.

</details>
:::

::: txt
**2.** A flash of 2.0 mJ lasts 50 fs. What is its peak power, and what if it is stretched to 200 ps?

<details><summary>Worked answer</summary>

$2.0\times10^{-3}/(50\times10^{-15})=40$ GW. Stretched: $2.0\times10^{-3}/(200\times10^{-12})=10$ MW.

</details>
:::
:::::

## Sources

- Wikipedia, [Dispersion (optics)](https://en.wikipedia.org/wiki/Dispersion_(optics)). Cancelling with a fibre of the opposite sign.
- [Symmetrical dispersion compensation for high speed optical links](https://arxiv.org/abs/1112.2058), arXiv 1112.2058. Compensating fibre with up to about $-100$ ps/(nm km).
- Wikipedia, [Chirped pulse amplification](https://en.wikipedia.org/wiki/Chirped_pulse_amplification). Stretching, amplifying, pressing, and damage to the amplifier.
- American Physical Society, [The 2018 Nobel Prize in Physics](https://www.aps.org/apsnews/2018/11/the-2018-nobel-prize-in-physics). Strickland, Mourou and eye surgery.

## Go further

- **Do:** walk beside a friend, one fast and one slow, for ten seconds. Then swap speeds for ten more. You end side by side.
- **Read:** [Why pulses spread](../why-pulses-spread/index.html), where the sorting comes from.
