---
title: Two reds make a green
topic: second-harmonic generation
time: 30
needs: a-spring-that-never-rests how-long-light-remembers
goals:
- Say why a lopsided crystal makes light of twice the frequency.
- Say why salt and glass do not.
- Work out how the green grows with the infrared.
---

::: lead
Turn a small loudspeaker up too far and you hear tones that were never in the music. Most green laser pointers do something like that with light: there is no green laser inside.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Top: a green pointer opened, not to scale. Below: one electron of the doubling crystal, held as if in a bowl and pushed by the light. KTP (potassium titanyl phosphate) is a lopsided crystal often used to make green. The lopsidedness is much exaggerated.]{.soft}
:::

::: txt
A chip laser makes infrared light, 808 nm. It feeds a small crystal that lases at 1064 nm, also infrared. A second crystal, called KTP, turns some of that into green, 532 nm: half the wavelength, twice the *frequency*.

**Guess first.** The push on the electron goes to and fro at one rhythm. Can the electron's swing contain a second rhythm, twice as fast?

<details><summary>Check your guess</summary>

Yes, if the bowl is lopsided. The electron goes further to the shallow side than to the steep side. A swing bent like that is the same as a plain swing, plus one twice as fast, plus a small steady shift.

</details>

Turn up the light. Then try salt or glass.
:::
:::::

## The physics

**Light shakes the electrons.** Pushed gently, an electron swings like a ball on a spring, in the light's own rhythm, and sends out light of the same colour.

**Pushed hard in a lopsided seat, its swing is bent.** The bent swing holds a part at twice the rhythm, and that part sends out light of twice the frequency. This is *second-harmonic generation*.

**Even seats cannot.** Where every direction is like the opposite one, as in salt or glass, pushing left does the exact mirror of pushing right, so the swing holds no doubled part.

**Nothing stays behind.** No atom is lifted to a higher level: two photons of infrared go in, one green photon comes out, with their energy added.

### The green pointer

A filter after the crystal stops the leftover infrared. Cheap pointers may leave it out. Then invisible light comes out along with the green, and it can hurt an eye. Never look into a laser pointer or point it at anyone.

## How much turns green

::::: two
::: fig
<div id="fig2"></div>

[A crystal that turns 2% green for each watt, when the light is weak. Left: the share turned green. Right: the green power. Each step on the infrared scale is ten times; each step on the green scale is a hundred times.]{.soft}
:::

::: txt
**Guess first.** You double the infrared. Does the green double?

<details><summary>Check your guess</summary>

More. While little is used up, each green photon needs two infrared ones to meet, so twice the light gives four times the green. With strong light the infrared runs low, and the growth slows.

</details>
:::
:::::

## The maths

::::: two
::: txt
### 1. A bent swing

Take a swing that answers a push $E$ as
$$P=\chi_1E+\chi_2E^2.$$
With $E=\cos\omega t$, the second term is
$$\chi_2\cos^2\omega t=\tfrac12\chi_2\,(1+\cos2\omega t):$$
a steady shift, and a swing at $2\omega$.

In an even crystal, turning $E$ round must turn $P$ round, so $\chi_2=0$.
:::

::: txt
### 2. The photons

$$hf+hf=h(2f)$$

### 3. How much

With the two waves in step all the way, the share turned green is
$$\tanh^2\sqrt{\eta P},$$
where $P$ is the infrared power. With $\eta=2\%$ per watt: 2.0% at 1 W, 18% at 10 W, 79% at 100 W. For weak light the share is $\eta P$, so the green goes as $P^2$.
:::
:::::

### What this picture leaves out

The colour of the light doubles in frequency; the beam gains no energy. All of this assumes the green made at each depth of the crystal stays in step with the green made before it. It does not do so by itself: that is the next lesson. An electron in a crystal is not really a ball in a bowl, and only some lopsided crystals are good doublers.

## Say it back

Why does glass not make green from infrared?

<details><summary>One possible answer</summary>

In glass no direction is different from its opposite. A push to the left and a push to the right give mirror-image swings, and a swing like that has no part at twice the rhythm.

</details>

::: card
A lopsided crystal bends the swing of its electrons, and a bent swing holds a rhythm twice as fast. Two infrared photons leave as one green one.
:::

## Check yourself

::: quiz
Second-harmonic light has

- twice the frequency. => And half the wavelength.
- twice the wavelength. -> That would be half the frequency.
- the same colour. -> Then nothing new was made.
:::

::: quiz
A crystal whose every direction is like the opposite one

- makes no doubled light. => Its swing is not bent to one side.
- makes the most doubled light. -> It needs lopsidedness.
- makes doubled light only when it is warm. -> Warmth is not the reason.
:::

::: quiz
Weak infrared light is made three times stronger. The green becomes about

- nine times stronger. => It goes as the square.
- three times stronger. -> Two photons must meet.
- six times stronger. -> The rule is the square, not twice.
:::

## Try it on paper

::::: two
::: txt
**1.** Weak infrared goes from 0.3 W to 1.2 W. By what factor does the green grow?

<details><summary>Worked answer</summary>

$(1.2/0.3)^2=16$.

</details>
:::

::: txt
**2.** Light of 1550 nm is doubled. What wavelength comes out?

<details><summary>Worked answer</summary>

Twice the frequency is half the wavelength: 775 nm.

</details>
:::
:::::

## Sources

- Wikipedia, [Second-harmonic generation](https://en.wikipedia.org/wiki/Second-harmonic_generation). The doubled rhythm, even crystals, the crystals used and the filter.
- Wikipedia, [Laser pointer](https://en.wikipedia.org/wiki/Laser_pointer). The parts of a green pointer and the stray infrared.

## Go further

- **Do:** with a free sound-spectrum app, play one pure tone through a small speaker and turn it up. Faint peaks at two or three times the pitch may appear.
- **Read:** [Nonlinear optics](https://en.wikipedia.org/wiki/Nonlinear_optics), on Wikipedia.
