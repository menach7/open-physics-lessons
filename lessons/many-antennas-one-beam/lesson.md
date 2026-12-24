---
title: Many antennas, one beam
topic: phased arrays
time: 30
needs: how-a-wire-sends-radio two-ways-at-once
goals:
- Say how delays turn a beam without moving anything.
- Say what more aerials do to the beam.
- Say when a second beam appears.
---

::: lead
A flat panel for satellite internet follows satellites across the sky without turning after them. How?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[A panel on a roof, its beam and a satellite crossing the sky. Below: the small aerials of one row, each with its delay, their waves and the front that all the waves share. A delay of 360° is one whole wave, so it is written as 0° again.]{.soft}
:::

::: txt
A row of people drop stones into a lake. All at once, the waves join into a straight front. One after the other, the front slants.

**Guess first.** Each aerial sends a little later than its neighbour on the left. Does the beam tilt to the left or to the right?

<details><summary>Check your guess</summary>

To the right, towards the later ones. The earlier waves have had longer to travel, so the front leans.

</details>

Change the delay, then follow the satellite.
:::
:::::

## The physics

**Many small aerials send the same wave**, each a little later than the one beside it.

**The waves are in step in one direction only.** There they add up. In other directions they largely cancel, as [waves do](../two-ways-at-once/index.html).

**Change the delays and the beam turns**, with nothing moving. This is a *phased array*.

**More aerials make a narrower beam.**

### Where it is used

The idea is older than radar. In 1905 Ferdinand Braun sent radio waves mostly one way with three aerials, one of them a quarter of a swing late, and turned the beam with a switch. In the Second World War it went into radar. Now a user panel for satellite internet is a phased array, and it tracks the satellites as they pass. Research chips for car radar steer a beam this way, and a base station can aim at one phone. In reverse, many telescopes working together see as sharply as one huge one.

## Room for a second beam

::::: two
::: fig
<div id="fig2"></div>

[Sixteen aerials: the strength sent in each direction. Dashed: where the delays aim. Only the row's own part is drawn, not the pattern of each small aerial.]{.soft}
:::

::: txt
**Guess first.** You put the aerials further apart to make a bigger, sharper panel. Is anything lost?

<details><summary>Check your guess</summary>

Yes. When they stand too far apart, the waves are in step in a second direction too, and power goes there.

</details>

Change the spacing and the aim.
:::
:::::

## The maths

::::: two
::: txt
### 1. Adding arrows

$N$ aerials give $N$ equal arrows, each turned by the same angle from the last, [as between two mirrors](../light-between-two-mirrors/index.html). Their sum is as large as
$$\left|\frac{\sin(Nx/2)}{\sin(x/2)}\right|,\quad x=kd(\sin\theta-\sin\theta_0).$$
The strength in the figures is the square of this, divided by $N^2$ so that the most is 1. The delay between neighbours is $kd\sin\theta_0$, with $k=2\pi/\lambda$, spacing $d$ and aim $\theta_0$. Here $\theta$ and $\theta_0$ are measured from straight ahead of the panel, not from the wire as in [How a wire sends radio](../how-a-wire-sends-radio/index.html).
:::

::: txt
### 2. Width and second beams

Straight ahead the beam, measured between the places where the strength has fallen to half, is about $0.886\,\lambda/(Nd)$ radians wide: 6.3° for 16 aerials half a wave apart, 3.2° for 32. Aimed to the side it widens: 7.3° at 30°.

A second beam has room when
$$d>\frac{\lambda}{1+|\sin\theta_0|}.$$
Aimed at 45°, that is 0.59 of a wave; with sixteen aerials its edge shows from about 0.57.
:::
:::::

### What this picture leaves out

Each small aerial has a pattern of its own, and neighbours disturb one another. A real panel is a square, steered both ways. A delay given in degrees is right for one frequency only. The energy is only moved: in the middle of the beam $N$ aerials give $N^2$ times the strength of one, for $N$ times the power, because other directions get less.

## Say it back

How can a flat panel turn its beam without moving?

<details><summary>One possible answer</summary>

Each small aerial is delayed a little more than the last, so the waves are in step in a chosen direction.

</details>

::: card
Delay each aerial a little more than its neighbour, and the beam turns. More aerials make it narrow; too wide a spacing makes a second one.
:::

## Check yourself

::: quiz
To turn the beam further to one side you

- make the delay from each aerial to the next larger. => The front leans more.
- switch on more aerials. -> That narrows the beam.
- send with more power. -> Stronger, in the same direction.
:::

::: quiz
With twice as many aerials at the same spacing, the beam is

- half as wide. => The row is twice as long.
- twice as wide. -> A longer row aims more sharply.
- unchanged. -> The width goes with the length of the row.
:::

::: quiz
The aerials stand a whole wave apart. Then

- a second beam is there, even when aiming straight ahead. => In step at 90° too.
- the beam is narrower and nothing else. -> A second beam has appeared.
- nothing is sent. -> Straight ahead all are still in step.
:::

## Try it on paper

::::: two
::: txt
**1.** Aerials half a wave apart. What delay between neighbours aims the beam at 45°?

<details><summary>Worked answer</summary>

$kd=180^\circ$, so the delay is $180\sin45^\circ\approx$ **127°**.

</details>
:::

::: txt
**2.** A panel 50 cm wide works at 12 GHz. How narrow is its beam, and how many aerials half a wave apart fill a square of that size?

<details><summary>Worked answer</summary>

The wave is 2.5 cm. Width $0.886\times2.5/50$ rad $\approx$ **2.5°**. At 1.25 cm apart, $40\times40=$ **1600**.

</details>
:::
:::::

## Sources

- Wikipedia, [Phased array](https://en.wikipedia.org/wiki/Phased_array). Steering by delay without moving, Braun's three aerials of 1905, and radar in the Second World War.
- Wikipedia, [Antenna array](https://en.wikipedia.org/wiki/Antenna_array). Spacing and second beams (grating lobes).
- Wikipedia, [Starlink](https://en.wikipedia.org/wiki/Starlink). The user panel.
- Sabanci University, [77-GHz phased-array radar receiver](https://research.sabanciuniv.edu/id/eprint/30027/). A research receiver for car radar that steers its beam.
- Wikipedia, [MIMO](https://en.wikipedia.org/wiki/MIMO). A beam aimed at one phone.
- Wikipedia, [Astronomical interferometer](https://en.wikipedia.org/wiki/Astronomical_interferometer). Telescopes working as one.

## Go further

- **Do:** in a bath or a wide pan, dip the teeth of a comb all at once, then one end first. Watch which way the ripples go.
- **Read:** [Two ways at once](../two-ways-at-once/index.html), where waves add and cancel.
