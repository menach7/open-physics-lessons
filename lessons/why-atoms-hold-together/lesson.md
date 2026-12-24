---
title: Why atoms hold together
topic: chemical bonds
time: 30
needs: the-shape-of-an-atom no-two-alike
colour: ψ=violet
goals:
- Say how one shared electron can hold two nuclei together.
- Read the length and strength of a bond from a curve.
- Explain why hydrogen atoms pair up and helium atoms do not.
---

::: lead
Two hydrogen nuclei push each other away. Give them one electron to share and they stay together. What does the electron do that glue does?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Two hydrogen nuclei and one electron, cut through the middle. Stronger colour means the electron is more likely to be there. Violet and blue are the two signs of the wave. The gold arrows show which way the nuclei are driven. The lamp on top is a drawing, not to scale.]{.soft}
:::

::: txt
Far apart, the electron has a wave round each nucleus. The two waves can be **in step** or **out of step**.

**Guess first.** Bring the nuclei closer, in step. What happens to the cloud between them?

<details><summary>Check your guess</summary>

It grows. Where two waves in step overlap, they add up, and the electron is found there more often than round two separate atoms.

</details>

**One more guess.** Out of step: will the nuclei come together too?

<details><summary>Check your guess</summary>

No. Exactly in the middle the waves cancel, and the electron is never found there. The nuclei are pushed apart at every distance.

</details>
:::
:::::

## The physics

**The electron between the nuclei pulls on both.** It is attracted by the left one and by the right one. In step, there is more of it in between.

**The wave also gets more room.** A wave that spreads over two atoms is less squeezed than a wave round one, so it needs less energy of motion. You met this in [the box](../why-a-small-box-has-steps/index.html).

**Too close is no good either.** The two nuclei push each other away. The bond has the length at which the pushes and pulls balance: the bottom of the valley in the next picture.

**A bond is a valley, not a loaded spring.** The pair has *less* energy than two separate atoms. Breaking a bond always *costs* energy.

**Two electrons fill the lower state.** One spin up, one spin down: that is H~2~, held by a *pair*. Helium would bring four. Two must go to the out-of-step state, which costs more than the other two gain. So helium atoms stay alone. The pair rule comes from here. Nothing in an atom "wants" a full shell.

### How deep is the valley?

::::: two
::: fig
<div id="fig2"></div>

[Energy of two nuclei and one electron, compared with a hydrogen atom and a far-away nucleus. The ring marks the measured bond. The bars compare the deepest point with a lone atom.]{.soft}
:::

::: txt
Near two nuclei the cloud may shrink or swell. **Move the slider** and look for the deepest valley.

**Guess first.** Does the bond make the cloud tighter or looser?

<details><summary>Check your guess</summary>

Tighter, by about 24%. The electron moves in closer to both nuclei. The valley gets deeper, and the bond gets shorter, very near the measured length.

</details>
:::
:::::

### Why a fire is hot

Burn hydrogen in oxygen: two H~2~ and one O~2~ make two H~2~O. Imagine taking those three molecules apart first. That costs about 14 eV. Joining the atoms again as water makes four O–H bonds and gives back about 19 eV. Taken together, the new valleys are deeper than the old ones. The 5 eV left over is the heat of the flame.

## The maths

::::: two
::: txt
We measure lengths in Bohr radii $a_0$ and energies in units of 27.2 eV. A lone hydrogen atom then has the energy $-\tfrac12$.

### 1. Two waves added

Let $\psi_A$ and $\psi_B$ be the waves round nucleus A and B, each $e^{-r}/\sqrt\pi$. Try
$$\psi_\pm=\frac{\psi_A\pm\psi_B}{\sqrt{2(1\pm S)}}.$$
The *overlap* $S$ is the sum of $\psi_A\psi_B$ over all space. It keeps the total chance at 1:
$$S=\left(1+R+\tfrac13R^2\right)e^{-R}.$$

### 2. More in the middle

Half way, $\psi_A=\psi_B$. In step the density there is
$$\psi_+^2=\frac{2\,\psi_A^2}{1+S},$$
while an electron that sits at A or at B, with equal chance, gives $\psi_A^2$. At $R=2$, $S=0.586$, so there is 26% more in the middle. Out of step there is none.

### 3. Two kinds of attraction

Two sums are needed. The cloud of A near nucleus B:
$$J=\int\frac{\psi_A^2}{r_B}=\frac1R-e^{-2R}\left(1+\frac1R\right).$$
The overlap cloud near one nucleus:
$$K=\int\frac{\psi_A\psi_B}{r_A}=(1+R)\,e^{-R}.$$
:::

::: txt
### 4. The energy

$\psi_A$ is a solution for a lone atom, so most terms give just $-\tfrac12$. What is left is
$$E_\pm=-\frac12+\frac1R-\frac{J\pm K}{1\pm S}.$$
The $1/R$ is the push between the nuclei. The part with $J$ almost cancels it. The bond comes from $K$, the *overlap*.

In step, the lowest point is at $R=2.49$ (0.132 nm), 1.76 eV below a lone atom. Out of step there is no valley at all.

### 5. Let the cloud shrink

