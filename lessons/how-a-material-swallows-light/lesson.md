---
title: How a material swallows light
topic: absorption and the Beer-Lambert law
time: 25
needs: how-atoms-make-light
goals:
- Say why each layer of a material takes the same share of the light, not the same amount.
- Work out how much gets through a thicker piece.
- Say how two colours can find the oxygen in blood.
---

::: lead
Dive a few metres down and a red shirt turns grey, while a blue one stays blue. The water takes the red light, a little more in every metre.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Left: light from a lamp goes down through water, blood or grey glass to a red and a blue plate. Right: one slice of it enlarged. The dots are photons, the smallest lumps of light; the specks stand for what takes them in. Blood is shown full of oxygen.]{.soft}
:::

::: txt
Light comes in lumps, called *photons*. In each metre of water some red photons are taken in by molecules. The rest go on.

**Guess first.** One metre takes a quarter of the red light. What do four metres take, all of it?

<details><summary>Check your guess</summary>

No. Each metre takes a quarter of what reaches it. After four metres about 31 of each 100 are still there.

</details>

Now look for the same rule in blood and in glass.
:::
:::::

## The physics

**Each photon takes its own chance.** A photon does not know how many others there are. In each slice it is taken with the same chance, so each slice takes the same *share* of what arrives.

**So the light never runs out all at once.** Half is left after one certain depth, a quarter after twice that, an eighth after three times. This is the *Beer-Lambert law*.

**Each colour has its own depth.** Water takes red far more than blue. Blood takes blue far more than red, which is why it looks red.

### The clip on your finger

In hospital a clip on a finger shines two colours through it: red, and infrared, which is just beyond red. Blood full of oxygen and blood that has given it up [swallow them differently](../seeing-blood-with-sound/index.html). With each heartbeat a little more fresh blood enters the finger, and a little less light gets through. From how much each colour dips, the clip works out how much oxygen that blood carries.

## One dark line

An atom takes one colour most strongly, and colours close by a little. Put more and more of it in the way.

::::: two
::: fig
<div id="fig2"></div>

[One dark line. The number is the amount of material: with more of it, more is taken at every colour.]{.soft}
:::

::: txt
**Guess first.** The middle of the line is already black. You add ten times more material. What changes?

<details><summary>Check your guess</summary>

The middle cannot get darker. The sides still can, so the line gets wider.

</details>
:::
:::::

## The maths

::::: two
::: txt
### 1. One thin slice

A slice of thickness $dz$ takes the share $\alpha\,dz$ of the intensity $I$:
$$dI=-\alpha I\,dz\quad\Rightarrow\quad I=I_0\,e^{-\alpha z}.$$
The number $\alpha$ says how strongly the material takes the colour.

### 2. Where $\alpha$ comes from

With $n$ takers in each cubic metre, each presenting an area $\sigma$ to the light, $\alpha=n\sigma$. Half is left after $z_{1/2}=\ln2/\alpha$.
:::

::: txt
### 3. Water

For red light of 630 nm, $\alpha=0.29$ per metre. Half is gone after 2.4 m, and at 10 m only about 5.5% is left.

### 4. Layers multiply

Two layers let through $T_1T_2$, so their logarithms add. That is why chemists use the *absorbance* $-\log_{10}T$, and engineers count in decibels.

The energy taken is not lost: it becomes heat, or comes out again as light in every direction.
:::
:::::

### What this picture leaves out

A piece of glass may also look dim because it scatters or reflects light, which is something else. Real blood also scatters light strongly. Very strong light can use up the atoms that are ready to take it, and then more passes: see [Light that copies itself](../light-that-copies-itself/index.html). Grey glasses come in many strengths; this one lets half through every 2 mm. The colours of the plates are only drawn, and water in the sea takes more than clear water does.

## Say it back

Why do two sheets of dark glass not stop all the light, if one stops half?

<details><summary>One possible answer</summary>

The second sheet takes half of what reaches it, and only half reaches it. A quarter gets through.

</details>

::: card
Each thin slice takes the same share of the light that reaches it. So the light falls by the same factor in every equal step.
:::

## Check yourself

::: quiz
One sheet lets half through. Three such sheets let through

- an eighth. => $\tfrac12\times\tfrac12\times\tfrac12$.
- none. -> Each sheet takes a share, not a fixed amount.
- a sixth. -> The shares multiply.
:::

::: quiz
Blood looks red because it

- takes blue far more strongly than red. => The red that is left comes to your eye.
- makes red light. -> It does not shine by itself.
- takes red more strongly than blue. -> Then it would look blue.
:::

::: quiz
A dark line is black in its middle. With more material it

- gets wider. => The sides still have light to lose.
- gets darker in the middle. -> Nothing is left there.
- stays the same. -> The sides still change.
:::

## Try it on paper

::::: two
::: txt
**1.** Each of three sheets lets 40% through. How much gets through all three?

<details><summary>Worked answer</summary>

$0.4^3=0.064$: 6.4%.

</details>
:::

::: txt
**2.** 1.0 cm of a dye lets 10% through. How much does 0.50 cm let through?

<details><summary>Worked answer</summary>

Two such halves must give 0.10, so one lets through $\sqrt{0.10}=0.32$: 32%.

</details>
:::
:::::

## Sources

- R. M. Pope and E. S. Fry, [Absorption of pure water](https://omlc.org/spectra/water/data/pope97.txt), table at OMLC. How strongly water takes each colour.
- S. Prahl, [Tabulated molar extinction coefficient for hemoglobin in water](https://omlc.org/spectra/hemoglobin/summary.html), OMLC. Blood at 450 and 630 nm.
- Wikipedia, [Pulse oximetry](https://en.wikipedia.org/wiki/Pulse_oximetry). The clip on the finger.

## Go further

- **Do:** look through one, two and three layers of coloured plastic or cellophane at a white wall.
- **Read:** [Beer-Lambert law](https://en.wikipedia.org/wiki/Beer%E2%80%93Lambert_law), on Wikipedia.
