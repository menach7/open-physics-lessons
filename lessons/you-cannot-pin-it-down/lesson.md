---
title: You cannot pin it down
topic: the uncertainty principle
time: 30
needs: two-ways-at-once
colour: ψ=violet x=violet v=cyan k=cyan p=cyan
goals:
- Say why a small place means a wide range of speeds.
- Work out the least spread in speed for a given size.
- Explain why an atom does not collapse.
---

::: lead
You can make the wave of an electron as small as you like. But there is a price. The smaller the place, the less its speed is settled. No better tool will get you round this.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Top: the wave, and the chance of finding the electron (shaded). Below: how likely each speed is, to the left or to the right. Both are worked out from the same wave, and each thick bar reaches one uncertainty to either side of the middle. The small cloud is a hydrogen atom on the same scale; dashed, the typical speed of its electron.]{.soft}
:::

::: txt
The wave sits in one place. Below it you see the speeds it is made of.

**Guess first.** Make the wave narrower. What happens to the speeds?

<details><summary>Check your guess</summary>

They spread out. Half the width gives twice the spread of speeds. Multiply the two and you always get the same number.

</details>

**One more guess.** Choose **two lumps**. Can you beat the smallest product this way?

<details><summary>Check your guess</summary>

No. It gets larger. The single smooth bell is the best there is. Every other shape does worse.

</details>
:::
:::::

## The physics

**One speed means an endless wave.** For an electron, the wavelength tells the speed. A wave with one exact wavelength goes on for ever, so it says nothing about *where*.

**A small place needs many waves.** To make a wave that lives in one spot, add many wavelengths. They agree at the spot and cancel everywhere else. The smaller the spot, the wider the range of wavelengths, and so of speeds.

**This is about the electron, not about our tools.** Looking at an electron does disturb it, but that is not the point. No wave has a sharp place *and* a sharp speed, so there is nothing for a better tool to find.

**Why an atom does not collapse.** The nucleus pulls the electron in. Squeeze it closer and its speeds spread, so its energy of motion grows faster than the pull pays back. The atom has the size where the total is smallest.

**The same rule for light.** A short flash must hold many colours. Send more flashes each second down a fibre and each must be shorter, so they need a wider band of colours.

### A wave left alone spreads

::::: two
::: fig
<div id="fig2"></div>

[One femtosecond is a millionth of a billionth of a second. The dashed curve is the wave at the start.]{.soft}
:::

::: txt
A wave made of many speeds cannot stay together. Its fast parts run ahead and its slow parts fall behind.

Start with a **narrow** wave and it spreads quickly. Start with a **wide** one and it hardly changes, but it was wide to begin with. In between there is a best choice.

**What if** it were a grain of dust? It is so heavy that its speed is uncertain by next to nothing. That is why nobody noticed this in a stone.
:::
:::::

## The maths

::::: two
::: txt
### 1. What spread means

Let $\psi(x)$ be the wave, centred so that the mean place and mean speed are zero. The spreads are
$$\Delta x^2=\int x^2|\psi|^2dx,\qquad\Delta k^2=\int\left|\frac{d\psi}{dx}\right|^2dx .$$
The second one follows from $\psi=\int\phi(k)\,e^{ikx}dk/\sqrt{2\pi}$: each slope brings down a factor $ik$. Momentum is $p=\hbar k$.

### 2. The limit in three lines

For any real number $s$, a sum of squares cannot be negative:
$$0\le\int\left|x\psi+s\,\frac{d\psi}{dx}\right|^2dx=\Delta x^2+s\int x\,\frac{d|\psi|^2}{dx}\,dx+s^2\Delta k^2 .$$
Integrate the middle term by parts. It gives $-s\int|\psi|^2dx=-s$. So
$$\Delta x^2-s+s^2\Delta k^2\ge0\quad\text{for every }s .$$
A parabola that never goes below zero has $1-4\,\Delta x^2\Delta k^2\le0$, and with $p=\hbar k$
$$\Delta x\,\Delta p\ge\frac\hbar2 .$$

### 3. The best shape

Equality needs $x\psi+s\,\psi'=0$, so $\psi\propto e^{-x^2/2s}$: a bell curve, and nothing else.
:::

::: txt
### 4. How fast it spreads

A wave of width $\sigma_0$ has speeds spread by $\Delta v=\hbar/(2m\sigma_0)$. After a time $t$ they have added a width $\Delta v\,t$, and the two add as squares:
$$\sigma(t)=\sqrt{\sigma_0^2+\left(\frac{\hbar t}{2m\sigma_0}\right)^2}.$$
It is smallest at a given time for $\sigma_0^2=\hbar t/2m$. After 5 fs that is 0.54 nm at the start and 0.76 nm at the end.

### 5. Why atoms have a size

