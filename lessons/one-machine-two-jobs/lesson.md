---
title: One machine, two jobs
topic: electric motors and generators
time: 30
needs: a-magnet-that-falls-slowly a-force-that-only-turns
colour: B=cyan F=red I=gold V=violet
goals:
- Say why every motor is also a generator.
- Say what limits the current in a motor.
- Work out where the power goes in a motor or a generator.
---

::: lead
A wire that carries a current in a magnetic field is pushed. A wire that is moved in the field makes a voltage. A turning coil does both as soon as a current can flow. So a motor and a generator are one machine.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Shown slowed down 40 times. A coil turns between the two poles of a magnet. Only the two long sides matter. By hand, the curve and the numbers are those of this coil. With the battery they are those of a motor with many coils, where the back voltage stays steady. Drag to look from another side.]{.soft}
:::

::: txt
Start with **Turn it by hand**. The coil makes a voltage that swings forwards and back.

**Guess first.** You connect the lamp. Does the handle get harder to turn, easier, or stay the same?

<details><summary>Check your guess</summary>

Harder. Now a current flows in the coil, and the magnet pushes on that current. The push is against your hand, whichever way you turn.

</details>

Now **Connect a battery**. Press **Start again** to see it start from rest.

**One more guess.** When does the motor take the most current: at the start, or at full speed?

<details><summary>Check your guess</summary>

At the start. As it speeds up, the coil makes its own voltage against the battery, and the current falls.

</details>
:::
:::::

## The physics

**A current in a field is pushed.** The moving charges are pushed sideways, as in [A force that only turns](../a-force-that-only-turns/index.html), and they take the wire with them.

**A moving wire has a voltage.** Move a wire across a field. Its charges move with it and are pushed along it. That is what happens in [the copper pipe](../a-magnet-that-falls-slowly/index.html).

**A turning coil does both.** Turn it by hand and it makes a voltage. If that voltage drives a current, the push on the current works *against* your hand. Feed it from a battery instead and the push turns it. But now it is a moving wire too, so it makes a voltage *against* the battery.

**Why a split ring?** A steady current from a battery would push the coil round half a turn, and then back again. So the two ends of the coil go to a ring cut in two halves, the *split ring*. It turns with the coil and swaps the contacts every half turn, so the push always goes the same way.

**So a motor limits its own current.** That voltage is called the *back voltage*. Only the difference between battery and back voltage drives the current. Hold the motor still and there is no back voltage. Then the current is very large, and the motor can burn out.

**But the magnetic force does no work?** That is still true. A charge in a turning wire moves in two ways: sideways with the wire, and along the wire. The force on it has two parts too. One pushes the wire sideways and helps it move. The other holds the current back. The work of the first is exactly undone by the second. So the battery pays, and the field only passes the energy on.

### One axle, both jobs

::::: two
::: fig
<div id="fig2"></div>

[A steady motor on a 6 volt battery. You push on its axle, or hold it back.]{.soft}
:::

::: txt
The same motor, now with something on its axle.

**Guess first.** You push the axle so that it turns *faster* than it would alone. What does the current do?

<details><summary>Check your guess</summary>

It turns round. The back voltage is now larger than the battery, so current flows *into* the battery and charges it. The motor has become a generator.

</details>

**Find the most work.** Hold the axle back more and more. The motor slows and takes more current. The work it gives out first grows and then falls again.

An electric car uses the same trick. To brake, it runs its motor as a generator and charges its battery. Electronics raise the motor's voltage above the battery's, so this works at low speed too.
:::
:::::

## The maths

::::: two
::: txt
### 1. The voltage of a turning coil

A coil of $N$ turns and area $A$ turns at the rate $\omega$, in radians per second, in a field $B$. The field through it is $BA\cos\omega t$. By Faraday's law
$$V=N\left|\frac{d\Phi}{dt}\right|\quad\Rightarrow\quad V=NBA\,\omega\sin\omega t .$$

### 2. The push on it

With a current $I$, each long side of length $L$ feels the force $F=NILB$. The two forces turn the coil, with the torque
$$\tau=NBAI\sin\omega t .$$

### 3. Both together

Multiply the first line by $I$, and the second by $\omega$:
$$V\,I=NBA\,\omega\,I\sin\omega t=\tau\,\omega .$$
The electrical power on one side is exactly the mechanical power on the other. That is why one machine can do both jobs.
:::

::: txt
### 4. A steady motor

