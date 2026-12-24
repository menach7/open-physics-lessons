---
title: Getting light into a ring
topic: evanescent coupling and critical coupling
time: 30
needs: light-in-circles light-that-cannot-get-out
colour: T=gold
goals:
- Say how light crosses from a fibre into a ring without touching it.
- Say why there is a best gap, and what happens closer and farther.
- Work out how much light is left in the fibre, and how strong it gets in the ring.
---

::: lead
How do many messages share one fibre, each in its own colour? On a chip, a tiny ring beside a light path can pick one colour out and let the rest pass. But total reflection keeps light inside a ring. So how does it get in, and why is closest not best?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[A glass ball of radius 50 µm and light of 1550 nm. The gap is drawn hugely enlarged. About 294 waves fit round the ball, not the few drawn.]{.soft}
:::

::: txt
The light in the ball reaches a little past the glass. A thin fibre held close shares that reach, so some light crosses the gap.

**Guess first.** You bring the fibre closer and closer. Does the ring take more and more light?

<details><summary>Check your guess</summary>

No. It is best at one gap. Closer than that, the light leaks back out too fast.

</details>

**One more guess.** At the best gap, how much light comes out of the far end of the fibre?

<details><summary>Check your guess</summary>

None, for light of the ring's own colour. All of it goes into the ring.

</details>

Then move **Colour**. Ten megahertz away, the ring hardly takes the light.
:::
:::::

## The physics

**The light reaches out.** Just outside the glass there is still a fading field, as in [Light that cannot get out](../light-that-cannot-get-out/index.html). It reaches a few hundred nanometres. A second piece of glass within that reach picks some of it up.

**In and out by the same door.** The gap that lets light in also lets it out. From far away little gets in. Very close, light gets in easily but leaves before it can build up.

**The best gap.** The ring holds most when it leaks back to the fibre as fast as it loses light by itself. This is *critical coupling*. Farther away the ring is *undercoupled*. Closer it is *overcoupled*. A wine glass made to sing with a wet finger is like this: the finger both feeds the ringing and drains it, so one pressure is best.

**Why the end of the fibre goes dark.** Past the ball, two waves travel on: the light that passed by, and the light coming back out of the ring. At the best gap they are equal and opposite, so they cancel. The light is not blocked. It goes into the ring, and ends as heat and scattered light there.

**With a second light path** on the far side of the ring, most of the light of the ring's own colour comes out there instead of ending as heat. Chips use such rings to take one message off a stream of light, or to add one.

**54 watts from 1 milliwatt.** With 1 mW in the fibre, about 54 W goes round the ring. It is not free. It is 82 nanoseconds' worth of the arriving light, saved up, just as [between two mirrors](../light-between-two-mirrors/index.html).

**Turn it up.** A strong light warms the ring and moves the colour it takes: [A ring that warms itself](../a-ring-that-warms-itself/index.html).

### Colour by colour

::::: two
::: fig
<div id="fig2"></div>

[Left: the light left in the fibre, for each colour. Right: how much the ring holds, for each gap.]{.soft}
:::

::: txt
Scan the colour of the light and watch the end of the fibre. Where the ring takes light, less comes out. On a graph this is a notch, called a *dip*. The narrow range of colours the ring takes is its *line*.

**Guess first.** You bring the fibre closer than the best gap. Does the dip get narrower or wider?

<details><summary>Check your guess</summary>

Wider, and shallower. The light leaves the ring sooner. A ring that keeps light for a shorter time is less picky about colour.

</details>

The deepest dip is not the narrowest. Far away the dip is as narrow as the ring's own line, but hardly there.
:::
:::::

## The maths

::::: two
::: txt
### 1. How the leak falls off

Outside the glass the field fades as $e^{-x/d}$, with $d=235$ nm here ([step 3 of the reflection lesson](../light-that-cannot-get-out/index.html)). The power that crosses goes as the field squared, so it falls twice as fast:
$$\kappa_e=100\,\kappa_i\,e^{-g/117.5\ \text{nm}}.$$
Here $\kappa_i$ is the rate at which the ring loses energy by itself, and $\kappa_e$ the rate at which it leaks to the fibre, at gap $g$. We take $\kappa_i/2\pi=1.934$ MHz ($Q=10^8$). The factor 100 depends on the fibre; it is a choice for this lesson.

### 2. The stored light

Let $|a|^2$ be the energy in the ring and $|s|^2$ the power arriving. Write $\kappa=\kappa_i+\kappa_e$ for the two leaks together, and $\Delta$ for the colour's distance from the ring's own (in radians per second).

In each lap the wave in the ring loses a small share of its height and gains a little from the fibre. Many small steps, one after the other, make a smooth change. Energy goes as the height squared, so when the energy fades at the rate $\kappa$, the height $a$ fades at $\kappa/2$:
$$\frac{da}{dt}=-\left(\frac\kappa2+i\Delta\right)a+\sqrt{\kappa_e}\,s .$$
The fibre carries on with $s-\sqrt{\kappa_e}\,a$.

