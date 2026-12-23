---
title: A current from light
topic: how solar cells work
time: 30
needs: light-from-a-junction
colour: V=violet J=gold P=red
goals:
- Say what makes the electrons leave a solar cell by one side.
- Say where the voltage of a cell comes from.
- Find the load that takes the most power out of a cell.
---

::: lead
Light lifts electrons inside a crystal. A lifted electron has no reason to go one way or the other. So what makes them all leave by the same door, and how much can you take out?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[A silicon cell cut open, and the energy inside it from back to front. Filled dots are electrons, rings are holes; far fewer are drawn than there are. Every colour sends the same number of photons, and none is reflected. The meters are for one square centimetre of a cell 0.18 mm thick. The strip under the energy picture shows how much light is left. Depth is not to scale.]{.soft}
:::

::: txt
Light lifts an electron over the gap and leaves a hole. Near the slope, the two are sorted: the electron slides to one side, the hole to the other. Far from the slope, they may meet again.

**Guess first.** No wire is connected and the light keeps shining. Does the voltage keep growing?

<details><summary>Check your guess</summary>

No. The sorted charges pile up, and the pile flattens the slope. Then electrons run back over it. The voltage stops where as many run back as arrive.

</details>

**Join the wire.** The charges now go round outside. The slope stays steep, a steady current flows, and there is no voltage.

**Change the colour.** Violet is taken in close to the front. Red goes deeper, and infrared deeper still.

**Try infrared light.** Beyond 1107 nm a photon has less energy than the gap. What happens to it?

<details><summary>Check your guess</summary>

It passes straight through and lifts nothing, so the cell gives no current.

</details>
:::
:::::

## The physics

**Light only lifts.** A photon with enough energy lifts one electron and leaves one hole. It does not push either of them sideways.

**The slope sorts.** At a junction the energy has a slope, as in [Light from a junction](../light-from-a-junction/index.html). Electrons roll down it and holes move up it. So electrons collect on one side and holes on the other.

**The pile-up is the voltage.** With no wire, the charges have nowhere to go. They flatten the slope until as many run back as arrive. That is the *open-circuit voltage*.

**You cannot have both.** With the wire joined, the full current flows and there is no voltage. With no wire there is the full voltage and no current. Power is voltage times current. The most lies in between.

**The cell stores nothing.** Turn off the light and the current stops. What goes round the wire is the cell's own electrons, driven by what the light lifts each moment.

### How much can you take out?

::::: two
::: fig
<div id="fig2"></div>

[One square centimetre of silicon at room temperature. Full sun is 100 mW on each square centimetre.]{.soft}
:::

::: txt
Now the cell drives a *load*: anything that uses the power, here a resistor.

**Guess first.** Which load takes the most power out: a very small resistance, a very large one, or one in between?

<details><summary>Check your guess</summary>

One in between, about 14 ohm in full sun. A very small resistance gives current but almost no voltage. A very large one gives voltage but almost no current.

</details>

**Now dim the sun.** At a tenth of the light, the best load is about nine times larger. That is why solar power systems have electronics that keep adjusting the load.
:::
:::::

## The maths

::::: two
::: txt
### 1. The law of the cell

The junction alone follows the diode law of [step 4](../light-from-a-junction/index.html). Light adds a steady current $J_L$ the other way. Per square centimetre, the current that leaves the cell is
$$J=J_L-J_0\left(e^{eV/k_BT}-1\right).$$
Here $J_L=40$ mA in full sun, $J_0=10^{-12}$ A and $k_BT/e=0.02585$ V.

### 2. No current

Set $J=0$:
$$V_\text{open}=\frac{k_BT}e\ln\left(\frac{J_L}{J_0}+1\right)=0.631\ \text{V}.$$
At half the light it is 0.613 V, only 0.018 V less, while the current halves. The voltage grows only with the *logarithm* of the light.

### 3. No voltage

Set $V=0$: $J=J_L=40$ mA. That is $0.040/1.60\times10^{-19}=2.5\times10^{17}$ electrons each second.
:::

