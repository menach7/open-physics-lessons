---
title: What waves in sound?
topic: sound in solids and air
time: 25
needs:
goals:
- Say what travels in a sound wave and what does not.
- Say why a solid carries two kinds of sound and air only one.
- Work out how far away a quake is from the wait between its two waves.
---

::: lead
Slam a door, and a window across the room rattles: the air carried a push. Shake the ground sideways and that shake travels too. Shake air sideways and it does not. Why?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Left: not to scale. Right: a model of a small piece. The dots are not atoms. The red dot is one of them, and the ring marks where it started. The pictures' speeds are slowed a great deal; only their order is right.]{.soft}
:::

::: txt
A quake deep down shakes the rock. The shake travels to a house, where a recorder draws it. At the right, a small piece of the rock is shaken on one side.

**Guess first.** The shake crosses the whole piece. Where does the red dot end up?

<details><summary>Check your guess</summary>

Where it started. It only swings to and fro about its place. The shake travels. The rock does not.

</details>

Now change the shake to **across**. Then change the rock to water or air.

**One more guess.** Water, shaken sideways. What arrives at the far side?

<details><summary>Check your guess</summary>

Nothing. Only the water beside the shaker moves. The next layer slides past it and is hardly pushed.

</details>
:::
:::::

## The physics

**A push passed along.** Sound is a push handed from neighbour to neighbour. One bit of stuff moves a little, pushes the next, and is pushed back. Each bit stays about where it was.

**Along.** Shake a bit to and fro along the way the wave goes. It squeezes its neighbour and then pulls away from it. Rock, water and air all push back when squeezed. So all three carry this *along wave*, also called a longitudinal wave.

**Across.** Now shake it sideways. One layer has to slide past the next. A solid keeps its shape, so it pushes back, and the shake is passed on. Water and air keep no shape. They flow, and the shake dies at once. Only a solid carries an *across wave*, or transverse wave.

So sound in solids and air is not the same. A solid has two sounds. Air and water have one.

**Two speeds.** A stuff that pushes back harder carries a wave faster. A heavier stuff carries it slower. In a solid the along wave is always the faster one: about 6 km/s against 3.5 in the rock near the surface. In water sound goes 1.5 km/s, and in air 343 m/s.

### Seconds of warning

::::: two
::: fig
<div id="fig2"></div>

