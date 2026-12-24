---
title: Spin has only two answers
topic: electron spin and Stern-Gerlach
time: 25
needs: turned-or-pulled
goals:
- Say what is strange about two spots where a smear was expected.
- Work out the chance of each answer for any angle.
- Use three magnets to show that asking sideways wipes out the upright answer.
colour: P=red
---

::: lead
Ask a compass needle how far it leans to the north, and any answer is possible. Ask an electron, along any direction you like, and it says only "up" or "down". The head that reads a hard disk works by asking twice.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Atoms with one free electron spin leave a hot oven and pass between magnets that pull "up" spins one way and "down" spins the other. Each magnet is drawn as seen looking along the beam: one pole pointed, one hollow, so that the field is uneven, and only an uneven field pulls. The second magnet can be turned about the beam. A grey bar stops one of the two beams.]{.soft}
:::

::: txt
The first magnet stands upright. We keep only the atoms that said **up**. Then we ask again with a second magnet, turned by an angle.

**Guess first.** At 0° the second magnet asks the same question. What do the atoms say?

<details><summary>Check your guess</summary>

Always "up" again. The answer is real: ask twice and you get it twice.

</details>

Turn the second magnet to 90°. Now it is half and half, atom by atom, at random.

**One more guess.** Keep 90° and choose **three magnets**. The third stands upright like the first, and only "up" atoms went in. Will any say "down"?

<details><summary>Check your guess</summary>

Half of them. The sideways question wiped out the first answer. You cannot know up-down and left-right at the same time.

</details>

Whether the answers were there all along is a harder question, which takes pairs of spins to settle: see [Two spins, one answer](../two-spins-one-answer/index.html).
:::
:::::

## The physics

**It is not a spinning ball.** A little ball could lean by any amount, and the beam would smear into a line. In 1922 Otto Stern and Walther Gerlach sent silver atoms through such a magnet and found two spots.

**A direction is a mix of two answers.** A spin that points sideways is not "neither". It is an equal mix of up and down, and also a clean "right".

**In a hard disk.** The reading head has two very thin magnetic layers. The first passes mostly electrons of one spin, and the second asks them again. Layers magnetised the same way are your two magnets at 0°: much current. Opposite ways are 180°: little. Each bit on the disk is a tiny magnet that swings one layer, so the current reads the bit. Real layers sort only partly, so the current changes by a share, not from all to nothing. You cannot watch this happen at home.

### Where the ordinary arrow went

::::: two
::: fig
<div id="fig2"></div>
:::

::: txt
Each atom says only "up" or "down". But take the **average** over many atoms and it changes smoothly, just like the shadow of an ordinary arrow: 1 at 0°, zero at 90°, −1 at 180°.

So the arrow you know from compasses has not vanished. It is what is left when you average over very many yes-or-no answers.

:::
:::::

## The maths

::::: two
::: txt
### 1. Two numbers are enough

The sign $|\psi\rangle$, read *ket psi*, is only a name for a state ([how to read such signs](../a-name-for-a-state/index.html)), and $|{\uparrow}\rangle$ is the state that surely answers "up". Write the state with one amplitude for each answer:
$$|\psi\rangle=c_\uparrow|{\uparrow}\rangle+c_\downarrow|{\downarrow}\rangle,\qquad|c_\uparrow|^2+|c_\downarrow|^2=1 .$$

### 2. The three questions

In units of $\hbar/2$ the spin along $x$, $y$, $z$ is
$$\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad\sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\quad\sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.$$
Read $\sigma_z$ like this: it leaves "up" as it is and turns the sign of "down". Those are its two sure answers, $+1$ and $-1$. $\sigma_x$ swaps up and down, so its sure states are equal mixtures of both.

Along a direction tilted by $\theta$ from $z$ towards $x$,
$$\sigma_\theta=\sigma_z\cos\theta+\sigma_x\sin\theta=\begin{pmatrix}\cos\theta&\sin\theta\\\sin\theta&-\cos\theta\end{pmatrix}.$$
Its square is 1, so its only possible values are $+1$ and $-1$. Every direction has just two answers.

### 3. "Up" along a tilted direction

Solve $\sigma_\theta\chi=+\chi$. The top line says $c_\uparrow\cos\theta+c_\downarrow\sin\theta=c_\uparrow$, so
$$\frac{c_\downarrow}{c_\uparrow}=\frac{1-\cos\theta}{\sin\theta}=\tan\frac\theta2\quad\Rightarrow\quad\chi_\theta=\begin{pmatrix}\cos\frac\theta2\\\sin\frac\theta2\end{pmatrix}.$$
Notice the half angle.
:::

::: txt
### 4. The chance

An atom that came out "up" from the first magnet has $\psi=(1,0)$. The chance that it says "up" to the tilted one is
$$P=|\chi_\theta^\dagger\psi|^2=\cos^2\frac\theta2 .$$
At $0^\circ$ it is 1, at $90^\circ$ it is $\tfrac12$, at $180^\circ$ it is 0.