::: txt
### 4. The most power

The power is $P=VJ$. It is largest where its slope is zero. For these numbers that is at $V=0.551$ V and $J=38.2$ mA:
$$P=21.0\ \text{mW},$$
or 21% of the sunlight. The load that does it is $V/J=14.4$ ohm.

At a tenth of the sun, $V_\text{open}=0.572$ V, and the best is 1.88 mW at 130 ohm.

### 5. Cells in a row

In a panel the cells are joined one after another. The same current goes through all of them, and their voltages add.
:::
:::::

### What this picture leaves out

In a real cell most pairs are made away from the slope and wander to it. How well the metal contacts let only one kind through matters as much as the slope. The wires have resistance, which loses power. A hot cell gives less voltage. The best silicon cells reach about 0.75 V.

## Say it back

Why does the voltage of this silicon cell stop near 0.6 V, however long the light shines?

<details><summary>One possible answer</summary>

The voltage comes from sorted charges piling up. The pile lowers the slope that did the sorting, and then charges run back. At about 0.6 V as many run back as the light sends over, so the voltage stops growing.

</details>

::: card
Light lifts, the slope sorts. No current gives the full voltage, no voltage gives the full current, and the power is in between.
:::

## Check yourself

::: quiz
How does sunlight make electrons move round the wire?

- Photons knock them along, like balls. -> A photon lifts an electron. The push to one side comes from the slope.
- The light lifts electrons, and the slope at the junction sends them one way. => Electrons collect on one side and leave by it.
- Light heats the cell, and warm electrons flow out. -> A cell gives less when it is hot.
:::

::: quiz
You double the brightness on a cell with no wire. What happens to the voltage?

- It doubles. -> The current with a joined wire doubles. The voltage does not.
- It stays exactly the same. -> It does grow a little.
- It grows a little, by about 0.02 V. => The voltage grows with the logarithm of the light.
:::

::: quiz
A cell has been in the sun all day. You then take it into a dark room. What can it give?

- Nothing to speak of. => It stores no sunlight. It works only while light falls on it.
- The energy it collected, slowly. -> That is a battery, not a cell.
- Half as much as before. -> With no light no pairs are made.
:::

## Try it on paper

::::: two
::: txt
**1.** In full sun the open voltage of the cell is 0.631 V. What is it at a hundredth of the light?

<details><summary>Worked answer</summary>

The current $J_L$ falls a hundred times. The logarithm falls by $\ln100=4.61$, so the voltage falls by $0.02585\times4.61=0.119$ V, to 0.512 V.

</details>
:::

::: txt
**2.** A panel has 60 cells in a row, each of 243 cm². Each cell works at 0.55 V and gives 38 mA per cm². What are the voltage, current and power of the panel?

<details><summary>Worked answer</summary>

$60\times0.55=33$ V. $243\times0.038=9.2$ A. The power is $33\times9.2=305$ W.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 3, [section 9.7](https://openstax.org/books/university-physics-volume-3/pages/9-7-semiconductor-devices). The junction and its diode law.
- PVEducation, [IV curve](https://www.pveducation.org/pvcdrom/solar-cell-operation/iv-curve) and [open-circuit voltage](https://www.pveducation.org/pvcdrom/solar-cell-operation/open-circuit-voltage).
- Wikipedia, [Theory of solar cells](https://en.wikipedia.org/wiki/Theory_of_solar_cells). The law of step 1.
- Wikipedia, [Solar cell](https://en.wikipedia.org/wiki/Solar_cell). Sorting the charges, and real cells.

## Go further

- **Read:** [PVEducation](https://www.pveducation.org/pvcdrom/welcome-to-pvcdrom), a free book on solar cells.
- **Read:** [Maximum power point tracking](https://en.wikipedia.org/wiki/Maximum_power_point_tracking), Wikipedia. The electronics that find the best load.
- **Do:** put a voltmeter across a clear red LED in bright sunlight. It reads more than a volt, though the LED can give almost no current. Never look at the Sun.
