---
title: How few numbers a crystal needs
topic: photoelastic tensor and symmetry
time: 30
needs: squeezed-plastic-shows-colours three-speeds-in-one-crystal
goals:
- Say why a turn that leaves a block looking the same ties its numbers together.
- Say why glass needs two numbers and a cube crystal three.
- Use the number for a stretched glass fibre.
---

::: lead
A glass fibre on a bridge can tell how much the bridge stretches, if you know what stretching does to light in glass. That could take 36 numbers. Glass needs only two. Why so few? Turn a marble, and you see no difference.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[A press squeezes a small block, whose sides are held. Infrared light, which eyes cannot see, goes through it between two crossed filters. Left: the set-up. Right: a sketch of the atoms at the middle, and what the light meets there.]{.soft}
:::

::: txt
The detector reads how much light the squeeze lets through the crossed filters. Under it you can turn the block: the same solid, cut at another angle.

Gallium arsenide is a crystal whose atoms sit in a cube pattern. Glass has its atoms in no regular order.

**Guess first.** Turn the glass block by 45°. What does the detector do?

<details><summary>Check your guess</summary>

Nothing. Glass looks the same, on average, after any turn. So the turned block must answer the same squeeze in the same way.

</details>

**One more guess.** And the crystal block, turned by 90°?

<details><summary>Check your guess</summary>

It reads as at 0°. A quarter turn brings the cube pattern, seen face on, back to itself. At 45° it looks different, and the answer is far stronger.

</details>
:::
:::::

## The physics

**Six in, six out.** A change of shape takes six numbers: three stretches and three slides. Light in a crystal sees an egg of indices, as in [Three speeds in one crystal](../three-speeds-in-one-crystal/index.html). It too takes six numbers to say how the egg changes. A rule from the one to the other is a table of 6 × 6, or 36 numbers.

**A turn that is not noticed.** Turn a sugar cube, and it looks the same only after certain turns. Turn a crystal in a way that leaves its atoms looking as before. Its table must stay as before. But the turn can change the sign of a slide, while a stretch keeps its sign. An entry that would link the two has to equal minus itself. It is zero.

**Glass needs only two.** Pull a cube crystal along an edge, and one pair of numbers in the table sets how far apart its two speeds move. Pull it at 45° to the edges, and for the crystal that is partly a slide, so a third number sets it. In glass no turn matters, so both pulls must give the same answer. That ties the third number to the other two.

::::: two
::: fig
<div id="fig2"></div>

[The table for four kinds of material. Each column is one kind of strain, each row one part of the egg. Entries with the same colour and name are equal.]{.soft}
:::

::: txt
**Guess first.** How many of the 36 does a cube crystal keep different?

<details><summary>Check your guess</summary>

Three. Nine places in the corner of stretches share two numbers, and the three slides share a third. All the rest are zero.

</details>

Now find the material that needs three, and the one that needs two.
:::
:::::

### A fibre as a ruler

Back to the bridge. The fibre on it carries fine marks that send back one colour of light. Stretch the fibre, and the marks move apart, so the colour changes. Fibres like this are fixed to bridges and pipes to measure how much they stretch.

The stretch also lowers the index of the glass, by an amount that follows from the two numbers. That takes back part of the change, so the colour moves as if the fibre had stretched only 0.78 as much. Every such sensor needs that factor.

## The maths

::::: two
::: txt
### 1. The table

Write the egg with $B=1/n^2$, where $n$ is the index. A small strain $S_j$ changes it by
$$\Delta B_i=\sum_j p_{ij}S_j,\qquad i,j=1\ldots6.$$
$S_1$ to $S_3$ are the stretches. $S_4$ to $S_6$ are the full angles of the three slides. A change in $B$ changes the index by $\Delta n=-\tfrac12 n^3\,\Delta B$.

### 2. What symmetry leaves

No symmetry: 36 numbers. Half turns about three right-angled axes: 12. A cube crystal like gallium arsenide: $p_{11},p_{12},p_{44}$. Glass: two, with
$$p_{44}=\tfrac12(p_{11}-p_{12}).$$
:::

::: txt
### 3. The block in the press

A squeeze $e$ along the press, at an angle $\theta$ to a cube edge, splits the two swings by
$$\Delta n=\tfrac12n^3e\,\sqrt{(p_{11}-p_{12})^2\cos^{2}2\theta+(2p_{44})^2\sin^{2}2\theta}.$$
For gallium arsenide $2p_{44}$ is 5.8 times as large as $p_{11}-p_{12}$. With $e=0.0001$ and 2 mm of block, one swing falls behind by 102 nm at 0° and 586 nm at 45°. In glass it is 45 nm at every angle.