### 5. The arrow

The average answer is
$$P-(1-P)=2\cos^2\frac\theta2-1=\cos\theta .$$
That is exactly the shadow of an arrow tilted by $\theta$. One spin gives $\pm1$; the average follows the arrow.

### 6. Why the questions disturb each other

$$\sigma_z\sigma_x=\begin{pmatrix}0&1\\-1&0\end{pmatrix}=-\sigma_x\sigma_z .$$
The order matters, so no state has a definite answer to both.

### 7. How far apart the spots are

The pull on one spin is $F=\mu_B\,dB/dz$. With a field that changes by 1000 T per metre, $F=9.3\times10^{-21}$ N. A silver atom has mass $1.8\times10^{-25}$ kg. At 550 m/s it crosses a 3.5 cm magnet in 64 microseconds and moves
$$\tfrac12\frac Fm t^2\approx0.1\ \text{mm}$$
each way: tiny, but enough to see two spots.
:::
:::::

### What this picture leaves out

The figure keeps the beams apart as if each atom chose at the magnet. Strictly, the magnet only links "up" with one path and "down" with the other. If you brought the two beams back together without looking, the first answer would not have been lost.

## Say it back

An electron said "up". You ask it "left or right?", then again "up or down?". What do you get, and why?

<details><summary>One possible answer</summary>

Up or down, half and half. "Left" is itself an equal mix of up and down. After the sideways answer nothing is left of the earlier one.

</details>

::: card
Along any direction a spin gives one of two answers. The chance of "up" is cos²(θ/2).
:::

## Check yourself

::: quiz
Atoms that said "up" meet a magnet lying on its side, at 90°. What do they do?

- They go straight on, because a sideways field cannot act on an upright spin. -> Many students say this. "Up" and "sideways" are at right angles in the room, but the state "up" is an equal mix of the two sideways states.
- They split into two equal groups. => $\cos^2 45°=\tfrac12$. Each atom gives one of the two sideways answers.
- They all go the same way. -> That happens at 0°, when you ask the same question again.
:::

::: quiz
After that sideways magnet, the atoms meet an upright one again. Some now say "down". What does this tell us?

- They had been "down" all along, and the first magnet missed it. -> Put the upright magnet straight after the first one and not a single atom says "down".
- The sideways question wiped out the upright answer. => After the sideways answer, the upright one is no longer certain.
- The magnets are not very precise. -> Better magnets give the same result: half and half.
:::

::: quiz
What bends the path of a silver atom in the magnet?

- Its electric charge. -> A silver atom has no net charge. That is why atoms are used, and not bare electrons.
- The strength of the field. -> A strong even field would only turn the little magnet inside it.
- The unevenness of the field, pulling on a tiny magnet. => It is the pull from the lesson before, on a magnet the size of an electron's.
:::

## Try it on paper

::::: two
::: txt
**1.** "Up" atoms meet a magnet turned by 60°. Those that say "up" there meet an upright magnet. What share of the first group says "up" at both?

<details><summary>Worked answer</summary>

The first chance is $\cos^2 30°=0.75$. The second is the same angle back, 0.75 again. Together $0.75^2=0.56$.

</details>
:::

::: txt
**2.** 1000 "up" atoms meet a magnet at 120°. How many say "up"? What is the average, if "up" counts $+1$ and "down" $-1$?

<details><summary>Worked answer</summary>

$1000\cos^2 60°=250$ say "up" and 750 say "down". The average is $(250-750)/1000=-0.5$, which is $\cos120°$. One atom gives only $\pm1$, but the average behaves like an ordinary arrow.

</details>
:::
:::::

## Sources

- Wikipedia, [Stern–Gerlach experiment](https://en.wikipedia.org/wiki/Stern%E2%80%93Gerlach_experiment), and Nobel Prize, [Otto Stern, Physics 1943](https://www.nobelprize.org/prizes/physics/1943/stern/facts/).
- OpenStax, *University Physics*, volume 3, [section 8.3](https://openstax.org/books/university-physics-volume-3/pages/8-3-electron-spin).
- *The Feynman Lectures on Physics*, volume III, [chapter 6](https://www.feynmanlectures.caltech.edu/III_06.html). Turning a spin one-half.
- Wikipedia, [Spin valve](https://en.wikipedia.org/wiki/Spin_valve), [Tunnel magnetoresistance](https://en.wikipedia.org/wiki/Tunnel_magnetoresistance) and [Disk read-and-write head](https://en.wikipedia.org/wiki/Disk_read-and-write_head). The two layers that read a disk.
- @BOOK Spin (from p. 66).

## Go further

- **Play:** [Stern–Gerlach experiment](https://phet.colorado.edu/en/simulations/stern-gerlach), by PhET.
- **Play:** [QuVis](https://www.st-andrews.ac.uk/physics/quvis/), University of St Andrews. Many short quantum simulations, several on spin.
- **Watch:** [Quantum Physics II](https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/), by Barton Zwiebach, MIT.