[A recorder's line: flat, then the small along wave, then the large across wave. The speeds are taken as steady, 6 and 3.5 km/s. The sizes of the wiggles are a sketch.]{.soft}
:::

::: txt
When a crack in the ground suddenly slips, both waves start at once. The along wave arrives first, and it usually does little harm. The across wave is slower and shakes much harder.

That gap is used. A machine that feels the first wave can slow trains, shut valves and sound an alarm before the hard shaking. Warning systems also put many sensors near the cracks and send the message by radio or cable, far faster than either wave.

**Guess first.** The quake is twice as far away. What happens to the wait between the two waves?

<details><summary>Check your guess</summary>

It doubles. Each wave takes twice as long, so the gap between them does too. That is why one recorder can tell how far away a quake was.

</details>

Now find where the wait is 25 seconds.
:::
:::::

## The maths

::::: two
::: txt
### 1. One thin slice

Call $u$ how far the slice at place $x$ has moved. Neighbouring slices that have moved by different amounts push on it, with a stiffness $M$. Its mass times its acceleration is the difference between the pushes on its two sides:
$$\rho\frac{\partial^2u}{\partial t^2}=M\frac{\partial^2u}{\partial x^2}.$$
A shape $u=f(x-vt)$, moving along unchanged, solves this when $v=\sqrt{M/\rho}$.

### 2. Two stiffnesses

The *bulk modulus* $K$ says how hard a stuff resists a change of size. The *shear modulus* $\mu$ says how hard it resists a change of shape.
$$v_L=\sqrt{\frac{K+\frac43\mu}{\rho}},\qquad v_T=\sqrt{\frac{\mu}{\rho}}.$$
So $v_T$ is always the smaller. With $\mu=0$ there is no across wave at all.
:::

::: txt
### 3. Silica glass

$K=36.7$ GPa, $\mu=31.3$ GPa and $\rho=2203$ kg/m³ give $v_L=5.97$ km/s and $v_T=3.77$ km/s. The ratio can also be written with Poisson's ratio $\nu$, which says how much a rod thins when it is stretched:
$$\frac{v_L}{v_T}=\sqrt{\frac{2(1-\nu)}{1-2\nu}}.$$

### 4. Air and water

Air has $\mu=0$. Squeezed quickly, it warms, and $K=\gamma P$ with $\gamma=1.4$. At 101 kPa and 1.204 kg/m³, $v=\sqrt{\gamma P/\rho}=343$ m/s. Water has $K=2.19$ GPa and $\rho=998$ kg/m³, so $v=1.48$ km/s.

### 5. How far was it?

The wait is $\Delta t=d/v_T-d/v_L$. With 6.0 and 3.5 km/s this gives
$$d=8.4\ \text{km/s}\times\Delta t.$$
:::
:::::

### What this picture leaves out

The dots are not atoms, and the pictures are slowed. Real rock comes in layers, and its waves speed up and bend as they go deeper. A third kind of wave runs along the surface and often does the most damage far away. A thin rod or plate, with free sides, has other speeds again.

## Say it back

Why does air carry only one kind of sound?

<details><summary>One possible answer</summary>

Air pushes back when it is squeezed, so a push along the way is passed on. It keeps no shape, so when one layer slides sideways it hardly pushes the next.

</details>

::: card
Solids push back both along and across, so they carry two sounds. Water and air push back only along.
:::

## Check yourself

::: quiz
Someone shouts across a field. What reaches you?

- Air from their mouth. -> You would feel a wind. Each bit of air only swings about its place.
- A push, passed from one bit of air to the next. => The shake travels, not the stuff.
- A special stuff called sound. -> There is none. Sound is the motion of the air itself.
:::

::: quiz
Why does water carry no across wave through its inside?

- It is too soft to carry any wave. -> It carries the along wave at 1.5 km/s.
- Its layers slide past each other without pushing back. => Water keeps no shape, so nothing passes the sideways shake on.
- It is too heavy. -> A heavy stuff carries a wave slower. It does not stop it.
:::

::: quiz
The wait between the two waves is 40 s for one quake and 20 s for a second. What do you learn about the second?

- It was weaker. -> Strength changes how big the wiggles are, not when they arrive.
- It was half as far away. => The wait grows in step with the distance.
- Its waves travelled faster. -> In the same ground the speeds stay the same.
:::

## Try it on paper

::::: two
::: txt
**1.** The across wave arrives 10 s after the along wave. How far away was the quake?

<details><summary>Worked answer</summary>

$10\times8.4=84$ km.

</details>
:::

::: txt
**2.** A rock has Poisson's ratio 0.25. How many times faster is its along wave than its across wave?

<details><summary>Worked answer</summary>

$v_L/v_T=\sqrt{2\times0.75/0.5}=\sqrt3=1.73$.

</details>
:::
:::::

## Sources

- U.S. Geological Survey, [Earthquake early warning](https://www.usgs.gov/programs/earthquake-hazards/science/earthquake-early-warning-overview). Which wave comes first and does less harm, and what a warning can set off.
- Steven Earle, *Physical Geology*, [section 9.1](https://opentextbc.ca/geology/chapter/9-1-understanding-earth-through-seismology/). Speeds in rocks, and no across waves in liquids.
- Wikipedia, [Fused quartz](https://en.wikipedia.org/wiki/Fused_quartz). The stiffness and density of silica glass.
- Wikipedia, [Speed of sound](https://en.wikipedia.org/wiki/Speed_of_sound). The speeds in air and water, and the formulas.

## Go further

- **Do:** stretch a long loose spring along the floor. Give one end a quick push along it, then a quick flick sideways. Watch both travel, while each coil stays about where it was.
- **Play:** [Waves intro](https://phet.colorado.edu/en/simulations/waves-intro), by PhET. Choose Sound and watch a speaker push the air.
