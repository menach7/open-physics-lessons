---
title: A magnet that falls slowly
topic: eddy currents and Lenz's law
time: 25
needs: a-current-is-a-magnet turned-or-pulled
colour: Φ=cyan ℰ=violet
goals:
- Say why a moving magnet is held back by copper.
- Predict what a thicker or colder pipe does.
- Work out the voltage in a coil from a changing field.
---

::: lead
Copper does not stick to a magnet. Yet drop a strong magnet down a copper pipe and it floats down as if through honey. It never touches the walls.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[In real time. The pipe is 1 m long and 14 mm across, and the magnet is 10 mm across, 10 mm long and weighs 6 grams. The speed is worked out for a point-like magnet in a thin wall, so expect a real one to differ somewhat. The grey field lines are those of a small magnet, and the frost marks the cold pipe.]{.soft}
:::

::: txt
Press **Drop again** and watch the two magnets. The left pipe is plastic, the right one is metal.

**Guess first.** Make the copper wall three times thicker. What happens to the speed?

<details><summary>Check your guess</summary>

It falls three times slower. A thicker wall carries more current, and the current is what holds the magnet back.

</details>

**One more guess.** Could the metal *stop* the magnet and hold it?

<details><summary>Check your guess</summary>

No. If the magnet stops, the currents stop, and then nothing holds it. It settles at the speed where the drag just matches its weight. (Only a superconductor can hold it still.)

</details>
:::
:::::

## The physics

**A changing field drives a current.** When the magnet comes near a ring of the pipe, the field through that ring grows. That pushes the charges in the copper round the ring. When the magnet leaves, the field shrinks and pushes them the other way. Currents like these, circling inside a piece of metal, are called *eddy currents*.

**The current is a magnet too.** From [A current is a magnet](../a-current-is-a-magnet/index.html): a loop of current has a north and a south. The ring below the magnet pushes it up. The ring above pulls it up.

**It always works against the change.** This is Lenz's rule. It has to be so. If the currents helped the magnet along, it would go faster and faster and give energy for nothing.

**Where the energy goes.** The magnet falls without gaining speed. The energy turns into heat in the copper.

### One ring at a time

::::: two
::: fig
<div id="fig2"></div>
:::

::: txt
Follow the magnet through a single ring of the pipe.

The field through the ring is strongest when the magnet is right in the middle. But there the push on the charges is **zero**, because for that moment the field is not changing.

**What if** you cut the pipe open along its length? Then no current can go all the way round, and the magnet falls much faster. Most of the drag is gone.

The same effect slows roller coasters at the end of the ride, heats pans on an induction cooker, and makes most of our electricity. [One machine, two jobs](../one-machine-two-jobs/index.html) shows how.
:::
:::::

## The maths

::::: two
::: txt
### 1. Field through a ring

A small magnet of moment $m$ on the axis, a distance $z$ from a ring of radius $a$, sends through the ring the flux
$$\Phi(z)=\frac{\mu_0m}{2}\,\frac{a^2}{(a^2+z^2)^{3/2}} .$$

### 2. Faraday's law

The push round the ring is the rate of change of the flux. With the magnet moving at speed $v$,
$$\mathcal E=-\frac{d\Phi}{dt}=\frac{3\mu_0m\,a^2v}{2}\,\frac{z}{(a^2+z^2)^{5/2}} .$$
It is zero at $z=0$ and largest at $z=\pm a/2$.

### 3. Heat in one slice

A slice of the wall of height $dz$ and thickness $w$ is a ring with resistance $2\pi a\rho/(w\,dz)$, where $\rho$ is the resistivity. It turns the power $\mathcal E^2/R$ into heat.
:::

::: txt
### 4. Add up the pipe

$$P=\frac{w}{2\pi a\rho}\left(\frac{3\mu_0m\,a^2v}{2}\right)^2\int_{-\infty}^\infty\frac{z^2\,dz}{(a^2+z^2)^5}$$
and the integral is
$$\int_{-\infty}^\infty\frac{z^2\,dz}{(a^2+z^2)^5}=\frac{5\pi}{128\,a^7}.$$
Together,
$$P=\frac{45}{1024}\,\frac{\mu_0^2m^2w}{\rho\,a^4}\,v^2 .$$

### 5. The drag

