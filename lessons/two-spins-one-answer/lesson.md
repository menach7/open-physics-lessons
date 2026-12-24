---
title: Two spins, one answer
topic: quantum entanglement and Bell's test
time: 35
needs: spin-has-two-answers
colour: P=violet S=violet
goals:
- Say what entangled particles share.
- Work out how often two answers agree.
- Show that no plan made in advance can explain the numbers.
---

::: lead
Two particles are made together and fly far apart. Each gives a random answer to every question. Yet put side by side, the two lists of answers fit each other better than any plan made in advance could manage.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Each pair is made with a total spin of zero. Two magnets, far apart, ask each particle "up or down?" along their own direction. The dashed line is a simple plan: every pair carries a hidden arrow. The first particle says “up” if the arrow points to the upper side of its magnet. The second does the opposite with its own magnet.]{.soft}
:::

::: txt
Keep both magnets the **same way up**. One says "up", the other always says "down".

**Guess first.** Is that strange? Could a plan made at the start explain it?

<details><summary>Check your guess</summary>

Yes, easily. Put a left glove in one box and a right glove in the other. Open one and you know the other. So far there is no mystery.

</details>

Now turn one magnet and watch the dot. Compare **quantum pairs** with **planned pairs**.

**One more guess.** The two curves meet at 0°, 90° and 180°. Do they agree in between?

<details><summary>Check your guess</summary>

No. The quantum curve is rounder. At 45° planned pairs give the same answer in 25% of cases, quantum pairs in 15%. This small gap cannot be repaired by a cleverer plan.

</details>
:::
:::::

## The physics

**One state for two.** The pair has a state, but neither particle has one of its own. This is *entanglement*. Ask either alone and it says "up" half of the time, whatever the direction.

**No plan can do it.** John Bell showed in 1964 that all plans, however clever, obey certain limits. Quantum theory goes past them. Then people measured. Nature goes past them too.

**No message is sent.** Each side sees only a random list of ups and downs. Turning the far magnet does not change that list at all. The match shows only when the two lists are brought together, and that travels no faster than light.

### The limit as a game

Two players agree on any plan, then stop talking. A third tosses a coin for each of them and shows it to that player only. Both then say "yes" or "no". They win if their answers are the same, except after two heads: then the answers must differ. No plan wins more than three rounds in four. With entangled pairs they would win 85%.

### Past the limit

::::: two
::: fig
<div id="fig2"></div>
:::

::: txt
The same limit can be put as one number. $S$ is a score for how well the two lists fit. Give each side two directions to choose from, which makes four combinations. In each, count $+1$ for equal answers and $-1$ for different ones, and take the average. Add three of these averages, take away the fourth and drop the sign: that is $S$.

For any plan made in advance, $S$ is never more than **2**. The maths takes four lines, and you can check it.

Spread the directions out and quantum theory climbs over the line, to 2.83.

In 2015 a team in Delft did it with electrons 1.3 km apart, choosing the directions too late for any signal to cross. They found $2.42\pm0.20$.

**Secret keys.** Two people who share such pairs can make a secret key from their answers, for locking messages. Anyone who listens in spoils the fit, $S$ falls, and the two notice. Quantum key systems are sold today. This kind, with entangled pairs, has been shown in research: a satellite sent the pairs to two ground stations 1,120 km apart.
:::
:::::

## The maths

::::: two
::: txt
### 1. The state

$$|\Psi\rangle=\frac1{\sqrt2}\left(|{\uparrow}{\downarrow}\rangle-|{\downarrow}{\uparrow}\rangle\right).$$
A sign like $|{\uparrow}{\downarrow}\rangle$ ([how to read it](../a-name-for-a-state/index.html)) names a state of both: the first up and the second down. It cannot be written as (state of one) × (state of the other). It looks the same in every direction: its total spin is zero, so turning it changes nothing.

### 2. The chance of equal answers

Ask the first along the upright line. Say it answers "up". Then the second is $|{\downarrow}\rangle$. Ask it along a line turned by $\theta$. From the lesson on spin, it says "up" there with the chance
$$P_{\text{same}}=\sin^2\frac\theta2 .$$
Count equal answers as $+1$ and different ones as $-1$. The average is
$$E(\theta)=\sin^2\frac\theta2-\cos^2\frac\theta2=-\cos\theta .$$

### 3. The simple plan

Let each pair carry a hidden direction. The first says "up" if the magnet is within 90° of it, the second says the opposite. The two answer alike when the arrow falls between the two dividing lines, so $P_{\text{same}}=\theta/180°$. That is the straight dashed line.
:::

::: txt
### 4. The limit for every plan

