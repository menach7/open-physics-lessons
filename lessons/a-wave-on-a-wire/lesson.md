---
title: A wave on a wire
topic: transmission lines and the wave equation
time: 30
needs: a-current-is-a-magnet how-still-waves-move
goals:
- Say why the far end of a cable learns of a switch only after a while.
- Say what sets how fast the news travels.
- Say what the 50 ohms of a cable mean.
---

::: lead
At a green light the cars start one after another, so the last one waits, though nobody drives slowly. A cable is like that: close a switch, and the far end hears of it a little later.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Top left: the set-up, not to scale. Top right: the cable cut along its length at the *front*, the edge of the voltage as it moves on. The little sticks show the charges in the plastic pulled apart by the field, plus at the red end and minus at the blue. Below: the voltage along the cable.]{.soft}
:::

::: txt
A *coaxial* cable is a wire, the *core*, inside a metal tube, the *shield*, with an *insulation* between. The current goes out in the core and comes back in the shield. Time here is counted in *ns*, thousand millionths of a second.

**Guess first.** You close the switch on a cable 20 m long. Does the lamp at the far end light at the very same moment?

<details><summary>Check your guess</summary>

No. It takes about 100 ns with solid plastic inside. Far too short to see, long enough to matter in a computer.

</details>

Move the time, and change the insulation.
:::
:::::

## The physics

**Piece by piece.** Each short length of cable must be charged, and its current must start, before the next length can begin. So a *front* runs along the cable, fast but not at once.

**The insulation slows it.** In plastic, the field pulls the charges inside each molecule a little apart. More charge must be moved to reach the same voltage, so the front needs longer.

**The energy goes between the metals**, in the electric and magnetic fields. The electrons themselves hardly move along: here, with 0.18 A in a copper core 1 mm thick, about 17 µm each second.

### Snakes on a memory board

A computer's memory is read over many copper tracks side by side. Their signals must arrive together. On a circuit board a signal goes at about half the speed of light, only about 5 cm in one tick of a 3 GHz clock, so even a short extra length matters. The shorter tracks are drawn as little snakes to make them as long as the others. You can see them on a board.

## Coils and capacitors

::::: two
::: fig
<div id="fig2"></div>

[The same cable drawn in pieces. A current makes a magnet around the wire, which resists change: a coil. The two metals hold charge: a capacitor.]{.soft}
:::

::: txt
The front draws a current in step with its voltage. Their ratio, volts over amperes, is the cable's *characteristic impedance*, here 50 Ω.

**Guess first.** At 9 V, what current does the battery give in the first moment, with nothing connected at the far end?

<details><summary>Check your guess</summary>

$9/50=0.18$ A. The battery cannot yet know what is at the far end.

</details>

Change the coils and capacitors.
:::
:::::

## The maths

::::: two
::: txt
### 1. Two rules for a short piece

With $L$ the coil and $C$ the capacitor in each metre:
$$\frac{\partial V}{\partial x}=-L\frac{\partial I}{\partial t},\qquad\frac{\partial I}{\partial x}=-C\frac{\partial V}{\partial t}.$$
Put one into the other:
$$\frac{\partial^2V}{\partial t^2}=\frac{1}{LC}\frac{\partial^2V}{\partial x^2}.$$
:::

::: txt
### 2. Speed and ohms

Any shape $f(x-vt)$ solves it, running unchanged, with
$$v=\frac{1}{\sqrt{LC}},\qquad Z=\sqrt{\frac LC}.$$
For 250 nH and 100 pF in each metre (nanohenry, the unit for the coil, and picofarad, for the capacitor): $2.0\times10^8$ m/s and 50 Ω. Also $v=c/\sqrt{\varepsilon}$, with $c$ the speed of light and $\varepsilon$ the number of times the insulation makes the capacitor larger: 1 for air, about 1.5 for foam, 2.25 for solid plastic.
:::
:::::

### What this picture leaves out

A real front is a little rounded, and loses some strength on the way, mostly to the resistance of the metals. 50 Ω is not a loss: it only says how much current goes with a voltage in a running wave. When the front reaches the end, part of it can turn back: the next lesson.

## Say it back

Why does the far end of a cable learn of the switch only after a while?

<details><summary>One possible answer</summary>

Each piece of cable must first be charged and its current started. That goes on from piece to piece as a front, at a large but finite speed.

</details>

::: card
A voltage runs along a cable as a wave, piece by piece, at $1/\sqrt{LC}$. It draws a current $V/Z$ as it goes.
:::

## Check yourself

::: quiz
The same cable with air instead of solid plastic: the front

- arrives sooner. => Less charge to move for each volt.
- arrives later. -> Plastic is what slows it.
- arrives at the same time. -> The insulation matters.
:::

::: quiz
In the first moment the battery's current depends on

- the cable's impedance. => The far end is not yet known.
- what is at the far end. -> No news has come back yet.
- the length of the cable. -> Only the first pieces take part.
:::

::: quiz
The electrons in the core

- creep along, while the front races. => The news goes in the fields.
- race along with the front. -> They drift micrometres each second.
- do not move at all. -> A current flows.
:::

## Try it on paper

::::: two
::: txt
**1.** How long does a front take for 3.0 m of foam cable?

<details><summary>Worked answer</summary>

$v=3.0\times10^8/\sqrt{1.5}=2.45\times10^8$ m/s. So $3.0/v=12.2$ ns.

</details>
:::

::: txt
**2.** A television cable has 300 nH and 53 pF in each metre. Find its speed and impedance.

<details><summary>Worked answer</summary>

$1/\sqrt{LC}=2.51\times10^8$ m/s. $\sqrt{L/C}=75$ Ω.

</details>
:::
:::::

## Sources

- Wikipedia, [Coaxial cable](https://en.wikipedia.org/wiki/Coaxial_cable). The build of the cable, its coil and capacitor in each metre, and the fields between the metals.
- Wikipedia, [Transmission line](https://en.wikipedia.org/wiki/Transmission_line). The cable as a chain, and 50 and 75 Ω.
- Wikipedia, [Velocity factor](https://en.wikipedia.org/wiki/Velocity_factor). How the insulation sets the speed.
- Wikipedia, [Relative permittivity](https://en.wikipedia.org/wiki/Relative_permittivity). Air and solid plastic.
- Wikipedia, [Dielectric](https://en.wikipedia.org/wiki/Dielectric). Charges in an insulator shift a little in a field.
- Wikipedia, [FR-4](https://en.wikipedia.org/wiki/FR-4). The usual board material, with $\varepsilon$ about 4, so about half the speed of light.
- Wikipedia, [Drift velocity](https://en.wikipedia.org/wiki/Drift_velocity). How slowly the electrons move.
- Altium, [length matching for fast signals](https://resources.altium.com/p/length-matching-for-high-speed-signals-trombone-accordion-and-sawtooth-tuning). The snakes on memory boards.

## Go further

- **Do:** stand dominoes in a row and push the first. Time a long row, and notice that each falls only when the one before it has.
- **Read:** [How still waves move](../how-still-waves-move/index.html), for waves that go and waves that stay.
