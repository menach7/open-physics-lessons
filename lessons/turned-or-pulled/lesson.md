---
title: Turned or pulled
topic: torque and force on a magnet
time: 25
needs: a-current-is-a-magnet
colour: τ=violet F=red
goals:
- Say what an even field does to a magnet, and what an uneven one adds.
- Predict which way a magnet goes in an uneven field.
- Work out how fast the turn and the pull fade with distance.
---

::: lead
The Earth turns a compass needle to the north. But the needle never flies north. Why does a field sometimes only turn a magnet, and sometimes drag it across the table?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[A small magnet with a north (red) and a south (blue) end, let go in a field that points right. The arrows on it are the forces on its two ends. Grey arrows are the field.]{.soft}
:::

::: txt
In an **even** field the two ends feel equal and opposite pushes. The magnet turns until it lines up, and then stays where it is.

**Guess first.** Switch to an **uneven** field, stronger on the right. What changes?

<details><summary>Check your guess</summary>

It turns, and then it moves. Once it is lined up, its north end sits in slightly stronger field than its south end. The two pushes no longer cancel, and it is pulled to where the field is stronger.

</details>

**One more guess.** Start it at 180°, pointing the wrong way, in the uneven field.

<details><summary>Check your guess</summary>

Exactly at 180° nothing turns it, and it is pushed *away*, to the weaker side. The smallest tilt makes it swing round, and then it is pulled in. This is why two magnets that push apart in your fingers twist and snap together. Atoms in a beam do not swing round like this. In [Spin has only two answers](../spin-has-two-answers/index.html), half of them stay the wrong way round and are pushed out.

</details>
:::
:::::

## The physics

**Turning needs a field. Pulling needs a change in the field.** The Earth's field is almost the same at both ends of a needle, so it only turns it.

**Everything goes downhill in energy.** A magnet has the least energy when it lines up with the field, and even less where the field is strong. Turning and pulling are both ways to go down.

**A paper clip is not a magnet, yet it sticks.** The field first lines up small magnetic regions inside the steel. The clip becomes a magnet, already pointing the right way, and is pulled in.

### Which one wins

::::: two
::: fig
<div id="fig2"></div>
:::

::: txt
Move a small magnet away from a larger one. Both effects fade, but not alike.

**Guess before you slide.** Double the distance. How much weaker is the turning, and how much weaker the pull?

<details><summary>Check your guess</summary>

The turning is 8 times weaker, the pull 16 times weaker. Far away a magnet can still turn another long after it has stopped being able to move it.

</details>
:::
:::::

## The maths

::::: two
::: txt
### 1. Torque on a loop

Take a rectangular loop with sides $a$ and $b$, current $I$, and its axis at an angle $\theta$ to an even field $B$. The two sides of length $a$ feel forces $IaB$, equal and opposite. Their lines of action are $b\sin\theta$ apart, so
$$\tau=IaB\cdot b\sin\theta=mB\sin\theta,\qquad m=Iab .$$
With directions: $\boldsymbol\tau=\mathbf m\times\mathbf B$. Any flat loop can be built from small rectangles, so this holds for every shape.

### 2. Energy

Turning the magnet from $90^\circ$ to $\theta$ against this torque takes work
$$U=\int_{90^\circ}^\theta mB\sin\theta'\,d\theta'=-mB\cos\theta=-\mathbf m\cdot\mathbf B .$$

### 3. Pull

A force is how fast energy falls with position. For a magnet of fixed strength,
$$\mathbf F=-\nabla U=\nabla(\mathbf m\cdot\mathbf B).$$
In an even field nothing changes with position, so $F=0$. Lined up with a field along $x$, $F=m\,dB/dx$.

### 4. Two poles give the same answer

Put pushes $\pm q$ at the two ends, a distance $s$ apart, with $m=qs$. Lined up,
$$F=qB(x+\tfrac s2)-qB(x-\tfrac s2)\approx qs\frac{dB}{dx}=m\frac{dB}{dx}.$$
:::

::: txt
### 5. The Earth and a small magnet

Take the disc from [the last lesson](../a-current-is-a-magnet/index.html): radius and thickness 5 mm, volume $3.9\times10^{-7}$ m³. Its moment is
$$m=MV=\frac{1.3\ \text T}{\mu_0}V=0.41\ \text{A m}^2 .$$
The Earth's field is about 50 microtesla, so the largest torque is
$$\tau=mB=2\times10^{-5}\ \text{N m},$$
enough to swing it on a thread. The field changes over a distance like the Earth's radius, $dB/dr\approx3B/R_E=2.4\times10^{-11}$ T/m, so the pull is
$$F\approx10^{-11}\ \text N .$$
The magnet weighs 0.03 N, three billion times more. The Earth turns it and does not pull it.

