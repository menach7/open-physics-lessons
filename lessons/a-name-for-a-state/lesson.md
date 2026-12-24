---
title: A name for a state
topic: quantum states and Dirac notation
time: 25
needs: spin-has-two-answers
goals:
- Read a line of quantum signs aloud as a plain sentence.
- Get the chance of a “yes” from the number.
- Write a sentence of your own.
---

::: lead
Books on quantum physics are full of signs like ⟨φ|ψ⟩. Is this hard mathematics, or a short way to write a plain sentence?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Left: an electron whose spin arrow leans, and a magnet turned to ask about one direction. Right: a diagram, not a place. Each state is an arrow of length 1, and “up” and “down” are its two axes. The thick gold part is the shadow of one arrow on the other.]{.soft}
:::

::: txt
A label on a box is not what is in the box. With labels, though, you can give an order: take this one, turn it, is it now that one? The signs of quantum physics are labels of this kind, and what a quantum computer does is written down with them.

A *state* is all there is to know about a thing at one moment. $|\psi\rangle$ says "the state is this". Here ψ (say *psi*) is only the label of the spin's state, and φ (say *phi*) the label of the state the magnet asks about.

**Guess first.** The spin points down and the magnet asks "up". How far apart are the two arrows in the diagram?

<details><summary>Check your guess</summary>

At right angles, not opposite. The diagram turns every angle in the room into half of it, so 180° becomes 90°.

</details>

Lean the spin and the magnet, and watch the gold shadow.
:::
:::::

## The physics

**Three parts.** The *ket* $|\psi\rangle$ says which state you have. The *bra* $\langle\varphi|$ asks "is it this one?" It is the partner of a ket, not a half of it. Put together, $\langle\varphi|\psi\rangle$ is a *bra-ket*: a number, called the *amplitude* for a "yes".

**The number is not yet the chance.** The chance of a "yes" is the square of its size. A shadow half as long as the arrow means one "yes" in four. (The number can also carry a phase, like a clock hand. Its size is the length of the hand.)

**Half the angle.** Two states that never answer "yes" to each other have no shadow, so in the diagram they stand at right angles. In the room they point opposite ways.

### Where it is used

This way of writing is called *bra-ket notation*. Paul Dirac introduced it in a short paper in 1939. In quantum physics and quantum computing it is used all the time to name states.

## Make a sentence

::::: two
::: fig
<div id="fig2"></div>

[A start, something done to it, and a question. $R(90^\circ)$ means "turn the spin by 90°", always the same way round: up, right, down, left, up. The diagram now goes all the way round, so an arrow can point to minus "up".]{.soft}
:::

::: txt
A longer line of signs is still one sentence. You read it from the right: first the state, then what is done, and last the question.

**Guess first.** Start with "up", turn it by 90°, and ask "is it now right?" What is the chance?

<details><summary>Check your guess</summary>

100%. A turn of 90° carries "up" onto "right", so the arrow lies along the question and its shadow is the whole arrow.

</details>

**Now write one.** In signs: start with "down", turn it by 180°, is it now "up"?

<details><summary>Check your answer</summary>

$\langle\mathrm{up}|R(180^\circ)|\mathrm{down}\rangle$. Its number is −1 and the chance is 100%. The minus sign does not change a chance: the size of −1 is 1, and its square is 1.

</details>

Build your sentences with the buttons.
:::
:::::

## The maths

::::: two
::: txt
### 1. A ket and its bra

Every state of one spin is so much of "up" and so much of "down":
$$|\psi\rangle=a\,|\mathrm{up}\rangle+b\,|\mathrm{down}\rangle,\qquad|a|^2+|b|^2=1.$$
The numbers $a$ and $b$ may be complex: each has a size and a phase, like a clock hand with a length and a direction.
The bra of $|\psi\rangle$ is
$$\langle\psi|=a^*\langle\mathrm{up}|+b^*\langle\mathrm{down}|.$$
The star turns the hand the other way round. A number without a phase, like 0.6 or −1, stays as it is.

### 2. The number

For $|\varphi\rangle=c\,|\mathrm{up}\rangle+d\,|\mathrm{down}\rangle$,
$$\langle\varphi|\psi\rangle=c^*a+d^*b,$$
and the chance of "yes" is $|\langle\varphi|\psi\rangle|^2$. A state asked about itself gives $\langle\psi|\psi\rangle=1$. For a spin leaning by $\theta$ and a magnet by $\theta'$ the number is $\cos\frac{\theta-\theta'}2$: the shadow in the first figure.
:::

