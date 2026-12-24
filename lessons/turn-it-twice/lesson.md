---
title: Turn it twice
topic: why the order of rotations matters
time: 25
needs: spin-has-two-answers
goals:
- Show with a box or a book that the order of two turns matters.
- Say how the mismatch shrinks for small turns.
- Link this to the two spin questions that have no joint answer.
---

::: lead
Three plus five is five plus three. Turns are not like that. Turn a box forward and then sideways, or sideways and then forward, and it ends up in two different positions. All the rules of angular momentum come from this.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[The same box, the same two turns, in opposite order. The axes stay fixed in the room: one points up, the other points to the right.]{.soft}
:::

::: txt
Take a book and do it with your hands too.

**Guess first.** Both boxes make the same two turns of 90°. How far apart do they end up?

<details><summary>Check your guess</summary>

One single turn of 120° takes one to the other. That is more than either of the turns you made.

</details>

**One more guess.** Now make the turns small, 10° each. Does the order still matter?

<details><summary>Check your guess</summary>

Hardly. The mismatch is only 1.7°. Small turns nearly forget their order, but not quite. What is left over is the interesting part.

</details>
:::
:::::

## The physics

**Shifts add. Turns do not.** Step right then forward, or forward then right: same place. For turns the second one acts on a thing the first one has already moved.

**The mismatch is itself a turn.** Compare the two results of small turns about the $x$ and $y$ axes. They differ by a tiny turn about $z$, the third axis.

### Act it out

Hold your flat hand like an aeroplane, the fingers as its nose, pointing away from you. Make two turns of 90° about lines fixed in the room. **Swing** about an upright line, nose to the right. **Tip** about a line running left to right, so that a nose pointing away rises. Swing, then tip: the tip only rolls your hand, and the nose ends pointing right. Tip, then swing: it ends pointing at the ceiling. Now picture a robot wrist with a paint nozzle for a nose, told to spray the wall on its right. Swing, then tip, and the paint hits that wall. Tip, then swing, and the same two turns paint the ceiling.

### From the box to spin

The step to an electron rests on a rule of quantum physics, stated here and not proved. A spin has a sure answer about an axis only if turning it about that axis, by any angle, leaves it the same. Only its *phase* may change, the clock hand of its wave, and no measurement of the spin shows that. "Up" stays "up" when turned about the upright axis. Turned about a sideways axis, it becomes something else.

For an electron's spin no state stays the same under both, so none has a sure answer to both. You can know the spin along one direction, never along two.

### The leftover shrinks as the square

::::: two
::: fig
<div id="fig2"></div>
:::

::: txt
Halve both turns and the mismatch becomes four times smaller. It follows angle × angle (in radians), until the turns get large.

### Turn twice to get home

Turn an electron by a full 360° and its wave comes back with a **minus sign**. Only after 720° is it the same again. One electron alone does not show this. But split a beam, turn the spin in one half only, and bring the halves together: stripes become gaps. In 1975 this was seen with neutrons.
:::
:::::

## The maths

::::: two
::: txt
### 1. Small turns as matrices

A turn by a small angle $\varepsilon$ about $x$, and $\eta$ about $y$, to second order:
$$R_x=1+\varepsilon L_x+\tfrac12\varepsilon^2L_x^2,\qquad R_y=1+\eta L_y+\tfrac12\eta^2L_y^2,$$
$$L_x=\begin{pmatrix}0&0&0\\0&0&-1\\0&1&0\end{pmatrix},\quad L_y=\begin{pmatrix}0&0&1\\0&0&0\\-1&0&0\end{pmatrix}.$$

### 2. Swap the order

In $R_xR_y-R_yR_x$ everything cancels up to second order except one term:
$$R_xR_y-R_yR_x=\varepsilon\eta\,(L_xL_y-L_yL_x).$$
Multiply the matrices:
$$L_xL_y-L_yL_x=\begin{pmatrix}0&-1&0\\1&0&0\\0&0&0\end{pmatrix}=L_z .$$
The mismatch is a turn about $z$ by the angle $\varepsilon\eta$. For $10^\circ$ each, $\varepsilon\eta=(0.1745)^2=0.0305$ rad, which is $1.7^\circ$.
:::

::: txt
### 3. From turns to angular momentum

In quantum mechanics a turn of a state by $\varepsilon$ about $x$ is $1-i\varepsilon J_x/\hbar$. So $L_x$ is played by $-iJ_x/\hbar$, and the last result becomes
$$[J_x,J_y]=i\hbar J_z .$$
This one line, with its two partners, fixes everything about angular momentum: the sizes $\sqrt{j(j+1)}\,\hbar$, the steps of $\hbar$, and the fact that $j$ may be a whole or a half number.

### 4. What you cannot know together

