---
title: Getting all the power across
topic: impedance matching
time: 30
needs: waves-that-stand-on-a-line colours-of-a-soap-film
goals:
- Say how one more joint can stop an echo.
- Choose the impedance and length of a matching piece.
- Explain why it works only near some frequencies.
---

::: lead
Before an ultrasound scan, a cold jelly goes on the skin. Where air lies between probe and skin, the sound turns back instead of going in. The jelly's main job is to push out that air.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Not to scale. A transmitter feeds a 50 Ω cable, and at the far end a 200 Ω antenna waits. You may put a piece of another cable between them. The box shows the echoes from its two joints, as they come back over time.]{.soft}
:::

::: txt
A 50 Ω cable meets an antenna (an aerial) that takes power from it as a 200 Ω resistor would; [How a wire sends radio](../how-a-wire-sends-radio/index.html) says why. As in [Echoes in a cable](../echoes-in-a-cable/index.html), part of the wave turns back at the joint: here 36% of the power.

**Guess first.** You add a piece of cable in between, so now there are *two* joints. Can that make less come back?

<details><summary>Check your guess</summary>

Yes, none at all. With a piece of 100 Ω that is a quarter of a wavelength long, all the power goes on.

</details>

Give the piece a length, then change its impedance. At 100 MHz a wave in the cable is 2.0 m long, so a quarter of it is 0.50 m.
:::
:::::

## The physics

**Two echoes.** Each joint sends a part of the wave back. With 100 Ω in the middle, 50 to 100 and 100 to 200 are the same step, one doubling, so the two joints reflect equally strongly.

**Half a wave apart.** The second echo has gone through the piece and back, twice a quarter of a wave. It arrives half a wave late, so it is up where the first is down.

**And all the others.** Part of the wave goes to and fro inside the piece and leaks out again and again. The second echo alone is a little weaker than the first. The later ones make up the difference, and then nothing comes back.

Making the parts of a path fit like this, so that nothing turns back, is called *impedance matching*. One coil or capacitor can do it too, if it is put at the right place along the cable. [A Smith chart](../how-to-use-a-smith-chart/index.html) shows where.

**Any length?** A piece half a wave long puts the second echo a whole wave late, in step again. It then changes nothing.

### The same trick with light

Light also turns back where it goes from air into glass. Bare glass of index 1.52 sends back 4.3% at each face. Coat it with magnesium fluoride, index 1.38, a quarter of a wave thick, and only 1.3% comes back, for the colour the coating is made for. Coatings of this kind are used on camera lenses and many glasses, and several layers cut the echo further. The echoes cancel as they do in [a soap film](../colours-of-a-soap-film/index.html). An ultrasound probe has a matching layer on its face too.

## One frequency

::::: two
::: fig
<div id="fig2"></div>

[The same antenna, with the piece of 100 Ω and 0.50 m. The curve shows how much power comes back at each frequency.]{.soft}
:::

::: txt
The piece is a quarter of a wave long at one frequency only.

**Guess first.** At twice that frequency, how much comes back?

<details><summary>Check your guess</summary>

36%, as with no piece. There the piece is half a wave long.

</details>

Slide the frequency. Find where the piece still does well.
:::
:::::

## The maths

::::: two
::: txt
### 1. A quarter wave turns a load upside down

A piece of impedance $Z$, a quarter of a wavelength long, with a load $R$ at its end, looks from the front like a load of
$$R_\text{in}=\frac{Z^2}{R}.$$
No echo needs $R_\text{in}=Z_1$, the impedance of the cable. With $R=Z_2$,
$$Z=\sqrt{Z_1Z_2}.$$
For 50 and 200 Ω this is 100 Ω.

And with echoes: each joint then sends back the same share $r=1/3$ of the voltage. The first echo is $r$. The later ones add to
$$(1-r^2)\,r\,(1+r^2+r^4+\ldots)=r,$$
all upside down against the first, so $r-r=0$. Each round trip in the piece multiplies by $r^2$, and all of these arrive in step.
:::

::: txt
### 2. Light

For light going straight in, the refractive index $n$ plays the part of one over $Z$. The best coating between air ($n_1$) and glass ($n_2$) then has
$$n=\sqrt{n_1n_2},$$
a quarter of a wavelength thick. For glass of 1.52 that is 1.23. No hard coating has so low an index, so magnesium fluoride, 1.38, is a good second best.
:::
:::::

### What this picture leaves out

The match is exact at one frequency and at its odd multiples. Wider matches use several pieces or several coatings. Here the cable and the piece lose nothing. And "no echo" is not the same question as "which load takes the most power from a battery": the aim here is that nothing turns back.

## Say it back

Why does a second joint help, when one joint already sends power back?

<details><summary>One possible answer</summary>

The two joints send back echoes that can cancel. With the joints a quarter of a wave apart, the second echo comes back half a wave late.

</details>

::: card
A piece a quarter of a wave long, with impedance $\sqrt{Z_1Z_2}$, hides the step between $Z_1$ and $Z_2$: the echoes cancel and everything goes on.
:::

## Check yourself

::: quiz
To match 50 Ω to 200 Ω the piece should have

- 100 Ω. => The square root of 50 times 200.
- 125 Ω. -> That is halfway between, not the root of the product.
- 250 Ω. -> That is the two added.
:::

::: quiz
The piece was made for 100 MHz. At 200 MHz it

- changes nothing: 36% comes back. => It is then half a wave long.
- works twice as well. -> The two echoes are now in step.
- blocks everything. -> No more comes back than with no piece.
:::

::: quiz
The coating on a lens is about

- a quarter of a wavelength of light thick. => Then the two echoes are half a wave apart.
- as thick as the lens. -> It is far thinner than a hair.
- one wavelength thick. -> Then the two echoes would not be opposed.
:::

## Try it on paper

::::: two
::: txt
**1.** Which quarter-wave piece matches a 50 Ω cable to a load of 112.5 Ω?

<details><summary>Worked answer</summary>

$Z=\sqrt{50\times112.5}=\sqrt{5625}=75$ Ω.

</details>
:::

::: txt
**2.** A lens has index 1.70. What is the best index and thickness of a coating for light of 550 nm?

<details><summary>Worked answer</summary>

$n=\sqrt{1.70}=1.304$. The thickness is a quarter of the wavelength inside the coating, $550/(4\times1.304)=105$ nm.

</details>
:::
:::::

## Sources

- Wikipedia, [Impedance matching](https://en.wikipedia.org/wiki/Impedance_matching). Why a mismatch sends power back.
- Wikipedia, [Quarter-wave impedance transformer](https://en.wikipedia.org/wiki/Quarter-wave_impedance_transformer). The quarter-wave piece, and that it fits one frequency.
- Wikipedia, [Anti-reflective coating](https://en.wikipedia.org/wiki/Anti-reflective_coating). Glass, magnesium fluoride and quarter-wave layers.
- Wikipedia, [Medical ultrasound](https://en.wikipedia.org/wiki/Medical_ultrasound). The jelly, the air, and the matching layer on the probe.

## Go further

- **Do:** hold a pair of coated glasses and a plain window pane so that each mirrors a lamp. Which image of the lamp is fainter, and does its colour differ from the lamp's?
- **Read:** [The colours of a soap film](../colours-of-a-soap-film/index.html), the same two echoes with light.
