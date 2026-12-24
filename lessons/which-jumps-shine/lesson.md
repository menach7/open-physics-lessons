---
title: Which jumps shine
topic: selection rules
time: 25
needs: how-atoms-make-light
colour: ψ=violet
goals:
- Use the rules for ℓ and m to tell bright jumps from dark ones.
- Say where the rules come from.
- Predict whether the charge swings up and down or goes round.
---

::: lead
The green of the polar lights comes from oxygen atoms that wait most of a second before they shine. An ordinary jump takes a few billionths of a second. Why can some jumps hardly shine? The shapes of the two states tell.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Equal parts of two states, direction only. A longer reach means the electron is more likely to be found that way (reach is the square root of the chance). Left: averaged round the axis. Right: averaged over height. The red arrow is the average direction. The second state is taken to be the higher one.]{.soft}
:::

::: txt
Pick a first and a second state. The letters give $\ell$: s is 0, p is 1, d is 2. The red arrow shows whether the cloud leans to one side.

**Guess first.** Choose *s* and *d, m = 0*. The shape changes a lot. Does it shine?

<details><summary>Check your guess</summary>

No. The cloud gets longer and shorter at both ends together. Its centre never moves, so nothing swings.

</details>

**One more guess.** Choose *s* and *p, m = 1*. Where will the arrow go?

<details><summary>Check your guess</summary>

Round in a circle, always the same length. Light sent out along the axis is circularly polarised.

</details>
:::
:::::

## The physics

**Two states lean if they disagree.** One state alone is the same on opposite sides, so its centre does not swing. Mix two, and on one side the waves can add while on the other they cancel. This needs one wave that keeps its sign when you go to the opposite side, and one that changes it. So $\ell$ must go from even to odd, or back.

It is like a small boat: shift your weight from side to side and it makes ripples. Stretch both arms out at once and it hardly makes any.

**One step at a time.** The lean is a simple shape: one side heavy, one side light. It can bridge only a difference of one, so $\ell$ changes by exactly 1 and $m$ by 0, 1 or −1. Rules like these are called *selection rules*.

- $m$ stays the same: the centre goes **up and down** along the axis.
- $m$ changes by one: the centre goes **round** the axis.

::::: two
::: fig
<div id="fig3"></div>

[The polar light, drawn. The heights are rough: they change from night to night.]{.soft}
:::

::: txt
**Back to the green light.** Oxygen has eight electrons, but the same symmetry rules it. The two states of its green jump look alike from opposite sides, like *s* and *d* in the first figure, so their mix cannot lean. Only a much weaker kind of light can leave, after a long wait. Low down, where the air is dense, another particle hits the atom first and takes the energy. So the green glow comes from high up.
:::
:::::

### Every pair at once

::::: two
::: fig
<div id="fig2"></div>

[The number is how far the average direction swings, out of 1, for equal parts of the two states.]{.soft}
:::

::: txt
The empty squares are the dark pairs. Such a jump can still happen, but slowly. In hydrogen, 2p lasts 1.6 billionths of a second. 2s has no lower p state to go to, and lasts about a tenth of a second.

### Three traps

**A cloud that changes shape need not shine.** Look at the centre, not at the shape.

**The same energy means no beat.** In simple hydrogen, mix 2s and 2p and the cloud leans by 3 Bohr radii and *stays* there. An electric field makes such mixes, and this splits hydrogen's second level strongly.

**A film run backwards looks right but is not.** An up-and-down swing looks the same. A circle goes round the wrong way, and the light would have the wrong handedness. The sign in $e^{-iEt/\hbar}$ matters.
:::
:::::

### Molecules do it too

The same shapes describe a molecule that tumbles end over end. If one end is slightly positive, the lean is a real swinging charge. Carbon monoxide going from $\ell=1$ to $\ell=0$ sends out waves at 115.3 GHz, 2.6 mm long. Astronomers use them to map the cold clouds where stars form.

## The maths

::::: two
::: txt
### 1. What has to be worked out

