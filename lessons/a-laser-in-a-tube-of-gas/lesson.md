---
title: A laser in a tube of gas
topic: helium-neon laser
time: 30
needs: which-colours-a-laser-picks no-two-alike
goals:
- Say why most of the gas is helium, though the light comes from neon.
- Say how a knock passes energy from one atom to another.
- Say why the tube is thin.
---

::: lead
In a relay, one runner gets up to speed and hands the stick to another. In the red gas laser, helium catches the energy and hands it to neon, which makes the light.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Top left: the set-up. Top right: a few atoms inside, not to scale. Below: three steps of neon and one of helium, with the neon atoms on them as dots. The rates in this model are chosen to show the idea, not measured.]{.soft}
:::

::: txt
A glass tube holds two gases, helium and neon. A power supply drives a current through them: fast electrons fly along the tube and hit the atoms.

A hit can lift an atom to a higher *energy step*, a fixed amount of extra energy that the atom can hold. Light grows only if more neon atoms sit on the upper step than on the lower one, as in [Light that copies itself](../light-that-copies-itself/index.html).

**Guess first.** With pure neon, does a bigger current put more atoms up than down?

<details><summary>Check your guess</summary>

Not here. The electrons fill the lower step too, and faster than the upper one.

</details>

Now add helium. Change the current and the width of the tube.
:::
:::::

## The physics

**Helium catches and holds.** An electron easily lifts a helium atom to a step from which it cannot simply drop by giving off light. So it waits.

**A knock passes it on.** Neon has a step at almost the same height, the upper one. When a waiting helium atom bumps into a neon atom, the energy jumps across. The lower step is not at that height, so it gets nothing this way; it is filled when electrons hit neon directly. So there is five to ten times more helium than neon: then most electrons hit helium, and few hit neon.

**Neon gives red light** as it drops from the upper step to the lower one. It then falls further, to a waiting step. To start again, it must hit the wall of the tube.

### The first checkouts, and a ruler

Red helium-neon lasers were once widely used to read barcodes at supermarket checkouts. Their colour comes from two steps of neon, so every tube gives nearly the same one. Held to a mark in iodine vapour, it stays fixed to a few parts in a hundred thousand million. Such a laser is one of the standards used to measure lengths in metres.

## Why the tube is thin

::::: two
::: fig
<div id="fig2"></div>

[A sketch, not a measurement. The gain, how strongly the gas makes light stronger, falls as the tube gets wider. The dashed line is what the mirrors lose.]{.soft}
:::

::: txt
Neon atoms that have given their light pile up on the waiting step. Electrons can kick them back to the lower step, which spoils the laser. In a thin tube they reach the wall sooner.

**Guess first.** A tube twice as wide holds four times more gas. Does it make passing light grow faster?

<details><summary>Check your guess</summary>

No, more slowly: about half as fast. Each neon atom takes longer to reach the wall.

</details>

The gain is small even so. The mirrors must send back nearly all the light, about 99% or more.
:::
:::::

## The maths

::::: two
::: txt
### 1. The hand-over

Energies of single atoms are counted in *electronvolts*, eV. Helium's waiting step is 20.616 eV above rest, neon's upper step 20.663 eV. The gap is 0.047 eV.

In a warm tube, about 400 K, two atoms meet with about $\frac32kT=0.05$ eV on average. So very many knocks can pay the difference.
:::

::: txt
### 2. The colour, and the price

The drop is $20.66-18.70=1.96$ eV, which is light of 633 nm.

Each red photon cost at least the 20.62 eV first given to helium. So at best
$$\frac{1.96}{20.62}=9.5\%$$
of that energy comes out. A real tube turns about a ten-thousandth of its power into light.
:::
:::::

### What this picture leaves out

Neon has many more steps. The same gas can also lase at two infrared colours, 1.15 and 3.39 µm; the mirrors choose, by reflecting one colour well. A very narrow tube also loses light, which spreads and strikes its walls.

## Say it back

The light comes from neon. What is all that helium for?

<details><summary>One possible answer</summary>

Electrons lift helium easily, and helium stays lifted. A knock then passes the energy to neon's upper step and not to the lower one. So neon has more atoms up than down.

</details>

::: card
Helium catches energy from the electrons and hands it to neon's upper step. The tube is thin so that used neon atoms soon reach the wall.
:::

## Check yourself

::: quiz
Why does the knock fill only neon's upper step?

- That step is almost as high as helium's. => The small gap is paid by the knock.
- Helium aims its energy upwards. -> Atoms do not aim; only the heights matter.
- The lower step is already full. -> It must stay nearly empty.
:::

::: quiz
A neon atom has just given red light and fallen on to the waiting step. How does it get back to rest?

- By hitting the wall of the tube. => So a thin tube helps.
- By giving off more red light. -> That drop has already happened.
- By hitting a mirror. -> The mirrors only send light back.
:::

::: quiz
Why must the mirrors lose so little?

- The gas adds only a little light on each pass. => The loss must be smaller than that.
- Red light is hard to reflect. -> Good red mirrors are common.
- The helium would escape. -> The mirrors are not what holds the gas.
:::

## Try it on paper

::::: two
::: txt
**1.** A tube gives 1.0 mW of 633 nm light. How many photons is that each second?

<details><summary>Worked answer</summary>

One photon carries $hc/\lambda=3.14\times10^{-19}$ J. So $10^{-3}/3.14\times10^{-19}=3.2\times10^{15}$ each second.

</details>
:::

::: txt
**2.** A tube takes 5 mA at 1500 V and gives 1.0 mW. What share of the power comes out as light?

<details><summary>Worked answer</summary>

It takes $1500\times0.005=7.5$ W. The share is $0.001/7.5=0.013\%$.

</details>
:::
:::::

## Sources

- Wikipedia, [Helium–neon laser](https://en.wikipedia.org/wiki/Helium%E2%80%93neon_laser). The mix, the hand-over, the mirrors, barcode readers, iodine and the metre.
- R. A. Mollo for NASA, [Rectangular-bore, high-gain laser plasma tube](https://ntrs.nasa.gov/citations/19690000193) (1969). Gain and the width of the tube.
- M. Breinig, [Laser systems](https://labs.phys.utk.edu/mbreinig/phys421/modules/m7/Lasers%20systems.html), University of Tennessee. Neon emptied at the wall.
- NIST, tables of energy steps for [helium](https://physics.nist.gov/PhysRefData/Handbook/Tables/heliumtable5.htm) and [neon](https://physics.nist.gov/PhysRefData/ASD/levels_form.html) (type Ne I).

## Go further

- **Do:** find the small orange lamp in a power strip or switch. It is often neon hit by electrons: many colours, in all directions, and no beam. Look, and do not open it.
- **Read:** [Why a line is never sharp](../why-a-line-is-never-sharp/index.html), for why each colour has some width.
