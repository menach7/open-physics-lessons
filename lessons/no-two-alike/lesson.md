---
title: No two alike
topic: the Pauli exclusion principle
time: 30
needs: the-shape-of-an-atom
colour: Ψ=violet
goals:
- Say why each cloud shape holds two electrons.
- Fill the first 20 elements and predict which ones behave alike.
- Explain how two particles can avoid each other without a force.
---

::: lead
Pour water into a glass and it all goes to the bottom. Pour electrons into an atom and they do not. Each one needs a place of its own. Without this rule there would be no chemistry, and you would have no size.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Each box is one shape of cloud, and an arrow is one electron, pointing "up" or "down". The curve shows the energy needed to pull the loosest electron off each element, from NIST. Top right: the element as you would meet it, drawn, with colours as Wikipedia describes them.]{.soft}
:::

::: txt
Add one electron at a time. Each takes the lowest free arrow slot. Two fit in each box.

**Guess first.** Helium has two electrons in the lowest box. Where will the third one go, in lithium?

<details><summary>Check your guess</summary>

To the next *shell*, much further out. (A shell here means all the clouds with the same n, not one of the empty shells of [The shape of an atom](../the-shape-of-an-atom/index.html).) The lowest box is full with two. So lithium holds its last electron loosely and gives it away easily.

</details>

**One more guess.** Look for the elements that give up an electron most easily. What do they have in common?

<details><summary>Check your guess</summary>

Lithium, sodium and potassium each have one lonely electron in a new shell. That is why they behave alike. The table of elements *is* this filling, drawn row by row.

</details>
:::
:::::

## The physics

**Electrons are perfectly alike.** Not like twins, whom a mother can tell apart. Swap two electrons and nothing in the world has changed. No mark, no record.

**Swapping turns the sign.** The wave of two electrons changes its sign when you swap them. The chance does not notice, since it is the square of the wave’s size. But this small minus sign has a large effect. Particles whose wave turns sign like this are called *fermions*.

**So no two can be in the same state.** If they were, swapping them would change nothing *and* turn the sign. Only zero does both. This is the Pauli principle, also called the *exclusion principle*.

A place in an atom is a cloud shape together with a spin, "up" or "down". So each shape holds two electrons. When several shapes cost the same energy, electrons first take one shape each, all with the same spin. This is *Hund's rule*.

### Keeping apart without a push

::::: two
::: fig
<div id="fig2"></div>

[Two particles in a box, one on step 1 and one on step 2. They do not push each other at all. Stronger colour means likely. On the dashed line both would be at the same place.]{.soft}
:::

::: txt
Two *different* particles do not care about each other: they can be anywhere.

Two electrons with the **same spin** are never at the same place. Along the dashed line the picture is empty. Yet there is no force between them here. The rule alone keeps them apart.

Other particles do the opposite. Photons, and helium atoms, have a **plus** sign: they are *bosons*. They like to be together. That is what makes a laser possible.

**What if** electrons were like photons? All of them would sit in the lowest place. Every element would behave much like helium, and solid things would not keep their size.
:::
:::::

## The maths

::::: two
::: txt
### 1. Swap them

Let $\Psi(1,2)$ describe two identical particles. Swapping must give the same physics, $|\Psi(2,1)|^2=|\Psi(1,2)|^2$. Swapping twice brings back the start, so
$$\Psi(2,1)=\pm\Psi(1,2).$$
Nature uses both. Particles with spin $\frac12$, such as electrons, have the minus sign. Those with whole spin have the plus sign. (Why spin decides the sign needs relativity. We take it as given.)

### 2. Two in one state

Two particles in states $\alpha$ and $\beta$ with the minus sign:
$$\Psi=\frac1{\sqrt2}\left[\alpha(1)\,\beta(2)-\beta(1)\,\alpha(2)\right].$$
For $\alpha=\beta$ this is zero. There is no such state.

### 3. How many places

Shell $n$ has $\ell=0,\dots,n-1$ with $2\ell+1$ shapes each, and two spins:
$$2\sum_{\ell=0}^{n-1}(2\ell+1)=2n^2:\qquad2,\ 8,\ 18,\ 32 .$$

### 4. Why 4s comes before 3d

In hydrogen the energy depends only on $n$, so 3d lies below 4s. With many electrons, the inner ones hide the nucleus. A cloud with small $\ell$ reaches further in, sees more of the charge and is held more tightly. This lowers 4s so much that it fills before 3d, and the fourth row starts early.
:::

::: txt
### 5. How far apart

The signs $\langle\ \rangle$ mean the average over many tries. For two particles without forces, with the same spin (minus) or like photons (plus):
$$\langle(x_1-x_2)^2\rangle=\langle x^2\rangle_\alpha+\langle x^2\rangle_\beta-2\langle x\rangle_\alpha\langle x\rangle_\beta\pm2\,|x_{\alpha\beta}|^2 ,$$
with the upper sign for the *minus* wave. For steps 1 and 2 in a box, $x_{12}=-0.18L$. The typical distance is $0.41L$ for equal spins, $0.32L$ for different particles, and $0.20L$ for the photon kind.