### 3. Left in the fibre

When all is steady, $a=\sqrt{\kappa_e}\,s/(\kappa/2+i\Delta)$. So the share left in the fibre is
$$T=\left|1-\frac{\kappa_e}{\kappa/2+i\Delta}\right|^2.$$
The rest, $1-T$, equals $\kappa_i|a|^2/|s|^2$: what the ring loses. Nothing goes missing.
:::

::: txt
### 4. On the ring's own colour

With $\Delta=0$,
$$T=\left(\frac{\kappa_i-\kappa_e}{\kappa_i+\kappa_e}\right)^2.$$
It is zero when $\kappa_e=\kappa_i$: at a gap of $117.5\times\ln100=541$ nm. There the dip is $\kappa/2\pi=3.9$ MHz wide, twice the ring's own line.

At gaps of 0, 200, 541 and 900 nm the share left in the fibre is 96%, 80%, 0 and 83%. The ring then holds 0.04, 0.20, 1 and 0.17 of the most it can.

### 5. How strong inside

The energy is $|a|^2=4\kappa_e|s|^2/(\kappa^2+4\Delta^2)$. It goes round $658\times10^9$ times a second, so the power going round is that number times $|a|^2$. At the best gap it is 54 000 times what arrives.
:::
:::::

### What this picture leaves out

Light must also run at the same speed in the fibre and in the ring, so the fibre has to be thin, about 1 to 2 µm. A fibre very close also shifts the colour of the line and scatters light. Real dips do not reach exactly zero: one experiment with a fibre and a glass sphere measured about 1 part in 400. Prisms and waveguides on chips do the same job as the fibre.

## Say it back

Why does a fibre that is too close give the ring less light?

<details><summary>One possible answer</summary>

The gap is a door both ways. Very close, light gets in easily but also gets out again at once. It cannot build up. The ring holds most when it leaks to the fibre as fast as it loses light by itself.

</details>

::: card
Closest is not best: a ring holds most when it leaks to the fibre as fast as it loses light by itself.
:::

## Check yourself

::: quiz
You bring the fibre slowly closer, until it touches. What happens to the light held in the ring?

- It grows all the way. -> Closer also lets light out faster.
- It grows, then falls again. => It is largest at the best gap.
- It stays the same, since the fibre carries the same power. -> The gap sets how much crosses, in both directions.
:::

::: quiz
At the best gap no light comes out of the far end of the fibre. Why?

- The ball blocks the fibre. -> Nothing is in the way. Move the colour a little and the light passes.
- It is all reflected back to the start. -> In this picture nothing goes back. It goes into the ring.
- Two waves cancel there, and the energy goes into the ring's losses. => What passes by and what comes back out are equal and opposite.
:::

::: quiz
Total reflection keeps light in the ring. How does light get in from outside?

- Through a small mark on the surface. -> A mark would spill light and spoil the ring.
- Across the gap, through the field that reaches outside the glass. => The fibre and the ring share that field.
- It cannot. The light has to be made inside the ring. -> Light goes in the same way it leaks out.
:::

## Try it on paper

::::: two
::: txt
**1.** A fibre takes light from a ring three times as fast as the ring loses it by itself. What share of the light is left in the fibre, on the ring's own colour?

<details><summary>Worked answer</summary>

$T=\left(\frac{1-3}{1+3}\right)^2=25\%$.

</details>
:::

::: txt
**2.** For that ring, how much closer than the best gap is the fibre?

<details><summary>Worked answer</summary>

The leak falls by $e$ for each 117.5 nm, and it is 3 times the best. So the fibre is $117.5\times\ln3=129$ nm closer.

</details>
:::
:::::

## Sources

- M. Cai, O. Painter and K. J. Vahala, "Observation of critical coupling in a fiber taper to a silica-microsphere whispering-gallery mode system", *Physical Review Letters* 85, 74 (2000), [abstract](https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.85.74).
- L. Ding and others, [a fibre taper beside a small disk](https://arxiv.org/abs/1206.3698) (2010). The leak falls off exponentially with the gap; the dip on either side of critical coupling.
- G. Perin and others, [small glass spheres with ultraviolet light](https://arxiv.org/abs/2211.03391) (2022). The gap moves the ring from undercoupled to overcoupled.
- Wikipedia, [Optical ring resonators](https://en.wikipedia.org/wiki/Optical_ring_resonators).
- Wikipedia, [Optical add-drop multiplexer](https://en.wikipedia.org/wiki/Optical_add-drop_multiplexer). Adding and dropping single colours on a shared fibre.
- M. Bahadori and others, [microring resonators in silicon photonic interconnects](https://lightwave.ee.columbia.edu/sites/default/files/content/docs/Papers/2018/mb_2018.pdf) (2018). Rings as add-drop filters on chips.

## Go further

- **Do:** make a wine glass sing with a wet finger, then press harder and softer. Listen for the best pressure.
- **Read:** Wikipedia, [Evanescent field](https://en.wikipedia.org/wiki/Evanescent_field). The reach outside glass, and other uses of it.
