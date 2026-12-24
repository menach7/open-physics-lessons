---
title: One photon, two roads
topic: single-photon interference
time: 25
needs: two-ways-at-once
colour: φ=red
goals:
- Say why a photon that has a choice of two roads can always end up at the same detector.
- Explain what a block on one road changes for photons that never touch it.
- Work out the chance of a click from two arrows.
---

::: lead
A half-mirror, or *beam splitter*, sends half of the light one way and half the other. Send it a single photon. Which road does the photon take?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Red light, 633 nm. The small waves show where the photon could be found, and how strongly. Each photon gives one click, never two. The chances are calculated and the clicks are drawn at random from them.]{.soft}
:::

::: txt
The photon meets a half-mirror, then two ordinary mirrors, then a second half-mirror where the roads meet again. A device like this is called an *interferometer*.

**Guess first.** Take the second half-mirror out. Where do the photons click?

<details><summary>Check your guess</summary>

Half at each detector, at random. A click at the right tells you the photon came by the upper road.

</details>

**Now put it back.** Will it again be half and half?

<details><summary>Check your guess</summary>

No. With equal roads, *every* photon goes to the detector on the right. The one at the top stays silent.

</details>

**One more guess.** Block the lower road. Photons that hit the block are lost. Can the silent detector start to click?

<details><summary>Check your guess</summary>

Yes, for one photon in four. Closing a road lets photons arrive where none came before.

</details>
:::
:::::

## The physics

**One photon, one click.** You never get half a click at each detector. In 1986 this was tested with light sent out one photon at a time: the two detectors almost never clicked together, far less often than waves would allow.

**But both roads count.** If the photon simply took one road, chosen at random, the second half-mirror would split it again, half and half. That never gives a silent detector. So "it took one road, we just don't know which" is wrong. So is "it broke into two halves": half a photon is never found.

**The rule** is the same as for [two slits](../two-ways-at-once/index.html). Each road has an arrow with a length and a direction. Add the arrows of the roads that lead to the same click. The square of the result’s length is the chance.

**The roads are compared, not only used.** Make the upper road half a wavelength longer, 316 nm, and all photons move to the other detector. No photon "on the lower road only" could know this.

### Adding the arrows

::::: two
::: fig
<div id="fig2"></div>

[Violet: the arrow of the upper road. Blue: the lower road. The third arrow is the two added. The square of its length is the chance.]{.soft}
:::

::: txt
Glass in the upper road turns the violet arrow. At one detector the two arrows start in line, at the other they start opposite.

**Guess first.** Let the first mirror reflect only 10% of the light. Can one detector still be silent?

<details><summary>Check your guess</summary>

No. A short arrow cannot cancel a long one. The pattern gets weaker, but it is stronger than you may think: the chance still swings between 20% and 80%.

</details>
:::
:::::

### Roads 4 km long

LIGO, which catches gravitational waves, is a close relative: two roads of 4 km at right angles, there and back, brought together again. It is set so that the arrows at one exit cancel, and that exit is almost dark. A passing wave makes one road longer and the other shorter, by as little as a thousandth of a proton's width. The arrows no longer cancel, and light appears. [Light between two mirrors](../light-between-two-mirrors/index.html) tells how mirrors in each road help.

## The maths

::::: two
::: txt
### 1. What a half-mirror does

Going through multiplies the arrow by $1/\sqrt2$. Bouncing off multiplies it by $i/\sqrt2$: the same length, a quarter turn further. The quarter turn is needed so that the total chance stays 1, as step 3 shows.

### 2. The two roads

The upper road bounces first, then picks up a phase $\varphi$ in the glass. The lower road goes straight through first. After the first mirror:
$$\text{upper: }\frac{i}{\sqrt2}e^{i\varphi},\qquad\text{lower: }\frac1{\sqrt2}.$$
An extra way $d$ turns the arrow by $\varphi=2\pi d/\lambda$. The two ordinary mirrors turn both arrows alike, so we leave them out.

### 3. The second mirror

To get to the *right*, the upper road goes through and the lower road bounces. To get to the *top*, it is the other way round:
$$a_{\text{right}}=\frac i2\left(e^{i\varphi}+1\right),\qquad a_{\text{top}}=\frac12\left(1-e^{i\varphi}\right).$$
The squares are
$$P_{\text{right}}=\cos^2\frac\varphi2,\qquad P_{\text{top}}=\sin^2\frac\varphi2.$$
They add up to 1 for every $\varphi$. Without the quarter turns they would not.
:::

::: txt
### 4. One road blocked

Now only one arrow is left. Half the photons are lost at the block. For the rest there is nothing to add: each detector gets $\left(\tfrac12\right)^2=\tfrac14$ of all photons.

