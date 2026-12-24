---
title: How long light remembers
topic: coherence
time: 25
needs: colours-of-a-soap-film two-ways-at-once
goals:
- Say why stripes need two ways of almost the same length.
- Work out that length from how many colours the light holds.
- Say how short memory helps to look into an eye.
---

::: lead
Clap in step with a friend, then close your eyes: soon you drift apart. The beat of light from a lamp drifts too. After a certain length, it has forgotten its step.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Left: a half mirror splits the light into two ways, and two mirrors send it back to a screen. Right: the two waves as they arrive, drawn with far fewer waves than real. For the sodium lamp the waves of only one of its two colours are drawn. 1 µm is a thousandth of a millimetre.]{.soft}
:::

::: txt
Where the two waves arrive in step, the screen is bright. Where one is half a wave behind, it is dark. So the screen shows stripes.

**Guess first.** You make one way 1 cm longer than the other. Does the green lamp still give stripes?

<details><summary>Check your guess</summary>

No. By then the lamp's beat has changed many times over. The two waves no longer keep any step with each other, and the stripes wash into even light.

</details>

Try each source and move the mirror.
:::
:::::

## The physics

**Light keeps its beat only for a while.** The later wave is compared with the earlier part of the same wave. If the beat has wandered in between, there is nothing steady to see.

**The length it lasts** is the *coherence length*. The more colours the light holds, the shorter it is: a white lamp forgets in about a thousandth of a millimetre, a laser after many centimetres or more.

**Two colours can take turns.** A sodium lamp has two yellow colours close together. Their stripes fall on top of each other, then between each other, then on top again.

### Looking into an eye

Use light that forgets very quickly, and aim one of the two ways into an eye. Stripes appear only when the other mirror is just as far away as one layer at the back of the eye. Move the mirror, and the layers show one by one, a few thousandths of a millimetre at a time. The first instruments worked this way; today's keep the mirror still and read all the layers at once from the colours of the returning light. Eye doctors use it. It is called *optical coherence tomography*.

## A wide lamp

A lamp has a second weakness: its width. Each point of it makes its own stripes, a little shifted.

::::: two
::: fig
<div id="fig2"></div>

[Light of a lamp through two slits. The thin curves are the stripes from three points of the lamp; the thick one is all of it together.]{.soft}
:::

::: txt
**Guess first.** The lamp gets wider. Do the stripes get wider too?

<details><summary>Check your guess</summary>

No. They stay where they were, but the shifted stripes fill each other's dark places, so they fade.

</details>
:::
:::::

## The maths

::::: two
::: txt
### 1. The length

Light holding colours spread over $\Delta\lambda$ round $\lambda$ keeps its step for about
$$\ell\approx\frac{\lambda^2}{\Delta\lambda}=\frac{c}{\Delta f}.$$
White light, spread over 300 nm: 1 µm. A green lamp, 20 nm: 15 µm. A gas laser spread over 1.5 GHz: 0.2 m. A laser spread over 1 MHz: 300 m.

### 2. How clear

The stripes are as clear as the *Fourier transform* of the colours: add one wave of stripes for each colour in the light. Two equal colours give $|\cos(\pi\,\Delta f\,\tau)|$, with $\tau$ the delay: gone, back, gone.
:::

::: txt
### 3. A wide lamp

A lamp of width $w$ at distance $D$ lights slits a distance $d$ apart. Its two edges shift the stripes by one whole stripe when
$$d=\frac{\lambda D}{w}.$$
Then the stripes are gone. With a still wider lamp they come back faintly, with bright and dark swapped. A lamp 1 mm wide at 1 m, with 550 nm light: slits 0.55 mm apart.
:::
:::::

### What this picture leaves out

Two separate lamps do make stripes, but they jump far too fast to see. The stripes fade gradually, so the length is only a measure: other definitions differ by up to about three times. A real laser may hold several sharp colours, and its stripes come back at some lengths, which the picture leaves out. The waves drawn hold far fewer beats than real ones.

## Say it back

Why are there stripes only when the two ways are almost equally long?

<details><summary>One possible answer</summary>

The beat of the light wanders after a certain length. If one way is longer than that, the two waves that meet no longer keep a steady step, so bright and dark places keep changing and even out.

</details>

::: card
Light keeps its step only over its coherence length. The more colours it holds, the shorter that is, and stripes need the two ways to differ by less.
:::

## Check yourself

::: quiz
Which light keeps its step longest?

- A laser. => It holds the narrowest spread of colours.
- A white lamp. -> Many colours forget at once.
- They are all the same. -> The spread of colours differs.
:::

::: quiz
The stripes of two slits fade when the lamp gets wider because

- its points make stripes shifted from one another. => Bright fills dark.
- its light gets less bright. -> A wider lamp gives more light, not less.
- its colour changes. -> The colour stays.
:::

::: quiz
White light shows stripes

- only when the two ways are almost exactly equal. => Its memory is about a thousandth of a millimetre.
- at any lengths. -> Then a laser would be no different.
- never. -> Soap films show them.
:::

## Try it on paper

::::: two
::: txt
**1.** A small laser spreads its colours over 10 nm round 850 nm. How long does it keep its step?

<details><summary>Worked answer</summary>

$\ell\approx\lambda^2/\Delta\lambda=850^2/10$ nm $=72$ µm.

</details>
:::

::: txt
**2.** The sun looks $0.53^\circ$ wide. How close must two slits be for stripes in sunlight of 550 nm?

<details><summary>Worked answer</summary>

$w/D=0.0093$, so closer than $d=\lambda D/w=59$ µm.

</details>
:::
:::::

## Sources

- Wikipedia, [Coherence length](https://en.wikipedia.org/wiki/Coherence_length). The length from the spread of colours, lasers and sodium.
- Wikipedia, [Coherence](https://en.wikipedia.org/wiki/Coherence_(physics)). The Fourier link, and a laser that keeps its step for 300 m.
- Wikipedia, [Michelson interferometer](https://en.wikipedia.org/wiki/Michelson_interferometer). The two ways, and white light.
- Wikipedia, [Sodium-vapor lamp](https://en.wikipedia.org/wiki/Sodium-vapor_lamp). The two yellow colours.
- Wikipedia, [Optical coherence tomography](https://en.wikipedia.org/wiki/Optical_coherence_tomography). Looking into an eye.

## Go further

- **Do:** look at a distant street lamp through a fine cloth, and you see a cross of spots. Then look at a near, wide lamp: the spots blur away.
- **Read:** [Interference](https://en.wikipedia.org/wiki/Wave_interference), on Wikipedia.
