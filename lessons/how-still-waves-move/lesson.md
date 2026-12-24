---
title: How still waves move
topic: superposition and wave packets
time: 30
needs: why-a-small-box-has-steps
colour: ψ=violet Ψ=violet E=cyan
goals:
- Say why one energy stands still and two do not.
- Write how a mixed wave changes with time.
- Work out how often the pattern repeats.
---

::: lead
The nitrogen atom in an ammonia molecule can swing from one side to the other and back, 24 billion times a second. Nothing outside pushes it. Where does such motion come from?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[An electron in a box one nanometre wide, slowed down about a million billion times. Shaded: the chance of finding it. The red dot is the average place, and the curve below shows where it has been. Above the box, a chain molecule about as long, drawn: it is only roughly such a box. *The wave itself* has two parts at every place, a real and an imaginary one, so it is drawn as an arrow round the line of the box. Its length squared is the chance.]{.soft}
:::

::: txt
Set both states to the **same step**. The chance stands still, whatever the step.

**Guess first.** Now mix step 1 with step 2. What will the electron do?

<details><summary>Check your guess</summary>

It swings from side to side. On one side the two waves add up, on the other they cancel. Then the sides change over.

</details>

**One more guess.** Mix step 1 with step 3. Will it swing again?

<details><summary>Check your guess</summary>

It moves, but it does not swing. The chance flows from the middle to both sides and back. The average stays in the middle, because both waves are even about it.

</details>
:::
:::::

## The physics

**Each energy is a clock.** A wave of energy $E$ has a hand that turns $E/h$ times a second. A single hand turning cannot be seen: it does not change the chance anywhere.

**Two clocks can be compared.** Mix two states (a *superposition*) and their hands turn at different rates, so sometimes they point the same way and sometimes opposite ways. *That* changes where the waves add and where they cancel. The pattern repeats at the **difference** of the two rates. You can hear the same thing: two notes that are nearly alike make a slow throb. (What a note travels as: [What waves in sound?](../what-waves-in-sound/index.html))

**Nothing is lost.** The swing does not die down. Left alone, it goes on for ever. The chance of finding each of the two energies stays the same all the time.

::::: two
::: fig
<div id="fig3"></div>

[Ammonia, drawn, not to scale: three hydrogen atoms and one nitrogen. The violet balls show the chance of finding the nitrogen on each side. Slowed down about 50 billion times.]{.soft}
:::

::: txt
**Ammonia does it.** Its nitrogen atom can sit on either side of three hydrogen atoms. The molecule has two energies very close together. Start with the nitrogen on one side, which is a mix of the two, and it swings across and back at their difference. The first atomic clock, shown in 1949, was steered by this rhythm.
:::
:::::

### How a ball comes out of it

::::: two
::: fig
<div id="fig2"></div>

[Mixed around step 15. One trip there and back takes 4 seconds here. In a real box one nanometre wide it takes a third of a femtosecond.]{.soft}
:::

::: txt
At ± 0 there is only one step, and the chance stands still. Mix in a few neighbours and you see a wide blur. Mix **many** and a lump appears, a *wave packet*. It runs to the wall, bounces and runs back, like a ball.

So a moving ball is not a sharp energy. It is a crowd of energies, very close together.

**Watch it for a while.** The lump spreads out and turns into a mess. The clocks are out of step. But their rates are whole-number multiples of one rate, so they must all come together again. Much later, the lump comes back.
:::
:::::

## The maths

::::: two
::: txt
### 1. The law for change

Schrödinger's equation says how any wave changes:
$$i\hbar\,\frac{\partial\Psi}{\partial t}=\hat H\,\Psi .$$
If $\hat H\psi_n=E_n\psi_n$, then $\psi_n(x)\,e^{-iE_nt/\hbar}$ solves it. The equation is linear, so any sum of solutions is one too:
$$\Psi(x,t)=\sum_nc_n\,\psi_n(x)\,e^{-iE_nt/\hbar}.$$
**Each part keeps its own phase.** There is no single $e^{-iEt/\hbar}$ for the whole sum.

### 2. Two parts

With real $a$ and $b$, and $\omega=(E_2-E_1)/\hbar$,
$$|\Psi|^2=a^2\psi_1^2+b^2\psi_2^2+2ab\,\psi_1\psi_2\cos\omega t .$$

### 3. The average place

Here $\langle x\rangle$ is the average of $x$ over many tries. In a box of width $L$, $\psi_n=\sqrt{2/L}\,\sin(n\pi x/L)$. Then
$$\langle x\rangle=\frac L2+2ab\,x_{12}\cos\omega t,\qquad x_{12}=\frac2L\int_0^Lx\sin\frac{\pi x}L\sin\frac{2\pi x}L\,dx .$$
Use $2\sin A\sin B=\cos(A-B)-\cos(A+B)$ and $\int_0^L x\cos\frac{q\pi x}L\,dx=-\frac{2L^2}{q^2\pi^2}$ for odd $q$:
$$x_{12}=\frac1L\left(-\frac{2L^2}{\pi^2}+\frac{2L^2}{9\pi^2}\right)=-\frac{16L}{9\pi^2}=-0.18\,L .$$
For even $q$ the integral is zero. That is why steps 1 and 3 do not swing.
:::

