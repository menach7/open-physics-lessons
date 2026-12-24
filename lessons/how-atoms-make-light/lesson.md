---
title: How an atom makes light
topic: how atoms emit light
time: 30
needs: the-shape-of-an-atom how-still-waves-move
colour: ψ=violet Ψ=violet
goals:
- Say why the cloud of an atom at one energy stands still.
- Work out the colour from two energies.
- Tell a mix that shines from one that stays dark.
---

::: lead
A neon sign glows orange-red, some street lamps yellow: each kind of atom has its own colours. Yet an atom at one energy has an electron cloud that stands still. So how can it shine?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[A slice through the atom, 14 Bohr radii wide. Stronger colour means the electron is more likely to be there (the strength of the colour is the square root of the probability, so faint parts show). The red dot is the centre of the cloud. The curve is its height. The *1s + 2p* swing really takes 0.41 femtoseconds; here it takes 4 seconds. Left: a hydrogen lamp, drawn, not to scale. Its pink glow comes from other jumps than this one. Glass and air stop its ultraviolet, hence the special window and the empty tube. A real atom left in *2p* does not stay: it soon slides into such a mix by itself, and shines.]{.soft}
:::

::: txt
In the names 1s and 2p the number is $n$, which sets the energy. The letter gives $\ell$, which counts the flat cuts and cones: s is 0, p is 1.

**Guess first.** Choose *1s*, then *2p*. Will either cloud move?

<details><summary>Check your guess</summary>

No. Each one is a state of definite energy, and its cloud stands still. That is why it is called a stationary state.

</details>

Now choose *1s + 2p*. The electron is in both states at once: the lowest one, 1s, and a higher one, 2p, called an *excited state*. On one side of the nucleus the two waves add up; on the other side they cancel. The sides swap, over and over, and the cloud sloshes up and down.

A charge that swings back and forth is an antenna. It sends out light at the frequency of the swing.

**One more guess.** What will *1s + 2s* do? Will it shine?

<details><summary>Check your guess</summary>

The cloud breathes in and out, but equally in every direction. Its centre never leaves the nucleus, so no charge swings from side to side, and there is no light of this kind.

</details>
:::
:::::

## The physics

Three ideas are enough.

**One energy, a still cloud.** A state of energy $E$ changes in time only through its *phase*, which turns like the hand of a clock. That hand drops out when you work out where the electron is likely to be.

**Two energies, a beat.** Two states turn their phases at different rates. Their overlap goes in and out of step at the difference of the two rates, just as two close musical notes make a beat. The beat frequency is $(E_2 - E_1)/h$, which is exactly the frequency of the light.

**Only lopsided beats shine.** The strongest kind of light needs the centre of the charge to move. This happens only between states whose shapes differ in the right way: $\ell$ must change by exactly 1, and $m$ by 0 or 1 in size. These are the *selection rules*.

**Each atom, its own colours.** Every kind of atom has its own set of energies, and so its own colours. That is why starlight can tell what a star is made of. Helium was seen this way in sunlight, in 1868, before it was found on Earth.

### Two more swings

::::: two
::: fig
<div id="fig2"></div>
:::

::: txt
**Round instead of up and down.** Choose *1s + 2p, m = 1*. You are now looking down on the atom from above. When $m$ changes by 1, the centre of the cloud goes round in a circle. Seen from above, the light is *circularly polarised*: its direction of vibration goes round, like the centre of the cloud.

**Red instead of ultraviolet.** Choose *2p + 3d*. The two energies are closer, 1.89 eV apart instead of 10.20 eV, so the real beat is slower: 2.2 femtoseconds. The wave is longer, 656 nm. This is the red line in the *spectrum* of a hydrogen lamp, its light sorted by colour.

**What if** the two states had the same energy? Then there is no beat, the cloud stands still, and no light comes out.

[Every choice takes 4 seconds on screen, whatever its real speed. The *2p + 3d* picture is 28 Bohr radii wide, because these states are larger.]{.soft}
:::
:::::

## The maths

::::: two
::: txt
### 1. One state stands still

A state of definite energy is
$$\Psi_n(\mathbf r,t)=\psi_n(\mathbf r)\,e^{-iE_nt/\hbar}.$$
Its probability density is
$$|\Psi_n|^2=\psi_n^*\psi_n\,e^{+iE_nt/\hbar}e^{-iE_nt/\hbar}=|\psi_n|^2,$$
with no time left in it.

