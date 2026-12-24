---
title: A force that only turns
topic: magnetic force and cyclotron motion
time: 25
needs: a-current-is-a-magnet
colour: v=violet F=red
goals:
- Say which way a magnetic field pushes a moving charge.
- Work out the size of the circle and the time for one turn.
- Explain how a field that gets stronger can turn a charge back.
---

::: lead
A magnetic field never makes an electron faster and never makes it slower. It only bends its path. This is enough to steer particles in a hospital, and to light up the sky near the poles.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[The coils make a field that points up. The violet arrow is the speed, the red arrow the force; their lengths are not to scale. One real turn takes about 36 billionths of a second at 1 mT. The bulb is drawn wide enough for every setting; a school one is smaller. The positron is a thought experiment. Drag to look from another side.]{.soft}
:::

::: txt
An electron flies across the field and goes round and round.

**Guess first.** Give it more speed. The circle grows. Does one turn take longer?

<details><summary>Check your guess</summary>

No. The path is longer, but the electron is faster by the same factor. The time for one turn stays the same.

</details>

**One more guess.** Now let it fly partly *along* the field. What does the field do to that part?

<details><summary>Check your guess</summary>

Nothing. The motion along the field goes on as before, while the rest goes round. Together they make a spiral. Straight along the field there is no force at all.

</details>
:::
:::::

## The physics

**No motion, no force.** A magnet does not pull on a charge at rest. People often expect the north pole to attract an electron, as a positive charge would. It does not.

**The force points sideways.** It is at a right angle to the field *and* to the path. For a positive charge, let the fingers of your right hand turn from the path to the field: the thumb shows the force. For an electron it is the other way.

**Sideways means no work.** A push along the path makes things faster. A push across it only turns them. So the speed stays the same, for ever.

**You know this force already.** The current in a wire is moving charge, so a magnet pushes wires. That is every electric motor. [One machine, two jobs](../one-machine-two-jobs/index.html) shows why each motor is also a generator. And when you move a *wire*, its charges move with it and are pushed along it. That is one half of [the falling magnet](../a-magnet-that-falls-slowly/index.html).

**The steady beat has a use.** Since each turn takes the same time, a voltage that swings with the same beat can push the particle at every half turn. This is a *cyclotron*. Hospitals use it to make fast protons.

### A bottle without walls

::::: two
::: fig
<div id="fig2"></div>

[A charge between two places of strong field. Lines close together mean a strong field. The spiral is drawn much wider than it would be.]{.soft}
:::

::: txt
Here the field is weak in the middle and strong at the ends. Such a field is called a *magnetic bottle*.

**Guess first.** The charge spirals towards the strong end. What happens there?

<details><summary>Check your guess</summary>

It turns faster and faster, and the motion along the field gets slower, since the total speed cannot change. If the end is strong enough, it stops and comes back.

</details>

**Some get out.** A charge that flies nearly along the lines is not turned back. Find the edge between the two cases.

**The Earth is such a bottle.** Electrons bounce between north and south within seconds. Those that get out at the ends hit the air. Fast ones from space, pushed down the lines, make the polar lights.
:::
:::::

## The maths

::::: two
::: txt
### 1. The force

A charge $q$ with velocity $\vec v$ in a field $\vec B$ feels
$$\vec F=q\,\vec v\times\vec B,\qquad F=qvB\sin\alpha,$$
where $\alpha$ is the angle between path and field.

### 2. No work

The power is force times speed along it: $\vec F\cdot\vec v=q(\vec v\times\vec B)\cdot\vec v=0$. The cross product is at a right angle to $\vec v$. So $\tfrac12mv^2$ stays the same.

### 3. The circle

For $\alpha=90°$ the force has a fixed size and always points sideways. This gives a circle, and the force must supply $mv^2/r$:
$$qvB=\frac{mv^2}r\quad\Rightarrow\quad r=\frac{mv}{qB}.$$
An electron sped up by 100 V has $v=5.9\times10^6$ m/s. At 1 mT, $r=3.4$ cm.

### 4. The time

$$t=\frac{2\pi r}v=\frac{2\pi m}{qB}.$$
The speed has dropped out. For an electron at 1 mT, $t=36$ ns.
:::

::: txt
### 5. The spiral

Split the velocity into $v_\parallel$ along the field and $v_\perp$ across it. The first stays, the second goes round. In one turn the charge moves on by $v_\parallel t$.

### 6. Why the strong end pushes back