For any two quantities, $\Delta A\,\Delta B\ge\tfrac12|\langle[A,B]\rangle|$, where $\langle\ \rangle$ means the average over many tries, and $[A,B]=AB-BA$ is called the *commutator*. Here
$$\Delta J_x\,\Delta J_y\ge\tfrac\hbar2|\langle J_z\rangle| .$$
A spin that surely says "up" along $z$ must be unsure along $x$ and $y$.

### 5. The minus sign

For spin one-half $J_z=\frac\hbar2\sigma_z$. A turn by $\varphi$ about $z$ is
$$e^{-i\varphi\sigma_z/2}=\begin{pmatrix}e^{-i\varphi/2}&0\\0&e^{+i\varphi/2}\end{pmatrix}.$$
At $\varphi=2\pi$ both entries are $-1$. At $4\pi$ both are $+1$. The half comes from the half angle met in [Spin has only two answers](../spin-has-two-answers/index.html).
:::
:::::

### What this picture leaves out

Mathematicians say that turns form a *group*, and that step 2 is its *algebra*. The same algebra has other solutions, for particles with spin 1, 3/2 and more, which behave differently in detail.

## Say it back

How can a book on your desk tell you that an electron's spin cannot be known along two directions?

<details><summary>One possible answer</summary>

The book shows that turns about different axes depend on their order. In quantum mechanics angular momentum *is* what makes things turn. So measuring along two axes also depends on the order, and no state gives a sure answer to both.

</details>

::: card
Swap two small turns and what is left is a tiny turn about the third axis.
:::

## Check yourself

::: quiz
You make two turns about the *same* axis. Does the order matter?

- Yes, it always matters for turns. -> Try it with this page flat on a table: 30° then 60°, or 60° then 30°.
- No. => The angles just add. The order matters only when the axes differ.
- Only for large turns. -> For the same axis it never matters, at any size.
:::

::: quiz
Both turns are 1°. About how large is the mismatch?

- About 1°. -> Much smaller. The mismatch goes as one angle *times* the other.
- About a sixtieth of a degree. => In radians it is $0.0175\times0.0175$, which is 0.017°.
- Exactly zero. -> Small, but never zero. That leftover is what makes spin work the way it does.
:::

::: quiz
Why can a spin not have a definite "upright" and a definite "sideways" answer at once?

- Our magnets disturb it too roughly. -> Better magnets do not help. The limit is in the state, not in the tool.
- The two questions belong to turns about different axes, and those do not swap. => A state that stays the same under one kind of turn is changed by the other.
- It turns too fast to measure both. -> It is not a matter of speed. Even a spin in no field at all has the same limit.
:::

## Try it on paper

::::: two
::: txt
**1.** Both turns are 20°. Estimate the mismatch from "angle times angle".

<details><summary>Worked answer</summary>

$20°=0.349$ rad, so the mismatch is about $0.349^2=0.122$ rad, or 7.0°. The exact value is 6.9°.

</details>
:::

::: txt
**2.** For a spin of one half, the three questions are the matrices
$$\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad\sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\quad\sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.$$
Work out $\sigma_x\sigma_y-\sigma_y\sigma_x$.

<details><summary>Worked answer</summary>

$$\sigma_x\sigma_y=\begin{pmatrix}i&0\\0&-i\end{pmatrix},\qquad\sigma_y\sigma_x=\begin{pmatrix}-i&0\\0&i\end{pmatrix}.$$
The difference is $2i\sigma_z$. Swap the order of the first two and what is left over is the third, just as with the box.

</details>
:::
:::::

## Sources

- *The Feynman Lectures on Physics*, volume III, [chapter 6](https://www.feynmanlectures.caltech.edu/III_06.html) (turning spin one-half) and [chapter 18](https://www.feynmanlectures.caltech.edu/III_18.html) (angular momentum).
- R. P. Feynman, *The Theory of Fundamental Processes* (1961), the part on rotations and angular momentum.
- Wikipedia, [Rotation matrix](https://en.wikipedia.org/wiki/Rotation_matrix) and [Spinor](https://en.wikipedia.org/wiki/Spinor).
- Wikipedia, [3D rotation group](https://en.wikipedia.org/wiki/3D_rotation_group), [Euler angles](https://en.wikipedia.org/wiki/Euler_angles) and [Rotation operator](https://en.wikipedia.org/wiki/Rotation_operator_(quantum_mechanics)). The order of turns, in machines and in quantum physics.
- Wikipedia, [Commutator](https://en.wikipedia.org/wiki/Commutator). The name and the rule.
- @BOOK Angular momentum (from p. 53).

## Go further

- **Do:** hold a full cup on your flat hand and turn it by 360° without spilling. Your arm is twisted. Turn it another 360° the same way, passing the cup over your elbow, and your arm is straight again.
- **Watch:** [Quantum Physics II](https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/), by Barton Zwiebach, MIT. The algebra of angular momentum.
