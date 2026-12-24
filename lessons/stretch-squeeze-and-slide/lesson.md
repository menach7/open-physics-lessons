---
title: Stretch, squeeze and slide
topic: strain and the strain tensor
time: 25
needs: what-waves-in-sound
goals:
- Say what strain is, and why turning a thing is not strain.
- Say why any small change of shape of a flat sheet is two stretches at right angles.
- Work out the stretch in any direction from three numbers.
---

::: lead
Draw a circle on a balloon and pull: it turns into an oval. A thing can be pushed and pulled in endless ways. How can a few numbers describe any small change of its shape?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Left: not to scale, and the sag is drawn far too large. Right: the spot under the gauge. Its change of shape is drawn much too large, and the picture says how much.]{.soft}
:::

::: txt
A bar spans a gap, its ends built into two walls. A weight sits on its middle. On the underside a circle is drawn, and over it a *strain gauge* is glued: a thin zigzag of metal, wired to a meter. At the right you see that spot.

**Guess first.** Steel, aluminium and rubber bars of the same size carry the same weight. Whose spot stretches most?

<details><summary>Check your guess</summary>

Rubber's, by far: 20,000 times more than steel's. Aluminium stretches about three times as much as steel. That is why the picture draws rubber with a much smaller magnification.

</details>

Now slide the gauge towards a wall.

**One more guess.** Near a wall, what does the circle do?

<details><summary>Check your guess</summary>

It is squeezed along the bar. Near its built-in ends the bar curves the other way, like an arch, so its underside gets shorter. A quarter of the way along, the two cancel and the circle stays a circle.

</details>
:::
:::::

## The physics

**Strain.** What matters is not how far something moves but how much longer each bit gets, compared with its length. That share is the *strain*. A metre of bar that grows by three thousandths of a millimetre has a strain of three millionths. A squeeze is a strain below zero.

**Sideways too.** A bar that is stretched along also gets a little thinner. So the circle becomes an oval, longer one way and shorter the other.

### A wire that feels the stretch

A strain gauge turns this into a number. Its zigzag puts a long thin wire into a small spot, with nearly all of it lying one way. Glued to a surface, the wire is stretched when the surface is. It gets longer and thinner, so current finds it harder to get through: its *resistance* grows. The share by which it grows is about twice the strain, and an electric circuit can pick up a change of a few millionths.

Engineers glue such gauges to the girders of bridges and record how much each passing lorry stretches them. A girder that has grown weak stretches more under the same load. A bathroom scale can use them too: your weight bends small pieces of metal, and the gauges on them feel it.

### Two directions that only stretch

::::: two
::: fig
<div id="fig2"></div>

[A square with a grid and a circle, strained and turned as you choose, drawn 1000 times too large. The dashed lines are its first shape. The bars tell what happens to the small coloured square.]{.soft}
:::

::: txt
Here you can change the shape any way you like. *Stretch* it sideways or up. *Slide* it, which is also called *shear*: its square corners change, and it leans into a diamond. Or just turn it.

Whenever the shape changes, the circle becomes an oval, or a circle of another size. A turn alone changes nothing. An oval has a long and a short direction, at right angles. Along those two, nothing slides: there is only stretch or squeeze. They are the *main directions*.

**Guess first.** A square is only slid. You look at it along its diagonals. What do you see?

<details><summary>Check your guess</summary>

A stretch along one diagonal and a squeeze along the other, and no slide at all. A slide is a stretch and a squeeze seen at 45°.

</details>

Now find the angle at which the small square does not slide. Then move the block without changing its shape.
:::
:::::

So three numbers are enough for a flat sheet: two stretches and one slide. Turn your head and the three numbers change, by a fixed rule, but the oval stays the same. A set of numbers like this is called a *tensor*.

## The maths

::::: two
::: txt
### 1. Three numbers

Let the point at $(x,y)$ move by $u$ sideways and $v$ up. The two stretches and the slide are
$$e_{xx}=\frac{\partial u}{\partial x},\quad e_{yy}=\frac{\partial v}{\partial y},\quad e_{xy}=\frac12\left(\frac{\partial u}{\partial y}+\frac{\partial v}{\partial x}\right).$$
A right angle changes by $\gamma=2e_{xy}$. Note the half. The other mix, $\frac12(\partial v/\partial x-\partial u/\partial y)$, is the angle by which the bit turns, which is no strain. All this holds for small changes only.

### 2. Any direction

Along the angle $\theta$ the stretch is
$$e(\theta)=e_{xx}\cos^2\theta+e_{yy}\sin^2\theta+2e_{xy}\sin\theta\cos\theta.$$
The main directions are where $\tan2\theta=2e_{xy}/(e_{xx}-e_{yy})$. With $e_{xx}=300$, $e_{yy}=-100$ and $e_{xy}=150$ millionths, they are at 18.4° and 108.4°, with stretches of $+350$ and $-150$.
:::

