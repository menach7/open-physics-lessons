---
title: Why a small box has steps
topic: particle in a box
time: 25
needs: two-ways-at-once
colour: ψ=violet
goals:
- Say why a trapped wave can only have certain energies.
- Work out the energies of an electron in a box.
- Predict what a smaller box does to the steps.
---

::: lead
Lock an electron in a box a billionth of a metre wide. It can no longer have any energy it likes. It must stand on one of a set of steps. Where do the steps come from?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[The curve is the electron's wave, started at the left wall. The box has walls that nothing can pass. The ladder on the right shows the energies that fit. Above the box: a molecule whose outer electrons can run from one end to the other but not beyond, about 0.14 nm for each bond. It is only roughly such a box.]{.soft}
:::

::: txt
The wave has to be zero at both walls. It starts at zero on the left. **Slide the energy** and look for a value where it also reaches zero on the right.

**Guess first.** Is there a wave that fits with zero energy?

<details><summary>Check your guess</summary>

No. The wave must rise from one wall and come back down at the other. The longest wave that does this is one hump, and it already has energy. The electron can never sit still.

</details>

**One more guess.** Make the box half as wide. What happens to the steps?

<details><summary>Check your guess</summary>

They become four times as high, and the gaps between them four times as wide. A tighter fit costs more.

</details>
:::
:::::

## The physics

**A particle is described by a wave.** A shorter wave means more momentum (mass times speed), and so more energy.

**Walls choose the waves.** Only a whole number of half waves fits between two walls, just as on a guitar string. Every other wave cancels itself. A wave that does fit stays in place: it is a *standing wave*.

**So walls choose the energies.** This is all that "quantised" means here. Nothing about the electron itself comes in steps. The box does it.

### The quantum dot

A *quantum dot* is a crystal a few billionths of a metre across, a box for its electrons. Make it smaller and the steps move apart, as a tighter fit costs more. An electron drops further and gives bluer light: same material, smaller piece, bluer glow. Some screens use dots that turn blue light into clean green and red.

A real dot is boxed in three directions, not one, and its material adds a fixed amount of energy to every drop. Their discovery won the 2023 Nobel Prize in Chemistry.

### Where in the box is it?

::::: two
::: fig
<div id="fig2"></div>
:::

::: txt
On the lowest step, the *ground state*, the electron is most likely in the middle. On the second step the middle is the one place where it is *never* found.

**Now raise the step number.** The humps crowd together. Look at any wide piece of the box and the chance is the same everywhere. That is what you expect of a ball bouncing back and forth. Large steps lead back to everyday physics.
:::
:::::

## The maths

::::: two
::: txt
### 1. The equation between the walls

Inside the box nothing pushes, so Schrödinger's equation for energy $E$ is
$$-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2}=E\psi .$$
With $k=\sqrt{2mE}/\hbar$ its solutions are $\psi=A\sin kx+B\cos kx$.

### 2. The walls

The chance of being inside a wall is zero, and $\psi$ has no jumps, so $\psi(0)=\psi(L)=0$. The first gives $B=0$. The second gives
$$\sin kL=0\quad\Rightarrow\quad k_n=\frac{n\pi}{L},\qquad n=1,2,3,\dots$$
$n=0$ is no wave at all, and $-n$ is the same wave upside down.

### 3. The steps

$$E_n=\frac{\hbar^2k_n^2}{2m}=\frac{h^2}{8mL^2}\,n^2=0.376\ \text{eV}\times\frac{n^2}{(L/\text{nm})^2}.$$
From step 1 to step 2 in a 1 nm box takes $3\times0.376=1.13$ eV, which is infrared light.

### 4. The size of the wave

The electron is somewhere, so $\int_0^L A^2\sin^2(k_nx)\,dx=A^2L/2=1$ and
$$\psi_n=\sqrt{\frac2L}\,\sin\frac{n\pi x}{L}.$$
:::

::: txt
### 5. Different steps do not overlap

For $n\neq m$, use $2\sin a\sin b=\cos(a-b)-\cos(a+b)$:
$$\int_0^L\psi_n\psi_m\,dx=\frac1L\int_0^L\left[\cos\frac{(n-m)\pi x}{L}-\cos\frac{(n+m)\pi x}{L}\right]dx=0 .$$
Each term is a sine that vanishes at both ends. This is why an electron on one step has no chance of being found on another.

### 6. Why it cannot sit still