Mix $\Psi=\tfrac1{\sqrt2}\left(\psi_1+\psi_2e^{-i\omega t}\right)$. The centre is
$$\langle\mathbf r\rangle=\tfrac12\langle\mathbf r\rangle_1+\tfrac12\langle\mathbf r\rangle_2+\mathrm{Re}\left(e^{-i\omega t}\int\psi_1^*\,\mathbf r\,\psi_2\,d^3r\right).$$
Here $\langle\mathbf r\rangle$ is the average of $\mathbf r$ over many tries. Everything depends on the last integral.

### 2. Opposite sides

Under $\mathbf r\to-\mathbf r$ a state with angular number $\ell$ is multiplied by $(-1)^\ell$, and $\mathbf r$ by $-1$. The integral therefore equals $(-1)^{\ell_1+\ell_2+1}$ times itself. It is zero unless $\ell_1+\ell_2$ is odd. With $\psi_1=\psi_2$ it is always zero: one state never leans.

### 3. Round the axis

The height is $z=r\cos\theta$, and the sideways parts combine to $x\pm iy=r\sin\theta\,e^{\pm i\varphi}$. The $\varphi$ integral is
$$\int_0^{2\pi}e^{i(m_2-m_1+q)\varphi}\,d\varphi=\begin{cases}2\pi&m_1=m_2+q\\0&\text{otherwise,}\end{cases}$$
with $q=0$ for $z$ and $q=\pm1$ for $x\pm iy$. That is the rule for $m$.

### 4. Up and down

For $m=0$ the shapes are Legendre polynomials, and
$$(2\ell+1)\,x\,P_\ell=(\ell+1)P_{\ell+1}+\ell P_{\ell-1},\qquad x=\cos\theta .$$
Multiplying by $\cos\theta$ gives only the neighbours $\ell\pm1$. All other overlaps vanish.
:::

::: txt
### 5. How far it leans

With normalised shapes, for any $m$,
$$\langle\ell{+}1,m|\cos\theta|\ell,m\rangle=\sqrt{\frac{(\ell+1)^2-m^2}{(2\ell+1)(2\ell+3)}} .$$
The sign with two states and $\cos\theta$ between them, [read like any bra-ket](../a-name-for-a-state/index.html), is the overlap of the first with $\cos\theta$ times the second.
For s and p with $m=0$ this is $1/\sqrt3=0.577$, so
$$\langle\cos\theta\rangle=0.577\cos\omega t .$$
For s and p with $m=1$ the matrix element of $\sin\theta e^{i\varphi}$ has size $\sqrt{2/3}$, and
$$\langle x+iy\rangle/r=\tfrac12\sqrt{\tfrac23}\,e^{i\omega t}=0.408\,e^{i\omega t}$$
up to a fixed sign: a circle, counter-clockwise when the upper state has $m=+1$.

### 6. Put the distance back

In a real atom the integral over $r$ multiplies the angular part. For 1s and 2p,
$$\int_0^\infty R_{1s}\,r\,R_{2p}\,r^2dr=\frac{128\sqrt6}{243}\,a_0=1.290\,a_0,$$
and $1.290\times0.577=0.745$ Bohr radii, the swing found in [How an atom makes light](../how-atoms-make-light/index.html).

### 7. A tumbling molecule

Its energies are $E_\ell=B\,\ell(\ell+1)$, so
$$hf=E_{\ell+1}-E_\ell=2B(\ell+1).$$
The lines are evenly spaced. For carbon monoxide $B/h=57.6$ GHz, and the first line is at twice that.
:::
:::::

### What this picture leaves out

Spin is ignored. It splits the lines slightly and adds its own rules. And as before, an atom left alone in one state still shines, because light itself has to be treated by quantum theory. The integral in step 1 decides that case too, so the rules stay the same.

## Say it back

Why can an s state and a d state not make ordinary light together?

<details><summary>One possible answer</summary>

Both have the same sign on opposite sides of the atom. So wherever they add, they also add on the other side. The cloud changes shape but does not lean, and a charge whose centre stays still is a poor antenna.

</details>

::: card
Two states shine together only if their mix leans to one side: ℓ changes by one.
:::

