---
title: Why a spin goes round
topic: spin precession and MRI
time: 30
needs: spin-has-two-answers
colour: J=violet 𝑱=violet
goals:
- Say why a spin goes round a field instead of lining up with it.
- Work out how fast it goes round.
- Explain why a weak push in the right rhythm turns it over.
---

::: lead
Push the top of a spinning toy and it does not fall over. It goes sideways. An electron's spin in a magnetic field does the same, billions of times a second. Protons do it too, more slowly, and every MRI scan listens to them.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[The arrow is the average spin of one electron or proton in the sample, the line the path of its tip. The field points up. On screen the electron is slowed down about 125 billion times, the proton about 190 million. Nothing is to scale, and the turning push is drawn far too strong. The coil's field swings to and fro; only the half that turns with the spin is drawn, as only that half does the work.]{.soft}
:::

::: txt
In a **steady field** the tip goes round in a circle. It never gets closer to the field.

**Guess first.** Tilt the arrow further over. Will it go round faster or slower?

<details><summary>Check your guess</summary>

Neither. The push and the size of the circle change by the same factor. The rate depends only on the field. This is what makes it a perfect clock.

</details>

Now choose **with a turning push**: a second, weak field that goes round in step with the spin. Slowly the arrow winds down to the other pole.

**One more guess.** Put the push a little out of step. What happens?

<details><summary>Check your guess</summary>

It starts well, then falls behind and undoes its own work. The arrow never gets all the way. Only the right rhythm turns a spin over.

</details>
:::
:::::

## The physics

**A field gives a torque.** It tries to line the magnet up, as in [Turned or pulled](../turned-or-pulled/index.html).

**But a spin already turns.** A torque changes the angular momentum, and this change points *sideways*, not down. So the arrow moves sideways. A moment later the torque has turned too. The tip runs round for ever. This going round is called *precession*.

**A small push in step does a lot.** It is like a child on a swing. The field that turns the spin over can be ten thousand times weaker than the steady one.

### Tuning in

::::: two
::: fig
<div id="fig2"></div>
:::

::: txt
Here is the chance that the spin has turned over after one push, against the rhythm of the push.

**Guess first.** Push more weakly and for longer. Does the peak get wider or narrower?

<details><summary>Check your guess</summary>

Narrower. A long push has time to notice that it is slightly out of step. That is why the best clocks and scanners push gently and for a long time.

</details>

### Inside the scanner

The hydrogen nuclei in the water of your body are spins too. In a 3 tesla scanner they go round 128 million times a second, a radio frequency. The scanner makes the field slightly different from place to place. So each place answers at its own frequency, and frequency becomes position. That is how the picture is made.
:::
:::::

## The maths

::::: two
::: txt
### 1. The classical top

A body with angular momentum $\mathbf J$ and magnetic moment $\mathbf m=\gamma\mathbf J$ feels the torque $\mathbf m\times\mathbf B$, so
$$\frac{d\mathbf J}{dt}=\gamma\,\mathbf J\times\mathbf B .$$
The change is at right angles to $\mathbf J$, so its length is fixed, and at right angles to $\mathbf B$, so its tilt is fixed. The tip has distance $J\sin\theta$ from the axis and speed $\gamma JB\sin\theta$. The rate of turning is
$$\omega_0=\frac{\gamma JB\sin\theta}{J\sin\theta}=\gamma B .$$
The tilt cancels.

### 2. The same from quantum mechanics

For an electron $\gamma$ is negative, and "up" has the higher energy. With $\omega_0=|\gamma|B$ the two energies are $\pm\hbar\omega_0/2$. Each amplitude turns its own phase:
$$c_\uparrow=\cos\tfrac\theta2\,e^{-i\omega_0t/2},\qquad c_\downarrow=\sin\tfrac\theta2\,e^{+i\omega_0t/2}.$$
The averages along $x$ and $y$ combine to
$$\langle S_x\rangle+i\langle S_y\rangle=\hbar\,c_\uparrow^*c_\downarrow=\frac\hbar2\sin\theta\,e^{i\omega_0t}.$$
Here $\langle S_x\rangle$ means the average of $S_x$ over many tries. A circle, at the rate $\omega_0$, with a fixed tilt. Schrödinger's equation and the spinning top agree exactly.
:::

::: txt
### 3. Numbers

For an electron $|\gamma|/2\pi=28.0$ GHz per tesla. For a proton it is 42.58 MHz per tesla, because it is much heavier. In a 3 T scanner: $3\times42.58=127.7$ MHz.

