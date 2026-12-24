---
title: A fibre that listens
topic: distributed acoustic sensing
time: 25
needs: why-the-sky-is-blue how-few-numbers-a-crystal-needs
goals:
- Say why a plain glass fibre sends light back.
- Work out where a sound is from the time its echo takes.
- Say why the turn of an echo's wave gives the size of a stretch.
colour: φ=red
---

::: lead
Shout down a deep well and count until the echo: the count tells how deep it is. A plain glass fibre in the ground can be asked the same way, with flashes of light.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Above left: a fibre 1 km long in a trench, with the source where it is as the minute starts. Above right: about ten metres of the glass under it. Below: one minute of echoes, filling in real time. The stretch is drawn far larger than real.]{.soft}
:::

::: txt
A box at one end holds a laser and a detector. It sends short flashes into the fibre. A walker, a train or a digging machine shakes the ground, and each shake stretches the glass a little.

**Guess first.** One echo takes twice as long as another. Where was it sent back?

<details><summary>Check your guess</summary>

Twice as far along the fibre.

</details>

**One more guess.** The walker stops and stands quite still. Do they go on leaving marks?

<details><summary>Check your guess</summary>

No. A mark is an echo that *changed* since the flash before. A fibre at rest sends the same echoes every time.

</details>
:::
:::::

## The physics

**Uneven glass.** Glass is never perfectly even. Every bit of it throws a little light aside, and some of that runs back down the fibre. It is the same kind of scattering [that makes the sky blue](../why-the-sky-is-blue/index.html), called *Rayleigh scattering*.

**Time gives the place.** Send one short flash and listen. An echo that comes back later comes from further away. So one thread of glass works like a long row of microphones. This is *distributed acoustic sensing*.

**Only change is sound.** The echoes from all the uneven spots add up to a jagged pattern along the fibre. It looks like noise, but it stays the same as long as the fibre rests. A footstep changes it just where the foot is.

### Guarding pipes and rails, and listening to the sea floor

A fibre laid along a pipeline can report digging or a leak anywhere along it. A fibre beside a railway can follow the trains. Telephone cables on the sea floor have spare fibres, and 20 km of one has been used to record a small earthquake.

### How large a stretch

::::: two
::: fig
<div id="fig2"></div>

[Two spots 10 m apart. Left: each sends back an echo, and the arrows show the step of the two waves. Right: the light on the detector when the two echoes fall on it together.]{.soft}
:::

::: txt
Stretch the glass between two spots and the far echo has further to go. It comes back later by a tiny part of a wave: its arrow turns. Every echo from beyond the foot is late by the same amount. So the box compares each echo with one from a few metres nearer: only a pair with the foot between them sees a change.

**Guess first.** The detector gets more or less light as the stretch grows. Can the brightness alone say how large the stretch is?

<details><summary>Check your guess</summary>

No. Many stretches give the same brightness. Following the arrow and counting its turns does give the size.

</details>

Now turn the arrow exactly once.
:::
:::::

## The maths

::::: two
::: txt
### 1. Place from time

Light goes at $c/n$ in glass, with $n=1.468$, and an echo goes there and back:
$$z=\frac{ct}{2n}.$$
The next flash may leave only when the last echo is home, so a fibre of length $L$ allows $f\le c/2nL$ flashes a second. For 10 km an echo takes up to 98 µs: at most 10 200 flashes a second.
:::

::: txt
### 2. Stretch from the turn

Call the length between the spots $G$ and its share of stretch $\varepsilon$, the [strain](../stretch-squeeze-and-slide/index.html). The arrow turns by
$$\Delta\varphi=\frac{4\pi n\,(0.78\,\varepsilon G)}{\lambda}$$
radians, 6.28 of them to a full turn. The 0.78 is there because stretched glass also [lowers its index](../how-few-numbers-a-crystal-needs/index.html). At $\lambda=1550$ nm that is 9.28 radians for each µm of stretch, a full turn for 677 nm. One part in $10^{9}$ over 10 m is 10 nm: 0.093 radians.
:::
:::::

### What this picture leaves out

Light is lost along the way, so far echoes are fainter. Some places happen to send back very little. A sound that meets the fibre from the side is felt much less than one that runs along it. The stretches of the walker, train and digger are drawn to show their shapes, not measured. The flash is shown some 200 000 times slower than real, and in the enlarged view some 20 million times.

## Say it back

How can a bare fibre tell where a footstep is?

<details><summary>One possible answer</summary>

Every bit of it sends back a little light. The echo from further away comes later, and the echoes that change mark the place.

</details>

::: card
Every bit of glass sends back a little light. The time of the echo gives the place; the change in its wave gives the shake.
:::

## Check yourself

::: quiz
One echo comes back 20 µs after another. Its spot is further along by about

- 2 km. => The extra path is there and back.
- 4 km. -> That forgets the way back.
- 20 m. -> Light goes much further in 20 µs.
:::

::: quiz
The fibre is made much longer. The flashes must be sent

- less often. => The last echo takes longer to come home.
- more often. -> The echoes would arrive on top of each other.
- just as often. -> Then a flash leaves before the last echo is home.
:::

::: quiz
While the fibre rests, the pattern of echoes along it

- is jagged and stays the same. => The uneven spots do not move.
- is jagged and changes all the time. -> The spots are frozen in the glass.
- is smooth. -> The echoes from random spots add up unevenly.
:::

## Try it on paper

::::: two
::: txt
**1.** An echo comes back 30 µs after its flash. How far along the fibre was it sent back?

<details><summary>Worked answer</summary>

$z=ct/2n=3.0\times10^{8}\times30\times10^{-6}/(2\times1.468)=3.07$ km.

</details>
:::

::: txt
**2.** Two spots 10 m apart show the arrow turned by 0.50 radians. How much longer did the glass between them become?

<details><summary>Worked answer</summary>

$0.50/9.28=0.054$ µm, that is 54 nm. Over 10 m it is 5.4 parts in $10^{9}$.

</details>
:::
:::::

## Sources

- Wikipedia, [Distributed acoustic sensing](https://en.wikipedia.org/wiki/Distributed_acoustic_sensing). The flashes, the timing, and watching pipelines.
- Wikipedia, [Rayleigh scattering](https://en.wikipedia.org/wiki/Rayleigh_scattering). The light that glass sends back.
- S. L. B. Fredriksen and others, [Tracking and classifying objects with DAS data along railway](https://arxiv.org/abs/2405.01140), 2024.
- N. J. Lindsey, T. C. Dawe and J. B. Ajo-Franklin, [Illuminating seafloor faults and ocean dynamics with dark fiber distributed acoustic sensing](https://www.osti.gov/biblio/1576077), Science, 2019.
- L. Mercadé and others, [Vertical engineering for large stimulated Brillouin scattering](https://arxiv.org/abs/2011.02186), arXiv. The numbers of silica behind the 0.78.

## Go further

- **Do:** stand well back from a large wall, clap once, and count until the echo. Sound goes about 340 m in a second, and the echo goes there and back.
- **Read:** [Rayleigh scattering](https://en.wikipedia.org/wiki/Rayleigh_scattering), on Wikipedia.
