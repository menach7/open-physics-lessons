---
title: A spring that never rests
topic: the quantum harmonic oscillator
time: 30
needs: you-cannot-pin-it-down
colour: ψ=violet
goals:
- Say why the lowest energy is not zero.
- Compare a quantum spring with an ordinary one.
- Work out which light a molecule takes in.
---

::: lead
Hang a weight on a spring, wait, and it comes to rest. Atoms joined into a molecule sit on a spring too. They never come to rest, not even at the lowest temperature there could be. Why not?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Violet: the chance of finding the particle. Dashed: where an ordinary ball on the same spring spends its time. The curve that opens upwards is the energy stored in the spring. Above: hydrogen chloride, where the light hydrogen does nearly all the moving. Its violet blur and the distance between the atoms are to scale; the atoms and the spring are drawn. Real steps get a little closer higher up.]{.soft}
:::

::: txt
An ordinary ball on a spring is slowest at the ends of its swing, so that is where you mostly find it.

**Guess first.** In the lowest step, where is the quantum particle most likely to be?

<details><summary>Check your guess</summary>

In the middle. That is the opposite of the ordinary ball. And sometimes it is *beyond* the ends, where a ball with that energy could never go.

</details>

**One more guess.** Go up to step 12. Does it start to look like the ball?

<details><summary>Check your guess</summary>

Yes, if you squint. The chance still has bumps, but on average it follows the dashed curve, high at the ends and low in the middle.

</details>
:::
:::::

## The physics

**The steps are all equal.** In a box the steps get wider as you go up. In an atom they get closer. On a spring they are all the same: Planck's constant times the frequency of the spring.

**The lowest step is not zero.** To sit still in the middle, the particle would need an exact place and an exact speed, and no wave has both. The best it can do is a small tremble, with half a step of energy, called the *zero-point energy*. The tremble is a spread of places and speeds; the cloud itself stands still.

**Why this is everywhere.** Pull almost anything a little out of balance and it is pulled back in proportion. So near its resting place almost everything is a spring: the atoms in a molecule, a crystal, even light in a box.

### Molecules at work

::::: two
::: fig
<div id="fig2"></div>

[Dots: a hundred molecules, shared out among the steps by the heat. The lines are drawn equally far apart for every molecule. Hydrogen and iodine are made of two equal atoms, so they take in almost no infrared.]{.soft}
:::

::: txt
The two atoms of carbon monoxide shake 64 million million times a second. One step up takes light of 4.7 micrometres, which is infrared.

At room temperature nearly all of them are on the lowest step. Heat them and some climb.

**What if** you choose hydrogen? Its atoms are the lightest, so it trembles most: about an eighth of the distance between them, even at absolute zero.
:::
:::::

### Carbon dioxide

It has three atoms, so several springs. A step up in bending takes light of 15 micrometres, and in lopsided stretching 4.3, both infrared. (Stretching both sides together takes none.) The bending catches some of the warm ground's infrared, so the gas holds back heat. A hospital monitor shines infrared through a sleeping patient's breath: the infrared that goes missing shows how much of the gas is there.

## The maths

::::: two
::: txt
### 1. The equation

A mass $m$ on a spring with frequency $\omega$ has
$$\hat H=\frac{\hat p^2}{2m}+\frac12m\omega^2x^2 .$$
The stiffness of the spring is $k=m\omega^2$.

### 2. Split it into two factors

Let
$$\hat a=\sqrt{\frac{m\omega}{2\hbar}}\left(x+\frac{i\hat p}{m\omega}\right),\qquad\hat a^\dagger=\sqrt{\frac{m\omega}{2\hbar}}\left(x-\frac{i\hat p}{m\omega}\right).$$
Here $\hat p=-i\hbar\,d/dx$. It acts on everything to its right, so $x\hat p\psi-\hat p(x\psi)=i\hbar\psi$, or $x\hat p-\hat px=i\hbar$ for short. With this, multiplying out gives
$$\hat a\hat a^\dagger-\hat a^\dagger\hat a=1,\qquad\hat H=\hbar\omega\left(\hat a^\dagger\hat a+\tfrac12\right).$$

### 3. A ladder

Suppose $\hat H\psi=E\psi$. Then
$$\hat H(\hat a\psi)=(E-\hbar\omega)(\hat a\psi),\qquad\hat H(\hat a^\dagger\psi)=(E+\hbar\omega)(\hat a^\dagger\psi).$$
So $\hat a$ goes one step down and $\hat a^\dagger$ one step up. All steps are $\hbar\omega$.

### 4. The bottom

The energy is a sum of squares, so it cannot go down for ever. The ladder must end with a state for which $\hat a\psi_0=0$. Then $\hat a^\dagger\hat a$ gives nothing and
$$E_0=\tfrac12\hbar\omega,\qquad E_n=\hbar\omega\left(n+\tfrac12\right).$$
:::

::: txt
### 5. The lowest wave

$\hat a\psi_0=0$ says $x\psi_0+\frac{\hbar}{m\omega}\psi_0'=0$, so
$$\psi_0\propto e^{-m\omega x^2/2\hbar},\qquad\Delta x=\sqrt{\frac{\hbar}{2m\omega}} .$$
A bell curve again, the best shape from the lesson on uncertainty. Its tremble is as small as nature allows.