At 0° only $p_{11}-p_{12}$ counts, at 45° only $p_{44}$. In glass this is the $C$ of the [last lesson](../squeezed-plastic-shows-colours/index.html), told in strain. There the sides are free, so a stress $\sigma$ makes the strains along and across differ by $(1+\nu)\,\sigma/Y$, where $Y$ is the stiffness of the glass (Young's modulus). So $C=n^3(p_{12}-p_{11})(1+\nu)/2Y$. For silica ($n=1.46$, $\nu=0.17$, $Y=73$ GPa) that is $3.7\times10^{-12}$ per pascal.

### 4. The stretched fibre

For silica, $p_{11}=0.121$, $p_{12}=0.270$, $p_{44}=-0.075$. Stretched by 0.001 with its sides held, its index drops by 0.00019 for light swinging along and 0.00043 across. A free fibre also gets thinner, by $\nu=0.17$ times the stretch. Then light along the fibre sees $\Delta n/n=-p_e\,\varepsilon$, with
$$p_e=\tfrac12n^2\left[p_{12}-\nu\,(p_{11}+p_{12})\right]=0.22$$
for $n=1.468$. The colour sent back moves by $(1-p_e)\,\varepsilon=0.78\,\varepsilon$.
:::
:::::

### What this picture leaves out

A real press does not squeeze a block evenly, and its sides are never held perfectly. The numbers change with the colour of the light; the gallium arsenide ones are for 1150 nm. Not every cube crystal is as symmetric as this: some keep four numbers. Crystals that grow an electric charge when squeezed, as gallium arsenide does, have a second, smaller effect that the sketch leaves out.

## Say it back

Why does glass need fewer numbers than a crystal?

<details><summary>One possible answer</summary>

Any turn leaves glass the same, so its table must be the same after any turn. That makes most entries zero, many equal, and ties the slide number to the other two. A crystal is the same only after some turns.

</details>

::: card
A turn that leaves a solid the same must leave its answer the same. The more such turns, the fewer numbers: 36, 12, 3, 2.
:::

## Check yourself

::: quiz
An entry of the table links a stretch to a slide that changes sign in a half turn. If the crystal looks the same after that turn, the entry is

- zero. => It must equal minus itself.
- negative. -> A negative entry would become positive by the turn.
- as large as the others. -> The turn forbids it.
:::

::: quiz
A glass block is turned under the same press. The light let through

- stays the same. => No turn changes what glass is like.
- is strongest at 45°. -> That is the crystal block.
- falls to zero. -> The press squeezes it as before.
:::

::: quiz
Stretch a fibre by one part in a thousand. The light path along it grows by

- more than one part in a thousand. -> The index falls, which works against the stretch.
- less than one part in a thousand. => 0.78 of it: the lower index takes back the rest.
- nothing. -> The fibre is longer, and the index falls only a little.
:::

## Try it on paper

::::: two
::: txt
**1.** A glass has $p_{11}=0.10$ and $p_{12}=0.22$. What is $p_{44}$?

<details><summary>Worked answer</summary>

$p_{44}=(0.10-0.22)/2=-0.060$.

</details>
:::

::: txt
**2.** A fibre 10 m long, with $n=1.468$, is stretched by 1.0 µm. By how much does its light path, $n$ times the length, grow?

<details><summary>Worked answer</summary>

$1.468\times0.78\times1.0\ \mu\text{m}=1.15$ µm. The 10 m does not matter: only the added length does.

</details>
:::
:::::

## Sources

- L. Mercadé and others, [Vertical engineering for large stimulated Brillouin scattering](https://arxiv.org/abs/2011.02186), arXiv. The numbers $p_{11},p_{12},p_{44}$, $\nu$ and the stiffness of silica.
- T. Gérodou and others, [Acousto-optic phase modulation on GaAs/AlGaAs](https://arxiv.org/abs/2611.24530), arXiv. The numbers of gallium arsenide at 1150 nm.
- RefractiveIndex.INFO, [GaAs, Skauli](https://refractiveindex.info/?shelf=main&book=GaAs&page=Skauli). Its index.
- M. Silva-López and others, [Strain and temperature sensitivity of a polymer optical fiber](https://publications.aston.ac.uk/id/eprint/38465/1/Strain_and_temperature_sensitivity_of_a_single-mode.pdf), Optics Letters. The formula for a stretched fibre.
- Wikipedia, [Fiber Bragg grating](https://en.wikipedia.org/wiki/Fiber_Bragg_grating). Fibres with marks as strain sensors.
- The counts 36, 12, 3 and 2 are worked out in this site's `check.py`, from the turns of each shape.

## Go further

- **Do:** take a sugar cube or a die with its spots ignored. Find every turn that leaves it looking the same. There are 24, counting not turning at all.
- **Read:** [The effects of crystal symmetry](https://www.doitpoms.ac.uk/tlplib/tensors/symmetry.php), by DoITPoMS, on the same idea for simpler tables.
