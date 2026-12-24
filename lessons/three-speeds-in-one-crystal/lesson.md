---
title: Three speeds in one crystal
topic: index ellipsoid and optic axes
time: 30
needs: one-crystal-two-speeds
goals:
- Say how an egg shape gives the two speeds of light in a crystal.
- Say why a crystal can have no direction, one or two without a double image.
- Work out an index for light at an angle.
---

::: lead
Turn a piece of calcite and there is one direction in which nothing is seen double. Is that true of every crystal? Can a crystal have more than one such direction?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Left: a microscope for rock, not to scale. The grain's colour is worked out for a slice 0.03 mm thick, with the table turned to where the grain is brightest. Right: the grain's egg, with its unevenness drawn 3 times too large. Drag it to look round.]{.soft}
:::

::: txt
Geologists grind rock into a slice thinner than paper. They look at it between two crossed filters, with a lamp below. A clear grain that has two speeds of light shows a colour: its two swings come out of step, so some light passes the second filter, more for some colours than others.

At the right is a shape that stands for the grain: an egg. The light goes straight up through it. Tilt the table, and the egg tilts with the slice.

**Guess first.** The grain is glass. What colour is it, at any tilt?

<details><summary>Check your guess</summary>

Black. Glass has one speed for every swing, so the light stays as the first filter left it, and the crossed filter stops it.

</details>

Choose calcite and tilt until the grain goes dark. Then choose aragonite.

**One more guess.** How many tilts make an aragonite grain dark?

<details><summary>Check your guess</summary>

Two, about 19° apart. Aragonite has two directions without a double image.

</details>
:::
:::::

## The physics

**Three widths.** [One crystal, two speeds](../one-crystal-two-speeds/index.html) drew an oval for calcite. In space it is a shape like an egg, called the *index ellipsoid*. It has three half widths, in three directions at right angles. Each is an *index*: how many times slower light is than in empty space, when it swings that way.

**The cut.** Slice the egg through its middle, square to the light. The cut is an oval. Its longest and shortest half widths are the two indices for that light, and they point the two ways in which it swings.

**No double image means a round cut.** Then both swings have the same speed.

- Glass is a ball. Every cut is round.
- Calcite is a ball squashed one way, with a round belt. Only the belt is a round cut, so there is one such direction: the *optic axis*.
- Aragonite has three different widths. Still, two tilted cuts are round. Keep the middle width in the cut and tip the cut over: the other width runs from the smallest to the largest, so on the way it equals the middle one. That happens once tipping one way and once tipping the other.

### Naming minerals

A geologist puts the slice on a stage that can tilt, and looks for tilts at which a grain stays dark while the table turns under the filters. A grain that is dark at every tilt is like glass. Crystals with one such direction are called *uniaxial*, those with two *biaxial*. The angle between the two differs from mineral to mineral, so it helps to say which one this is. Calcite and aragonite are both calcium carbonate, the stuff of shells and chalk. One has one dark direction, the other two.

### A ball of directions

::::: two
::: fig
<div id="fig2"></div>

[Each point of the ball is a direction for light. Its colour shows how far apart the two indices are in that direction. The red sticks mark the directions where they are equal.]{.soft}
:::

::: txt
Here the three widths are yours to choose. The lowest and highest are aragonite's. Move the middle one between them.

**Guess first.** The middle index moves up towards the highest. What happens to the two dark lines?

<details><summary>Check your guess</summary>

They swing towards each other and become one, along axis 1. The egg then has two equal widths, like calcite's. At the other end they become one along axis 3.

</details>

Now merge them.
:::
:::::

## The maths

::::: two
::: txt
### 1. The egg

With $x$, $y$ and $z$ along its own axes,
$$\frac{x^2}{n_1^2}+\frac{y^2}{n_2^2}+\frac{z^2}{n_3^2}=1,\qquad n_1\le n_2\le n_3.$$

### 2. The round cuts

Let the light lie in the plane of axes 1 and 3, at an angle $\theta$ from axis 3. One swing is along axis 2, with index $n_2$. The other has
$$\frac1{n^2}=\frac{\cos^2\theta}{n_1^2}+\frac{\sin^2\theta}{n_3^2}.$$
The cut is round where $n=n_2$. That is at $\theta=V$, on either side of axis 3, with
$$\tan^2V=\frac{1/n_1^2-1/n_2^2}{1/n_2^2-1/n_3^2}.$$
:::

::: txt
### 3. Aragonite

