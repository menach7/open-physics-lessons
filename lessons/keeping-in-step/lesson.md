---
title: Keeping in step
topic: phase matching
time: 30
needs: two-reds-make-a-green one-crystal-two-speeds
goals:
- Say why green made in different places can cancel.
- Work out how far the green grows before it cancels.
- Say two ways to keep it in step.
---

::: lead
Push a swing at the right moments and it goes higher. Keep pushing at a slightly different rhythm, and after a while your pushes stop it again. A doubling crystal has the same trouble.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Top: the set-up, not to scale. Below left: each thin slice of the crystal adds a small arrow of green. Right: the green against the depth of the crystal. The screen and meter are drawn so that faint green still shows.]{.soft}
:::

::: txt
Every slice of the crystal turns a little infrared into green. The arrow for each slice shows how far its wave is in step with the others: arrows the same way add, opposite arrows cancel. Both crystals here, barium borate and lithium niobate, are clear and lopsided.

**Guess first.** You make the crystal twice as thick. Do you get twice the green?

<details><summary>Check your guess</summary>

Not by itself. It can even give none: the green made in the second half cancels the green from the first.

</details>

Move the depth with no tilt. Then tilt the crystal, or try stripes.
:::
:::::

## The physics

**Green runs slower than infrared.** In most crystals the index is larger for green. So green made later is out of step with the green that has been travelling from further back. After a short way the new green cancels the old, and the energy goes back into the infrared. It is not swallowed.

**First cure: tilt.** In some crystals, green that swings crosswise to the infrared has an index that changes with direction, as in [One crystal, two speeds](../one-crystal-two-speeds/index.html). At one tilt the two indices match. The tilt is the angle inside the crystal between the light and the crystal's axis. Real crystals are cut so that the light goes in almost straight at the right tilt. This is *phase matching*.

**Second cure: stripes.** Turn the crystal's lopsided direction over, just when the green would begin to cancel. The new arrows then help again. Such a crystal is called *periodically poled*.

### In fusion experiments

The largest laser used for fusion starts with infrared light. Thin plates cut from great crystals turn it into green and then into ultraviolet on its last way to the target. Their tilt has to be right to a few thousandths of a degree.

## Finding the tilt

::::: two
::: fig
<div id="fig2"></div>

[Barium borate. Left: the two indices against the tilt. Right: the green from a crystal 5 mm thick, close to where they cross.]{.soft}
:::

::: txt
**Guess first.** A crystal 5 mm thick: how far off can the tilt be before the green is gone: degrees, tenths, or less?

<details><summary>Check your guess</summary>

Less than a tenth of a degree. Thicker crystals are fussier still.

</details>
:::
:::::

## The maths

::::: two
::: txt
### 1. The mismatch

The green wave should have twice the wave number of the infrared. The mismatch is
$$\Delta k=2k_1-k_2=\frac{4\pi}{\lambda}(n_1-n_2),$$
with $\lambda$ the infrared wavelength. Adding the arrows over a length $L$ gives a green power
$$\propto L^2\,\mathrm{sinc}^2\frac{\Delta k\,L}{2}.$$

### 2. How far it grows

The green is largest at $\ell=\lambda/4\Delta n$. For barium borate with no tilt, $\Delta n=0.0198$: 13.4 µm, and gone after 27 µm.
:::

::: txt
### 3. The tilt

$$\frac{1}{n^2(\theta)}=\frac{\cos^2\theta}{n_o^2}+\frac{\sin^2\theta}{n_e^2}$$
Here $\theta$ is the tilt, and $n_o$ and $n_e$ are the two indices for green. The indices match at $\theta=22.9^\circ$. A 5 mm crystal gives no green $0.066^\circ$ from there.

### 4. The stripes

A stripe is one $\ell$ wide, so the pattern repeats every $\lambda/2\Delta n$: 6.8 µm in lithium niobate, with indices 2.156 and 2.234. It reaches $(2/\pi)^2=41\%$ of what a perfect match of the same strength would.
:::
:::::

### What this picture leaves out

In a tilted crystal the two beams slowly drift apart, which limits how long it can usefully be. Warming changes the indices, so these crystals are often held at a steady temperature. The striped crystal here uses its strongest lopsidedness, which tilting cannot. And with strong light the infrared runs low.

## Say it back

Why can a thicker crystal give less green?

<details><summary>One possible answer</summary>

Green travels more slowly than the infrared that makes it, so green from different depths gets out of step. Later green then cancels earlier green.

</details>

::: card
Green adds up only while each new bit is in step with what came before. Match the two indices by tilting, or turn the crystal over in stripes.
:::

## Check yourself

::: quiz
With no matching, the green as you go deeper

- grows, shrinks to nothing, and grows again. => The arrows curl round in a circle.
- grows steadily. -> That needs the waves in step.
- grows, then stays. -> The later arrows point backwards.
:::

::: quiz
When the green cancels, its energy

- has gone back to the infrared. => Nothing is swallowed.
- is turned into heat. -> The crystal does not absorb it here.
- is gone. -> Energy has to be somewhere.
:::

::: quiz
The stripes in a poled crystal work by

- turning the arrows round when they would start to cancel. => They then help again.
- making green travel faster. -> The indices do not change.
- filtering out the infrared. -> Nothing is filtered.
:::

## Try it on paper

::::: two
::: txt
**1.** A crystal has $\Delta n=0.012$ for 1064 nm light. How deep is the green largest?

<details><summary>Worked answer</summary>

$\ell=\lambda/4\Delta n=1.064/0.048=22$ µm.

</details>
:::

::: txt
**2.** In step, you make the crystal twice as long. What happens to the green, and to the tilt you can be wrong by?

<details><summary>Worked answer</summary>

Four times the green, and half the allowed error of tilt.

</details>
:::
:::::

## Sources

- D. Eimerl and others, 1987, [barium borate indices](https://refractiveindex.info/?shelf=main&book=BaB2O4&page=Eimerl-o), at refractiveindex.info.
- D. Zelmon and others, 1997, [lithium niobate indices](https://refractiveindex.info/?shelf=main&book=LiNbO3&page=Zelmon-e), at refractiveindex.info.
- Wikipedia, [Quasi-phase-matching](https://en.wikipedia.org/wiki/Quasi-phase-matching). The stripes.
- Wikipedia, [National Ignition Facility](https://en.wikipedia.org/wiki/National_Ignition_Facility). Infrared to green to ultraviolet.
- [Precision mounts for the frequency-converter crystals](https://www.osti.gov/biblio/302871), Lawrence Livermore National Laboratory. How finely the tilt is held.

## Go further

- **Do:** hang a bag on a string and tap it in time with its swing, then a little faster than its swing. Watch it grow, die and grow.
- **Read:** [Nonlinear optics](https://en.wikipedia.org/wiki/Nonlinear_optics), on Wikipedia.
