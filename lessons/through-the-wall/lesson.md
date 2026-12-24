---
title: Through the wall
topic: quantum tunnelling
time: 30
needs: why-a-small-box-has-steps
colour: ψ=violet
goals:
- Say why a wave can reach the far side of a wall it has no energy to cross.
- Predict what a thicker wall does to the number that get through.
- Explain how a microscope feels single atoms this way.
---

::: lead
A ball without enough energy never crosses a hill. An electron without enough energy sometimes does. It is not climbing over. Its wave does not stop dead at the wall.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Exact solution for a flat wall 5 eV high. The moving curve is the wave. The shaded curve is the chance of finding the electron. The bumps on the left come from the wave meeting its own reflection. *One electron* is a lump of many energies round the chosen one. The fast ones get through more easily, and a few even lie above the wall, so its share is not the same as for the steady stream. The strip above shows one thing such a wall can be: a narrow empty gap between two pieces of metal.]{.soft}
:::

::: txt
The electron comes from the left with less energy than the wall. Inside the wall the wave does not wiggle. It dies away. If the wall is thin, something is left at the far side, and there it starts to wiggle again.

**Guess first.** Make the wall twice as thick. Will half as many get through?

<details><summary>Check your guess</summary>

Far fewer. Each extra slice of wall cuts the wave by the same *factor*. Twice the thickness squares the chance, or cuts it even more: one in a hundred becomes one in ten thousand or fewer.

</details>

**One more guess.** Those that get through: have they lost energy?

<details><summary>Check your guess</summary>

No. The wave on the right has the same length as on the left, so the energy is the same. There is only less of it.

</details>
:::
:::::

## The physics

**A wave cannot end with a jump.** At the edge of the wall, its height and its slope must carry on smoothly. So it has to reach into the wall.

**Inside, it fades.** The rule is exponential: the same factor for each step. How fast it fades depends on how much energy is missing.

**A thin wall is not the end.** What reaches the far side goes on as a normal wave.

### A microscope made of this

::::: two
::: fig
<div id="fig2"></div>