With many coils and a split ring, the push and the back voltage stay steady: $\tau=kI$ and $V_\text{back}=k\omega$, with the **same** number $k$. The battery voltage is shared between the resistance and the back voltage:
$$V=IR+k\omega .$$
With $V=6$ V, $R=2$ ohm and $k=0.020$ V s, the free speed is $V/k=300$ radians per second, 2865 turns a minute, with no current. Held still, the current is $V/R=3.0$ A, the torque 0.060 N m, and all 18 W become heat.

### 5. The most work

The work each second is $k\omega I=k\omega\,(V-k\omega)/R$. It is largest at half the free speed, $\omega=V/2k=150$ radians per second. There $I=1.5$ A and the axle gives 4.5 W, half of the 9 W from the battery. The other half is heat.

### 6. Pushing it

Push the axle with a torque $\tau_p$. At a steady speed $kI+\tau_p=0$, so
$$I=-\frac{\tau_p}k,\qquad\omega=\frac Vk+\frac{R\,\tau_p}{k^2}.$$
For $\tau_p=0.030$ N m: $\omega=450$ radians per second, the back voltage is 9 V and $I=-1.5$ A. You put in 13.5 W, 9 W go into the battery and 4.5 W become heat.
:::
:::::

### What this picture leaves out

A real motor has friction, brushes that wear and iron inside its coils. A coil also opposes any change of its own current. Most large motors use alternating current and have no split ring. The idea stays the same: a turning motor makes a voltage.

## Say it back

Why can a motor burn out when something stops it from turning?

<details><summary>One possible answer</summary>

A turning motor makes a voltage against the battery, so only a part of the battery voltage drives current. A stopped motor makes none. The whole voltage now drives current through the coil's small resistance, and all the power becomes heat there.

</details>

::: card
A turning coil in a field makes a voltage. In a motor that voltage holds the current down; in a generator it is what you get out.
:::

## Check yourself

::: quiz
When does a battery motor take the most current?

- When it spins fastest, since it is working hardest. -> Fast spinning makes a large back voltage, and little current flows.
- When it is held still. => No turning, no back voltage.
- Always the same, set by the battery and the wire. -> That would be true of a plain wire. A motor changes with its speed.
:::

::: quiz
A motor runs on a battery for a week. Where did the energy come from?

- From the magnet, which slowly gets used up. -> The magnet is the same afterwards. It passes the energy on and gives none.
- From the spinning, which keeps itself going. -> Spinning stores a little energy, but heat and friction soon use it up.
- From the battery. => The battery drives the current against the back voltage.
:::

::: quiz
A motor drives a generator, and the generator feeds the motor. What happens after a push?

- It slows down and stops. => Each pass turns some power into heat, and nothing makes it up.
- It runs for ever. -> That needs both machines to lose nothing at all.
- It speeds up, since each feeds the other. -> No machine gives out more than it takes in.
:::

## Try it on paper

::::: two
::: txt
**1.** A coil has 100 turns of 20 cm². It turns 50 times a second in a field of 0.10 T. What is the largest voltage?

<details><summary>Worked answer</summary>

$NBA\,\omega=100\times0.10\times0.0020\times2\pi\times50=6.3$ V.

</details>
:::

::: txt
**2.** A 12 V motor with 1.5 ohm draws 2.0 A while running. Find the back voltage, the heat, the work and the share that is useful. What if it is held still?

<details><summary>Worked answer</summary>

Back voltage $12-2.0\times1.5=9.0$ V. Heat $2.0^2\times1.5=6$ W. Work $9.0\times2.0=18$ W, which is 75% of the 24 W from the battery. Held still: $12/1.5=8.0$ A, and $12\times8.0=96$ W of heat.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 2, [section 13.6](https://openstax.org/books/university-physics-volume-2/pages/13-6-electric-generators-and-back-emf) and [section 11.5](https://openstax.org/books/university-physics-volume-2/pages/11-5-force-and-torque-on-a-current-loop).
- Wikipedia, [Brushed DC electric motor](https://en.wikipedia.org/wiki/Brushed_DC_electric_motor). Speed, torque and the generator in every motor.
- Wikipedia, [Lorentz force](https://en.wikipedia.org/wiki/Lorentz_force). The magnetic force does no work.
- Wikipedia, [Regenerative braking](https://en.wikipedia.org/wiki/Regenerative_braking).

## Go further

- **Play:** [Faraday's Electromagnetic Lab](https://phet.colorado.edu/en/simulations/faradays-electromagnetic-lab), by PhET.
- **Read:** [Counter-electromotive force](https://en.wikipedia.org/wiki/Counter-electromotive_force), Wikipedia. More on the back voltage.
- **Do:** connect a red LED to a small toy motor and spin its shaft quickly, for example by pulling a string wound round it. It flashes when you spin it one way. Try the other way too.
