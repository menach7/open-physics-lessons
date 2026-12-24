---
title: Light from a junction
topic: how LEDs work
time: 30
needs: why-metal-conducts
goals:
- Say how a junction lets current through one way only.
- Work out the colour of a lamp from its gap.
- Explain why there is a best gap for a solar cell.
---

::: lead
A lamp with a glowing wire wastes most of its power as heat. A modern lamp has no hot wire. In it, electrons drop one step, and each drop is one photon.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[An LED on a battery, and a simple picture of the energy inside its chip. In a real chip the two layers lie one on the other; the picture draws them side by side, missing electrons (holes) on the left and extra ones on the right. Filled dots are electrons, rings are empty places. The upper band is above the gap, the lower band below it. The battery sets the voltage across the LED itself; a real circuit usually needs a resistor too. The chip is drawn much larger than it is.]{.soft}
:::

::: txt
In the energy picture, the right side of the crystal has some extra electrons in the upper band. The left side has some empty places, called *holes*, in the lower band. Between them is a slope that keeps the two apart.

**Guess first.** Raise the voltage slowly. When does light appear?

<details><summary>Check your guess</summary>

Hardly at all at first, then quite suddenly. The slope must be nearly gone before electrons and holes can meet. That takes roughly the gap in volts.

</details>

**One more guess.** Red or blue: which needs more volts?

<details><summary>Check your guess</summary>

Blue. A blue photon carries more energy, so the gap must be wider, and the slope to remove is higher.

</details>
:::
:::::

## The physics

**Doping makes two kinds of crystal.** Put a few atoms with one electron too many into silicon, and those electrons are free to move. Put in atoms with one too few, and they leave holes. A neighbour's electron can fill a hole, which leaves a hole next door. So holes move too.

**Where the two kinds meet, a slope forms.** Some electrons cross over and fill holes near the border. That leaves charge behind, which pushes the next ones back.

**One way only.** A voltage in the right direction flattens the slope, and current pours through. In the other direction the slope gets steeper. This is a *diode*.

**The gap picks the colour.** When an electron falls into a hole, it gives away the energy of the gap: $hf\approx E_g$. In silicon this mostly makes heat. In crystals such as gallium nitride it makes light.

### The same thing backwards

::::: two
::: fig
<div id="fig2"></div>

[Sunlight, as a glowing body of 5772 K, split up by a single gap. This is the best a single gap could do if nothing else were lost.]{.soft}
:::

::: txt
Shine light *on* a junction. A photon lifts an electron over the gap, the slope sends it to one side and the hole to the other, and a current flows. That is a solar cell. [A current from light](../a-current-from-light/index.html) shows how much you can take out of it.

**Too wide a gap** and most photons are too weak to lift anything. **Too narrow** and each electron is lifted too high, and the extra turns into heat.

**Try this.** Find the best gap. It is close to silicon's.

**What if** you stack two gaps, wide on top and narrow below? The top one takes the blue, the bottom one the red. The best cells do this.
:::
:::::

## The maths

::::: two
::: txt
### 1. How many can move

In a pure crystal every electron lifted leaves one hole, so there are equally many, $n_i$ of each. With doping the numbers change, but heat keeps the product fixed:
$$n\,p=n_i^2\propto e^{-E_g/k_BT}.$$
Silicon at 300 K has $n_i\approx10^{10}$ per cm³. Add $10^{16}$ donor atoms per cm³, one for every five million silicon atoms, and there are $10^{16}$ electrons but only $10^4$ holes.

### 2. The height of the slope

In balance, heat sets the share of electrons at a height $eV$: a factor $e^{-eV/k_BT}$. Between a side with $N_d$ electrons and a side with only $n_i^2/N_a$,
$$V_b=\frac{k_BT}e\ln\frac{N_aN_d}{n_i^2}.$$
For $10^{16}$ per cm³ on both sides this is $0.02585\times\ln10^{12}=0.71$ V.

### 3. How wide it is

The border has bare charge $\pm eN$ per volume over a width $w$ on each side. Poisson's equation, $V''=-\rho/\varepsilon$, gives $eNw^2/2\varepsilon$ on each side, so
$$V_b=\frac{eNw^2}{\varepsilon},\qquad 2w=2\sqrt{\frac{\varepsilon V_b}{eN}}=0.43\ \text{µm}$$
for silicon with $\varepsilon=11.7\,\varepsilon_0$.
:::

::: txt
### 4. The current

With no voltage, as many electrons climb the slope as slide down it. Call that current $I_0$. A voltage $V$ lowers the slope, and the climbers grow by $e^{eV/k_BT}$. The sliders stay the same:
$$I=I_0\left(e^{eV/k_BT}-1\right).$$
Every extra 0.060 V gives ten times more current. Backwards, only the tiny $I_0$ is left.