Travel along with the circle. The field through it grows, and a changing field makes a voltage round the loop, $\pi r^2\,dB/dt$. The charge goes round once and gains
$$\Delta K_\perp=q\,\pi r^2\,\frac{\Delta B}t=\frac{q^2Br^2}{2m}\,\Delta B=K_\perp\frac{\Delta B}B,$$
where we used $r=mv_\perp/qB$ from step 3, so that $K_\perp=\tfrac12mv_\perp^2=q^2B^2r^2/2m$. Hence
$$\frac{K_\perp}B=\text{constant}.$$
The total $K$ is constant too (step 2). So what $K_\perp$ wins, $K_\parallel$ loses.

### 7. Who is turned back

Start in the middle, field $B_0$, with the angle $\alpha$: $K_\perp=K\sin^2\alpha$. The charge turns where $K_\perp$ has become all of $K$, at the field $B_0/\sin^2\alpha$. If the ends have $B_{\max}$, it is held when
$$\sin^2\alpha>\frac{B_0}{B_{\max}}.$$
With ends four times as strong, everything above 30° is held.
:::
:::::

### What this picture leaves out

A charge that goes in a circle sends out a little light and slowly loses energy. For fast electrons in large rings this is so strong that it is used as a lamp for X-rays. Near the speed of light, the mass in these formulas must be replaced by $\gamma m$, and the turns get slower. In the sky, electric fields also take part.

## Say it back

How can a force act all the time and never change the speed?

<details><summary>One possible answer</summary>

It always points across the path, never along it. So it turns the direction, but it does not push forwards or hold back. The Moon on a circle round the Earth is similar.

</details>

::: card
Magnetic force needs motion, points sideways, and only turns. One turn takes the same time at any speed.
:::

## Check yourself

::: quiz
An electron sits still next to the north pole of a strong magnet. What does it do?

- It is pulled to the pole, since north is like plus. -> Poles are not charges. This mix-up is very common.
- It is pushed away from the pole. -> There is no magnetic force on a charge at rest.
- Nothing, as far as the magnetic force goes. => No motion, no magnetic force.
:::

::: quiz
You double the speed of an electron that goes round in a field. What changes?

- The circle is twice as wide, and one turn takes the same time. => Twice the path at twice the speed.
- The circle stays the same, and one turn takes half the time. -> A faster electron is harder to turn, so the circle grows.
- The circle gets smaller, because the force is larger. -> The force doubles, but a circle of the same size would need four times as much.
:::

::: quiz
A magnetic field alone acts on a proton. Can the proton gain energy?

- Yes, because the force can be very large. -> Large, but always across the path.
- Yes, if it goes round often enough. -> Each turn gives zero. In a cyclotron the *electric* field gives the energy.
- No. => A force across the path does no work. (A field that changes in time also makes an electric field, and that one can.)
:::

## Try it on paper

::::: two
::: txt
**1.** How often does a slow proton go round each second in a field of 1.0 T? ($m=1.67\times10^{-27}$ kg)

<details><summary>Worked answer</summary>

$1/t=qB/2\pi m=1.60\times10^{-19}/(2\pi\times1.67\times10^{-27})=1.5\times10^7$. That is 15 MHz, a radio frequency.

</details>
:::

::: txt
**2.** An electron of the polar lights has 10 keV and a speed of $5.8\times10^7$ m/s. The field of the Earth there is 50 µT. How large is the radius of its circles, at most?

<details><summary>Worked answer</summary>

$r=mv/qB=9.11\times10^{-31}\times5.8\times10^7/(1.60\times10^{-19}\times5\times10^{-5})=6.6$ m. (With $\gamma=1.02$ it is 6.7 m.) So the electron follows a field line like a bead on a wire, and the light forms thin curtains.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 2, [section 11.3](https://openstax.org/books/university-physics-volume-2/pages/11-3-motion-of-a-charged-particle-in-a-magnetic-field) and [section 11.7](https://openstax.org/books/university-physics-volume-2/pages/11-7-applications-of-magnetic-forces-and-fields).
- T. Scaife and A. Heckler, [Interference between electric and magnetic concepts in introductory physics](https://doi.org/10.1103/PhysRevSTPER.7.010104) (2011). On mixing up poles and charges.
- Wikipedia, [Magnetic mirror](https://en.wikipedia.org/wiki/Magnetic_mirror).
- Nobel Prize, [Physics 1939](https://www.nobelprize.org/prizes/physics/1939/summary/), to Ernest Lawrence for the cyclotron.

## Go further

- **Read:** [Auroras](https://science.nasa.gov/sun/auroras/), NASA. Pictures and the whole story from the Sun to the sky.
- **Read:** [Cyclotron](https://en.wikipedia.org/wiki/Cyclotron), Wikipedia.
- **Do:** drop a small disc magnet on a copper plate and tilt the plate. Then slide a coin of the same weight. The electrons in the plate are pushed sideways as the magnet passes, go round, and brake it.
