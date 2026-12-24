---
title: Light that makes its own sound
topic: stimulated Brillouin scattering
time: 25
needs: light-that-bounces-off-sound
goals:
- Say how light and sound can feed each other in a fibre.
- Say why a long fibre carries only a few thousandths of a watt of one pure colour.
- Say what changes that limit.
colour: P=red
---

::: lead
Hold a microphone too near its loudspeaker and a whistle makes itself: a faint sound is fed round and round until it is loud. A long fibre can do this with light.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Left: a laser, a long fibre on a drum, two meters, and the size of the sound along the fibre. Right: the first metres of the fibre and the loop, drawn as sketches. A mW is a thousandth of a watt.]{.soft}
:::

::: txt
The glass hums, and a little light [bounces off that hum](../light-that-bounces-off-sound/index.html) and comes back. With little light going in, that is all that happens.

**Guess first.** You send twice as much light in. Does twice as much come back?

<details><summary>Check your guess</summary>

With little light, yes. Past a certain power, far more than twice comes back, and hardly any more comes out at the far end.

</details>

Now turn the light up.
:::
:::::

## The physics

**Two lights beat.** The light coming back has a pitch 11 GHz below the light going in. (The faint light that comes back 11 GHz higher uses its sound up instead of feeding it, so it stays faint.) Where the two meet they make a beat, a pattern of strong and weak light that runs along the fibre.

**The beat drives the sound.** Light squeezes glass where it is strong. This is *electrostriction*: a push by the light itself, not by heating. The pattern runs exactly as fast as sound, so it pushes the sound along in step.

**The loop closes.** Stronger sound sends more light back, more light back makes a stronger beat, and so on. This is *stimulated Brillouin scattering*. The power where it takes off is the threshold.

::::: two
::: fig
<div id="fig2"></div>

[Light out of the far end and light back, against light sent in, both with the fibre's ordinary loss.]{.soft}
:::

::: txt
**Guess first.** Past the threshold you send more light in. Where does the extra light go?

<details><summary>Check your guess</summary>

Most of it comes back. What gets past levels off.

</details>

A short fibre gives the loop less room to grow, so it takes more light.
:::
:::::

### A limit for cables and lasers

This sets how much light of one pure colour a long cable or a strong fibre laser can carry. The loop needs a colour sharper than the sound's line, about 30 MHz wide. So builders spread the colour, by shaking the light's wave quickly, or use a fibre with a wider core.

## The maths

::::: two
::: txt
### 1. Two lights, running against each other

With $z$ counted from the laser, $I_p$ going in and $I_s$ coming back,
$$\frac{dI_s}{dz}=-gI_pI_s,\qquad\frac{dI_p}{dz}=-gI_pI_s.$$
So $I_p-I_s$ stays the same. The light coming back runs towards the laser, so it grows that way, and the sound is strongest near the laser. While $I_s$ is small it grows by $e^{G}$ on its way back, with $G=gPL/A$ for power $P$, length $L$ and area $A$ of the light.

### 2. The loss along the way

The light fades, so only an effective length counts:
$$L_{eff}=\frac{1-e^{-\alpha L}}{\alpha}.$$
With 0.2 dB/km, 20 km count as 13.1 km.
:::

::: txt
### 3. The threshold

The loop takes off near $G=21$, because $e^{21}$ is about a billion. That is enough to raise the very faint light that the glass's own warmth sends back until it rivals the laser. So
$$P\approx\frac{21A}{gL_{eff}}.$$
With $A=80$ µm², $g=2.5\times10^{-11}$ m/W and 20 km, $P\approx5.1$ mW. For 1 km, 69 mW.

### 4. Almost nothing stays behind

Each bit of light sent back leaves one bit of sound. It takes only the share $10.85\ \text{GHz}/193\ \text{THz}$ of the energy, 1 part in 18 000. The rest goes back as light.
:::
:::::

### What this picture leaves out

The right side is a sketch: the real sound has stripes half a micrometre apart, and the beat runs far too fast to see. The sum for the two meters takes a faint start of one part in a thousand million, and treats the loss only through the effective length. Published values of $g$ differ by a factor of about three from fibre to fibre and book to book, so take each threshold as a guide. The light here has one pure colour and a polarisation that wanders.

## Say it back

How does a little light coming back turn into most of it?

<details><summary>One possible answer</summary>

The light coming back beats with the light going in. The beat moves at the speed of sound and squeezes the glass, so it makes the sound stronger. Stronger sound sends more light back.

</details>

::: card
Light back and light in beat together, the beat builds the sound, and the sound sends more light back. Past the threshold a long fibre passes hardly any more.
:::

## Check yourself

::: quiz
What makes the sound grow?

- The push of the beat of the two lights. => It runs along in step with the sound.
- Heat from the light. -> This push is by the light itself.
- A sound maker at the end. -> There is none: it starts from the glass's hum.
:::

::: quiz
A much shorter fibre needs, for the loop to start,

- more light. => The sound has less length to grow in.
- less light. -> Less length means less growth.
- the same light. -> The growth depends on the length.
:::

::: quiz
Of the energy of the light sent back, the sound keeps

- a very small part. => The sound's pitch is far below the light's.
- about half. -> Then half the light would vanish.
- all of it. -> Then nothing would come back.
:::

## Try it on paper

::::: two
::: txt
**1.** A second fibre gives the light twice the area. What happens to the threshold?

<details><summary>Worked answer</summary>

$P\approx21A/(gL_{eff})$, so it is twice as high.

</details>
:::

::: txt
**2.** Find the threshold of 50 km of the same fibre.

<details><summary>Worked answer</summary>

$L_{eff}=19.5$ km, so $P\approx3.4$ mW. More than twice the length lowers it by only a third, since the light fades on the way.

</details>
:::
:::::

## Sources

- B. Huang, J. Wang and X. Shao, [Fiber-based techniques to suppress stimulated Brillouin scattering](https://www.mdpi.com/2304-6732/10/3/282), Photonics, 2023. The threshold, the limit for networks and fibre lasers, and wider cores.
- C. Hilweg and others, [Limits and prospects for long-baseline optical fiber interferometry](https://arxiv.org/abs/2208.09247), arXiv. A lower value of $g$, and the effect of polarisation.
- Y. Zhang and others, [Inline-amplification-free time transfer](https://arxiv.org/abs/2412.18503), arXiv. The higher value of $g$, and spreading the colour.
- X. Bao and L. Chen, [Recent progress in Brillouin scattering based fiber sensors](https://www.mdpi.com/1424-8220/11/4/4152), Sensors, 2011. The beat, electrostriction and the line's width.

## Go further

- **Do:** call one phone from another, put both on loudspeaker at low volume, and bring them slowly together, away from your ears. A whistle may start at one distance; some phones suppress it.
- **Read:** [Brillouin scattering](https://en.wikipedia.org/wiki/Brillouin_scattering), on Wikipedia.
