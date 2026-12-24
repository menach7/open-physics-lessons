---
title: How far light can go
topic: attenuation and decibels
time: 30
needs: light-that-cannot-get-out why-the-sky-is-blue
goals:
- Say what takes light away in a fibre.
- Say why long lines use 1550 nm.
- Count losses in decibels.
---

::: lead
The light in the fibre cables under the sea has a colour that nobody can see. Why that one?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[A lamp sends light through a drum of fibre to a meter. Left: a tiny piece of the glass, far from to scale. Right: the share of the light left at each distance. Light beyond red cannot be seen; it is drawn here in dull red.]{.soft}
:::

::: txt
A window looks clear. Look into the edge of a pane and it looks green: iron in the glass takes the red, and that way through is long. The glass of a fibre has almost no iron. What takes the light there?

**Guess first.** Which goes further in a fibre: blue light, red light, or light beyond red that no eye sees?

<details><summary>Check your guess</summary>

The one beyond red, near 1550 nm. There the glass takes the least away.

</details>

Change the colour and watch what happens inside the glass.
:::
:::::

## The physics

**Unevenness throws light aside.** Glass is frozen liquid, a little uneven on a tiny scale. Short waves are thrown aside far more than long ones, [as in the sky](../why-the-sky-is-blue/index.html). This is *Rayleigh scattering*.

**The atoms take light in.** Long infrared waves set the bonds of the glass shaking, and their energy stays behind.

**In between is a valley.** Beyond red, the scattering has become weak and the shaking has not yet set in. The bottom lies near 1550 nm.

### Where fibres work

Fibre links use three *windows*: near 850, 1310 and 1550 nm. Cables under the sea use 1550 nm, where the loss is least. Older fibre also held traces of water, which took light near 1383 nm.

The loss of strength with distance is called *attenuation*.

## The bottom of the valley

::::: two
::: fig
<div id="fig2"></div>

[Very clean glass. Dashed: the two causes. Full line: both together. Each level line is ten times the one below.]{.soft}
:::

::: txt
**Guess first.** After 15 km of the best part of the valley, how much light is left?

<details><summary>Check your guess</summary>

More than half: 58%, at 0.16 dB in each kilometre. In a real cable, at about 0.2 dB, half is left after 15 km.

</details>

Find the lowest point.
:::
:::::

## The maths

::::: two
::: txt
### 1. Each kilometre takes the same share

So the power falls [as in any material](../how-a-material-swallows-light/index.html). It is counted in *decibels*:
$$\text{loss in dB}=10\log_{10}\frac{P_\text{in}}{P_\text{out}}.$$
10 dB is ten times less, 3 dB is half. Losses in a row simply add. At 0.2 dB/km, half is left after 15 km and 1% after 100 km.
:::

::: txt
### 2. The two causes

For very clean glass, with $\lambda$ in µm, in dB/km:
$$\alpha\approx\frac{0.8}{\lambda^4}+7.8\times10^{11}\,e^{-48.5/\lambda}.$$
The lowest value is 0.16, at 1.54 µm. Common cable is a little above: about 0.2 dB/km at 1550 nm and 0.4 at 1310 nm. Thick-core fibre loses 2.5 to 3 dB/km at 850 nm.
:::
:::::

### What this picture leaves out

The curve is for very clean glass, with a middle value, 0.8, for the scattering. Common fibre lies above it, mostly so at short wavelengths. The purest fibre, made for long sea cables, lies a little below: about 0.15 dB/km at 1550 nm. Water traces add a bump near 1383 nm. Sharp bends, joints and splices lose light too. Real values differ from one maker to another.

## Say it back

Why is 1550 nm a good colour for a long fibre?

<details><summary>One possible answer</summary>

It is long enough that little light is thrown aside, and short enough that the atoms hardly take it in.

</details>

::: card
Short waves are thrown aside and long waves shake the glass. Near 1550 nm both are small.
:::

## Check yourself

::: quiz
Light of 1550 nm goes furthest in a fibre because

- little of it is thrown aside, and the glass takes in little. => The bottom of the valley.
- no eye can see it. -> Seeing has nothing to do with it.
- it travels faster than red light. -> Speed does not decide the loss.
:::

::: quiz
A fibre loses 0.2 dB in each kilometre. After 30 km there is left

- about a quarter. => 6 dB: halved twice.
- about 94%. -> Each kilometre takes about 4.5%, thirty times over.
- 6%. -> 6 is the loss in dB, not a percentage.
:::

::: quiz
Blue light is a poor choice for a long fibre because

- short waves are thrown aside much more. => As in the sky.
- blue light has no energy. -> It has more in each photon.
- glass is not clear to blue at all. -> A short piece looks quite clear.
:::

## Try it on paper

::::: two
::: txt
**1.** 1 mW goes in, the receiver needs 1 µW, and joints lose 3 dB. At 0.2 dB/km, how long may the line be?

<details><summary>Worked answer</summary>

1 mW to 1 µW is 30 dB. Less 3 dB leaves 27 dB, and $27/0.2=135$ km.

</details>
:::

::: txt
**2.** A plastic fibre loses 0.15 dB per metre. How much is left after 100 m?

<details><summary>Worked answer</summary>

$0.15\times100=15$ dB, so $10^{-1.5}=3.2\%$.

</details>
:::
:::::

## Sources

- The FOA, [Measuring loss](https://www.thefoa.org/tech/ref/testing/test/loss.html) and [Optical fiber](https://www.thefoa.org/tech/ref/basic/fiber.html). The windows, scattering, cable values and the water peak.
- Wikipedia, [Optical fiber](https://en.wikipedia.org/wiki/Optical_fiber). Scattering and infrared absorption.
- A. Abun and A. V. Gholap, [preprint on step-index fibres](https://www.preprints.org/manuscript/202611.1545), not peer reviewed. The two terms of the curve. It gives 0.7 to 0.9 for the scattering constant; this lesson takes 0.8.
- Wikipedia, [Submarine communications cable](https://en.wikipedia.org/wiki/Submarine_communications_cable). 1550 nm under the sea.
- Wikipedia, [Float glass](https://en.wikipedia.org/wiki/Float_glass). Green in thick glass, from iron.

## Go further

- **Do:** look into the edge of a glass shelf or a pane, without touching a sharp edge.
- **Read:** [Why the sky is blue](../why-the-sky-is-blue/index.html), the same scattering overhead.