::: txt
### 3. Area, space, sound

The area grows by the share $e_{xx}+e_{yy}$. In space there are three stretches and three slides: six numbers. In sound, the along wave is a stretch $e_{xx}=\partial u/\partial x$ that travels, and the across wave is a travelling slide $\gamma=\partial v/\partial x$.

### 4. The bar

Stretch is force on each square metre divided by the stiffness $E$: $e=\sigma/E$. Under the middle of a bar with built-in ends, $\sigma=M/Z$, with $M=PL/8$ and $Z=bh^2/6$. Here $L=1$ m, $b=10$ cm and $h=5$ cm. A weight of 200 N, about 20 kg, gives $\sigma=600$ kPa.

| bar | stiffness | stretch |
|:--|--:|--:|
| steel | 200 GPa | 3.0 millionths |
| aluminium | 68 GPa | 8.8 millionths |
| soft rubber | 0.01 GPa | 6 in 100 |

Across, each bar thins by a share of that stretch, called Poisson's ratio: 0.29, 0.32 and 0.50.
:::
:::::

### What this picture leaves out

Only small changes add up this simply. Close to the walls and under the weight, the real pattern of stretch is more tangled. The bar's own weight also bends it. A real gauge feels warmth as well as load, and engineers have to take that out. Rubbers differ a great deal: some are ten times stiffer than this one.

## Say it back

Why are three numbers enough for any small change of shape of a flat sheet?

<details><summary>One possible answer</summary>

A small circle becomes an oval, or a circle of another size. To draw the oval you need only the stretch along its long direction, the stretch along its short one, and which way it points.

</details>

::: card
Any small change of shape of a flat sheet is a stretch or squeeze along two directions at right angles. A solid block has three. Turning changes no shape.
:::

## Check yourself

::: quiz
A block turns by a small angle and keeps its shape. What is its strain?

- The angle it turned. -> Turning moves points, but no bit gets longer or changes its corners.
- None. => Every small circle on it is still a circle of the same size.
- A slide equal to the angle. -> In a slide the corners change. Here they stay square.
:::

::: quiz
A loaded bar has a gauge along it that reads zero. What can be true?

- Nothing is pushing on the bar. -> The bar is loaded. The reading says something about one spot only.
- At that spot the bar is neither stretched nor squeezed along the gauge. => A quarter of the way along this bar is such a spot.
- The bar has not moved at that spot. -> It can move down and turn there, and still not stretch.
:::

::: quiz
A sheet is only slid. Along its diagonals there is

- a slide of the same size. -> Turn your view by 45° and the slide is gone.
- a stretch along one and a squeeze along the other. => They are its main directions.
- the same stretch along both. -> Then a circle would stay a circle, only bigger.
:::

## Try it on paper

::::: two
::: txt
**1.** A block is slid by an angle of 0.002 rad. How much is it stretched and squeezed, and where?

<details><summary>Worked answer</summary>

$\gamma=0.002$, so $e_{xy}=0.001$. There is a stretch of 0.1% along one diagonal, at 45°, and a squeeze of 0.1% across it.

</details>
:::

::: txt
**2.** A sheet has $e_{xx}=500$, $e_{yy}=100$ and $e_{xy}=0$ millionths. What is the stretch at 30° to the $x$ axis?

<details><summary>Worked answer</summary>

$500\cos^2 30^\circ+100\sin^2 30^\circ=375+25=400$ millionths.

</details>
:::
:::::

## Sources

- Wikipedia, [Strain gauge](https://en.wikipedia.org/wiki/Strain_gauge). The zigzag, and how the resistance follows the strain.
- Wikipedia, [Infinitesimal strain theory](https://en.wikipedia.org/wiki/Infinitesimal_strain_theory). The strain numbers and the main directions.
- Wikipedia, [Young's modulus](https://en.wikipedia.org/wiki/Young%27s_modulus) and [Poisson's ratio](https://en.wikipedia.org/wiki/Poisson%27s_ratio). The three materials.
- Engineering ToolBox, [beams fixed at both ends](https://www.engineeringtoolbox.com/beams-fixed-both-ends-support-loads-deflection-d_809.html). The bending of the bar.
- Lin and others, [edge computing for girder bridges](https://pmc.ncbi.nlm.nih.gov/articles/PMC9698580/). Gauges on bridges, lorries and weakened girders.
- SparkFun, [Getting started with load cells](https://learn.sparkfun.com/tutorials/getting-started-with-load-cells/all). Gauges in weighing scales.

## Go further

- **Do:** draw a circle on a wide rubber band or a balloon. Pull it one way, then askew, and look for the two directions of the oval.
- **Read:** [Stress, strain and elastic modulus](https://openstax.org/books/university-physics-volume-1/pages/12-3-stress-strain-and-elastic-modulus), in the free OpenStax *University Physics*.