### 6. Beyond the ends

A ball with energy $\frac12\hbar\omega$ turns back at $x_0=\sqrt{\hbar/m\omega}$. The chance of being further out is
$$\frac{2}{\sqrt\pi}\int_1^\infty e^{-u^2}du=0.157 .$$
About one time in six, the particle is where a ball could not be.

### 7. Carbon monoxide

Measured step: 0.266 eV, so $\omega=4.04\times10^{14}$ per second. The two atoms move against each other with the mass $\mu=m_Cm_O/(m_C+m_O)=1.14\times10^{-26}$ kg. The tremble is
$$\Delta x=\sqrt{\frac{\hbar}{2\mu\omega}}=3.4\ \text{pm},$$
3% of the distance between the atoms. At 300 K, $e^{-0.266/0.02585}=3\times10^{-5}$, so only about three in 100,000 are on the second step.
:::
:::::

### What this picture leaves out

Real bonds are springs only for small stretches. Pull harder and they get softer, the steps move closer together, and in the end the molecule breaks.

## Say it back

Why can the particle on the spring not simply sit still at the bottom?

<details><summary>One possible answer</summary>

Sitting still at the bottom means an exact place and an exact speed at once. A narrower wave has more spread in speed. The lowest state is the best bargain between the two, and it costs half a step.

</details>

::: card
On a spring all steps are equal, and the lowest one still trembles.
:::

## Check yourself

::: quiz
A particle on a spring is in its lowest step. Where are you most likely to find it?

- At the two ends, where it slows down. -> True for an ordinary ball. The lowest quantum state is the opposite.
- In the middle. => The lowest wave is one hump over the middle.
- Anywhere, with equal chance. -> The wave has a clear shape.
:::

::: quiz
You cool the molecule to absolute zero. What do its atoms do?

- They stop. -> Then place and speed would both be exact. No wave allows that.
- They keep a small tremble. => Half a step of energy is always left. It cannot be taken out, because there is no lower state.
- They fall onto each other. -> The bond keeps its length.
:::

::: quiz
Light of 4.7 µm lifts carbon monoxide from its lowest step to the next. Which light lifts it one step more?

- About the same light. => All steps of a spring are equal. (In a real bond they shrink a little.)
- Light of half the wavelength. -> That photon carries twice the energy, enough for two steps.
- Light of a longer wave, since the steps get much closer. -> That happens in an atom. In a bond it shows only near breaking.
:::

## Try it on paper

::::: two
::: txt
**1.** Carbon monoxide takes in light of 4.67 µm. Its two atoms move like one mass of $1.14\times10^{-26}$ kg. How stiff is the bond?

<details><summary>Worked answer</summary>

$\omega=2\pi c/\lambda=4.03\times10^{14}$ per second, so
$$k=\mu\omega^2=1.14\times10^{-26}\times(4.03\times10^{14})^2=1.9\times10^3\ \text{N/m}.$$
It is one of the stiffest bonds there is, a triple one.

</details>
:::

::: txt
**2.** A weight of 1 gram swings on a spring once a second. How large is its tremble on the lowest step?

<details><summary>Worked answer</summary>

$$\Delta x=\sqrt{\frac{\hbar}{2m\omega}}=\sqrt{\frac{1.055\times10^{-34}}{2\times10^{-3}\times6.28}}=9\times10^{-17}\ \text{m}.$$
That is almost twenty times smaller than a proton is wide. The rule holds for weights too, but nobody will ever see it with this one.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 3, [section 7.5](https://openstax.org/books/university-physics-volume-3/pages/7-5-the-quantum-harmonic-oscillator).
- HyperPhysics, [Quantum harmonic oscillator](http://hyperphysics.phy-astr.gsu.edu/hbase/quantum/hosc.html).
- Wikipedia, [Carbon dioxide](https://en.wikipedia.org/wiki/Carbon_dioxide), [Greenhouse gas](https://en.wikipedia.org/wiki/Greenhouse_gas) and [Capnography](https://en.wikipedia.org/wiki/Capnography). Its springs, the heat and the monitor.
- NIST, [Constants of diatomic molecules](https://webbook.nist.gov/cgi/cbook.cgi?ID=C630080&Mask=1000). Carbon monoxide.
- C. Singh and E. Marshman, [Review of student difficulties in upper-level quantum mechanics](https://arxiv.org/abs/1504.02056), 2015. Why the first guess is about the middle and the ends.
- @BOOK The harmonic oscillator (from p. 45).

## Go further

- **Play:** [Molecules and light](https://phet.colorado.edu/en/simulations/molecules-and-light), by PhET. See which molecules answer infrared light.
- **Play:** [One-dimensional states](https://www.falstad.com/qm1d/), by Paul Falstad. Choose the harmonic oscillator.
- **Read:** [Zero-point energy](https://en.wikipedia.org/wiki/Zero-point_energy), Wikipedia. It is why helium never freezes at normal pressure.