## Check yourself

::: quiz
Mix *s* with *d, m = 0*. The shape changes a lot. Why is it dark?

- The top and the bottom change together, so the centre stays put. => Both states look the same upside down. Their mix cannot lean.
- The two energies are too close. -> The rule is about shapes. It holds whatever the energies are.
- A *d* state is too large. -> Size does not decide it. *p* with *d* shines.
:::

::: quiz
An electron is in a *d* state (ℓ = 2). Which lower state can it reach quickly by sending out light?

- The lowest one, 1*s*, since that is the largest drop. -> ℓ would change by two. The centre of that mix stays put.
- A *p* state. => ℓ changes by one, so the mix leans and swings.
- Any lower state. -> The energy would allow it, but most mixes do not swing.
:::

::: quiz
Physicists call a dark jump "forbidden". What does that mean?

- It can never happen. -> It can, in other ways: a weaker kind of light, two photons, or a bump from another atom.
- It would break the conservation of energy. -> Energy is fine. The light simply has no swinging centre to come from.
- It is far slower than an allowed one. => The 2s state of hydrogen lasts about a tenth of a second. The 2p state lasts 1.6 billionths.
:::

## Try it on paper

::::: two
::: txt
**1.** An atom of hydrogen is in a state with $n=3$. Which lower states can it reach with ordinary light from 3s, from 3p and from 3d?

<details><summary>Worked answer</summary>

$\ell$ must change by exactly one. From 3s: only 2p. From 3p: 2s or 1s. From 3d: only 2p.

</details>
:::

::: txt
**2.** A carbon monoxide molecule that turns end over end has energies $BJ(J+1)$. Its first line, $J=1\to0$, is at 115.27 GHz. Where is $J=2\to1$?

<details><summary>Worked answer</summary>

The first line is $2B$. The second is $6B-2B=4B$, twice as much: 230.5 GHz, a wavelength of 1.3 mm. Radio telescopes map cold gas with both lines.

</details>
:::
:::::

## Sources

- R. Fitzpatrick, *Quantum Mechanics*, [Selection rules](https://farside.ph.utexas.edu/teaching/qmech/Quantum/node121.html) and [Transitions in hydrogen](https://farside.ph.utexas.edu/teaching/qmech/Quantum/node122.html).
- Wikipedia, [Table of spherical harmonics](https://en.wikipedia.org/wiki/Table_of_spherical_harmonics) (the shapes), [Stark effect](https://en.wikipedia.org/wiki/Stark_effect) (hydrogen in an electric field) and [Rotational spectroscopy](https://en.wikipedia.org/wiki/Rotational_spectroscopy) (molecules).
- OpenStax, *University Physics*, volume 3, [section 8.5](https://openstax.org/books/university-physics-volume-3/pages/8-5-atomic-spectra-and-x-rays). The rule for $\ell$.
- Wikipedia, [Aurora](https://en.wikipedia.org/wiki/Aurora). The green and red of the polar lights, their waiting times, and why dense air stops them.
- NIST Atomic Spectra Database, [the green line of oxygen](https://physics.nist.gov/cgi-bin/ASD/lines1.pl?spectra=O+I&low_w=557&upp_w=558&unit=1&format=1&line_out=0&en_unit=1&output=0&A_out=0&f_out=on&show_av=2&allowed_out=1&forbid_out=1&conf_out=on&term_out=on&J_out=on). Its two states and how weak the jump is.
- @BOOK Angular momentum (from p. 53).

## Go further

- **Play:** [Atomic dipole transitions](https://www.falstad.com/qmatomrad/), by Paul Falstad. Try an allowed and a dark pair.
- **Play:** [Molecules and light](https://phet.colorado.edu/en/simulations/molecules-and-light), by PhET. Microwaves make some molecules turn and leave others alone.
- **Watch:** [Lifetimes and selection rules](https://ocw.mit.edu/courses/8-06-quantum-physics-iii-spring-2018/resources/l13-3-einsteins-b-and-a-coefficients-determined/), by Barton Zwiebach, MIT.