### 2. Two states beat

Mix two states with real amplitudes $a$ and $b$, where $a^2+b^2=1$:
$$\Psi=a\,\psi_1e^{-iE_1t/\hbar}+b\,\psi_2e^{-iE_2t/\hbar}.$$
For real $\psi_1$ and $\psi_2$, multiplying out $\Psi^*\Psi$ gives
$$|\Psi|^2=a^2\psi_1^2+b^2\psi_2^2+2ab\,\psi_1\psi_2\cos(\omega t),\qquad \omega=\frac{E_2-E_1}{\hbar}.$$
Only the last term moves.

### 3. The centre of the cloud

The signs $\langle\ \rangle$ mean the average over many tries. The mean height is $\langle z\rangle=\int z\,|\Psi|^2\,d^3r$. For 1s and 2p, $\psi_1^2$ and $\psi_2^2$ are the same above and below the nucleus, while $z$ changes sign, so the first two terms give zero. What is left is
$$\langle z\rangle(t)=2ab\,z_{12}\cos(\omega t),\qquad z_{12}=\int\psi_1\,z\,\psi_2\,d^3r.$$
The same argument gives the rule for $\ell$. A state has parity $(-1)^\ell$ and $z$ is odd, so $z_{12}=0$ unless one $\ell$ is even and the other odd. That rules out 1s + 2s. The angular integral narrows it further, to a change of exactly 1.
:::

::: txt
### 4. How far it swings

With $a_0$ the Bohr radius and $z=r\,\cos\theta$,
$$\psi_{1s}=\frac{e^{-r/a_0}}{\sqrt{\pi a_0^3}},\qquad \psi_{2p}=\frac{1}{4\sqrt{2\pi a_0^3}}\,\frac{r}{a_0}\,e^{-r/2a_0}\cos\theta.$$
The integral splits into a radial and an angular part:
$$z_{12}=\frac{1}{4\sqrt2\,\pi a_0^4}\int_0^\infty r^4e^{-3r/2a_0}\,dr\;\int\cos^2\theta\,d\Omega.$$
The two parts are
$$\int_0^\infty r^4e^{-3r/2a_0}dr=4!\left(\frac{2a_0}{3}\right)^5=\frac{256}{81}\,a_0^5,\qquad \int\cos^2\theta\,d\Omega=\frac{4\pi}{3}.$$
Together,
$$z_{12}=\frac{128\sqrt2}{243}\,a_0\approx0.745\,a_0.$$
In an equal mix $2ab=1$, so the centre swings by about three quarters of a Bohr radius each way.

### 5. The colour

Hydrogen's energies are $E_n=-13.61\ \text{eV}/n^2$. From 2p to 1s,
$$\lambda=\frac{hc}{E_2-E_1}=\frac{1239.8\ \text{eV nm}}{10.20\ \text{eV}}\approx121.5\ \text{nm},$$
which is ultraviolet. (The measured line is at 121.57 nm. The small difference comes from the nucleus, which is heavy but not fixed.) From 3d to 2p the gap is 1.89 eV and $\lambda\approx656$ nm: the red line of a hydrogen lamp.

### 6. How long it takes

Quantum theory of light gives the rate of emission (stated here, not derived):
$$A=\frac{\omega^3e^2z_{12}^2}{3\pi\varepsilon_0\hbar c^3}\approx6.3\times10^8\ \text{s}^{-1}.$$
The 2p state lasts about $1/A=1.6$ ns, long enough for about four million swings.
:::
:::::

### What this picture leaves out

An atom left alone in the pure 2p state has no swinging centre, yet it still emits. To explain that, light itself must be treated by quantum theory. The atom and its light then share the change of energy, and $z_{12}$ still sets the rate. The sloshing cloud gives the right frequency, the right direction and the right rules, but it is not the whole story.

## Say it back

Why does an atom in one energy state not shine like an antenna, while a mix of two can?

<details><summary>One possible answer</summary>

One state has a fixed cloud. Two states beat at the difference of their energies divided by $h$. If their shapes make the beat lopsided, the centre of the charge swings, and a swinging charge sends out light at that frequency.

</details>

::: card
Light from an atom has the frequency of the beat between two of its states.
:::

## Check yourself

::: quiz
An atom sits in the 2p state. What changes with time?

