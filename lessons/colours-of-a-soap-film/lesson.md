---
title: Colours of a soap film
topic: thin-film interference
time: 25
needs: why-glass-splits-colours
goals:
- Say where the colours of a soap film come from.
- Work out which colours a given film reflects strongly.
- Choose a coating that removes a reflection.
---

::: lead
Soap water has no colour. Neither has air. Yet a soap bubble shines in pink, gold and green, and just before it bursts, it turns black.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Colours worked out from the light reflected by a film of water (index 1.33) in white light, using the response of the human eye. Very faint colours are drawn brighter than they are. A real film, held upright, is thicker at the bottom, so it shows bands; here it is even. At 0° the lamp and the eye are drawn a little apart.]{.soft}
:::

::: txt
Light is reflected twice: at the front of the film and at the back. Only about 2% each time. You see both together.

**Guess first.** Make the film thinner and thinner, down to almost nothing. Will it look bright or dark?

<details><summary>Check your guess</summary>

Dark. The two paths are then almost equally long, and yet the waves cancel. One of them is turned upside down when it is reflected. The physics part says why.

</details>

**One more guess.** Go the other way, to a thick film. Why do the colours go pale?

<details><summary>Check your guess</summary>

In a thick film many colours are strong at the same time, spread all over the rainbow. Together they look white.

</details>
:::
:::::

## The physics

**Two reflections, one a little late.** The light from the back has gone through the film and out again. Whether the two add up or cancel depends on how the extra path compares with the wave.

**Each colour has its own answer.** For one thickness, green may add up while red and blue cancel. The film then looks green. No dye is needed.

::: fig
<div id="fig2"></div>
:::

**One of them is flipped.** Light going from air into water is reflected upside down. Light going from water into air is not. So a film of almost no thickness gives two waves that cancel: black.

**Where does the light go?** Nothing is lost. What is not reflected goes through.

### Making a reflection vanish

::::: two
::: fig
<div id="fig3"></div>

[How much light a coated piece of glass (index 1.52) reflects. The dashed line is bare glass.]{.soft}
:::

::: txt
The same trick, used the other way: put a thin layer on a lens so that its two reflections cancel.

The layer should be a quarter of a wave thick, and its index should lie *between* air and glass. Then both reflections are flipped, and the extra path of half a wave makes them cancel.

A coated lens still looks faintly purple. The layer is right for green, so a little red and blue come back.

**What if** you pile up many layers so that all reflections *add*? Then you get a mirror better than silver. Lasers use them.
:::
:::::

## The maths

::::: two
::: txt
### 1. The extra path

A film has thickness $d$ and index $n$. Inside it the light travels at an angle $\theta$ to the upright line. The second wave is late by
$$2nd\cos\theta .$$
(It is $\cos$, not $1/\cos$: the longer way inside is more than made up by the head start of the first wave outside.)

### 2. Bright and dark

The flip adds half a wave. So a colour is **strong** when
$$2nd\cos\theta=\left(m+\tfrac12\right)\lambda,\qquad m=0,1,2,\dots$$
and **missing** when $2nd\cos\theta=m\lambda$. For $d\to0$ all colours are missing.

### 3. How strong

At each surface the share of the *wave* that turns back is $r=(n-1)/(n+1)=0.142$ for water. Adding two waves of nearly this size,
$$R\approx4r^2\sin^2\!\left(\frac{2\pi nd\cos\theta}{\lambda}\right).$$
At best that is 8% of the light.

### 4. Tilting the film

A larger angle makes $\cos\theta$ smaller, so the strong colours move to shorter waves. Move your head and the colours wander.
:::

::: txt
### 5. The coating