::: txt
### 4. How long it takes

For $L=1$ nm, $E_1=0.376$ eV and $E_2-E_1=3E_1=1.13$ eV. The period is
$$T=\frac h{E_2-E_1}=\frac{4.136\ \text{eV fs}}{1.13\ \text{eV}}=3.7\ \text{fs}.$$

### 5. Energy does not change

$$\langle E\rangle=a^2E_1+b^2E_2,$$
with no time in it. Measure the energy of one electron and you find $E_1$ or $E_2$, never anything between. The chances are $a^2$ and $b^2$, always.

### 6. The ball

Near step $n_0$ neighbouring energies differ by about $2n_0E_1$. All neighbours beat together with the period
$$T=\frac h{2n_0E_1}=\frac{2L}{v},\qquad v=\frac{n_0h}{2mL}.$$
That is the time for a ball of speed $v$ to go there and back. The quantum beat *is* the bounce.

### 7. The return

All energies are $n^2E_1$. After a time $h/E_1$ every phase $e^{-2\pi in^2}$ is 1 again, and the wave is exactly what it was. For a 1 nm box that is 11 fs. For a marble in a shoebox it is far longer than the age of the universe.
:::
:::::

### What this picture leaves out

A real electron with charge that swings gives out light and slowly settles in the lowest state. Here nothing touches it. The box also has perfectly hard walls, which is what makes the return exact.

## Say it back

One sharp energy stands still. How can two of them make something move?

<details><summary>One possible answer</summary>

Each energy only turns a phase, and one phase cannot be seen. With two, the phases turn at different rates. Where the waves add at one moment they cancel at another, so the chance moves about, at the difference of the two rates.

</details>

::: card
One energy stands still. Movement is the beat between energies.
:::

## Check yourself

::: quiz
At the start $\Psi=a\psi_1+b\psi_2$. What is the wave at a later time?

- $\Psi$ times one common factor $e^{-iEt/\hbar}$. -> This is the most common slip, even among advanced students. There is no single $E$ here.
- $a\psi_1e^{-iE_1t/\hbar}+b\psi_2e^{-iE_2t/\hbar}$. => Each part keeps its own clock.
- $\Psi$ times $e^{-t}$, fading away. -> Nothing fades. The electron stays in the box, and the total chance stays 1.
:::

::: quiz
The electron swings from side to side. You measure its energy. What can you get?

- $E_1$ or $E_2$, with chances that never change. => The swing is in the place, not in the energy.
- The average of the two. -> The average over *many* electrons is that. A single one never gives it.
- A value that depends on where it is in its swing. -> The chances for the two energies stay the same at every moment.
:::

::: quiz
Which electron moves like a small ball?

- One with a very sharp, very high energy. -> However high, one energy stands still.
- One with many neighbouring energies mixed. => They add up to a lump, and the lump runs and bounces.
- One in the lowest step. -> That one stands stillest of all.
:::

## Try it on paper

::::: two
::: txt
**1.** An electron in a 1.0 nm box is an equal mix of steps 1 and 3. How often does the pattern repeat? Where is the average place?

<details><summary>Worked answer</summary>

$E_3-E_1=8\times0.376=3.01$ eV, so $T=4.136/3.01=1.4$ fs. Both waves are even about the middle, so the average place stays in the middle.

</details>
:::

::: txt
**2.** An equal mix of steps 2 and 3, now in a box twice as wide, 2.0 nm. How often does the pattern repeat? Does the average place move?

<details><summary>Worked answer</summary>

Energies go as $1/L^2$, so all are four times smaller: $E_3-E_2=5\times0.376/4=0.47$ eV and $T=4.136/0.47=8.8$ fs. It does move. One wave is even about the middle and the other odd, as with steps 1 and 2.

</details>
:::
:::::

## Sources

- R. Fitzpatrick, *Quantum Mechanics*, [Stationary states](https://farside.ph.utexas.edu/teaching/qmech/Quantum/node43.html).
- OpenStax, *University Physics*, volume 3, [section 7.3](https://openstax.org/books/university-physics-volume-3/pages/7-3-the-schrodinger-equation) and [section 7.4](https://openstax.org/books/university-physics-volume-3/pages/7-4-the-quantum-particle-in-a-box).
- P. J. Emigh and others, [Student understanding of time dependence in quantum mechanics](https://doi.org/10.1103/PhysRevSTPER.11.020112), 2015. Why "each part keeps its own phase" is printed in bold above.
- Wikipedia, [Quantum revival](https://en.wikipedia.org/wiki/Quantum_revival).
- NIST, [A brief history of atomic time](https://www.nist.gov/atomic-clocks/brief-history-atomic-time). The ammonia clock.
- @BOOK The rules of quantum theory (from p. 25), stationary states (from p. 31) and the box (from p. 41).

## Go further

- **Play:** [Quantum bound states](https://phet.colorado.edu/en/simulations/quantum-bound-states), by PhET. Mix states and press play.
- **Play:** [One-dimensional states](https://www.falstad.com/qm1d/), by Paul Falstad. Click the small clocks to mix many states.
- **Do:** play two notes that are nearly the same on two phones. The slow throb you hear is the difference of the two rates.
