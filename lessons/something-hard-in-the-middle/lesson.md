---
title: Something hard in the middle
topic: Rutherford scattering
time: 25
needs: the-shape-of-an-atom
goals:
- Say what showed that an atom has a nucleus.
- Tell how the path of a particle depends on its aim and its energy.
- Work out how close a particle comes to a nucleus.
---

::: lead
Tiny fast particles are shot at a leaf of gold. Nearly all go straight through. Why does one in many thousands come straight back?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Left, seen from above: a source, a thin gold leaf, and a screen that shows where each particle lands. The real screen was a small one, turned round the leaf. Right: one gold nucleus and one particle, to scale. The balls are only a picture of the nucleus. The atom around it is some 20 000 times wider and could not be drawn here. Distances are in femtometres (fm), a millionth of a millionth of a millimetre. Energies are in MeV, a million electron volts.]{.soft}
:::

::: txt
Throw balls at a hedge in the dark. Most fly through. Now and then one comes straight back: there is a post in the hedge.

The balls here are *alpha particles*: small, fast, positively charged pieces that some radioactive atoms throw out. From 1909 to 1913 Hans Geiger and Ernest Marsden, working with Ernest Rutherford, shot them at very thin metal leaf.

**Guess first.** An alpha particle flies straight at a gold nucleus. Both are positive. Does it hit the nucleus?

<details><summary>Check your guess</summary>

No. The push between them grows as they come near. The particle slows, stops short of the nucleus, and is pushed back the way it came.

</details>

Move the aim, then change the energy.
:::
:::::

## The physics

**Nearly empty.** Almost every particle goes through with only a slight turn. An atom is mostly empty, as far as an alpha particle can tell.

**A few come back.** To turn a fast, heavy particle right round takes a very strong push, and so a lot of charge squeezed into a very small place. Spread through the whole atom, the same charge could never do it. The thing that pushes must also be heavy. A light one would be knocked away, and the particle would fly on.

**The nucleus.** So all the positive charge and nearly all the weight of an atom sit in a tiny middle, the *nucleus*. It is made of *protons*, which carry the positive charge, and *neutrons*, which carry none.

::::: two
::: fig
<div id="fig2"></div>

[Particles sent one after another, each turned by an angle drawn by chance, for alpha particles of 5 MeV and a gold leaf 0.4 µm thick. Most are turned by less than 10°. Each line upwards means ten times more particles.]{.soft}
:::

::: txt
**Guess first.** You send a thousand particles. Will one of them come back past 90°?

<details><summary>Check your guess</summary>

Most likely not. Here about one in 26 000 does.

</details>

Send more and more, and watch the right half of the graph fill.

### Where it is used

The same bounce is used today to find out what a material is made of. Particles come back from different kinds of atom with different energies, so their energies show which atoms are there, and how deep. This is *Rutherford backscattering*, used to find what lies at which depth, also in many layers.
:::
:::::

## The maths

::::: two
::: txt
### 1. Straight at it

All the energy of motion $E$ becomes energy of the push. The particle has charge $2e$ and gold has $79e$, so it stops at the distance $D$ where
$$E=\frac{k\,(2e)(79e)}{D},\qquad D=\frac{2\cdot 79\,ke^2}{E}.$$
Here $e$ is the charge of one proton and $k$ the constant of the electric push. With $ke^2=1.44$ MeV fm and $E=5$ MeV: $D=45.5$ fm. One fm, a *femtometre*, is a millionth of a millionth of a millimetre. A gold nucleus reaches only about 7 fm from its middle. The particle never touches it.

### 2. Aim and angle

A particle aimed a distance $b$ off the middle is turned by $\theta$, with
$$b=\frac D2\cot\frac\theta2 .$$
For 90° this gives $b=D/2=22.8$ fm. Aimed 100 fm off, it is turned by only 26°.
:::

::: txt
### 3. How many come back

