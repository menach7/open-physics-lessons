---
title: The quantum bit
topic: qubits and the Bloch sphere
time: 30
needs: spin-has-two-answers turn-it-twice
goals:
- Show a quantum bit as an arrow and say what each gate does to it.
- Explain why you can never read more than one bit from it.
- Say how a quantum computer can still win.
---

::: lead
An ordinary bit is 0 or 1. A quantum bit, or qubit, can lean anywhere in between, yet reading it still gives only 0 or 1. So how can it ever do better than an ordinary bit?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Up means "surely 0", down means "surely 1". The height of the tip gives the chances. The blue line is the path the tip took in the last turn. Drag to look from another side. Left, not to scale: a real quantum bit, the spin of one electron on a phosphorus atom in silicon, at about 1 tesla and 0.3 kelvin (University of New South Wales, 2012). The field points down, so up is the electron's resting direction. Its steady turning about the field is left out.]{.soft}
:::

::: txt
Each button is a *gate*. **Flip** turns the arrow half way round a level axis. **Z** turns it half way round the upright axis. **H** turns it half way round the slanted axis between the two.

**Guess first.** Start at 0. Press **H** once: the chances are half and half. What do you get if you press **H** again?

<details><summary>Check your guess</summary>

0 again, for sure. So after the first H the bit was not "0 or 1, we don't know which". A random bit could not find its way back.

</details>

**One more guess.** Press **H**, then **Read**, then **H**. Is it surely 0 now?

<details><summary>Check your guess</summary>

No. Reading left the arrow up or down. The second H then makes it half and half again.

</details>
:::
:::::

## The physics

**Anything with two states will do.** A spin that is up or down. A photon on [one of two roads](../one-photon-two-roads/index.html). A tiny superconducting circuit. The picture with the arrow is the same for all. The ball the arrow is drawn on is called the *Bloch sphere*.

**One read, one bit.** The arrow has endless directions, but you cannot see it. Reading asks a single question with [two possible answers](../spin-has-two-answers/index.html), and the arrow jumps to the answer. The rest is lost. You cannot copy the bit first, either (step 4 below).

**Phase matters.** Two arrows on the equator give the same chances, half and half. But **H** sends one to 0 and the opposite one to 1. The direction round the equator is the *phase*.

**Many bits.** Three quantum bits have eight numbers behind them, one for each of 000 to 111. For 300 bits there are more numbers than atoms in the part of the universe we can see. But again: reading gives 300 plain bits, not more.

**So where is the gain?** A quantum computer does *not* try all answers and pick the right one. It lets the waves of wrong answers cancel and those of right answers add. We know how to do this only for some problems.

**What is it wanted for?** Breaking some of today's codes is one such problem, which is why new codes are being brought in. Another use is to imitate molecules and work out how they behave. Neither works usefully yet: real machines have handled only small molecules, and cannot break any code in use.

### Making the right answer grow

::::: two
::: fig
<div id="fig2"></div>

[One of the boxes holds a prize. The bars show the wave at each box, the gold one at the prize. Its square is the chance to read that box. The line is the mean.]{.soft}
:::

::: txt
Every box starts with the same small wave. Each step does two things: it turns the wave of the prize upside down, then mirrors all bars at their mean.

**Guess first.** With 8 boxes, two steps give 95%. Will a third step be even better?

<details><summary>Check your guess</summary>

No, it falls to 33%. The wave swings past the goal. You must know when to stop.

</details>

**Count the steps.** Opening boxes one by one takes about half as many tries as there are boxes. Here it takes about the *square root*. For a million boxes that is 800 steps.
:::
:::::

## The maths

::::: two
::: txt
### 1. The arrow and the numbers

A quantum bit is $a|0\rangle+b|1\rangle$ with $|a|^2+|b|^2=1$, where $|0\rangle$, read *ket zero*, is only a name for a state ([how to read such signs](../a-name-for-a-state/index.html)). The common phase cannot be seen, so two angles are enough:
$$a=\cos\frac\theta2,\qquad b=e^{i\varphi}\sin\frac\theta2.$$
They are the angles of an arrow on a ball. The chance of 0 is $\cos^2(\theta/2)=\tfrac12(1+z)$, where $z$ is the height of its tip.

### 2. The gates

$$X=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad Z=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\quad H=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}.$$
Each is a half turn of the ball. Since $H=(X+Z)/\sqrt2$, its axis lies half way between those of $X$ and $Z$. Each one twice gives back the start, for example
$$H^2=\frac12\begin{pmatrix}2&0\\0&2\end{pmatrix}=1.$$

### 3. H, Z, H is a flip

$$ZH=\frac1{\sqrt2}\begin{pmatrix}1&1\\-1&1\end{pmatrix},\qquad HZH=\frac12\begin{pmatrix}0&2\\2&0\end{pmatrix}=X.$$
A change of phase, between two H, becomes a change of the answer. The device with [two roads](../one-photon-two-roads/index.html) does just this.
:::

::: txt
### 4. No copies

