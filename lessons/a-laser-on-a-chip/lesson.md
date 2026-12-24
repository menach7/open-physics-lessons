---
title: A laser on a chip
topic: semiconductor lasers
time: 30
needs: light-from-a-junction light-that-copies-itself which-colours-a-laser-picks
goals:
- Say what turns a glowing junction into a laser.
- Say what the mirrors of a chip laser are.
- Say what sets the colour of the light.
---

::: lead
The light of a red laser pointer comes from a crystal no larger than a grain of salt. It is built much like a small indicator lamp, driven much harder.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Top left: the set-up, not to scale. Top right: the junction from one end of the chip to the other, not to scale; under it a few of its atoms, enlarged far more, with their own scale. As much light leaves at the left end, not drawn; the graph counts both ends. Below: light given out against the current, and its colours. The 870 nm light cannot be seen; it is drawn red. Each crystal has its own curve; the violet one is from a seller's data.]{.soft}
:::

::: txt
In the chip, two layers of crystal meet at a *junction*, as in [Light from a junction](../light-from-a-junction/index.html). One layer brings electrons, the other *holes*: places where an electron is missing. Where they meet, an electron drops into a hole and gives a photon.

**Guess first.** You double the current from 10 to 20 mA. Does the chip become a laser?

<details><summary>Check your guess</summary>

No. It glows about twice as much, still every way. A laser starts only past a certain current, here between 26 and 27 mA.

</details>

Raise the current, then change the crystal.
:::
:::::

## The physics

**More ready to drop than to rise.** A large current packs many electrons and holes into one thin layer. Then passing light makes more photons than the layer swallows, and grows, as in [Light that copies itself](../light-that-copies-itself/index.html). Once the chip lases, every extra pair that comes in soon gives light, so the number waiting in the layer stays where it was at the start.

**Poor mirrors, huge gain.** The crystal is split cleanly at both ends. Each cut face sends back about a third of the light. That is enough, because the gain is so large.

**The gap sets the colour.** An electron drops across the *gap*, an energy that belongs to the crystal. Gallium arsenide gives 870 nm, just past red. Gallium nitride, with a little indium mixed in, gives the violet 405 nm. A violet photon carries about twice the energy of the infrared one, so each electron could give about twice the light power. The small violet chip in the figure gets out only about one photon for every three extra electrons, so its line is hardly steeper.

### Light in a thread, on a disc, on a face

Chip lasers send messages through glass threads and read CDs, DVDs and Blu-ray discs. A current switches them on and off, and a lens can gather their light into a thread or onto a tiny spot. A kind that shines out of its face, not its edge, throws the dots that let a phone know your face. Tens of thousands of those are made together on one slice of crystal.

## How many electrons?

::::: two
::: fig
<div id="fig2"></div>

[A simple model of gallium arsenide at room temperature. Above the dashed line light of that energy grows; below it, it is swallowed.]{.soft}
:::

::: txt
**Guess first.** With very few electrons brought in, what happens to light whose photons have more energy than the gap?

<details><summary>Check your guess</summary>

It is swallowed: it lifts electrons across the gap.

</details>

Add electrons. A window opens just above the gap where light grows instead.
:::
:::::

## The maths

::::: two
::: txt
### 1. Threshold

Light of photon energy $hf$ grows if $E_g<hf<F_c-F_v$, where $F_c-F_v$ measures how full the two sides are ($F_c$ and $F_v$ are called *quasi-Fermi levels*). The laser starts when the gain $g$ repays the losses:
$$g=\alpha+\frac1L\ln\frac1R,\qquad R=\left(\frac{n-1}{n+1}\right)^2.$$
Here $n$ is the refractive index, about 3.6, so $R=32\%$.
:::

::: txt
### 2. Numbers

With $L=0.30$ mm and $\alpha=10$ per cm, the mirrors cost 38 per cm, together 48 per cm. A layer 0.1 µm thick and 5 µm wide then needs 1.76 kA/cm² (worked out in [the next lesson](../light-held-in-a-sandwich/index.html)), which is 26 mA.

Above threshold nearly every extra electron gives a photon: take 92 in 100. Of the photons, 38 in 48 leave through the two ends. That makes 1.04 mW for each mA.
:::
:::::

### What this picture leaves out

The 26 mA is for a chip with extra layers round the thin one, as real chips have; two plain layers would need more than an ampere. See [the next lesson](../light-held-in-a-sandwich/index.html). Heat raises the threshold. The beam spreads wide, because the opening it leaves by is about as small as the wave, as in [Squeeze light and it spreads](../squeeze-light-and-it-spreads/index.html). The violet chip is sold as a 20 mW chip with a limit of 35 mW, so a real one would not be driven to the top of the graph.

## Say it back

What has to happen before a junction stops glowing and starts to lase?

<details><summary>One possible answer</summary>

The current must pack in so many electrons and holes that light grows as it passes. The growth on one trip must repay what leaks out of the cut ends and what is lost inside.

</details>

::: card
A chip laser is a junction driven so hard that light grows inside it, between two cut faces. Its gap sets the colour.
:::

## Check yourself

::: quiz
Below the threshold current the chip

- glows weakly in all directions, like a small lamp. => Photons leave as they are made.
- is completely dark. -> Electrons and holes still meet.
- gives a weaker but sharp beam. -> The beam starts only at threshold.
:::

::: quiz
The mirrors of a simple chip laser are

- the split ends of the crystal. => The large step in index reflects about a third.
- two polished metal plates. -> Nothing is added.
- the two wires. -> They only bring the current.
:::

::: quiz
A crystal with a wider gap gives light of

- shorter wavelength. => Each photon carries more energy.
- longer wavelength. -> More energy means shorter waves.
- the same wavelength. -> The gap sets it.
:::

## Try it on paper

::::: two
::: txt
**1.** The chip is made 0.60 mm long, with the same faces and losses. What gain does it need?

<details><summary>Worked answer</summary>

$10+\frac{1}{0.06}\ln\frac{1}{0.32}=10+19=29$ per cm.

</details>
:::

::: txt
**2.** How much light does the gallium arsenide chip in the figure give at 45 mA?

<details><summary>Worked answer</summary>

$1.04\times(45-26.4)=19$ mW.

</details>
:::
:::::

## Sources

- Wikipedia, [Laser diode](https://en.wikipedia.org/wiki/Laser_diode). The junction, threshold, the cut faces and the uses.
- Wikipedia, [Gallium arsenide](https://en.wikipedia.org/wiki/Gallium_arsenide) and [Gallium nitride](https://en.wikipedia.org/wiki/Gallium_nitride). Gaps and crystals.
- K. Papatryfonos and others, [optical constants of gallium arsenide](https://refractiveindex.info/?shelf=main&book=GaAs&page=Papatryfonos), at refractiveindex.info. The index near the gap.
- Shape Optics Technologies, [405 nm laser diode](https://sot.com.sg/405nm-laser-diode/). The violet chip's starting current and slope (typical values).
- Ioffe Institute, [gallium arsenide](http://www.ioffe.ru/SVA/NSM/Semicond/GaAs/bandstr.html). The bands, for the second figure.
- Wikipedia, [Vertical-cavity surface-emitting laser](https://en.wikipedia.org/wiki/Vertical-cavity_surface-emitting_laser). The dots for faces.

## Go further

- **Do:** look at a small indicator lamp from the front and from the side. It gives light every way, as a chip does below threshold.
- **Read:** [Light that cannot get out](../light-that-cannot-get-out/index.html), for how a surface can keep light in.
