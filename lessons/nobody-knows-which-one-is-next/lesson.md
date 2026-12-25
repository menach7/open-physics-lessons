---
title: Nobody knows which one is next
topic: radioactive decay and half-life
time: 20
needs: something-hard-in-the-middle
goals:
- Say what a half-life is, and what it is not.
- Tell why many atoms follow a smooth law although each one is a matter of chance.
- Work out how much of a radioactive thing is left after some half-lives.
---

::: lead
Nobody can tell when one atom will change. So how can we be sure that half of the atoms in a gram of iodine-131 have changed after eight days?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Four hundred atoms, drawn as dots. Filled: not yet changed. Open: changed. A ring marks one that changed in the last twentieth of a half-life. The counter counts every change; a real one catches only part of them.]{.soft}
:::

::: txt
Make popcorn. Nobody can say which grain pops next. But everyone knows roughly when the pan is done.

Some atoms have a nucleus that does not last. One day it changes into another and throws something out: a small fast piece, or light of very high energy. These are called *rays*. We call such atoms *radioactive*, and the change their *decay*. The time in which half of them change is the *half-life*.

**Guess first.** An atom of iodine-131 has lasted a year. Is it now more likely to change than a fresh one?

<details><summary>Check your guess</summary>

No. It has exactly the same chance. A grain of corn in a hot pan does become due. An atom never does: it does not age.

</details>

Move the time. Then throw again and compare.
:::
:::::

## The physics

**Chance, atom by atom.** Each atom of one kind has the same chance to change in each second, whatever its past. Nothing tells which goes next. Warming it, squeezing it or binding it into a molecule changes this hardly at all.

**Law, for the crowd.** With very many atoms the chances even out. Half are gone after one half-life, half of the rest after the next, and so on: a half, a quarter, an eighth. The changed atoms are still there, as another kind: iodine-131 becomes xenon.

**Not half a lifetime.** A half-life is not half the life of each atom. Some change in the first second, and a few last ten half-lives.

::::: two
::: fig
<div id="fig2"></div>

[One run by chance, against the smooth law. Choose how many atoms take part, and try several runs. The 2% is a share of all the atoms at the start.]{.soft}
:::

::: txt
**Guess first.** With 20 atoms, will exactly 10 be left after one half-life?

<details><summary>Check your guess</summary>

Only sometimes. Often it is 8 or 12. With few atoms the steps wander far from the law.

</details>

Find how many atoms it takes to stay close to the curve.

### Where it is used

The thyroid gland gathers iodine from the blood, so hospitals can use iodine-131 to treat it: the rays act mostly there. Most of the iodine leaves the body in the first days. In what stays, half of the atoms change every eight days. The same rule tells the age of old bones.
:::
:::::

## The maths

::::: two
::: txt
### 1. Halving

After a time $t$, with half-life $T$, what is left of $N_0$ atoms is about
$$N=N_0\,2^{-t/T}.$$
For iodine-131, $T=8.02$ days: after 30 days 7.5% is left.

### 2. Changes each second

With $\lambda=\ln2/T$ the chance for one atom in a short time $\Delta t$ is $\lambda\,\Delta t$. So a crowd of $N$ atoms has
$$\text{changes each second}=\lambda N.$$
One gram of radium-226, with $T=1600$ years, has $3.7\times10^{10}$ each second.
:::

::: txt
### 3. How ragged

A count that is a matter of chance wanders by about its square root. In a whole run the share left strays from the law by about
$$\frac1{\sqrt N}$$
at its furthest. With 400 atoms that is about 5%; with a gram of anything it is far too little to see.

### 4. The same law with dice

Throw many dice and take out the sixes. Each die has a chance of 1 in 6 at each throw, whatever it showed before. Half are gone after
$$\frac{\ln 2}{\ln(6/5)}=3.8\ \text{throws}.$$
:::
:::::

### What this picture leaves out

What an atom changes into is drawn as an empty ring and then forgotten. It may be radioactive too. A real counter misses many of the rays. And rays from such atoms can harm living cells: how much depends on the kind of ray, how many there are and where the atoms sit. [Three ways to fall apart](../three-ways-to-fall-apart/index.html) takes this up.

## Say it back

Why is it sure that half of the atoms in a gram have changed in eight days, when no single atom is sure to do anything?

<details><summary>One possible answer</summary>

A gram holds an enormous number of atoms, each with the same chance. The chances even out, so the share that has changed is as good as certain.

</details>

::: card
Atoms of one kind all have the same chance to change, at every moment, and do not age. With very many atoms, half are gone after one half-life, a quarter after two, an eighth after three.
:::

## Check yourself

::: quiz
After three half-lives, what is left?

- an eighth. => Half, then half of that, then half again.
- nothing. -> Each half-life takes half of what is there, not half of what there was.
- a third. -> Halving three times gives an eighth.
:::

::: quiz
An atom has survived ten half-lives. In the next half-life it changes with a chance of

- one half. => Its past does not count.
- almost one. -> Atoms do not become due.
- almost zero. -> Surviving so long was luck, not toughness.
:::

::: quiz
Which sample follows the smooth law most closely?

- a million atoms. => The wandering shrinks as one over the square root of the number.
- a hundred atoms. -> A hundred still wander by about a tenth.
- one atom. -> One atom either has changed or has not.
:::

## Try it on paper

::::: two
::: txt
**1.** Radon-222 has a half-life of 3.82 days. How much is left after 7.64 days, if no new radon comes in?

<details><summary>Worked answer</summary>

7.64 days is two half-lives, so a **quarter** is left.

</details>
:::

::: txt
**2.** How many half-lives until only 1 part in 1024 is left?

<details><summary>Worked answer</summary>

$1024=2^{10}$, so **ten** half-lives.

</details>
:::
:::::

## Sources

- Wikipedia, [Radioactive decay](https://en.wikipedia.org/wiki/Radioactive_decay). Chance, no ageing, half-life, and what hardly changes it.
- Wikipedia, [Iodine-131](https://en.wikipedia.org/wiki/Iodine-131), [Radon-222](https://en.wikipedia.org/wiki/Radon-222), [Radium-226](https://en.wikipedia.org/wiki/Radium-226). The half-lives, iodine's use for the thyroid and the xenon it becomes.
- Wikipedia, [Radiocarbon dating](https://en.wikipedia.org/wiki/Radiocarbon_dating). The half-life of carbon-14.
- Wikipedia, [Geiger counter](https://en.wikipedia.org/wiki/Geiger_counter). What the clicks count.

## Go further

- **Do:** throw 60 dice or coins together. Take out the sixes, or the heads, and throw the rest again. Write down how many are left each time and draw the curve.
- **Play:** [Radioactive dating game](https://phet.colorado.edu/en/simulations/radioactive-dating-game), by PhET. Watch atoms decay one by one.
