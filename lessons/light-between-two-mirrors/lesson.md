---
title: Light between two mirrors
topic: Fabry-Perot cavities
time: 30
needs: colours-of-a-soap-film
colour: T=gold
goals:
- Say why two good mirrors can let all of the light through.
- Find which colours get through, and how far apart they are.
- Work out how sharp those colours are from what the mirrors reflect.
---

::: lead
Each mirror lets only 1% of the light through. How can two of them, one behind the other, let *all* of it through?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[A laser's light comes from the left. In the middle is the sum of all the trips between the mirrors, drawn slowed down, with its largest height as a faint line; the violet glow is how bright it is there. A real gap holds thousands of waves, not twenty. These mirrors lose no light.]{.soft}
:::

::: txt
Start with one mirror. It reflects most of the light and lets the rest through.

**Guess first.** You put a second mirror behind the first. Does less light get through?

<details><summary>Check your guess</summary>

Usually yes, far less. But at some colours, more gets through than before: all of it.

</details>

Now put the second mirror **In place**, and move **Waves in a round trip**. A round trip is there and back.

**Guess first.** All the light gets through. Is the light between the mirrors then weaker or stronger than what comes in?

<details><summary>Check your guess</summary>

Much stronger. With mirrors that reflect 99%, the light moving forward inside is 100 times what comes in.

</details>
:::
:::::

## The physics

**Light runs to and fro.** A little gets in through the first mirror. The second sends most of it back, and the first sends most of that back again. On every trip a little leaks out at each end.

**In step, it builds up.** Suppose a round trip holds a whole number of waves. Then each new trip adds exactly on top of the older ones. With 99% mirrors, the light moving forward inside grows to 100 times what comes in. One per cent of 100 is all of it.

**Why nothing comes back.** The light sent back has two parts: what bounces off the first mirror, and what leaks back out from inside. When the waves fit, the two are equal and opposite, so they cancel. When the waves do not fit, they do not cancel.

**No energy is made.** The strong light inside came in earlier and has not left yet. It builds up over many trips, as a swing does when you push in time.

This pair of mirrors is called a *Fabry-Perot cavity*. It needs light that keeps step for longer than it stays inside, such as laser light.

### A comb of colours

::::: two
::: fig
<div id="fig2"></div>

[Two mirrors 5 mm apart. The colours that fit make narrow lines, like the teeth of a comb.]{.soft}
:::

::: txt
Each colour has its own wavelength, so only some colours fit. Make the mirrors better and watch the lines.

**Guess first.** You move one mirror by a tiny distance. How far must you move it before the comb looks the same again?

<details><summary>Check your guess</summary>

Half a wavelength, about 316 nm. The round trip is then one whole wave longer, so the next number of waves fits where the last one did.

</details>

So a mirror moved by much less than a wavelength already shifts the lines. With narrow lines you can see a very small move.
:::
:::::

### Where such pairs are used

A [laser](../light-that-copies-itself/index.html) is built between two of them. So are the 4 km arms of gravitational-wave detectors. There the light goes to and fro about 300 times, so when a mirror moves a tiny bit, the wave shifts about 300 times as much as in a single trip. For both arms, see [One photon, two roads](../one-photon-two-roads/index.html).

## The maths

::::: two
::: txt
### 1. What fits

The mirrors are a distance $L$ apart, in air. A round trip holds a whole number of waves when
$$2L=m\lambda,\qquad m=1,2,3,\dots$$
For $L=5$ mm and 633 nm, $m$ is about 15 798.

### 2. Adding the trips

Each mirror reflects the share $R$ of the power. In one round trip the wave is multiplied by $Re^{i\varphi}$, with $\varphi=2\pi\cdot2L/\lambda$. Through both mirrors passes $1-R$ of the first wave. All trips together send through the amplitude
$$(1-R)\left(1+Re^{i\varphi}+R^2e^{2i\varphi}+\dots\right)=\frac{1-R}{1-Re^{i\varphi}},$$
leaving out a common phase. It is the same sum as in [Light in circles](../light-in-circles/index.html).

### 3. What gets through

The share of power is its size squared:
$$T=\frac{(1-R)^2}{|1-Re^{i\varphi}|^2}=\frac1{1+F'\sin^2(\varphi/2)},\qquad F'=\frac{4R}{(1-R)^2}.$$
The share sent back is $1-T$. At a whole number of waves, $T=1$. Halfway between, with $R=0.99$, it is only $2.5\times10^{-5}$.
:::

::: txt
### 4. How strong inside

What leaves through the second mirror is the share $1-R$ of the forward light inside. So that light is $T/(1-R)$ times what comes in. On a line this is $1/(1-R)$: 10 times for $R=0.9$, and 100 times for $R=0.99$.

### 5. Spacing and width

The lines are at $f=mc/2L$, so they are $c/2L$ apart: 30 GHz, or 40 pm near 633 nm. The spacing divided by the width of a line is the *finesse*:
$$\mathcal F\approx\frac{\pi\sqrt R}{1-R}.$$
It is 30 for $R=0.9$, 313 for $R=0.99$ and 3140 for $R=0.999$. At 99% a line is 96 MHz wide, or 0.13 pm.

### 6. How long the light stays

A line of width $\delta f$ goes with a storage time
$$\tau=\frac1{2\pi\,\delta f}.$$
At 99% this is 1.7 ns. In that time light travels 50 cm: about 50 round trips of 1 cm.
:::
:::::

### What this picture leaves out

Real mirrors swallow some light. If each lets 0.9% through and swallows 0.1%, then at best $(0.9/1.0)^2=81\%$ gets through. Real beams also spread, so the mirrors are often curved. A real mirror shifts the wave a little when it reflects, which moves the lines without changing their spacing.

## Say it back

How can two mirrors that each let 1% through let all of the light through?

<details><summary>One possible answer</summary>

Light that gets in runs to and fro. If a round trip holds a whole number of waves, the trips add up, and the light moving forward inside grows to 100 times what comes in. The second mirror lets 1% of that through, which is all of it.

</details>

::: card
When the waves fit, light builds up between the mirrors until as much leaves as comes in.
:::

## Check yourself

::: quiz
Two mirrors each let 1% of the light through. How much gets through the pair?

- Always 1% of 1%, which is one part in ten thousand. -> That would be true if the trips did not add. Waves do add, and in step they build up.
- It depends on the colour: from almost nothing to all of it. => The colour sets whether the trips add in step or cancel.
- Always 2%, one from each mirror. -> What gets through the second mirror must first have passed the first.
:::

::: quiz
The light moving forward between the mirrors is 100 times what comes in. Where does it come from?

- The mirrors make it. -> A mirror can only send light back. It adds no energy.
- It is light that came in earlier and has not left yet. => It is stored over many trips.
- It comes from the walls of the room. -> Turn off the source, and the light inside dies out in a few nanoseconds.
:::

::: quiz
You move the two mirrors closer together. What happens to the lines?

- They move further apart. => The spacing is $c/2L$. A shorter gap gives a wider spacing.
- They move closer together. -> It is the other way round: a short gap holds few waves, and one more wave is a big step.
- The spacing stays the same. -> The spacing is set by the length of the round trip.
:::

## Try it on paper

::::: two
::: txt
**1.** A glass plate 1.0 mm thick, with $n=1.5$, has a mirror on each face. How far apart are its lines, in GHz and in nm at 633 nm?

<details><summary>Worked answer</summary>

In glass a round trip counts as $2nL=3.0$ mm. The spacing is $c/2nL=100$ GHz. In wavelength it is $\lambda^2/2nL=0.13$ nm.

</details>
:::

::: txt
**2.** You want lines 1000 times narrower than their spacing. What share must each mirror reflect?

<details><summary>Worked answer</summary>

Solve $\pi\sqrt R/(1-R)=1000$. This gives $R=0.9969$, about 99.7%.

</details>
:::
:::::

## Sources

- Wikipedia, [Fabry-Pérot interferometer](https://en.wikipedia.org/wiki/Fabry%E2%80%93P%C3%A9rot_interferometer). Full transmission, stored light and why nothing comes back.
- LIGO, [LIGO's interferometer](https://www.ligo.caltech.edu/page/ligos-ifo). The 4 km arms and about 300 trips.
- Wikipedia, [Free spectral range](https://en.wikipedia.org/wiki/Free_spectral_range). The spacing of the lines and the finesse.

## Go further

- **Do:** lay two panes of clean glass together and look for coloured bands where they reflect a bright window. Tilt them and watch the bands move. They are faint if you look straight through. Mind the sharp edges.
- **Read:** LIGO, [the instrument](https://www.ligo.caltech.edu/page/ligos-ifo). Its long arms are Fabry-Perot cavities, used to feel tiny moves of a mirror.