- The electron goes round the nucleus. -> The cloud has a shape, and the shape stands still, even in states where the wave goes round.
- Nothing that you could see. => Only a phase turns, and it drops out of the chance.
- The cloud shrinks slowly towards the nucleus. -> In this picture a state of definite energy keeps its shape. (In the end the atom gives out light and drops to 1s, but the cloud does not creep inwards.)
:::

::: quiz
The mix *1s + 2s* breathes in and out. Why does it not shine like *1s + 2p*?

- Its two energies are equal. -> They differ by just as much as those of 1s and 2p. The breathing shows that.
- It moves too slowly. -> It has the same rhythm as 1s + 2p.
- The centre of the cloud never moves. => A breathing ball looks the same from outside. Only a swinging centre works as an antenna.
:::

::: quiz
What sets the colour of the light?

- How far the cloud swings. -> That sets how *fast* the light comes out, not its colour.
- The difference between the two energies. => Divide it by $h$ and you have the frequency of the swing and of the light.
- The number of electrons in the lamp. -> More atoms give more light of the same colour.
:::

## Try it on paper

::::: two
::: txt
**1.** What colour does hydrogen give when it goes from $n=4$ to $n=2$?

<details><summary>Worked answer</summary>

$$13.61\left(\frac14-\frac1{16}\right)=2.55\ \text{eV},\qquad\lambda=\frac{1239.8}{2.55}=486\ \text{nm}.$$
Blue-green. Astronomers see this line in many stars.

</details>
:::

::: txt
**2.** The 2p state lasts 1.6 ns. A swing that lasts a time $\tau$ has a frequency spread of about $1/(2\pi\tau)$. How sharp is the colour?

<details><summary>Worked answer</summary>

$1/(2\pi\times1.6\times10^{-9})=1.0\times10^8$ Hz. The light itself has $2.5\times10^{15}$ Hz. The colour is sharp to about one part in 25 million.

</details>
:::
:::::

## Sources

- R. Fitzpatrick, *Quantum Mechanics*, [Transitions in Hydrogen](https://farside.ph.utexas.edu/teaching/qmech/Quantum/node122.html). The size of the 2p to 1s dipole, the emission rate and the 1.6 ns lifetime.
- OpenStax, *University Physics*, volume 3, [section 8.1](https://openstax.org/books/university-physics-volume-3/pages/8-1-the-hydrogen-atom) (hydrogen states) and [section 8.5](https://openstax.org/books/university-physics-volume-3/pages/8-5-atomic-spectra-and-x-rays) (spectra and the rule for $\ell$).
- NIST, [Strong Lines of Hydrogen](https://pml.nist.gov/PhysRefData/Handbook/Tables/hydrogentable2.htm). Measured wavelengths: 121.57 nm and 656.28 nm.
- Wikipedia, [Neon lamp](https://en.wikipedia.org/wiki/Neon_lamp), [Sodium-vapor lamp](https://en.wikipedia.org/wiki/Sodium-vapor_lamp), [Spectral line](https://en.wikipedia.org/wiki/Spectral_line) and [Helium](https://en.wikipedia.org/wiki/Helium). The colours of atoms, and what they tell.
- @BOOK Stationary states (from p. 31) and the hydrogen atom (from p. 60).

## Go further

- **Play:** [Atomic dipole transitions](https://www.falstad.com/qmatomrad/), by Paul Falstad. Shine a wave on an atom and watch it climb from 1s to 2p and back.
- **Play:** [Models of the Hydrogen Atom](https://phet.colorado.edu/en/simulations/models-of-the-hydrogen-atom), by PhET. Compare the old pictures of the atom with the quantum one.
- **Watch:** [Lifetimes and selection rules](https://ocw.mit.edu/courses/8-06-quantum-physics-iii-spring-2018/resources/l13-3-einsteins-b-and-a-coefficients-determined/), by Barton Zwiebach, MIT. The step this lesson leaves out: where the emission rate comes from.
- **Read:** *The Feynman Lectures on Physics*, volume III, [chapter 7](https://www.feynmanlectures.caltech.edu/III_07.html). Stationary states, and how amplitudes change in time.
- **Read:** D. J. Griffiths and D. F. Schroeter, *Introduction to Quantum Mechanics*, 3rd edition. The chapter on quantum dynamics derives emission and the selection rules in full.
