---
title: How to use a Smith chart
topic: the Smith chart
time: 35
needs: getting-all-the-power-across how-a-wire-sends-radio
goals:
- Read what the end of a cable looks like from any place.
- Stop an echo with one coil or capacitor.
- Read an aerial's curve on the chart.
---

::: lead
An aerial sends a fifth of the power back down the cable. One small coil cures it. Where do you put it, and how big must it be?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Left: a 50 Ω cable with a resistor and a coil or capacitor at its end, a probe, and how far the voltage swings along the line. Right: the Smith chart. All at 100 MHz, where a wave in this cable is 2.0 m long.]{.soft}
:::

::: txt
With a map you do not work out the way; you follow the road. A *Smith chart* is a map of every possible end of a cable. Each end is one dot. The middle means no [echo](../echoes-in-a-cable/index.html), and the further out the dot, the larger the echo.

**Guess first.** You slide the probe along the line, away from the end. What does the dot do?

<details><summary>Check your guess</summary>

It goes round the middle, clockwise, at the same distance. The echo stays as large; only its timing changes. One metre, half a wave, brings the dot once round.

</details>

Set the end, then slide the probe.
:::
:::::

## The physics

**One dot for each end.** The numbers on the chart are shares of the cable's own 50 Ω, so one chart serves every cable. The middle is 1, which is 50 Ω. The point at the far right is an open end, the one at the far left a short. Anywhere on the rim there is no resistance to take power in, so all of it comes back.

**Circles and arcs.** Each circle holds one resistance, marked on the level line. Each arc holds one *reactance*, the ohms of a coil or a capacitor, marked round the edge. Coils are in the upper half, capacitors in the lower. The dot is where its circle and its arc cross. 100 Ω with a coil of 50 Ω is circle 2, arc 1. A minus sign means a capacitor.

**Going along the cable turns the dot.** Towards the source it goes clockwise, towards the end the other way. Once round is half a wave, not a whole one. The echo makes the way there and back, so half a wave of cable changes its journey by a whole one.

**A part in series moves the dot along its circle.** The resistance stays. A coil takes the dot clockwise along the circle, a capacitor the other way.

**Matching means walking the dot to the middle.** Go back along the line until the dot is on the circle through the middle. Then put in the part that takes it the rest of the way.

### Where it is used

Phillip Smith of Bell Telephone Laboratories published the chart in 1939, and others had the same idea at about that time. Instruments that test circuits, the *network analysers*, still draw it: one look tells which part to add.

## Stop the echo

::::: two
::: fig
<div id="fig2"></div>

[The end is 100 Ω with a coil of 50 Ω: 20% of the power comes back. Step 1 goes back along the line. Step 2 puts one part in series there. Its value in nH or pF is for 100 MHz.]{.soft}
:::

::: txt
**Guess first.** The end already has a coil. Can one more part make the echo vanish, if you put it 25 cm back from the end?

<details><summary>Check your guess</summary>

Yes: another coil of 50 Ω. At 0.25 m the line looks like 50 Ω and a capacitor of 50 Ω. The coil cancels the capacitor, and 50 Ω is left. From there to the source there is no echo; between the coil and the end it still runs to and fro.

So for this end: 25 cm back, a coil of 80 nH.

</details>

Do step 1 until the red dot lies on the circle through the middle. Then do step 2.
:::
:::::

## Read an aerial

::::: two
::: fig
<div id="fig3"></div>

[The aerial of [How a wire sends radio](../how-a-wire-sends-radio/index.html), 1.44 m long, now on a 50 Ω cable. Left: its dot at each frequency from 80 to 120 MHz, as an analyser draws it. Right: the echo as a plain curve.]{.soft}
:::

::: txt
The chart is for one frequency at a time. Draw a dot for each, and join them.

**Guess first.** Below its best frequency the aerial is too short. Does it then look like a coil or like a capacitor?

<details><summary>Check your guess</summary>

A capacitor: the dot is in the lower half. Above the best frequency it is too long, and looks like a coil.

</details>

Move the frequency and watch both pictures.
:::
:::::

## The maths

::::: two
::: txt
### 1. The chart

