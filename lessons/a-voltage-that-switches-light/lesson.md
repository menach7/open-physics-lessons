---
title: A voltage that switches light
topic: electro-optic effect and modulators
time: 30
needs: crystals-that-turn-light light-between-two-mirrors
goals:
- Say how a voltage can change the speed of light in a crystal.
- Say how two paths turn that change into bright and dark.
- Work out the voltage that switches the light off.
---

::: lead
At a railway junction, shifting a short piece of rail sends a whole train another way. Light can be switched by something much smaller: a voltage on two strips of metal.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Top: the set-up, not to scale. The laser shines steadily; the chip splits its light into two arms and joins them again. Below, left: the atoms in one arm, drawn as a few lopsided seats. Middle: the two waves. Right: the light that comes out. This chip needs 3.5 V.]{.soft}
:::

::: txt
The chip is made of a clear crystal called lithium niobate. Its two arms are equal. With no voltage, their waves arrive in step and the light comes out bright.

**Guess first.** With a voltage the output goes dark. Where has the light gone?

<details><summary>Check your guess</summary>

It has not vanished. The two waves arrive half a wave apart, and at the join their light leaves sideways, into the chip, instead of going on into the fibre.

</details>

Move the voltage, then change the material to glass.
:::
:::::

## The physics

**In some crystals a voltage changes the speed of light.** The atoms sit in lopsided seats, all the same way round. A voltage pushes charges a little, and every seat changes in the same direction. This is the *electro-optic effect*.

**In ordinary glass it cancels.** The seats point every way, so for each one that slows the light another speeds it up.

**Two paths make it dark.** Metal strips push one arm one way and the other the opposite way. When one wave is half a wave behind the other, they cancel where the arms join.

**It is fast.** Nothing moves but charges, by a tiny amount, so a chip like this can switch billions of times a second. It is called a *modulator*: it writes a signal onto a steady beam.

### In the long cables

The long fibre links that carry the internet write many of their bits this way. A laser left running is steadier than one switched on and off, so the laser stays on and the chip does the writing.

## Writing ones and zeros

::::: two
::: fig
<div id="fig2"></div>

[The message 1 0 1 1 0. Top left: light out against voltage. Right: the voltage in time, and the light it makes.]{.soft}
:::

::: txt
The signal swings the voltage up for a 1 and down for a 0, round a *resting voltage*.

**Guess first.** Set the resting voltage to −1.75 V: a 1 comes out brighter than a 0. Now move it to +1.75 V, on the other side of the bright top. What happens to the message?

<details><summary>Check your guess</summary>

It comes out upside down: what was sent as 1 is seen as 0. The curve falls on one side of its top and rises on the other.

</details>
:::
:::::

## The maths

::::: two
::: txt
### 1. The change of speed

A field $E$ changes the index by
$$\Delta n=\tfrac12 n^3 r E,$$
with $r$ the crystal's electro-optic coefficient. In lithium niobate at 1550 nm, $n=2.14$ and $r=30.9$ pm/V.

### 2. Half a wave

Strips $d$ apart and $L$ long give a delay of $2\pi\,\Delta n\,L/\lambda$. It reaches half a wave at
$$V_\pi=\frac{\lambda d}{n^3 r L}.$$
With $d=10$ µm and $L=2.0$ cm, one arm needs 2.6 V. Pushing both arms opposite ways halves it, to 1.3 V.
:::

::: txt
### 3. The output

Now let $V_\pi$ be the voltage that puts the two arms half a wave apart. Add two equal waves, one turned by $+\pi V/2V_\pi$ and the other by $-\pi V/2V_\pi$:
$$\frac{I}{I_0}=\cos^2\frac{\pi V}{2V_\pi}.$$
Bright at 0, dark at $V_\pi$, half at $V_\pi/2$.

Real chips need more voltage than this, because the field and the light do not overlap fully.
:::
:::::

### What this picture leaves out

Glass and plastics can be made lopsided, by heating them in a strong field, and then they work too. Real modulators drift as they warm, so the resting voltage is corrected all the time. Many write several bits at once, using the delay of the wave as well as its brightness. The strips must carry the signal as fast as the light goes by.

## Say it back

How can a voltage turn light off without anything moving?

<details><summary>One possible answer</summary>

It changes the speed of light in the crystal, so one arm's wave falls behind the other's. At half a wave the two cancel at the join, and the light leaves sideways.

</details>

::: card
In a lopsided crystal a voltage changes the speed of light. Split the light, delay one half by half a wave, and join them: the output goes dark.
:::

## Check yourself

::: quiz
In ordinary glass, this kind of switching

- hardly works: the changes cancel. => Glass has no preferred direction.
- works best of all. -> The seats point every way.
- works only for red light. -> Colour is not the reason.
:::

::: quiz
The output is dark when the two waves are

- half a wave apart. => Crest meets trough.
- a whole wave apart. -> Then crest meets crest again.
- in step. -> That is the bright case.
:::

::: quiz
The missing light

- leaves the join sideways. => Energy is not lost.
- is destroyed. -> Light's energy has to go somewhere.
- is stored in the strips. -> They only hold the voltage.
:::

## Try it on paper

::::: two
::: txt
**1.** The strips are only 1.0 cm long. What voltage does one arm need for half a wave?

<details><summary>Worked answer</summary>

Half the length needs twice the voltage: about $5.1$ V.

</details>
:::

::: txt
**2.** How bright is the output at a quarter of $V_\pi$?

<details><summary>Worked answer</summary>

$\cos^2(\pi/8)=0.85$, so 85%.

</details>
:::
:::::

## Sources

- D. Zhu and others, [Integrated photonics on thin-film lithium niobate](https://arxiv.org/abs/2102.11956). The index, the coefficient, and the modulator.
- Wikipedia, [Pockels effect](https://en.wikipedia.org/wiki/Pockels_effect). Which materials show it.
- Wikipedia, [Fiber-optic communication](https://en.wikipedia.org/wiki/Fiber-optic_communication). Writing with a steady laser and a separate modulator on long links.

## Go further

- **Do:** play one steady tone on two speakers and walk slowly in front of them. In the quiet places the two waves arrive half a wave apart.
- **Read:** [Electro-optic modulator](https://en.wikipedia.org/wiki/Electro-optic_modulator), on Wikipedia.