::: txt
### 3. Doing something

A turn by $\alpha$ about the level axis that carries "up" to "right" is a table of four numbers:
$$R(\alpha)=\begin{pmatrix}\cos\frac\alpha2&-\sin\frac\alpha2\\\sin\frac\alpha2&\cos\frac\alpha2\end{pmatrix}.$$
"Right" is $(1,1)/\sqrt2$. A turn of 90° makes "up", $(1,0)$, into exactly that, so $\langle\mathrm{right}|R(90^\circ)|\mathrm{up}\rangle=1$.

### 4. Every question has an answer

$$|\mathrm{up}\rangle\langle\mathrm{up}|+|\mathrm{down}\rangle\langle\mathrm{down}|=1.$$
Here 1 means "leave the state as it is". Put a state on both sides, $\langle\psi|$ in front and $|\psi\rangle$ behind, and the line becomes $|\langle\mathrm{up}|\psi\rangle|^2+|\langle\mathrm{down}|\psi\rangle|^2=1$: the chances of "up" and "down" add to 1.

### 5. Any label will do

Inside the bracket you may write what you like: $|0\rangle$, $|1\rangle$, $|n{=}2\rangle$, $|{\uparrow}\rangle$. And $\langle x|\psi\rangle$ asks "is it at the place $x$?": it is the wave $\psi(x)$ of [Two ways at once](../two-ways-at-once/index.html). The square of its size is then the chance for each metre, since a place is not one of two answers.
:::
:::::

### What this picture leaves out

The diagram shows only states whose two numbers have no phase. Most states also have a phase, and they do not fit on a flat page. The turn in the second figure is about one axis only.

## Say it back

Read $\langle\mathrm{down}|R(180^\circ)|\mathrm{up}\rangle$ aloud as a plain sentence. What does its number tell you?

<details><summary>One possible answer</summary>

"Start with up, turn it by 180°: is it now down?" The number is 1, so the chance of "yes", the square of its size, is 100%.

</details>

::: card
A ket names a state. A bra asks "is it this one?". Together they give a number, and the square of its size is the chance of "yes". Read from right to left.
:::

## Check yourself

::: quiz
The number $\langle\mathrm{down}|\mathrm{up}\rangle$ is

- zero. => "Up" never answers "yes" to the question "down".
- minus one. -> That would be a sure "yes", with the arrow turned round.
- one. -> That is a state asked about itself.
:::

::: quiz
You find $\langle\varphi|\psi\rangle=0.5$. The chance of "yes" is

- 25%. => The chance is the square of the number's size.
- 50%. -> That is the number itself, not yet squared.
- 100%. -> Only a number of size 1 gives that.
:::

::: quiz
In $\langle\mathrm{up}|R(90^\circ)|\mathrm{right}\rangle$, what comes first?

- Start with "right". => A line of signs is read from the right.
- Ask "is it up?" -> The question stands on the left and comes last.
- Turn by 90°. -> A turn needs a state to turn.
:::

## Try it on paper

::::: two
::: txt
**1.** $|\psi\rangle=0.60\,|\mathrm{up}\rangle+0.80\,|\mathrm{down}\rangle$. What are the chances of "up" and of "down"?

<details><summary>Worked answer</summary>

$\langle\mathrm{up}|\psi\rangle=0.60$, so the chance of "up" is **0.36**. For "down" it is $0.80^2=$ **0.64**. Together they make 1.

</details>
:::

::: txt
**2.** A spin leans by 40°. What is the chance that an upright magnet says "up"?

<details><summary>Worked answer</summary>

In the diagram the arrows are 20° apart. The chance is $\cos^2 20°=$ **0.88**.

</details>
:::
:::::

## Sources

- Wikipedia, [Bra–ket notation](https://en.wikipedia.org/wiki/Bra%E2%80%93ket_notation). Kets as states, Dirac and 1939, and its use in quantum computing.
- P. A. M. Dirac, [A new notation for quantum mechanics](https://doi.org/10.1017/S0305004100021162), 1939. The paper itself.
- Wikipedia, [Probability amplitude](https://en.wikipedia.org/wiki/Probability_amplitude). The chance as the square of an amplitude's size.

## Go further

- **Do:** write five sentences of your own on paper, guess each chance, then build it with the buttons.
- **Read:** [Spin has only two answers](../spin-has-two-answers/index.html), the experiment these signs describe.