Use $e^{-\zeta r}$ instead. Squeezing lengths by $\zeta$ multiplies the energy of motion $T$ by $\zeta^2$ and the energy of position $V$ (the attraction together with the push between the nuclei) by $\zeta$:
$$E=\zeta^2\,T(\zeta R)+\zeta\,V(\zeta R).$$
The best is $\zeta=1.24$, $R=2.00$ (0.106 nm), with a depth of 2.35 eV. Measured: 0.106 nm and 2.79 eV. A trial wave can never go below the true energy, so we know we are still too high.

### 6. Why the motion goes up

**Look at the bars** at the right of the second figure. At tightness 1.00 the energy of motion goes *down*: the wave has more room. This saving lets the cloud shrink. At the best tightness the motion has gone *up* after all, and the rest more than pays for it. In a real bond, that is always the final balance.

At the best $\zeta$ and $R$ the energy does not change to first order when all lengths are scaled together. That gives $2T+V=0$, so $E=-T$. If the bond lowers $E$ by 2.35 eV, then $T$ must *rise* by 2.35 eV and $V$ must fall by twice as much.
:::
:::::

### What this picture leaves out

We held the nuclei still. Real nuclei tremble like [a spring that never rests](../a-spring-that-never-rests/index.html), which makes the bond a little easier to break: 2.65 eV for H~2~^+^ instead of 2.79. In H~2~ the two electrons also push each other and avoid each other, so the sum is harder. H~2~ needs 4.48 eV to break and is 0.074 nm long.

## Say it back

Why do two hydrogen atoms make a molecule, but two helium atoms do not?

<details><summary>One possible answer</summary>

Two atoms together have a lower state, in step, and a higher one, out of step. Each has room for two electrons. Hydrogen brings two, and both go to the lower one. Helium brings four, so the higher one is filled too, and it loses more than the lower one wins.

</details>

::: card
Waves in step put more electron between the nuclei. That lowers the energy, and the atoms stay together.
:::

## Check yourself

::: quiz
You break a molecule into two atoms. What happens to the energy?

- It is set free, because the bond stored it. -> Common, but wrong. A bond is a valley. You must climb out of it.
- You have to put energy in. => The two atoms have more energy than the molecule.
- Nothing, because no electrons are lost. -> The electrons stay, but their cloud changes, and so does the energy.
:::

::: quiz
Why does the out-of-step state not hold the nuclei together?

- The electron has left the molecule. -> It is still there, but more on the outer sides.
- The electron is now positive. -> The sign of the wave is not a charge. The electron is as negative as ever.
- There is little electron between the nuclei, and none exactly in the middle. => Nothing there shields the push between them or pulls them inwards.
:::

::: quiz
Why does one pair of electrons make a bond, and not three electrons?

- The third must go into the higher state, because the lower one is full. => It works against the bond. With three electrons the bond is weaker.
- Atoms like to have eight electrons, or two. -> Atoms do not like anything. The count follows from the energies and the spin rule.
- Three electrons are too heavy. -> Their mass is tiny next to that of the nuclei.
:::

## Try it on paper

::::: two
::: txt
**1.** It takes 4.48 eV to break H~2~. Which light carries that much in one photon? Can sunlight at the ground do it?

<details><summary>Worked answer</summary>

$\lambda=1240/4.48=277$ nm, in the ultraviolet. The ozone layer stops nearly all sunlight below about 290 nm, so no. (H~2~ also hardly absorbs at 277 nm, since a single photon there does not lead to a shining swing.)

</details>
:::

::: txt
**2.** Use step 4 at $R=2$, where $S=0.586$, $J=0.473$ and $K=0.406$. How deep is the in-step state, and how high the out-of-step one?

<details><summary>Worked answer</summary>

In step: $0.500-0.879/1.586=-0.054$, times 27.2 eV: 1.5 eV *below* a lone atom. Out of step: $0.500-0.067/0.414=+0.338$: 9.2 eV *above*. The higher state costs far more than the lower one gains. That is why helium stays alone.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 3, [section 9.1](https://openstax.org/books/university-physics-volume-3/pages/9-1-types-of-molecular-bonds). Kinds of bonds.
- OpenStax, *Chemistry 2e*, [section 7.5](https://openstax.org/books/chemistry-2e/pages/7-5-strengths-of-ionic-and-covalent-bonds). Average bond energies for H–H, O=O and O–H.
- Wikipedia, [Dihydrogen cation](https://en.wikipedia.org/wiki/Dihydrogen_cation). The exact solution and the measured numbers.
- B. Dreyfus and others, [Students' reasoning about "high-energy bonds"](https://arxiv.org/abs/1402.5408). Why "energy stored in bonds" misleads. It shaped the first question.
- @BOOK Identical particles (from p. 79) and atoms (from p. 81).

## Go further

- **Try:** [Atomic interactions](https://phet.colorado.edu/en/simulations/atomic-interactions), PhET. Pull two atoms apart and feel the valley.
- **Read:** [Linear combination of atomic orbitals](https://en.wikipedia.org/wiki/Linear_combination_of_atomic_orbitals), Wikipedia. The same trick for larger molecules.
- **Do:** put two strong fridge magnets on a table so that they snap together. Pull them apart. You did work, although "nothing was stored" in the pair. A bond is like that.
