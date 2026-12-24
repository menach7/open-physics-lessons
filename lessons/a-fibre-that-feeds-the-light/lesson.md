---
title: A fibre that feeds the light
topic: erbium-doped fibre amplifiers
time: 30
needs: how-far-light-can-go light-that-copies-itself
goals:
- Say how a piece of fibre can make light stronger.
- Say why it takes light away without a pump.
- Say why the boxes in the sea stand close.
---

::: lead
After 100 km of fibre only 1% of the light is left. An ocean may be 6600 km wide. How does the light get across?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[A box on a sea cable, opened. Below: the atoms in the erbium fibre with the light crossing them, and the gain for each colour. Not to scale; the pump powers are made up for a simple picture.]{.soft}
:::

::: txt
In a relay race, a fresh runner takes over before the tired one stops.

**Guess first.** Does the box in the sea read the message and send it again, or make the light itself stronger?

<details><summary>Check your guess</summary>

It makes the light itself stronger. Nothing on the way reads the message or turns it into electric signals.

</details>

Turn the pump down to nothing, then up.
:::
:::::

## The physics

**Ten or twenty metres of the fibre hold erbium atoms.** A pump laser, at 980 nm, lifts them to a higher state.

**Passing light makes them give out copies of itself**, with the same colour, step and direction. This is [stimulated emission](../light-that-copies-itself/index.html).

**Without the pump they take light instead.** Only when about half of the atoms are raised does the fibre give as much as it takes; with more, it gives more.

**The colours fit.** Erbium amplifies best from about 1525 to 1565 nm, just where [glass loses least](../how-far-light-can-go/index.html). This is the *erbium-doped fibre amplifier*.

### Under the sea

Long sea cables carry such boxes at regular distances. Each is fed by an electric current sent from the shore through the cable. Amplifiers of this kind first went to work in a sea cable in 1994, between Florida and the Caribbean.

## Noise adds up

::::: two
::: fig
<div id="fig2"></div>

[One colour, 1 mW at the start. It loses 0.2 dB in each kilometre and each box gives it back. The noise is that in a band 0.1 nm wide. Compare the two at the same place: both fall and rise together.]{.soft}
:::

::: txt
Some raised atoms let go by themselves ([*spontaneous emission*](../light-that-copies-itself/index.html)). Their light is not in step with the signal. It is noise, and every box adds some.

**Guess first.** You place the boxes further apart and turn each one up. Fewer boxes: is that better?

<details><summary>Check your guess</summary>

No. A box that must give more also adds much more noise, and that wins over having fewer boxes.

</details>

Change the spacing.
:::
:::::

## The maths

::::: two
::: txt
### 1. Each box pays back one stretch

At 0.2 dB/km, 80 km lose 16 dB, so the box has a gain of 16 dB: 40 times. Across 6600 km that is about 82 boxes. Without them the loss would be 1320 dB, a number with 132 zeros after the 1.

One pump photon can give at most one signal photon, which has less energy. So at most $980/1550=63\%$ of the pump power can go into the signal.
:::

::: txt
### 2. How much noise

A box with gain $G$ adds $F\,G\,hf$ watts of noise for each hertz. $F$ is its *noise figure*: how much worse it is than the least possible noise, $hf$. In a band 0.1 nm wide, after $N$ boxes, the signal stands above the noise by about, in dB,
$$58+P-F-\text{loss}-10\log_{10}N.$$
Here all is in dB: $P$ is the power of one colour in dBm (0 dBm is 1 mW), $F$ the noise figure, and the loss is that of one stretch. The 58 is there because $hf$ in a band 0.1 nm wide is 58 dB below 1 mW. With $P=0$ and $F=5$ dB (3.2 times): 23 dB at a spacing of 40 km, 18 dB at 80, 5 dB at 160.
:::
:::::

### What this picture leaves out

The pump powers and the shape of the band in the first figure are a simple picture. A real amplifier gives each colour a somewhat different gain, and less when the signal is strong. The share of raised atoms at which the fibre neither takes nor gives differs a little from colour to colour. The fibre adds troubles of its own when the light is strong, which is why one does not simply start with far more power.

## Say it back

How can light cross an ocean without being read on the way?

<details><summary>One possible answer</summary>

Every so often a pumped erbium fibre copies the light and makes up the loss.

</details>

::: card
Erbium atoms, lifted by a pump, copy the signal. Each box makes up the loss and adds a little noise.
:::

## Check yourself

::: quiz
The box in the sea

- makes the light stronger as light. => It does not read the message.
- reads the bits and sends them again. -> No electric signal is made of them.
- lets the light through untouched. -> It copies it many times over.
:::

::: quiz
Erbium fibre with no pump

- takes light away. => Atoms in the low state absorb.
- passes it unchanged. -> That needs about half the atoms raised.
- makes it stronger. -> Nothing has been put in to give.
:::

::: quiz
With the boxes twice as far apart, and the gain turned up to match,

- the noise at the end grows, though there are fewer boxes. => Much more gain in each.
- the noise at the end shrinks. -> Each box now adds far more.
- the noise stays the same. -> It depends on the gain.
:::

## Try it on paper

::::: two
::: txt
**1.** The boxes stand 100 km apart. What gain does each need, and how many cross 6600 km?

<details><summary>Worked answer</summary>

100 km lose 20 dB: a gain of **100 times**. $6600/100=$ **66** boxes.

</details>
:::

::: txt
**2.** The pump gives 100 mW at 980 nm. What is the most it can add to the signal at 1550 nm?

<details><summary>Worked answer</summary>

$100\times980/1550\approx$ **63 mW**.

</details>
:::
:::::

## Sources

- Wikipedia, [Optical amplifier](https://en.wikipedia.org/wiki/Optical_amplifier). Erbium, the pump colours, the copies, the band, noise and noise figure.
- Wikipedia, [Population inversion](https://en.wikipedia.org/wiki/Population_inversion). Why atoms mostly in the low state take light.
- Wikipedia, [Submarine communications cable](https://en.wikipedia.org/wiki/Submarine_communications_cable). Power from the shore.
- Wikipedia, [Columbus II](https://en.wikipedia.org/wiki/Columbus_II). The first sea cables with erbium amplifiers, 1994.
- FiberOptics4Sale, [Erbium-doped fiber amplifiers](https://www.fiberoptics4sale.com/blogs/wave-optics/erbium-doped-fiber-amplifiers-edfas). Without pump light the fibre takes in the signal; typical lengths.

The rule for the noise is worked out here from the noise figure.

## Go further

- **Do:** take a photo of a photo on a screen, five times over. Each copy adds specks that never go away.
- **Read:** [Light that copies itself](../light-that-copies-itself/index.html), where stimulated emission begins.
