---
title: Waves that stand on a line
topic: standing waves and standing wave ratio
time: 30
needs: echoes-in-a-cable
goals:
- Say why a wave and its echo make places that do not move.
- Tell from the pattern how strong the echo is.
- Find the speed of a wave from the distance between quiet places.
---

::: lead
Warm a plate in a microwave oven that does not turn, and some bites come out hot while others stay cold. The same thing happens along a cable.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Top left: the set-up, not to scale. A *line* is the engineer’s word for a cable, or any pair of metals, that carries a wave. This one has a narrow slot, so a probe can read the voltage between core and shield at any place. Top right: at that place, the wave going out, its echo, and the two added. Below: the voltage all along the line. Slowed down about 260 million times.]{.soft}
:::

::: txt
A source swings the voltage at one end of the line 100 million times a second. A wave runs out. At the far end, part or all of it turns back, as in [Echoes in a cable](../echoes-in-a-cable/index.html).

The end can be a *short*, where core and shield are joined, or *open*, where nothing is joined, like the crushed and the cut cable there.

**Guess first.** The same wave passes every place on the line. With a short at the end, does a meter read the same everywhere?

<details><summary>Check your guess</summary>

No. At some places it reads twice the wave going out, and one metre apart there are places where it reads nothing at all.

</details>

Slide the probe. Then change the end.
:::
:::::

## The physics

**Two waves at once.** Everywhere on the line, the wave going out and its echo pass through each other. A meter reads how far their sum swings.

**Places that stay put.** At some places the two are always in step, and the swing is large. At others they are always opposed, and they cancel at every moment. The places do not move, so the pattern is called a *standing wave*.

**Only part comes back.** A 150 Ω end sends back a wave half as high. The quiet places then read half, not zero, and part of the wave still runs on into the end. A 50 Ω end sends nothing back, and the meter reads the same everywhere.

**The current has the opposite pattern.** Where the voltage swings most, the current swings least.

### The oven, and the engineer's line

A microwave oven is a metal box in which waves go to and fro. The waves it uses swing 2.45 thousand million times a second, and are 12.2 cm long, so hot places can lie about 6.1 cm apart. That is one reason ovens turn the plate or stir the waves.

Radio engineers measured with a slotted line like the one above: from how deep the pattern is and where it lies, they worked out what was on the end, often on [one round map](../how-to-use-a-smith-chart/index.html).

## Any end

::::: two
::: fig
<div id="fig2"></div>

[The far end is now a resistance in series with a coil or a capacitor. Red: how far the voltage swings at each place. Dashed: the current, times 50 Ω.]{.soft}
:::

::: txt
A coil or a capacitor has its own number of ohms at this frequency. It takes in nothing for good: it stores energy for part of each swing, then gives it back.

**Guess first.** You add a coil to the resistor. What happens to the pattern?

<details><summary>Check your guess</summary>

It slides along the line and gets deeper. The echo is larger now, and comes back shifted in time.

</details>

Change both, and watch where the quiet places go.
:::
:::::

## The maths

::::: two
::: txt
### 1. Adding the two

Let $\Gamma$ be the height of the echo compared with the wave going out, $V_+$, $d$ the distance from the end, and $\lambda$ the wavelength. For a resistor on the end, the sum swings by
$$|V|=V_+\sqrt{1+\Gamma^2+2\Gamma\cos\frac{4\pi d}{\lambda}}.$$
The largest is $V_+(1+|\Gamma|)$ and the smallest $V_+(1-|\Gamma|)$. Their ratio is the *standing wave ratio*:
$$\text{SWR}=\frac{1+|\Gamma|}{1-|\Gamma|}.$$
:::

::: txt
### 2. The spacing

The pattern repeats every half wavelength, because moving $d$ by $\lambda/2$ adds one whole wave to the journey there and back. With $\lambda=v/f$, where $f$ is the frequency: at 100 MHz and $2.0\times10^8$ m/s, $\lambda=2.0$ m, so quiet places are 1.0 m apart. A 150 Ω end gives $\Gamma=0.50$ and a ratio of 3.