### 6. Swinging needle

Near the field direction $\tau\approx-mB\theta$. With moment of inertia $J$,
$$J\ddot\theta=-mB\theta\quad\Rightarrow\quad T=2\pi\sqrt{\frac{J}{mB}} .$$
Timing a swinging magnet measures the field. Gauss used such swings to measure the Earth's field in 1832.

### 7. Eight and sixteen

Far from the large magnet $B\propto1/z^3$. The torque goes as $B$, the pull as $dB/dz$:
$$\tau\propto\frac1{z^3},\qquad F\propto\frac1{z^4}.$$
Doubling $z$ divides them by $2^3=8$ and $2^4=16$.
:::
:::::

### What this picture leaves out

A magnetised body also has some turning inside it, because its electrons spin. Then a torque does not only swing it. It can also make it go round sideways, like a tilted top. For a compass needle the effect is far too small to see. For a single spin it is everything: see [Why a spin goes round](../why-a-spin-goes-round/index.html).

## Say it back

Why does a compass needle turn north but not move north?

<details><summary>One possible answer</summary>

The Earth's field is nearly the same at both ends of the needle. The two pushes are equal and opposite, so they turn it but cancel as a pull. A pull needs a field that changes over the length of the magnet.

</details>

::: card
Field turns. Change of field pulls.
:::

## Check yourself

::: quiz
A compass needle floats on a cork in a bowl of water. What does the field of the Earth do to it?

- It pulls the cork to the north side of the bowl. -> The field is even over the bowl, so the pulls on the two ends cancel.
- It turns the needle to point north, and no more. => An even field twists without pulling.
- Nothing, because water blocks it. -> Water hardly changes a magnetic field.
:::

::: quiz
At one spot a large magnet and a small one make equally strong fields. Which of them pulls a tiny magnet harder there?

- The large one. -> Its field changes slowly from place to place, so the two ends feel almost the same.
- The small one. => You are close to it, and its field falls off quickly from one end of the tiny magnet to the other.
- Both the same. -> That is true for the twist. The pull needs a change in the field.
:::

::: quiz
Two small magnets face each other. You double the distance between them. How strong is the pull now?

- A quarter. -> That is the rule for two charges, or two planets.
- An eighth. -> That is how the *turning* falls.
- A sixteenth. => The field falls as the cube. Its change from place to place falls as the fourth power.
:::

## Try it on paper

::::: two
::: txt
**1.** A compass needle has a moment of 0.010 A m². It points 30° away from north in a field of 30 µT. How strong is the twist? How much energy would it take to turn it from north to south?

<details><summary>Worked answer</summary>

$\tau=mB\sin\theta=0.010\times3.0\times10^{-5}\times0.5=1.5\times10^{-7}$ N m.

The energy is $-mB\cos\theta$. It goes from $-mB$ to $+mB$, so the cost is $2mB=6.0\times10^{-7}$ J.

</details>
:::

::: txt
**2.** The small disc magnet of the lesson ($m=0.41$ A m², 5 mm radius, 5 mm thick, 7500 kg/m³) sits where the field grows by 1 T in each metre. Compare the pull with its weight.

<details><summary>Worked answer</summary>

The pull is $m\,dB/dz=0.41$ N. The weight is $\pi\times0.005^2\times0.005\times7500\times9.81=0.029$ N. The pull is 14 times larger, so the magnet jumps.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 2, [section 11.5](https://openstax.org/books/university-physics-volume-2/pages/11-5-force-and-torque-on-a-current-loop).
- HyperPhysics, [Magnetic moment](http://hyperphysics.phy-astr.gsu.edu/hbase/magnetic/magmom.html).
- *The Feynman Lectures on Physics*, volume II, [chapter 34](https://www.feynmanlectures.caltech.edu/II_34.html).

## Go further

- **Play:** [Magnet and compass](https://phet.colorado.edu/en/simulations/magnet-and-compass), by PhET.
- **Do:** hang a small magnet on a thread and time its swings. Bring another magnet slowly closer. From what distance does it turn, and from what distance does it move?