A particle turns by more than 90° if it is aimed within $D/2$ of a nucleus. So each nucleus is a target disc of area $\pi(D/2)^2$. In a leaf of thickness $t$ with $n$ atoms in each volume, the share that hits a disc is
$$\text{share}=n\,t\;\pi\left(\frac D2\right)^{2}.$$
Gold has $n=5.9\times10^{28}$ atoms in a cubic metre. For $t=0.4$ µm the share is $3.8\times10^{-5}$: one in 26 000.

### 4. How many at each angle

The number arriving on a small patch of screen falls steeply with the angle, as
$$\frac{1}{\sin^4(\theta/2)} .$$
A patch at 30° gets 194 times as many as the same patch at 150°. Rutherford worked out this law in 1911 from the idea of a tiny charged middle. Geiger and Marsden counted flashes at many angles, and in 1913 showed that it holds.
:::
:::::

### What this picture leaves out

An atom's electrons are far too light to turn an alpha particle, and they are left out. The graph lets each particle meet one nucleus closely at most, which is right for a very thin leaf. The law holds while the particle stays clear of the nucleus. A faster one, or a lighter nucleus, lets it get close enough to feel another force, and then the count changes.

## Say it back

A particle comes back from a gold leaf. What does that tell you about the atom?

<details><summary>One possible answer</summary>

Something in the atom is very heavy and very small and carries a large charge: nothing else could push the particle back. It is the nucleus.

</details>

::: card
Most alpha particles go straight through a gold leaf, so atoms are nearly empty. A few come back, so each atom has a tiny, heavy, charged nucleus. The particle turns round without touching it.
:::

## Check yourself

::: quiz
Why does a particle that comes back prove that the nucleus is small?

- Only charge packed very close can push hard enough. => Spread out, the same charge gives only a gentle push.
- The particle bounced off the surface of the atom. -> The atom's outside is mostly empty and lets it through.
- Gold is a heavy metal. -> A heavy leaf could still be smooth all through.
:::

::: quiz
The same aim, but a faster particle. It is turned

- less. => It has more energy and the push acts for a shorter time.
- more. -> A stronger turn needs a slower particle or a closer aim.
- by the same angle. -> The angle depends on the energy as well as the aim.
:::

::: quiz
The closest distance found this way tells us that the nucleus is

- smaller than that distance. => The particle turned back before touching anything.
- exactly that big. -> That would mean it touched, and here it did not.
- bigger than that distance. -> Then the particle would have run into it.
:::

## Try it on paper

::::: two
::: txt
**1.** How close does an alpha particle of 8 MeV come to a gold nucleus, shot straight at it?

<details><summary>Worked answer</summary>

$D=2\cdot79\cdot1.44/8=$ **28 fm**. Faster, it gets closer.

</details>
:::

::: txt
**2.** The leaf is made twice as thick, 0.8 µm. What share of 5 MeV particles now turns by more than 90°?

<details><summary>Worked answer</summary>

Twice as many nuclei lie in the way, so twice the share: about **one in 13 000**.

</details>
:::
:::::

## Sources

- Wikipedia, [Rutherford scattering experiments](https://en.wikipedia.org/wiki/Rutherford_scattering_experiments). Geiger, Marsden and Rutherford, the years, and what they concluded.
- Wikipedia, [Atomic nucleus](https://en.wikipedia.org/wiki/Atomic_nucleus). How small the nucleus is beside the atom.
- Wikipedia, [Alpha particle](https://en.wikipedia.org/wiki/Alpha_particle). Their usual energy, about 5 MeV.
- Wikipedia, [Gold](https://en.wikipedia.org/wiki/Gold). Its density and the size of its atom.
- Wikipedia, [Rutherford backscattering spectrometry](https://en.wikipedia.org/wiki/Rutherford_backscattering_spectrometry). The use for finding what lies at which depth, also in many layers.

## Go further

- **Do:** ask a friend to hide one object under a tray raised on books. Roll marbles under it from all sides and watch how they come out. What shape is it, and how big?
- **Play:** [Rutherford scattering](https://phet.colorado.edu/en/simulations/rutherford-scattering), by PhET. Shoot particles at two kinds of atom.