### 3. The current

The echo runs the other way, so its current counts with a minus: $I=(V_+-V_-)/Z$. Where the two voltages add, the two currents cancel, in part or in full.
:::
:::::

### What this picture leaves out

The source here takes in the echo, so nothing turns back a second time. With a short on the far end, the source itself sits at a quiet place. A real line loses a little on the way, so far from the end the echo is weaker and the pattern shallower. The probe takes a tiny part of the signal, and the slot is kept narrow so as not to spoil the line. A coil or capacitor has other ohms at another frequency. An oven is a box, not a line, so its pattern has three directions.

## Say it back

Two waves pass a quiet place all the time. Why does the meter there read nothing?

<details><summary>One possible answer</summary>

There the echo is always opposite to the wave going out, so they cancel at every moment. This stays so because both swing at the same rate.

</details>

::: card
A wave and its echo add to a pattern that stays put. Its quiet places are half a wavelength apart, and how quiet they are shows the size of the echo.
:::

## Check yourself

::: quiz
With a short at the end, the voltage right at the end is

- zero. => Core and shield are joined, so no voltage can stand there.
- twice the wave going out. -> That is at an open end.
- the same as the wave going out. -> That is with 50 Ω.
:::

::: quiz
Two neighbouring quiet places are 30 cm apart. The wavelength is

- 60 cm. => Quiet places are half a wavelength apart.
- 30 cm. -> The pattern repeats twice in each wave.
- 15 cm. -> It is the other way round.
:::

::: quiz
With 150 Ω on a 50 Ω line, the smallest reading is

- half the wave going out, not zero. => Only part comes back, so it cannot cancel all.
- zero. -> That takes an echo as big as the wave.
- as large as the largest. -> That is with no echo.
:::

## Try it on paper

::::: two
::: txt
**1.** Neighbouring largest readings are 0.30 m apart at 333 MHz. How fast is the wave?

<details><summary>Worked answer</summary>

$\lambda=0.60$ m, so $v=f\lambda=333\times10^6\times0.60=2.0\times10^8$ m/s.

</details>
:::

::: txt
**2.** The largest reading is twice the smallest. How big is the echo, and what share of the power comes back?

<details><summary>Worked answer</summary>

$(1+\Gamma)/(1-\Gamma)=2$ gives $\Gamma=1/3$. The share of power is $\Gamma^2=11\%$.

</details>
:::
:::::

## Sources

- Wikipedia, [Standing wave ratio](https://en.wikipedia.org/wiki/Standing_wave_ratio). The pattern, its spacing and the ratio.
- Wikipedia, [Slotted line](https://en.wikipedia.org/wiki/Slotted_line). The line with a probe, and what it measures.
- Wikipedia, [Microwave oven](https://en.wikipedia.org/wiki/Microwave_oven). The frequency, and hot and cold places.
- Science in School, [Microwaves](https://www.scienceinschool.org/article/2009/microwaves/). Standing waves in an oven, and the upside-down bowl.
- The Open University, [measure the speed of light in your microwave](https://www.open.edu/openlearn/science-maths-technology/science/physics-and-astronomy/physics/measure-the-speed-light-your-microwave). The chocolate experiment.

## Go further

- **Do:** with an adult, warm chocolate in a microwave oven. Take the turning plate out, put a microwave-safe bowl upside down over the pillar in the middle, and balance a plate on top, so that the food does not turn. Take the foil off a flat bar, and warm it on that plate, looking every 5 seconds, until a few spots melt. It gets very hot, so do not burn it or your fingers. Measure from one spot to the next. Twice that, times the frequency on the oven's label, is close to the speed of light. The oven is a box, so the pattern is less neat than on a line and the answer is only rough.
- **Read:** [Light between two mirrors](../light-between-two-mirrors/index.html), where the same still places appear with light.