On step 1 the mean position is $L/2$ and
$$\langle x^2\rangle=\frac2L\int_0^Lx^2\sin^2\frac{\pi x}{L}dx=L^2\left(\frac13-\frac1{2\pi^2}\right),$$
where $\langle x^2\rangle$ means the average of $x^2$ over many tries,
so $\Delta x=L\sqrt{\tfrac1{12}-\tfrac1{2\pi^2}}=0.181\,L$. The mean momentum is zero, and all the energy is motion, so $\langle p^2\rangle=2mE_1=(\pi\hbar/L)^2$. That gives $\Delta p=\pi\hbar/L$. Together,
$$\Delta x\,\Delta p=0.568\,\hbar\;>\;\tfrac12\hbar .$$
The lowest step is close to the limit that the uncertainty principle allows. Squeeze $\Delta x$ and $\Delta p$ has to grow, and energy with it.

### 7. The even spread at high steps

$$|\psi_n|^2=\frac1L\left(1-\cos\frac{2n\pi x}{L}\right).$$
Averaged over one wiggle, the cosine is gone and $1/L$ is left: the same everywhere.
:::
:::::

### What this picture leaves out

Real walls are not infinitely high. The wave then leaks a little into them, the steps sit slightly lower, and only a few of them exist. [Through the wall](../through-the-wall/index.html) follows the wave into the wall.

## Say it back

Where do the energy steps come from, if the electron itself has none?

<details><summary>One possible answer</summary>

From the walls. The wave has to be zero at both, so only a whole number of half waves fits. Each of those waves has its own energy, and nothing in between is allowed.

</details>

::: card
Trap a wave and only some waves fit. Smaller trap, bigger steps.
:::

## Check yourself

::: quiz
Why can an electron in a box never have zero energy?

- There is always a little heat. -> This holds even with no heat at all. It is about the wave, not the temperature.
- A wave that is zero at both walls must bend, and bending costs energy. => With zero energy the wave would be flat. Flat and zero at the walls means no wave and no electron.
- The walls keep pushing it. -> The walls only hold it in. Between them it feels no force.
:::

::: quiz
In step 2 the electron is never found at the middle. How does it get from one side to the other?

- It does not travel. Its wave is on both sides at once. => In a state of definite energy the chance stands still. "Going across" is a picture for a small ball, not for this.
- It jumps over the middle. -> The chance does not move or jump. The wave is on both sides all the time.
- It never crosses. It stays on the side where it started. -> Then it would be found on one side only. It is found on either side equally often.
:::

::: quiz
Does energy always come in steps in quantum physics?

- Yes, always. -> An electron flying freely can have any energy. The steps come from being trapped.
- Only when the electron is trapped. => The walls, or the pull of a nucleus, allow only waves that fit.
- Only inside atoms. -> Any trap will do: a box, a molecule, a thin layer in a chip.
:::

## Try it on paper

::::: two
::: txt
**1.** An electron sits in a box 0.50 nm wide. What light does it give out when it drops from step 2 to step 1?

<details><summary>Worked answer</summary>

$E_1=0.376/0.50^2=1.50$ eV. The drop is $(4-1)E_1=4.51$ eV, so $\lambda=1239.8/4.51=275$ nm, in the ultraviolet.

</details>
:::

::: txt
**2.** A dye molecule holds six loose electrons in a chain about 1.0 nm long. Two fit on each step (you will see why in *No two alike*). Which colour does it take in most easily?

<details><summary>Worked answer</summary>

Six electrons fill steps 1, 2 and 3. The smallest jump goes from 3 to 4:
$$(16-9)\times0.376\ \text{eV}=2.63\ \text{eV},\qquad\lambda=471\ \text{nm}.$$
It takes in blue, so it looks yellow or orange. Longer chains take in longer waves. This is a rough model, but real dyes follow the trend.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 3, [section 7.4](https://openstax.org/books/university-physics-volume-3/pages/7-4-the-quantum-particle-in-a-box).
- R. Fitzpatrick, *Quantum Mechanics*, [Particle in a box](https://farside.ph.utexas.edu/teaching/qmech/Quantum/node65.html).
- Wikipedia, [Quantum dot](https://en.wikipedia.org/wiki/Quantum_dot). Size and colour, and the 2023 prize.
- Wikipedia, [Quantum dot display](https://en.wikipedia.org/wiki/Quantum_dot_display). Green and red from blue light.
- @BOOK A particle in a box (from p. 41).

## Go further

- **Play:** [Quantum bound states](https://phet.colorado.edu/en/simulations/quantum-bound-states), by PhET. Walls of any height, and two boxes side by side.
- **Play:** [One-dimensional states](https://www.falstad.com/qm1d/), by Paul Falstad. Mix the steps and watch the electron slosh.
- **Watch:** [Quantum Physics I](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/), by Barton Zwiebach, MIT.