With $n=1.530$, 1.680 and 1.685, $V=80.4^\circ$. So the two optic axes are 19.3° apart, around axis 1. Measurements give 18° to 19°. The answer is touchy: change $n_2$ by 0.001 and the angle moves by about 2°.

### 4. A grain's colour

In a slice of thickness $d$ the two swings get out of step by $\Delta n\,d$. With the grain at its brightest, the share of colour $\lambda$ that gets through is $\sin^2(\pi\,\Delta n\,d/\lambda)$. So some colours pass and others are stopped.

### 5. Six numbers

Tilted any way, the egg is $\sum B_{ij}x_ix_j=1$, with $B=1/n^2$ along its own axes. $B_{ij}=B_{ji}$, so there are six numbers. A squeeze changes them, which is what the next lessons use. In a flat cut, a $B_{12}$ that is not zero means that the oval is turned, by an angle $\varphi$ with $\tan2\varphi=2B_{12}/(B_{11}-B_{22})$.
:::
:::::

### What this picture leaves out

In a real slice the light bends as it goes in, so the tilt inside the crystal is smaller than the tilt of the table. The picture leaves that out. The indices change a little with colour. The speeds here belong to the waves; a ray of light can walk off to one side, as in calcite.

## Say it back

Why can an egg with three different widths have two round cuts?

<details><summary>One possible answer</summary>

Keep the middle width and tip the cut. The other width runs from the smallest to the largest and passes the middle value on the way. This happens on both sides.

</details>

::: card
The index ellipsoid is cut square to the light. A round cut means no double image: every cut in glass, one in calcite, two in aragonite.
:::

## Check yourself

::: quiz
A clear grain between crossed filters stays dark at every tilt. What do you learn?

- Light cannot pass it. -> It does pass. The second filter stops it.
- It has the same speed for every swing in every direction. => Its egg is a ball, as for glass.
- It is aragonite. -> Aragonite is dark only along two directions, or when its swings line up with a filter.
:::

::: quiz
How many round cuts through its middle has an egg with three different widths?

- None. -> The other widths pass the middle value as the cut tips.
- One. -> One is what an egg with a round belt has.
- Two. => Each is square to one optic axis.
:::

::: quiz
Calcite and aragonite are both calcium carbonate. Why does light tell them apart?

- Their atoms are packed differently, so their eggs differ. => The packing sets the three widths.
- They are made of different atoms. -> Both are made of calcium, carbon and oxygen.
- Aragonite is always coloured. -> Both can be clear.
:::

## Try it on paper

::::: two
::: txt
**1.** Quartz has one optic axis, with indices 1.544 and 1.553. What is the index of the second ray for light at 45° to the axis?

<details><summary>Worked answer</summary>

$1/n^2=\tfrac12/1.544^2+\tfrac12/1.553^2$, so $n=1.5485$.

</details>
:::

::: txt
**2.** In a crystal, $1/n_2^2$ is exactly halfway between $1/n_1^2$ and $1/n_3^2$. How far apart are the two optic axes?

<details><summary>Worked answer</summary>

The top and bottom of $\tan^2V$ are then equal, so $V=45^\circ$. The axes are 45° on either side of axis 3: at right angles.

</details>
:::
:::::

## Sources

- Wikipedia, [Index ellipsoid](https://en.wikipedia.org/wiki/Index_ellipsoid). The egg, its cut and the optic axes.
- Stephen Nelson, Tulane University, [Biaxial minerals](https://www2.tulane.edu/~sanelson/eens211/biaxial.htm). The two round cuts, and the angle between the axes.
- Wikipedia, [Optical mineralogy](https://en.wikipedia.org/wiki/Optical_mineralogy). Grains that stay dark, and naming minerals by them.
- Webmineral, [Aragonite](https://webmineral.com/data/Aragonite.shtml). Its indices and the measured angle.
- Wikipedia, [Birefringence](https://en.wikipedia.org/wiki/Birefringence). The indices of calcite and quartz.
- Wikipedia, [Calcium carbonate](https://en.wikipedia.org/wiki/Calcium_carbonate). Calcite and aragonite.

## Go further

- **Do:** stick several layers of clear tape on a piece of clear plastic. Hold it between a white area of a flat screen and polarised sunglasses, turned to make the screen dark. Tilt the tape and watch the colours change.
- **Read:** [Nelson's notes on biaxial minerals](https://www2.tulane.edu/~sanelson/eens211/biaxial.htm), with drawings of the cuts.