Write what is at the end as $z=Z/50\,\Omega=r+jx$, with $r$ the resistance and $x$ the reactance, both as shares of 50 Ω. Engineers write $j$ for $i$, with $j^2=-1$. The echo is
$$\Gamma=\frac{z-1}{z+1},$$
and the chart is the flat picture of $\Gamma$. Equal $r$ is a circle with its middle at $r/(1+r)$ and radius $1/(1+r)$. Equal $x$ is a circle with its middle at $(1,\,1/x)$ and radius $1/|x|$.
:::

::: txt
### 2. Along the line

Going back by $d$ from the end turns the echo:
$$\Gamma\to\Gamma\,e^{-2j\beta d},$$
with $\beta=2\pi/\lambda$, the $k$ of the other lessons; on cables engineers write β.
One full turn needs $d=\lambda/2$. Half a turn gives $-\Gamma$, the dot of $1/z$. That is the quarter-wave rule of [Getting all the power across](../getting-all-the-power-across/index.html).
:::
:::::

### What this picture leaves out

A dot holds for one frequency. The cure of the second figure works near 100 MHz only. A part joined across the cable, from core to shield, is read on the chart turned by half a circle (*admittance*), which this lesson does not cover. A cable that loses power would make the walk wind inwards.

## Say it back

How do you stop an echo with one part?

<details><summary>One possible answer</summary>

Go back along the cable until the dot is on the circle through the middle, then put in series the coil or capacitor that cancels what is left.

</details>

::: card
The middle is no echo. Going along the cable turns the dot round it. A part in series slides the dot along a circle. Walk the dot to the middle.
:::

## Check yourself

::: quiz
Going 0.50 m back from the end, at 100 MHz in this cable, the dot

- goes half way round the middle. => Once round takes 1.0 m.
- goes once round. -> That takes half a wave, 1.0 m.
- moves towards the middle. -> Without loss the echo stays as large.
:::

::: quiz
The dot is in the lower half of the chart. The line there looks like

- a resistor with a capacitor. => The lower half is for capacitors.
- a resistor with a coil. -> Coils are in the upper half.
- a short. -> A short is at the far left.
:::

::: quiz
The line looks like 50 Ω with a capacitor of 50 Ω. To stop the echo, put in series

- a coil of 50 Ω. => It cancels the capacitor.
- a capacitor of 50 Ω. -> That takes the dot further from the middle.
- a resistor of 50 Ω. -> The capacitor is still there, and the resistor takes power.
:::

## Try it on paper

::::: two
::: txt
**1.** A 25 Ω resistor ends a 50 Ω cable. Where is its dot, what is the SWR, and what do you read a quarter of a wave back?

<details><summary>Worked answer</summary>

$z=0.5$ and $\Gamma=-1/3$: **a third of the way from the middle to "short"**. SWR $=(1+\tfrac13)/(1-\tfrac13)=$ **2**. Half a turn gives $+1/3$, so $z=2$: **100 Ω**.

</details>
:::

::: txt
**2.** An end looks like 50 Ω with a capacitor of 50 Ω. Which single part, put in right at the end, stops the echo? How large is it at 100 MHz, and how much came back before?

<details><summary>Worked answer</summary>

**A coil of 50 Ω**: $50/(2\pi\times10^8)=$ **80 nH**. Before, $z=1-j$ and $|\Gamma|=0.447$, so **20%** came back.

</details>
:::
:::::

## Sources

- Wikipedia, [Smith chart](https://en.wikipedia.org/wiki/Smith_chart). The chart, its 1939 publication, others who had the idea, and analysers that draw it.
- Wikipedia, [Phillip Hagar Smith](https://en.wikipedia.org/wiki/Phillip_Hagar_Smith). Bell Telephone Laboratories.
- Wikipedia, [Network analyzer](https://en.wikipedia.org/wiki/Network_analyzer_(electrical)). The instrument and its Smith chart display.
- Wikipedia, [Electrical reactance](https://en.wikipedia.org/wiki/Electrical_reactance). The ohms of coils and capacitors.

- MIT, [course 6.013, section 14.6](https://web.mit.edu/6.013_book/www/chapter14/14.6.html). Going from the load towards the source turns the dot clockwise.

The aerial's numbers are worked out here by the thin-wire method of the lesson on radio aerials.

## Go further

- **Do:** copy the chart of the first figure on paper. Mark 25 Ω, go half a circle round the middle, and read off 100 Ω.
- **Read:** [Getting all the power across](../getting-all-the-power-across/index.html), the same cure with a piece of cable.