### 4. Ride along with the push

Add a field that goes round at rate $\omega$ and is strong enough to turn a spin at rate $\omega_1$. Step on to a platform that turns with it. There the push stands still, and the steady field is weakened to $\Delta=\omega_0-\omega$. The spin goes round the *sum* of the two, at rate
$$\Omega=\sqrt{\omega_1^2+\Delta^2}.$$

### 5. The chance of turning over

It starts along $z$ and circles a fixed axis whose tilt $\beta$ has $\sin\beta=\omega_1/\Omega$. After time $t$ its height is
$$\cos\theta(t)=\cos^2\beta+\sin^2\beta\cos\Omega t .$$
The chance of the other answer is $\tfrac12(1-\cos\theta)$:
$$P=\frac{\omega_1^2}{\Omega^2}\sin^2\frac{\Omega t}2 .$$
In step, $\Delta=0$ and $P=\sin^2(\omega_1t/2)$. However weak the push, it reaches 1 after $t=\pi/\omega_1$. Out of step it never exceeds $\omega_1^2/\Omega^2$. The line is about as wide as $\omega_1$, so a push of length $t$ gives a width of about $\pi/t$.
:::
:::::

### What this picture leaves out

In a real piece of matter the spins slowly lose step with each other and settle along the field. In the body this takes from hundredths of a second to a few seconds, and it differs between kinds of tissue. That difference is what gives an MRI picture its contrast.

## Say it back

Why does a field not simply pull a spin into line, the way it lines up a compass needle?

<details><summary>One possible answer</summary>

The spin already has angular momentum. The torque adds a small sideways piece to it, so the arrow moves sideways and goes round the field. To line up it would have to lose energy, and an undisturbed spin has nowhere to put it.

</details>

::: card
A spin circles the field at a rate set by the field alone. Push at that rate and it turns over.
:::

## Check yourself

::: quiz
A spin tilted by 50° is left alone in a steady field. What does it do?

- It slowly lines up with the field. -> A compass does that because friction takes its energy away. The field alone does not.
- It goes round the field, always tilted by 50°. => The twist is always sideways, so it changes the direction and never the tilt.
- It turns over. -> That needs a second field, turning in step.
:::

::: quiz
You double the field. What changes?

- It goes round twice as fast. => The rate is proportional to the field. That is how a scanner tells one place in the body from another.
- It leans over further. -> The tilt has nothing to push it.
- It goes round in a smaller circle. -> The size of the circle is set by the tilt alone.
:::

::: quiz
The push in a scanner is a hundred thousand times weaker than the big magnet. How can it turn the spins over?

- It is left on for hours. -> A few thousandths of a second are enough.
- It gives each spin one hard knock. -> It is far too weak for that.
- It turns in step with the spins, so every little push adds up. => A child on a swing works the same way. Out of step, the pushes cancel.
:::

## Try it on paper

::::: two
::: txt
**1.** Protons turn 42.58 million times a second for each tesla. What frequency does a 1.5 T scanner use?

<details><summary>Worked answer</summary>

$42.58\times1.5=63.9$ MHz. That is a radio wave, a little below the FM band.

</details>
:::

::: txt
**2.** A turning push of 10 µT is applied in step. How long does it take to tip the protons by a quarter turn?

<details><summary>Worked answer</summary>

In the turning view only the push is left, and the spins go round it at $42.58\times10^6\times10^{-5}=426$ turns a second. A quarter turn takes $1/(4\times426)=0.59$ ms.

</details>
:::
:::::

## Sources

- HyperPhysics, [Nuclear magnetic resonance](http://hyperphysics.phy-astr.gsu.edu/hbase/Nuclear/nmr.html).
- NIST, values for the [electron](https://physics.nist.gov/cgi-bin/cuu/Value?gammaebar) and the [proton](https://physics.nist.gov/cgi-bin/cuu/Value?gammapbar) in MHz per tesla.
- Nobel Prize, [Felix Bloch, Physics 1952](https://www.nobelprize.org/prizes/physics/1952/bloch/facts/).
- @BOOK An electron at rest in a magnetic field (from p. 76).

## Go further

- **Play:** [Simplified MRI](https://phet.colorado.edu/en/simulations/mri), by PhET.
- **Read:** *The Feynman Lectures on Physics*, volume II, [chapter 35](https://www.feynmanlectures.caltech.edu/II_35.html). Magnetic resonance.
- **Watch:** [Quantum Physics II](https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/), by Barton Zwiebach, MIT. Spin in a turning field.