The power is drag times speed, so the drag is $F=bv$ with
$$b=\frac{45}{1024}\,\frac{\mu_0^2m^2w}{\rho\,a^4}.$$
The speed settles where $bv=Mg$, with $M$ the mass of the magnet.

### 6. Numbers

$m=0.81$ A m², $M=5.9$ g, $a=7$ mm, $w=1$ mm, and for copper $\rho=1.68\times10^{-8}$ ohm metres. Then $b=1.13$ N s/m and $v=0.051$ m/s. The one metre of pipe takes about 20 seconds. Free fall takes 0.45.

It gets to this speed in a time $M/b=5$ ms, so you never see it speed up.
:::
:::::

### What this picture leaves out

The magnet here is a point, but a real one nearly fills the pipe. The currents also make a little field of their own that acts back on themselves. This matters only for fast magnets and thick walls.

## Say it back

Copper is not magnetic. So what holds the magnet back?

<details><summary>One possible answer</summary>

The moving magnet changes the field in each ring of the pipe. That drives currents in the copper, and currents are magnets. They always push against the change, so against the fall. When the magnet stops, so do they.

</details>

::: card
Change a field near a metal and currents rise to fight the change.
:::

## Check yourself

::: quiz
Why does the magnet fall slowly in copper?

- Copper is a little magnetic and pulls on it. -> Hold the magnet still next to copper: nothing happens. It must *move*.
- The moving magnet drives currents, and their field pushes back. => Faster fall, stronger currents, stronger push.
- Air is trapped under it. -> In a plastic pipe of the same size it drops at once.
:::

::: quiz
The magnet is exactly in the middle of a ring. The field through the ring is at its strongest. How large is the push on the charges?

- At its largest too. -> It is the *change* that counts, not the size.
- Zero. => For a moment the field is neither growing nor shrinking.
- Half of its largest. -> Look at the lower curve in the second figure. It crosses zero there.
:::

::: quiz
Where does the energy of the falling magnet go?

- Into the magnet, which gets stronger. -> The magnet is the same afterwards.
- It is stored in the pipe and comes back later. -> The currents die away in a moment.
- Into heat in the copper. => It is far too little to feel, but it is there.
:::

## Try it on paper

::::: two
::: txt
**1.** A coil has 200 turns of 4.0 cm² each. The field through it grows from 0 to 0.50 T in 0.10 s. What voltage appears?

<details><summary>Worked answer</summary>

$$\mathcal E=N\,\frac{\Delta B\,A}{\Delta t}=\frac{200\times0.50\times4.0\times10^{-4}}{0.10}=0.40\ \text{V}.$$

</details>
:::

::: txt
**2.** The 5.9 g magnet falls through 1 m of copper pipe (radius 7 mm, wall 1 mm, 8960 kg/m³, 385 J per kg and degree). How much warmer does the pipe get?

<details><summary>Worked answer</summary>

The energy is $Mgh=5.9\times10^{-3}\times9.81\times1=0.058$ J. The pipe weighs $2\pi\times0.007\times0.001\times1\times8960=0.39$ kg. So
$$\Delta T=\frac{0.058}{0.39\times385}=0.0004\ \text{degrees}.$$

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 2, [section 13.2](https://openstax.org/books/university-physics-volume-2/pages/13-2-lenzs-law) and [section 13.5](https://openstax.org/books/university-physics-volume-2/pages/13-5-eddy-currents).
- Y. Levin, F. L. da Silveira and F. B. Rizzato, [Electromagnetic braking: a simple quantitative model](https://arxiv.org/abs/physics/0603270), 2006. The formula of step 5, with measurements.
- HyperPhysics, [Faraday's law](http://hyperphysics.phy-astr.gsu.edu/hbase/electric/farlaw.html).
- *The Feynman Lectures on Physics*, volume II, [chapter 16](https://www.feynmanlectures.caltech.edu/II_16.html).

## Go further

- **Play:** [Faraday's law](https://phet.colorado.edu/en/simulations/faradays-law), by PhET. Move a magnet through a coil and light a bulb.
- **Read:** [Eddy current](https://en.wikipedia.org/wiki/Eddy_current), Wikipedia. Brakes, cookers and metal detectors.
- **Do:** tilt a thick aluminium tray and let a strong magnet slide down it next to a coin. Keep strong magnets away from small children, phones and heart devices.