Suppose a machine could copy any state: $|a\rangle|0\rangle\to|a\rangle|a\rangle$ and $|b\rangle|0\rangle\to|b\rangle|b\rangle$. Quantum steps never change the overlap of two states. Before, it is $\langle a|b\rangle$. After, it is $\langle a|b\rangle^2$. The two agree only for 0 or 1: opposite states or equal ones. Anything in between cannot be copied.

### 5. Finding the prize

Start with all $N$ boxes alike. The prize has the amplitude $1/\sqrt N=\sin\beta$. Everything stays in a plane with two directions: "prize" and "all the others together".

Turning the prize upside down mirrors the arrow at the "others" direction. Mirroring at the mean is a mirror at the starting arrow. Two mirrors at an angle $\beta$ make a turn by $2\beta$. After $k$ steps
$$P=\sin^2\big((2k+1)\beta\big).$$
It is nearly 1 when $(2k+1)\beta\approx\pi/2$. For large $N$, $\beta\approx1/\sqrt N$, so
$$k\approx\frac\pi4\sqrt N.$$
For $N=4$, $\beta=30°$, and a single step gives $\sin^2 90°=1$.
:::
:::::

### What this picture leaves out

Real quantum bits touch the world around them. The arrow then shrinks towards the middle of the ball, and the phase is lost, often within a fraction of a millisecond. Protecting it takes many real bits for one good one. And each step of the search needs a circuit that can recognise the prize. It does not need to know where the prize is.

## Say it back

A friend says: "A quantum computer tries all answers at the same time." What would you tell them?

<details><summary>One possible answer</summary>

There is a wave for every answer at the same time, but you read only one. If you read at once, you get a random answer. The computer must first make the waves of the wrong answers cancel. That is the hard part, and it works only for some problems.

</details>

::: card
A quantum bit is an arrow that you can turn but not see. Reading gives one plain bit. The gain comes from waves that cancel before you read.
:::

## Check yourself

::: quiz
How many plain bits can you read from 10 quantum bits?

- 10. => There are 1024 numbers behind them, but a reading gives one of 1024 results. That is 10 bits.
- 1024. -> That is how many numbers *describe* the state. This mix-up is very common.
- As many as you like, if you read slowly. -> The first reading fixes the answer.
:::

::: quiz
A bit was treated with H. How does it differ from a coin under a cup?

- Not at all. Both are half and half. -> The first reading is alike. But a second H shows the difference.
- The coin already lies one way. The quantum bit has a definite arrow, but no answer yet. => A second H brings it back to 0 for sure. No treatment of an unknown coin can do that.
- The quantum bit is half a 0 and half a 1, like a torn coin. -> You never read half an answer.
:::

::: quiz
In the search, why is one step too many a bad thing?

- The boxes get mixed up. -> The prize stays in its box.
- The computer gets tired and makes errors. -> Real ones do make errors, but this happens even in a perfect one.
- The wave turns past the prize. => It is a rotation, and it does not stop by itself.
:::

## Try it on paper

::::: two
::: txt
**1.** The arrow points 60° away from straight up. What is the chance to read 0? You prepare the same bit 1000 times and read each. What will you find, roughly?

<details><summary>Worked answer</summary>

$\cos^2 30°=0.75$. About 750 zeros, give or take $\sqrt{1000\times0.75\times0.25}\approx14$. The chance belongs to the state. The count is what you happen to get.

</details>
:::

::: txt
**2.** A list has 1024 entries, one of them right. How many steps does the search need, and how sure is the answer? How many bits do you read?

<details><summary>Worked answer</summary>

$k\approx\tfrac\pi4\times32=25$. $\beta=\arcsin(1/32)=1.79°$, and $\sin^2(51\times1.79°)=0.999$. You read 10 bits: the number of the entry. Looking one by one would take 512 tries on average.

</details>
:::
:::::

## Sources

- P. Hu, Y. Li and C. Singh, [Investigating and improving student understanding of the basics of quantum computing](https://doi.org/10.1103/PhysRevPhysEducRes.20.020108) (2024). It shaped the first question.
- Wikipedia, [Bloch sphere](https://en.wikipedia.org/wiki/Bloch_sphere), [Grover's algorithm](https://en.wikipedia.org/wiki/Grover%27s_algorithm) and [No-cloning theorem](https://en.wikipedia.org/wiki/No-cloning_theorem).
- NIST, [the first post-quantum encryption standards](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards), 2024. The new codes.
- Wikipedia, [Quantum computing](https://en.wikipedia.org/wiki/Quantum_computing) and [Quantum computational chemistry](https://en.wikipedia.org/wiki/Quantum_computational_chemistry). What it is wanted for, and what it cannot do yet.
- @BOOK Spin (from p. 66). The quantum bit is treated there as a spin.

## Go further

- **Read:** [Quantum computing for the very curious](https://quantum.country/qcvc), by Andy Matuschak and Michael Nielsen. A long, free essay with built-in memory questions.
- **Read:** Nobel Prize, [Physics 2025](https://www.nobelprize.org/prizes/physics/2025/popular-information/). Circuits large enough to hold that behave like one quantum particle.
- **Do:** play the search with 8 cards on paper. Write 1.00 on each. In each step change the sign at the prize, work out the mean, and replace every number $x$ by twice the mean minus $x$. After two steps, square the prize and divide by 8. Compare with the figure.