So a click at the top says "something is in the lower road", although that photon was not stopped by it. This is called a *measurement without touching*.

### 5. An unequal first mirror

Let it reflect a share $R$ and let through $T=1-R$. Then
$$P_{\text{right}}=\tfrac12\left(1+2\sqrt{RT}\cos\varphi\right).$$
For $R=0.1$ the swing is $2\sqrt{0.09}=0.6$, so the chance runs from 0.2 to 0.8.

### 6. Partly marked roads

Suppose the photon leaves a mark on the way. If the marks of the two roads overlap by $\gamma$ (1: no difference, 0: easily told apart), the last term becomes $2\sqrt{RT}\,\gamma\cos\varphi$. With $\gamma=0$ the pattern is gone, whether or not anyone looks at the mark.
:::
:::::

### What this picture leaves out

Real mirrors lose some light, and real detectors miss some photons. We also drew the photon as a short lump with one clear colour. A real one has a small spread of colours, and the pattern fades when the roads differ by more than the length of the lump.

## Say it back

Why is it wrong to say that the photon took one road and we just don't know which?

<details><summary>One possible answer</summary>

Because then each detector would get half of the photons, whatever the other road looks like. In the experiment one detector is silent, and a change on *either* road changes where the photons go.

</details>

::: card
Add the arrows of all roads that end in the same click. Then square.
:::

## Check yourself

::: quiz
Equal roads, both half-mirrors in place. You send one photon. What happens?

- It clicks at the right or at the top, with equal chance. -> That would be so if it took one road at random. The two arrows for the top cancel.
- It clicks at the right. => The arrows line up for the right and cancel for the top.
- Half of it clicks at each detector. -> Half a photon is never found.
:::

::: quiz
What does the second half-mirror do?

- It brings the two roads together, so that their arrows can add or cancel. => Without it, each detector sees one road only, and nothing can cancel.
- It splits the photon a second time, into quarters. -> The photon is never found in pieces.
- Nothing, because the photon has already chosen its road. -> Take it out and the clicks change. So there was no earlier choice.
:::

::: quiz
You block the lower road. What happens at the top detector?

- Fewer clicks than before. -> There were none before.
- Nothing changes. It stays silent. -> The silence needed both arrows. One of them is gone.
- It starts to click. => One arrow is left and nothing cancels it, so one photon in four arrives there.
:::

## Try it on paper

::::: two
::: txt
**1.** Red light, 633 nm. The upper road is made 158 nm longer. What are the chances at the two detectors?

<details><summary>Worked answer</summary>

$\varphi=2\pi\times158/633=1.57$, a quarter turn. $\cos^2(0.785)=0.50$. Half at each detector.

</details>
:::

::: txt
**2.** A thin glass plate ($n=1.50$) in the upper road moves all photons to the other detector. In glass the wave is $n$ times shorter, so a plate of thickness $t$ holds $(n-1)\,t/\lambda$ more waves than the same length of air. What is the smallest thickness that does this?

<details><summary>Worked answer</summary>

There must be half a wave more: $t=\lambda/(2(n-1))=633/1.00=633$ nm. That is about a hundred times thinner than a hair.

</details>
:::
:::::

## Sources

- P. Grangier, G. Roger and A. Aspect, [Experimental evidence for a photon anticorrelation effect on a beam splitter](https://doi.org/10.1209/0295-5075/1/4/004), *Europhysics Letters* 1, 173 (1986). One photon at a time.
- E. Marshman and C. Singh, [Single photons in a Mach-Zehnder interferometer](https://arxiv.org/abs/1510.01319). What students find hard here. It shaped the questions above.
- OpenStax, *University Physics*, volume 3, [section 3.5](https://openstax.org/books/university-physics-volume-3/pages/3-5-the-michelson-interferometer). A close relative with one half-mirror.
- LIGO, [What is an interferometer?](https://www.ligo.caltech.edu/page/what-is-interferometer). The dark exit and the size of the change.
- @BOOK Superposition and measurement (from p. 25).

## Go further

- **Read:** [Elitzur–Vaidman bomb tester](https://en.wikipedia.org/wiki/Elitzur%E2%80%93Vaidman_bomb_tester), Wikipedia. Finding a bomb with a photon that never touches it.
- **Read:** [What is an interferometer?](https://www.ligo.caltech.edu/page/what-is-interferometer), LIGO. The same idea with roads of 4 km.
- **Do:** draw the device on a large sheet and play it with a friend. One of you walks both roads with an arrow made of paper and turns it a quarter at every bounce off a half-mirror. Compare the arrows at each exit.