[A scanning tunnelling microscope. Not to scale: a real tip is far bigger than its last atoms. Violet: the electron wave leaking out of the metal surface. The meter's needle moves in powers of ten.]{.soft}
:::

::: txt
Hold a sharp metal tip just above a metal surface. The gap is a wall. Move the tip away by a tenth of a nanometre, less than the size of an atom, and the current falls about nine times.

So the current tells the height with great precision. Scan the tip along and you can feel single atoms. This is the scanning tunnelling microscope. Its inventors shared the Nobel Prize in Physics of 1986.

**What if** the electron were a proton, 1836 times heavier? The fading is then about 43 times faster. That is why you do not see heavy things tunnel.
:::
:::::

## The maths

::::: two
::: txt
### 1. Three regions

A wall of height $V$ from $x=0$ to $x=a$, and an electron with $E<V$. Let
$$k=\frac{\sqrt{2mE}}\hbar,\qquad \kappa=\frac{\sqrt{2m(V-E)}}\hbar .$$
Left of the wall: $\psi=e^{ikx}+r\,e^{-ikx}$. Right of it: $\psi=t\,e^{ikx}$. Inside, $\psi''=\kappa^2\psi$, so the solutions are $e^{\pm\kappa x}$, or just as well $\cosh$ and $\sinh$.

### 2. Start from the far side

Pick the inside solution that joins smoothly at $x=a$:
$$\psi=t\,e^{ika}\left[\cosh\kappa(x-a)+\frac{ik}\kappa\sinh\kappa(x-a)\right].$$
At $x=a$ its value is $te^{ika}$ and its slope is $ik\,te^{ika}$, as needed.

### 3. Join at the near side

At $x=0$, value and slope give
$$1+r=te^{ika}\left[\cosh\kappa a-\frac{ik}\kappa\sinh\kappa a\right],$$
$$ik(1-r)=te^{ika}\left[-\kappa\sinh\kappa a+ik\cosh\kappa a\right].$$
Divide the second by $ik$ and add. The $r$ drops out:
$$2=te^{ika}\left[2\cosh\kappa a+i\left(\frac\kappa k-\frac k\kappa\right)\sinh\kappa a\right].$$
:::

::: txt
### 4. The chance of getting through

$T=|t|^2$. Use $\cosh^2=1+\sinh^2$ and $\left(\frac\kappa k-\frac k\kappa\right)^2+4=\left(\frac\kappa k+\frac k\kappa\right)^2$:
$$\frac1T=1+\frac14\left(\frac\kappa k+\frac k\kappa\right)^2\sinh^2\kappa a=1+\frac{V^2\sinh^2\kappa a}{4E(V-E)} .$$

### 5. A thick wall

For $\kappa a\gg1$, $\sinh\kappa a\approx\tfrac12e^{\kappa a}$ and
$$T\approx\frac{16E(V-E)}{V^2}\,e^{-2\kappa a}.$$

### 6. The microscope

For an electron that is 1 eV short, $\kappa=\sqrt{2m\cdot1\ \text{eV}}/\hbar=5.12$ per nm, and it grows as the square root of the missing energy. For a metal the missing energy is about $\phi=4.5$ eV, so $\kappa=5.12\sqrt{4.5}=10.9$ per nm. Moving away by 0.1 nm changes the current by $e^{-2\times10.9\times0.1}=0.114$, about nine times less.

### 7. Even hydrogen does it

In the lowest state of hydrogen the electron has energy $-e^2/(8\pi\varepsilon_0a_0)$. A classical particle with that energy could never go beyond $r=2a_0$, where the potential energy alone equals it. The quantum chance of being out there is
$$\int_{2a_0}^\infty\frac{4r^2}{a_0^3}e^{-2r/a_0}\,dr=13\,e^{-4}\approx0.24 .$$
About a quarter of the time, the electron is where it "cannot" be.
:::
:::::

### What this picture leaves out

The maths above treats an endless wave. A real electron arrives as a short packet, as you see with *One electron*. The packet splits, but the electron does not: when you look, you find the whole of it on one side or the other. Real walls also have rounded edges.

## Say it back

Why does a slightly thicker wall make such a large difference?

<details><summary>One possible answer</summary>

Inside the wall the wave shrinks by the same factor for every step. Factors multiply. So the chance falls exponentially with thickness, not in proportion to it.

</details>

::: card
A wave fades inside a wall. If the wall ends first, some of it goes on.
:::

## Check yourself

::: quiz
An electron gets through the wall. What about its energy?

- It is lower. Getting through cost some. -> This is the most common mistake here. Nothing was paid. *Fewer* electrons are on the far side, but each has all its energy.
- It is the same. => The wave has the same length on both sides, and the length tells the energy.
- It is higher. The wall pushed it out. -> The wall gives nothing and takes nothing.
:::

::: quiz
The wall is drawn as a block. What is it really?

- A solid object with a hole too small to see. -> There need not be any object. The gap in the microscope is empty space.
- A place where an electron would need more energy than it has. => The height of the block is an energy, not a height in space.
- A hill that the electron climbs over when it is lucky. -> It never has the energy to be on top. Its wave reaches through.
:::

::: quiz
The curve in the figure wiggles up and down. What does it show?

- The path of the electron. -> The electron does not swing up and down. The page has no such direction.
- The electron's energy, which is high at the tops. -> The energy is one fixed number everywhere.
- The wave whose size gives the chance of finding the electron. => The shaded curve is that chance.
:::

## Try it on paper

::::: two
::: txt
**1.** An electron is 1.0 eV short of the top of a wall. How thick must the wall be for the factor $e^{-2\kappa a}$ to be one in a thousand?

<details><summary>Worked answer</summary>

$\kappa=5.12\sqrt{1.0}=5.12$ per nm. We need $2\kappa a=\ln1000=6.91$, so $a=6.91/10.25=0.67$ nm. That is about three atoms.

</details>
:::

::: txt
**2.** The tip of a tunnelling microscope passes over a step in the metal that is 0.20 nm high. How much does the current change? (Take $\phi=4.5$ eV.)

<details><summary>Worked answer</summary>

$\kappa=10.9$ per nm, so the factor is $e^{2\times10.87\times0.20}=77$. A step one atom high is impossible to miss.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 3, [section 7.6](https://openstax.org/books/university-physics-volume-3/pages/7-6-the-quantum-tunneling-of-particles-through-potential-barriers).
- HyperPhysics, [Barrier penetration](http://hyperphysics.phy-astr.gsu.edu/hbase/quantum/barr.html).
- Wikipedia, [Scanning tunnelling microscope](https://en.wikipedia.org/wiki/Scanning_tunneling_microscope).
- Nobel Prize, [Heinrich Rohrer, Physics 1986](https://www.nobelprize.org/prizes/physics/1986/rohrer/facts/).
- @BOOK Joining waves at an edge (from p. 39).

## Go further

- **Play:** [Quantum tunnelling and wave packets](https://phet.colorado.edu/en/simulations/quantum-tunneling), by PhET. Send a packet at a wall and watch it split.
- **Play:** [One-dimensional states](https://www.falstad.com/qm1d/), by Paul Falstad. Two wells with a wall between them.
- **Watch:** [Quantum Physics I](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/), by Barton Zwiebach, MIT.
- **Next to it:** light does the same thing at the surface of glass. See [Light that cannot get out](../light-that-cannot-get-out/index.html).
