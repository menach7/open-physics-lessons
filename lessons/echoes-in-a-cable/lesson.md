---
title: Echoes in a cable
topic: reflection and impedance
time: 30
needs: a-wave-on-a-wire
goals:
- Say why a wave turns back at the end of a cable.
- Tell a break from a crushed place by the echo.
- Find the distance of a fault from the time of its echo.
---

::: lead
Shout at a cliff, count the seconds, and you know how far the cliff is. A cable broken somewhere under a street can be found the same way, without digging.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Top left: the set-up, not to scale: a test box sends a short push of voltage, a *pulse*, into the cable and watches its own end. Top right: the far end enlarged, with plus and minus for the charge on the core. Below: the box's screen.]{.soft}
:::

::: txt
**Guess first.** The cable is cut. Does anything come back to the box?

<details><summary>Check your guess</summary>

Yes. A copy of the pulse returns, the same way up.

</details>

Choose the end and move the time. Then hide a fault and find it.
:::
:::::

## The physics

**A wave in a fixed ratio.** A pulse running along this cable carries 50 volts for every ampere: the cable's characteristic impedance.

**The end wants its own ratio.** A cut lets no current through. A crushed place, where core touches shield, allows no voltage. A resistor wants its own number of volts for each ampere.

**What does not fit turns back.** A second wave sets off homeward, just strong enough that the two together obey the end. That is the *echo*. A 50 Ω resistor already agrees, so nothing returns.

**The sign tells what happened.** The same way up: a break. Upside down: a crushed place.

### Finding the fault without digging

Cable firms use this box: a *time-domain reflectometer*. It times the echo and halves the journey, there and back. Light does the same in a glass fibre: a flash goes in, and what comes back shows where the fibre is broken.

## Switching on

::::: two
::: fig
<div id="fig2"></div>

[A source with a resistance inside it, 20 m or so of 50 Ω cable, and a resistor. The source is switched on at 1 V. Each time the front reaches an end, part turns back.]{.soft}
:::

::: txt
**Guess first.** The source has 10 Ω and the far end 200 Ω. Does the far end go straight to its last voltage?

<details><summary>Check your guess</summary>

No. It jumps past it, falls below, and closes in step by step.

</details>

Change both resistances.
:::
:::::

## The maths

::::: two
::: txt
### 1. How much turns back

A wave going out and one coming back:
$$V=V_++V_-,\qquad I=\frac{V_+-V_-}{Z}.$$
The end, a resistor $R$, demands $V=RI$. So
$$\Gamma=\frac{V_-}{V_+}=\frac{R-Z}{R+Z}.$$
A cut lets nothing through, so $R$ is endless: $+1$. Crushed, $R=0$: $-1$. With 75 Ω on a 50 Ω cable: $+0.2$. The power of a wave goes as the square of its voltage, so $\Gamma^2=4\%$ of the power turns back.
:::

::: txt
### 2. Distance, and the steps

The pulse goes there and back, so
$$d=\frac{vt}{2}.$$
At $2.0\times10^8$ m/s, 1 µs means 100 m.

Switching on, the cable first takes the share $Z/(R_s+Z)$ of the 1 V, and the far end shows $1+\Gamma$ times that: 1.33 V for 200 Ω and 10 Ω. Each round trip then multiplies the change by $\Gamma\,\Gamma_s$, with $\Gamma_s=(R_s-Z)/(R_s+Z)$ for the source. Adding them all up gives
$$V=\frac{R}{R+R_s}\times1\text{ V},$$
the plain circuit rule: 0.95 V for 200 Ω and 10 Ω.
:::
:::::

### What this picture leaves out

A real pulse fades and spreads as it runs, so far echoes are weak and blurred. Here the box swallows the whole echo. A fault is rarely a perfect cut or short, and a kink or a wet joint gives a smaller echo.

## Say it back

Why does a wave turn back at a cut?

<details><summary>One possible answer</summary>

The wave carries current, but none can pass the cut. A second wave forms whose current cancels it there, and that wave runs back.

</details>

::: card
Where the volts for each ampere change, part of a wave turns back: $\Gamma=(R-Z)/(R+Z)$. The time of the echo gives the place.
:::

## Check yourself

::: quiz
An echo comes back upside down. The cable is probably

- crushed. => No voltage can stand there, so the echo cancels it.
- cut. -> A cut sends the pulse back the same way up.
- ended in 50 Ω. -> Then nothing comes back.
:::

::: quiz
To get no echo at all from the end

- put 50 Ω there. => It wants the same ratio the wave has.
- leave it open. -> Then all of it comes back.
- join core to shield. -> Then all of it comes back, upside down.
:::

::: quiz
The echo time doubles. The fault is

- twice as far. => The journey there and back doubled.
- four times as far. -> Distance grows in step with time.
- half as far. -> A longer wait means farther.
:::

## Try it on paper

::::: two
::: txt
**1.** In a foam cable, $2.45\times10^8$ m/s, an echo of the same sign returns after 0.84 µs. What and where?

<details><summary>Worked answer</summary>

Same sign: a break. $d=2.45\times10^8\times0.84\times10^{-6}/2=103$ m.

</details>
:::

::: txt
**2.** A 50 Ω cable ends in 150 Ω. How high is the echo, and what share of the power returns?

<details><summary>Worked answer</summary>

$\Gamma=(150-50)/(150+50)=0.50$. The share of power is $\Gamma^2=25\%$.

</details>
:::
:::::

## Sources

- Wikipedia, [Time-domain reflectometer](https://en.wikipedia.org/wiki/Time-domain_reflectometer). Finding faults in cables from the echo.
- Wikipedia, [Reflections of signals on conducting lines](https://en.wikipedia.org/wiki/Reflections_of_signals_on_conducting_lines). Open, short and matched ends.
- Wikipedia, [Optical time-domain reflectometer](https://en.wikipedia.org/wiki/Optical_time-domain_reflectometer). The same test for a fibre.

## Go further

- **Do:** stand about 60 m from a large bare wall, away from traffic, and clap once. Then clap in a steady beat, nearly three a second, so each clap falls on the last echo. The time between claps, times 340 m/s, is twice your distance.
- **Read:** [A wave on a wire](../a-wave-on-a-wire/index.html), for where the 50 Ω comes from.
