---
title: How a wire sends radio
topic: dipole antennas
time: 30
needs: waves-in-every-direction waves-that-stand-on-a-line
goals:
- Say what makes a wire send out radio waves.
- Say why an aerial is about half a wave long.
- Say in which directions the waves go.
---

::: lead
Cables, pipes and fibres hold a wave in. An aerial lets it go. A car's old FM aerial is about 75 cm long, the wire in a Wi-Fi aerial about 3 cm. Who decided that?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[A radio drives a straight aerial, fed in its middle. Far off, a second aerial lights a lamp. Below: the electrons and the current in the wire, and the share of the radio's power that goes out at each frequency.]{.soft}
:::

::: txt
Shake one end of a rope, and a wave runs off. Shake charge to and fro, and radio waves run off.

**Guess first.** You send at 100 MHz, where a wave is 3 m long. Is the best aerial the longest one you can build?

<details><summary>Check your guess</summary>

No. About half a wave, a little under 1.5 m, sends best. At one whole wave, 3 m, almost nothing goes out from a radio made for the short one.

</details>

Tune the length, then the frequency.
:::
:::::

## The physics

**Shaken charge sends waves.** The radio pushes electrons up and down the wire.

**The wire has its own rhythm.** The push runs from the middle to the ends, turns round there and comes back. When the wire is about half a wave long, the way there and back takes half a swing. By then the radio is pushing the other way too, so the two [add](../waves-that-stand-on-a-line/index.html), and a small push makes a large current.

**Too short or too long, the pushes get in each other's way**, and little goes out. At one and a half waves the pushes fit again. A wire fed in the middle like this is a *dipole antenna* (*antenna* is another word for aerial).

### Half of it can be a mirror

Stand a wire upright on a metal roof. The roof acts as a mirror and supplies the other half, so a quarter of a wave is enough: about 75 cm for FM radio, and 3 cm for Wi-Fi at 2.4 GHz.

## Where the waves go

::::: two
::: fig
<div id="fig2"></div>

[How strongly the aerial sends in each direction, as a shape around the wire. Dashed: something that sends the same everywhere. The size of the shape is not the size of the wire.]{.soft}
:::

::: txt
**Guess first.** You make the aerial longer. Does it send more and more to the side?

<details><summary>Check your guess</summary>

Only up to about one and a quarter waves. Beyond that the shape breaks into several beams.

</details>

Turn the shape and look along the wire.
:::
:::::

## The maths

::::: two
::: txt
### 1. Adding up the wire

On a thin wire of half-length $l$ the current is close to $I_0\sin k(l-|z|)$, with $k=2\pi/\lambda$. Each bit of wire sends its own small wave. Far away they add to a field
$$E\propto\frac{\cos(kl\cos\theta)-\cos kl}{\sin\theta}$$
at the angle $\theta$ from the wire. $E$ is the field; the second figure draws its square, the power.
:::

::: txt
### 2. How much goes out

The power sent is $\tfrac12 I^2R$, where $R$ is the *radiation resistance*. It is not heat: it counts power that leaves. A half-wave aerial has $R\approx73$ Ω and sends 1.64 times as much to the side as the same everywhere would. A short one of length $L$ has
$$R\approx20\pi^2\left(\frac{L}{\lambda}\right)^2\ \Omega,$$
only 2 Ω at a tenth of a wave.
:::
:::::

### What this picture leaves out

A thin bare wire alone in empty space, and a radio with nothing to tune a wrong length with. The ground, a car body or your hand change the numbers. A thicker wire has to be cut a little shorter still. Close to the wire there is also energy that goes out and comes back without leaving. The first figure uses a method that is rough for long wires.

## Say it back

Why is an aerial often about half a wave long?

<details><summary>One possible answer</summary>

Then the way to the ends and back takes half a swing. The returning push finds the radio pushing the other way too, so the two add, and the large current sends much power.

</details>

::: card
Shaken charge sends waves. A wire about half a wave long rings with the shaking, so a small push drives a large current.
:::

## Check yourself

::: quiz
An aerial a tenth of a wave long

- sends little for the same push. => It is far from its rhythm, and its radiation resistance is small.
- sends nothing at all. -> A little still goes out.
- sends more than a half-wave one. -> Much less, from the same radio.
:::

::: quiz
The radiation resistance of 73 Ω

- counts the power that is sent out. => As a resistor would use it up.
- is heat made in the wire. -> That is a separate, ordinary resistance.
- is the resistance of copper. -> A copper wire has far less.
:::

::: quiz
Straight along the direction of the wire, an aerial like this sends

- nothing. => The shape has a hole there.
- most of its power. -> It sends most to the side.
- as much as to the side. -> Look along the wire in the second figure.
:::

## Try it on paper

::::: two
::: txt
**1.** How long is half a wave at 433 MHz?

<details><summary>Worked answer</summary>

The wave is $300/433=0.69$ m long, so half is about **35 cm**.

</details>
:::

::: txt
**2.** An aerial 0.05 of a wave long has 5.0 Ω of ordinary resistance in its wire. What share of the power goes out?

<details><summary>Worked answer</summary>

$R=20\pi^2\times0.05^2=0.49$ Ω. So $0.49/(0.49+5.0)\approx$ **9%**. The rest is heat.

</details>
:::
:::::

## Sources

- Wikipedia, [Dipole antenna](https://en.wikipedia.org/wiki/Dipole_antenna). 73 Ω, gain 1.64, the shortening of a real half wave, 1.25 waves, nothing along the wire.
- Wikipedia, [Radiation resistance](https://en.wikipedia.org/wiki/Radiation_resistance). What it means, and the short aerial.
- Wikipedia, [Whip antenna](https://en.wikipedia.org/wiki/Whip_antenna) and [Monopole antenna](https://en.wikipedia.org/wiki/Monopole_antenna). The 75 cm aerial and the ground plane.
- Wikipedia, [Wi-Fi](https://en.wikipedia.org/wiki/Wi-Fi). The 2.4 GHz band.

## Go further

- **Do:** on a radio with a pull-out aerial, find a weak station, then pull the aerial out and push it in.
- **Read:** [Waves that stand on a line](../waves-that-stand-on-a-line/index.html), the rhythm of a wire.