Squeeze the electron of hydrogen into a radius $r$. Its momentum is then about $\hbar/r$, and
$$E(r)\approx\frac{\hbar^2}{2mr^2}-\frac{e^2}{4\pi\varepsilon_0r}.$$
Close in, the first term wins and pushes it out. Setting $dE/dr=0$ gives
$$r=\frac{4\pi\varepsilon_0\hbar^2}{me^2}=0.053\ \text{nm},\qquad E=-13.6\ \text{eV}.$$
The estimate happens to give the exact values. What matters is the idea: the electron does not fall into the nucleus, because a smaller place would cost too much motion.

### 6. A grain of dust

A grain of a millionth of a gram ($10^{-9}$ kg), known to within 1 nm, has
$$\Delta v\ge\frac{\hbar}{2m\,\Delta x}=5\times10^{-17}\ \text{m/s}.$$
At that speed it would take three weeks to cross one atom.
:::
:::::

### What this picture leaves out

The wave here moves along one line and feels no force. In step 5, "momentum about $\hbar/r$" is a fair guess and not a proof. There is a similar rule for time and energy, but it means something different, because time is not a property of the electron.

## Say it back

Why is there no electron with both an exact place and an exact speed?

<details><summary>One possible answer</summary>

An exact speed needs a single wavelength, and such a wave has no particular place. An exact place needs all wavelengths together. One wave cannot be both.

</details>

::: card
A smaller place means a wider range of speeds. No wave escapes this.
:::

## Check yourself

::: quiz
A friend says: "With a better microscope we could know both the place and the speed exactly." What do you answer?

- Yes, one day. -> The limit is not in the microscope. There is no wave that has both.
- No, because the light of the microscope always kicks the electron. -> It does kick it, but the limit is there even if nobody looks.
- No, because the electron itself has no exact place and exact speed at once. => A sharp place and a sharp speed would need two different waves.
:::

::: quiz
You squeeze a bell-shaped wave to a third of its width. What happens to the spread of its speeds?

- It grows three times. => For this shape the width times the spread of momentum (mass times speed) is always $\hbar/2$, the smallest there is.
- It shrinks three times. -> The two go opposite ways.
- It grows nine times. -> That is what happens to the *energy* of its motion, which goes as the square.
:::

::: quiz
Why does the electron in hydrogen not fall into the nucleus?

- It goes round too fast to fall. -> In the lowest state it does not go round at all.
- A smaller place would cost more energy of motion than it gains. => The size of the atom is the best bargain between the two.
- The nucleus pushes it away. -> The nucleus pulls. They have opposite charge.
:::

## Try it on paper

::::: two
::: txt
**1.** An electron is held within 0.050 nm ($\Delta x$). What is the least spread in its speed? What energy of motion does that mean?

<details><summary>Worked answer</summary>

$$\Delta v\ge\frac{\hbar}{2m\,\Delta x}=\frac{1.055\times10^{-34}}{2\times9.11\times10^{-31}\times5.0\times10^{-11}}=1.2\times10^6\ \text{m/s}.$$
The energy is $\frac12m\,\Delta v^2=3.8$ eV, the right size for chemistry.

</details>
:::

::: txt
**2.** A flash of green light (550 nm) lasts only 10 fs ($\Delta t$). For any wave, $\Delta f\,\Delta t\ge1/4\pi$. A small spread in frequency is a spread $\Delta\lambda=(\lambda^2/c)\,\Delta f$ in wavelength. How sharp can its colour be?

<details><summary>Worked answer</summary>

$\Delta f\ge1/(4\pi\times10^{-14})=8.0\times10^{12}$ Hz. In wavelength,
$$\Delta\lambda=\frac{\lambda^2}{c}\,\Delta f=\frac{(5.5\times10^{-7})^2\times8.0\times10^{12}}{3.0\times10^8}=8\ \text{nm}.$$
So the shortest flashes cannot have a pure colour. The same mathematics as for the electron.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 3, [section 7.2](https://openstax.org/books/university-physics-volume-3/pages/7-2-the-heisenberg-uncertainty-principle).
- *The Feynman Lectures on Physics*, volume III, [chapter 2](https://www.feynmanlectures.caltech.edu/III_02.html). The size of an atom from the uncertainty rule.
- HyperPhysics, [The uncertainty principle](http://hyperphysics.phy-astr.gsu.edu/hbase/uncer.html).
- Wikipedia, [Bandwidth-limited pulse](https://en.wikipedia.org/wiki/Bandwidth-limited_pulse) and [Spectral efficiency](https://en.wikipedia.org/wiki/Spectral_efficiency). Short flashes and wide bands.
- @BOOK The uncertainty rule (from p. 28), the free particle (from p. 35) and wave packets (from p. 94).

## Go further

- **Play:** [Fourier: making waves](https://phet.colorado.edu/en/simulations/fourier-making-waves), by PhET. Build a short pulse out of long waves.
- **Read:** [Wave packet](https://en.wikipedia.org/wiki/Wave_packet), Wikipedia, with moving pictures of the spreading.
- **Do:** whistle a long steady note into a tuner app, then clap. The note has one clear pitch. The clap is short, so it has all of them.