In a plan, each particle has its answers ready. The first would say $A$ or $A'$ to its two questions, the second $B$ or $B'$. Each is $+1$ or $-1$. Look at
$$s=A(B-B')+A'(B+B').$$
Either $B=B'$ and the first bracket is zero, or $B=-B'$ and the second is. The other bracket is $\pm2$. So $s=\pm2$ for each pair, and the average over many pairs obeys
$$S=\left|E(a,b)-E(a,b')+E(a',b)+E(a',b')\right|\le2 .$$

### 5. What quantum theory gives

Choose the directions $a=0$, $b=\varphi$, $a'=2\varphi$, $b'=3\varphi$. Three pairs are $\varphi$ apart and one is $3\varphi$ apart:
$$S=\left|-3\cos\varphi+\cos3\varphi\right| .$$
At $\varphi=45°$ this is $3/\sqrt2+1/\sqrt2=2\sqrt2=2.83$.

### 6. Why no message can go through

The second particle, on its own, says "up" along $\theta$ with the chance
$$\tfrac12\sin^2\frac\theta2+\tfrac12\cos^2\frac\theta2=\tfrac12 ,$$
whatever the first magnet does. Nothing on this side tells you that anyone measured on the other.
:::
:::::

### What this picture leaves out

Bell's argument rules out plans in which nothing far away can matter at once. It does not say what "really" happens, and physicists still argue about the words. They do not argue about the numbers.

## Say it back

Why is a pair of gloves not enough to explain this?

<details><summary>One possible answer</summary>

Gloves have their answer from the start. Any pair with ready answers keeps $S$ at 2 or below. Measured pairs of particles go above 2. So their answers were not all there from the start.

</details>

::: card
The pair has one state. Its parts have none of their own, and no plan can imitate it.
:::

## Check yourself

::: quiz
You turn your magnet. Can your friend at the other end notice?

- Yes, their answers change at once. -> Their list looks just as random as before: half up, half down.
- No, not from their own answers alone. => The match shows only when you put the two lists side by side.
- Yes, but only after the light has had time to travel. -> Even then nothing in their own list has changed.
:::

::: quiz
Two particles always give opposite answers when asked the same question. Does this alone prove something strange?

- Yes, it needs some hidden signal. -> Gloves in two boxes do the same.
- No, a plan made at the start could do it. => The strange part shows only when the questions differ, at angles in between.
- No, because they are the same particle. -> They are two, and can be kilometres apart.
:::

::: quiz
What does "entangled" mean?

- The particles are joined by an invisible thread. -> There is no force and no link that you could cut or pull on.
- The pair has a state, but neither particle has one of its own. => You cannot write it as "this one is so" and "that one is so".
- We do not know their states, but they have them. -> That is a plan made in advance, and the measured numbers rule it out.
:::

## Try it on paper

::::: two
::: txt
**1.** The two magnets are 60° apart. In what share of the pairs are the two answers the same?

<details><summary>Worked answer</summary>

$\sin^2 30°=0.25$, so one pair in four. The simple plan would give $60/180=0.33$.

</details>
:::

::: txt
**2.** Work out $S$ for neighbouring directions 30° apart. Is it past the limit?

<details><summary>Worked answer</summary>

$$S=\left|-3\cos30°+\cos90°\right|=2.60 .$$
Yes. It is above 2, though not at the best angle.

</details>
:::
:::::

## Sources

- Nobel Prize, [Physics 2022](https://www.nobelprize.org/prizes/physics/2022/popular-information/). Aspect, Clauser and Zeilinger.
- B. Hensen and others, [Loophole-free Bell inequality violation using electron spins separated by 1.3 kilometres](https://doi.org/10.1038/nature15759), *Nature*, 2015. Free copy: [arXiv](https://arxiv.org/abs/1508.05949).
- Stanford Encyclopedia of Philosophy, [Bell's theorem](https://plato.stanford.edu/entries/bell-theorem/).
- *The Feynman Lectures on Physics*, volume III, [chapter 18](https://www.feynmanlectures.caltech.edu/III_18.html).
- Wikipedia, [Quantum key distribution](https://en.wikipedia.org/wiki/Quantum_key_distribution). Keys from entangled pairs.
- Chinese Academy of Sciences, [entanglement-based key distribution over 1,120 km](https://english.cas.cn/newsroom/cas_media/202006/t20200617_238907.shtml) (2020).
- @BOOK Two systems together (from p. 72) and spin (from p. 66).

## Go further

- **Read:** [The quantum bit](../the-quantum-bit/index.html). What you can build from spins like these.
- **Play:** [QuVis](https://www.st-andrews.ac.uk/physics/quvis/), University of St Andrews. Look for the simulations on entanglement and hidden variables.
- **Watch:** [Quantum physics II](https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/), MIT, Barton Zwiebach. The lectures on tensor products and Bell.
- **Do:** play the game for three, described above, with two friends. Try any plan you like and count the wins.
