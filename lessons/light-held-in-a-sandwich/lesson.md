---
title: Light held in a sandwich
topic: heterostructures and efficiency
time: 30
needs: a-laser-on-a-chip light-that-cannot-get-out
goals:
- Say how two extra layers hold electrons and holes.
- Say how the same layers hold the light.
- Say why there is a best thickness.
colour: J=red
---

::: lead
In a sandwich the bread keeps the filling where it is. The first chip lasers needed deep cold. Two extra layers, like slices of bread, let them run warm, all day.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Top left: the chip cut open. Top right: the energy an electron or hole has in each layer, turned on its side: the layers lie flat on the left and stand upright on the right. For an electron up is more energy, for a hole down. The gap between the two lines is not to scale. Below: how strong the light is, across the layers.]{.soft}
:::

::: txt
The thin middle layer is gallium arsenide. In the outer layers some gallium is swapped for aluminium. That widens the *gap*, so an electron or hole needs extra energy to leave the middle.

**Guess first.** You remove the aluminium. Do the electrons still gather in the thin layer?

<details><summary>Check your guess</summary>

No. With one material there is no step to hold them, and they wander about 2 µm before they drop.

</details>

Change the thickness and the aluminium.
:::
:::::

## The physics

**A trap for charges.** The walls are many times the energy that heat gives an electron, about 0.026 eV. So few get over them, and the thin layer fills with few electrons brought in.

**A guide for light.** The middle also has the higher refractive index. Light is turned back into it at both faces, much as in [Light that cannot get out](../light-that-cannot-get-out/index.html). So the light stays where the electrons are.

### Lasers in the warm

Early chip lasers, one material throughout, needed about a hundred thousand amperes on each square centimetre at room temperature. That heats and breaks them. They ran at a hundredth of that only at 196 degrees below freezing. With the two layers the need falls so far that today's chip lasers, built this way, run in a warm room, in a disc player or at the end of a glass thread.

## How thick?

::::: two
::: fig
<div id="fig2"></div>

[A simple model with 30% aluminium outside. The current needed is the sum of the two dashed parts.]{.soft}
:::

::: txt
**Guess first.** The thinner the layer, the fewer electrons it takes to fill it. So is thinner always better?

<details><summary>Check your guess</summary>

No. A very thin layer holds little of the light, so it must give far more gain to make up for it.

</details>

Find the thickness that needs the least.
:::
:::::

## The maths

::::: two
::: txt
### 1. Holding the light

With the layer $d$ thick, indices $n_1$ inside and $n_2$ outside, a good rule for the share of light inside is
$$\Gamma\approx\frac{D^2}{2+D^2},\quad D=\frac{2\pi d}{\lambda}\sqrt{n_1^2-n_2^2}.$$
With 3.6, 3.4, 850 nm and 0.1 µm: $\Gamma=0.28$.
:::

::: txt
### 2. The current

The layer must be filled until it is clear, then give gain $g$ through only the share $\Gamma$ of the light:
$$J=\frac{ed}{\tau}\left(n_0+\frac{g}{\Gamma a}\right).$$
With $\tau=2$ ns, $n_0=1.5\times10^{18}$ per cm³, $a=2.5\times10^{-16}$ cm², $g=48$ per cm and 0.1 µm: 1.76 kA/cm².

### 3. The power

At 60 mA the chip of the last lesson needs 1.5 V, plus 2 Ω times the current: 1.62 V. It takes 97 mW and gives 35 mW of light, 36%. At 100 mA the share is 45%.
:::
:::::

### What this picture leaves out

Some electrons do get over the walls, more when the chip is hot. In many chips the middle layer is far thinner still, a *quantum well*, where an electron's energy takes [steps](../why-a-small-box-has-steps/index.html), and a second pair of layers holds the light. Zhores Alferov and Herbert Kroemer shared the 2000 Nobel Prize in Physics for work on such layered crystals.

## Say it back

What two jobs do the outer layers do?

<details><summary>One possible answer</summary>

Their wider gap makes walls that keep electrons and holes in the thin layer. Their lower index turns light back into it. So the light and the charges that feed it are in the same place.

</details>

::: card
A thin layer between two of a wider gap traps both the charges and the light. So a chip laser needs far less current.
:::

## Check yourself

::: quiz
The outer layers hold the light because their refractive index is

- lower than the middle's. => Light is turned back at a step down in index.
- higher than the middle's. -> Then light would leak into them.
- the same. -> Then there is nothing to turn it.
:::

::: quiz
With no aluminium, the electrons

- spread far beyond the thin layer. => Nothing stops them.
- stay in the thin layer anyway. -> There is no wall.
- cannot enter the chip. -> Current still flows.
:::

::: quiz
A layer far thinner than the best one needs more current because

- little of the light passes through it. => Its gain must be much larger.
- its electrons are slower. -> Speed is not what counts here.
- its walls are lower. -> The walls depend on the aluminium.
:::

## Try it on paper

::::: two
::: txt
**1.** What is $\Gamma$ for a layer 0.2 µm thick, with the numbers above?

<details><summary>Worked answer</summary>

$D=1.75$, so $\Gamma=3.06/5.06=0.60$.

</details>
:::

::: txt
**2.** A chip takes 80 mA at 1.7 V and gives 50 mW of light. What share is that, and how much becomes heat?

<details><summary>Worked answer</summary>

It takes $80\times1.7=136$ mW. $50/136=37\%$, and 86 mW is heat.

</details>
:::
:::::

## Sources

- Wikipedia, [Laser diode](https://en.wikipedia.org/wiki/Laser_diode). The early chips, the sandwich today and the Nobel Prize.
- Wikipedia, [Double heterostructure](https://en.wikipedia.org/wiki/Double_heterostructure). Electrons and holes held in the narrow gap.
- Ioffe Institute, [aluminium gallium arsenide](http://www.ioffe.ru/SVA/NSM/Semicond/AlGaAs/bandstr.html). The gap and the walls.
- S. Adachi, [optical constants with 31.5% aluminium](https://refractiveindex.info/?shelf=other&book=AlAs-GaAs&page=Adachi-0.315), at refractiveindex.info. The lower index.

## Go further

- **Do:** fill a clear glass with water and look up through its side at the surface from below. It shines like a mirror: a step down in index turning light back.
- **Read:** [A laser on a chip](../a-laser-on-a-chip/index.html), for the mirrors and the threshold.