Two surfaces: air to layer ($n$), layer to glass ($n_g$), with
$$r_1=\frac{1-n}{1+n},\qquad r_2=\frac{n-n_g}{n+n_g},\qquad\delta=\frac{4\pi nd}\lambda .$$
All the echoes between the surfaces add up to
$$R=\frac{r_1^2+r_2^2+2r_1r_2\cos\delta}{1+r_1^2r_2^2+2r_1r_2\cos\delta}.$$
For a quarter wave, $\delta=\pi$ and
$$R=\left(\frac{r_1-r_2}{1-r_1r_2}\right)^2=\left(\frac{n^2-n_g}{n^2+n_g}\right)^2 .$$
It is zero for $n=\sqrt{n_g}=1.23$. No solid that lasts has such a low index. Magnesium fluoride has 1.38, which gives 1.3% in place of 4.3%.

### 6. The layer that glows black

A film thinner than about 30 nm reflects almost nothing. The thinnest black films are only 5 nm thick: two layers of soap with hardly any water between them.
:::
:::::

### What this picture leaves out

A real film hangs, and its water runs down, so it is thicker at the bottom. That is why you see bands of colour that drift. Lamps with only a few sharp colours give much stronger and longer lasting bands than daylight.

## Say it back

Why does a soap film turn black just before it bursts?

<details><summary>One possible answer</summary>

It has become much thinner than a wave of light, so the two reflections have no real path difference. But one of them is flipped and the other is not. They cancel for every colour.

</details>

::: card
Two weak reflections, one a little late. The delay picks the colour.
:::

## Check yourself

::: quiz
A soap film is far thinner than a wave of light. What does it look like?

- White, because all colours are in step. -> They would be, but one of the two reflections is flipped.
- Black. => The two reflections cancel for every colour.
- Clear blue, the shortest wave. -> At about 80 nm it is bluish white. Thinner than that, every colour fades.
:::

::: quiz
A film reflects no red light at all. Where did the red go?

- It was destroyed when the waves cancelled. -> Energy does not vanish. Cancelling in one direction means more in another.
- It went through the film. => What is missing on one side is extra on the other.
- The soap soaked it up. -> The water and soap are almost perfectly clear.
:::

::: quiz
You tilt a film. Its reflected colour moves towards blue. Why?

- The light travels a longer way through the film. -> It does, but the first wave gets a head start outside that more than makes up for it.
- The delay between the two waves gets shorter. => It goes as $\cos\theta$, so shorter waves now fit.
- Blue light bends more. -> It does, but only a little. That is not what you see here.
:::

## Try it on paper

::::: two
::: txt
**1.** For which thicknesses up to 600 nm does a film of water ($n=1.33$) reflect green light of 532 nm best, seen straight on?

<details><summary>Worked answer</summary>

$d=(m+\frac12)\lambda/2n=(m+\frac12)\times200$ nm: 100, 300 and 500 nm.

</details>
:::

::: txt
**2.** A lens of glass ($n_g=1.52$) gets a layer of magnesium fluoride ($n=1.38$). How thick should it be for 550 nm, and how much light is still reflected there?

<details><summary>Worked answer</summary>

A quarter wave: $550/(4\times1.38)=99.6$ nm. Then
$$R=\left(\frac{1.38^2-1.52}{1.38^2+1.52}\right)^2=0.013 .$$
Bare glass reflects 4.3%.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 3, [section 3.4](https://openstax.org/books/university-physics-volume-3/pages/3-4-interference-in-thin-films).
- HyperPhysics, [Thin film interference](http://hyperphysics.phy-astr.gsu.edu/hbase/phyopt/thinfilm.html).
- Wikipedia, [Anti-reflective coating](https://en.wikipedia.org/wiki/Anti-reflective_coating).
- C. Wyman, P.-P. Sloan and P. Shirley, [Simple analytic approximations to the CIE XYZ color matching functions](https://jcgt.org/published/0002/02/01/), 2013. Used to work out the colours in the figure.

## Go further

- **Read:** [Structural coloration](https://en.wikipedia.org/wiki/Structural_coloration), Wikipedia. Butterflies and peacocks have colours without dye.
- **Do:** dip a mug in soapy water and hold it on its side against a dark background, with a white wall or window reflected in it. Watch the bands move down until the top turns black.
- **Do:** look at the lens of a camera or a pair of coated glasses, and find the purple or green reflection of a lamp.