### 5. The colour

$$\lambda\approx\frac{hc}{E_g}=\frac{1240\ \text{eV nm}}{E_g}.$$
2.7 eV gives 459 nm, blue. 1.9 eV gives 653 nm, red. For white light, a blue one is covered with a yellow glowing powder.

### 6. The best gap for sunlight

A [glowing body](../why-hot-things-glow/index.html) of temperature $T_s$ sends out photons of energy $E$ in proportion to $E^2/(e^{E/k_BT_s}-1)$. If each photon above the gap gives exactly $E_g$, the useful share, with $x=E/k_BT_s$ and $g=E_g/k_BT_s$, is
$$\eta(g)=\frac{g\int_g^\infty\frac{x^2\,dx}{e^x-1}}{\int_0^\infty\frac{x^3\,dx}{e^x-1}},\qquad\int_0^\infty\frac{x^3\,dx}{e^x-1}=\frac{\pi^4}{15}.$$
The best is 44%, near 1.1 eV. A real cell must also glow a little itself and cannot use the full voltage. With that, the limit for one gap is about 34%.
:::
:::::

### What this picture leaves out

In silicon the top of the lower band and the bottom of the upper band belong to different $k$, so an electron cannot simply drop and give light. It needs the crystal to shake at the same time. That is why silicon makes good solar cells and poor lamps. Real blue lamps also trap the electrons in very thin layers, so that they meet holes sooner.

## Say it back

Why does a blue lamp of this kind need more volts than a red one?

<details><summary>One possible answer</summary>

The energy of each photon comes from one electron falling across the gap, and that electron gets its energy from the battery. Blue photons carry more, so each electron needs a larger push.

</details>

::: card
One electron falls across the gap, one photon comes out. The gap sets the colour and the volts.
:::

## Check yourself

::: quiz
What is a hole?

- A place where an atom is missing. -> The atoms are all there. An *electron* is missing.
- An empty place in an almost full band. => A neighbour can move into it, so the empty place moves the other way, just like a positive charge.
- A tiny gap between the two crystals. -> The two sides are one unbroken crystal.
:::

::: quiz
Where does the light in this kind of lamp come from?

- From a wire so hot that it glows. -> There is no hot wire. The lamp works best when it is cool.
- From electrons knocking atoms as they rush through. -> That would only make heat.
- From electrons falling into holes. => One fall, one photon, with the energy of the gap.
:::

::: quiz
A solar cell has a very wide gap. What goes wrong?

- Most photons are too weak to lift an electron, and pass straight through. => The few that work give a high voltage, but there are not enough of them.
- Each electron loses most of its energy as heat. -> That is the trouble with a very *narrow* gap.
- The cell shines instead of making current. -> A good cell does glow a little, but that is not the main loss.
:::

## Try it on paper

::::: two
::: txt
**1.** A blue lamp has a gap of 2.7 eV and carries 20 mA. What colour is it? If every electron gave one photon, how many photons would leave each second, and with what power?

<details><summary>Worked answer</summary>

$\lambda=1240/2.7=459$ nm. Each second $0.020/(1.60\times10^{-19})=1.2\times10^{17}$ electrons pass. The light would carry $0.020\times2.7=54$ mW.

</details>
:::

::: txt
**2.** You raise the voltage on a silicon diode by 0.10 V at 300 K. How much does the current grow?

<details><summary>Worked answer</summary>

$e^{0.10/0.02585}=e^{3.87}=48$ times. This is why a small lamp of this kind needs a resistor: a little too much voltage means far too much current.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 3, [section 9.7](https://openstax.org/books/university-physics-volume-3/pages/9-7-semiconductor-devices) and [section 9.6](https://openstax.org/books/university-physics-volume-3/pages/9-6-semiconductors-and-doping).
- Nobel Prize, [Physics 2014](https://www.nobelprize.org/prizes/physics/2014/popular-information/). The blue lamp.
- Wikipedia, [Shockley–Queisser limit](https://en.wikipedia.org/wiki/Shockley%E2%80%93Queisser_limit).
- @BOOK Filling of bands (from p. 93).

## Go further

- **Read:** [Introduction to semiconductors](https://www.doitpoms.ac.uk/tlplib/semiconductors/index.php), University of Cambridge, with a page on the junction.
- **Read:** [Light-emitting diode](https://en.wikipedia.org/wiki/Light-emitting_diode), Wikipedia. The table of colours, materials and volts.
- **Do:** connect a small red diode and a blue one, each with a 470 ohm resistor, to a 9 V battery. Measure the volts across each diode. (Do not leave out the resistor.)