### 6. A box full of electrons

Take $N$ electrons in a cube of side $L$ with no forces. States are points on a grid, $\mathbf k=\frac{2\pi}L(n_x,n_y,n_z)$, two electrons each. They fill a ball of radius $k_F$:
$$N=2\cdot\frac{\frac43\pi k_F^3}{(2\pi/L)^3}\quad\Rightarrow\quad k_F=(3\pi^2n)^{1/3},\qquad E_F=\frac{\hbar^2k_F^2}{2m}.$$
Copper has $n=8.5\times10^{28}$ per m³. Then $E_F=7.0$ eV, and the top electrons move at 1600 km/s, *even at absolute zero*. Heat at room temperature is worth only 0.026 eV.

### 7. Stars held up by a rule

Squeeze matter and $n$ grows, so $E_F$ grows. That resists the squeezing. A white dwarf star, as heavy as the Sun and as small as the Earth, is held up by this alone.
:::
:::::

### What this picture leaves out

Electrons do push each other, so the levels shift as an atom fills. The simple order works for most elements. Chromium and copper move one electron from 4s to 3d, and the figure shows this. In a whole atom there is really one wave for all electrons together. "This electron sits here" is a useful short way to speak.

## Say it back

Why do sodium and potassium behave alike?

<details><summary>One possible answer</summary>

No two electrons can share a state, so they fill shell after shell. Both elements have full shells and then a single electron in a new one, far out and loosely held. Chemistry is mostly about the loosest electrons.

</details>

::: card
Swap two electrons and the wave changes sign. So no two can be in the same state.
:::

## Check yourself

::: quiz
What keeps two electrons with the same spin apart, even if you ignore their charge?

- A new force, the Pauli force. -> There is no push. The figure has none, and they still keep apart.
- The wave changes sign when they swap, so it must be zero where they meet. => A rule about the wave, not a force.
- They bump into each other like small balls. -> Electrons have no known size to bump with.
:::

::: quiz
Why does lithium give up an electron so easily?

- Its third electron had to start a new shell, far from the nucleus. => The lowest box was full with two.
- It has more electrons than protons. -> A neutral atom has the same number of both.
- Its nucleus is weak. -> It has three charges, more than helium, which holds on very tightly.
:::

::: quiz
Electrons are swapped in an atom. What can you measure afterwards?

- Nothing new. => The chances are all the same. That is what "identical" means.
- Which one is which, if you look closely. -> There is no mark to look for, not even in principle.
- A small change in energy. -> The swapped atom is the same atom.
:::

## Try it on paper

::::: two
::: txt
**1.** Write down the places filled in silicon (14 electrons). How many electrons are unpaired?

<details><summary>Worked answer</summary>

1s² 2s² 2p⁶ 3s² 3p², or in the *noble-gas shorthand* [Ne] 3s² 3p², where [Ne] stands for the ten electrons of neon. The two in 3p spread over two of the three shapes with the same spin, so two are unpaired. The outer shell has four electrons, like carbon.

</details>
:::

::: txt
**2.** Five electrons that do not push each other are in a box 1.0 nm wide. What is their lowest total energy? What would it be without the Pauli rule?

<details><summary>Worked answer</summary>

Two on step 1, two on step 2, one on step 3: $(2\times1+2\times4+9)\times0.376=19\times0.376=7.1$ eV. Without the rule all five would sit on step 1: $5\times0.376=1.9$ eV.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 3, [section 8.4](https://openstax.org/books/university-physics-volume-3/pages/8-4-the-exclusion-principle-and-the-periodic-table).
- NIST, [Ionization energies of neutral atoms](https://pml.nist.gov/PhysRefData/Handbook/Tables/hydrogentable1.htm) and the [Atomic Spectra Database](https://physics.nist.gov/PhysRefData/ASD/ionEnergy.html).
- *The Feynman Lectures on Physics*, volume III, [chapter 4](https://www.feynmanlectures.caltech.edu/III_04.html).
- HyperPhysics, [Pauli exclusion principle](http://hyperphysics.phy-astr.gsu.edu/hbase/pauli.html).
- Wikipedia, [Hund's rule of maximum multiplicity](https://en.wikipedia.org/wiki/Hund%27s_rule_of_maximum_multiplicity).
- @BOOK Identical particles (from p. 79) and atoms (from p. 81).

## Go further

- **Play:** [Build an atom](https://phet.colorado.edu/en/simulations/build-an-atom), by PhET.
- **Read:** [Wolfgang Pauli, Nobel Prize in Physics 1945](https://www.nobelprize.org/prizes/physics/1945/summary/).
- **Do:** print an empty table of elements. For the first 20, write how many electrons are in the outer shell. Look down each column.
