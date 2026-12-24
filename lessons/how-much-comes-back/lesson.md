---
title: How much comes back
topic: Fresnel equations
time: 30
needs: waves-in-every-direction echoes-in-a-cable
goals:
- Say why a surface between two clear things sends some light back.
- Say how the share depends on the angle and the direction of the swing.
- Explain why one swing sends nothing back at one angle.
---

::: lead
At night your window is a mirror. By day it is not. Did the glass change?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Left: a lamp, a surface and an eye, from the side. Right: the surface, much enlarged, with the electric field of the three waves. Angles are measured from the straight-on line, the dashed one.]{.soft}
:::

::: txt
No, the glass did not change. It always sends back about 8%, some at each face. By day the light from outside drowns that. At night it is dark outside, and your bright room is what you see.

**Guess first.** You look at the glass more and more flatly. Does it send back more or less?

<details><summary>Check your guess</summary>

More. Seen almost along its surface, even a clear pane is nearly a perfect mirror.

</details>

Change the angle. Then turn the swing of the field.
:::
:::::

## The physics

**The fields must join.** Along the surface, the electric field just above must equal the field just below, and the same holds for the magnetic field. In glass a wave has more magnetic field for the same electric field. So a wave going in and a wave going through cannot in general match both. A third wave, coming back, makes up the difference.

**Who sends it back.** The passing wave shakes the electrons in the glass. Each shaking electron sends out waves. Together, the ones near the surface make the returning wave.

**The special angle.** An electron sends nothing along the line it swings on. When the field swings in the page, there is one angle at which that line points exactly the way the returning light would have to go. Then nothing comes back. [A filter that lets more through](../a-filter-that-lets-more-through/index.html) uses this angle.

### Glare

Light bounced off water or a wet road swings mostly level. Polarising sunglasses block a level swing, so most of that glare does not reach your eyes.

## The whole curve

::::: two
::: fig
<div id="fig2"></div>

[The share of light that comes back from one face, against the angle. One curve for each way of swinging, and their average, which is what ordinary light does.]{.soft}
:::

::: txt
**Guess first.** At the special angle for glass, one swing gives nothing back. Does the other also give little?

<details><summary>Check your guess</summary>

No, about 15%. Only one of the two vanishes there.

</details>

Compare water, glass and diamond.
:::
:::::

## The maths

::::: two
::: txt
### 1. Straight on

Join the electric and the magnetic field along the surface. Going straight from index $n_1$ into $n_2$, the returning field is $r$ times the incoming one (the Γ of the cable), and the share of power, here called $R$ (not a resistance), is
$$R=r^2=\left(\frac{n_1-n_2}{n_1+n_2}\right)^2.$$
This is the rule of [echoes in a cable](../echoes-in-a-cable/index.html), with an impedance that goes as $1/n$. For glass of 1.5 it gives 4.0%, for water 2.0%, for diamond 17%.
:::

::: txt
### 2. At a slant

With $\sin\theta=n\sin\theta_t$, for light in air,
$$r_s=\frac{\cos\theta-n\cos\theta_t}{\cos\theta+n\cos\theta_t},\qquad r_p=\frac{n\cos\theta-\cos\theta_t}{n\cos\theta+\cos\theta_t}.$$
Here $s$ swings level with the surface and $p$ in the page. These are the *Fresnel equations*. The top of $r_p$ is zero when
$$\tan\theta=n,$$
at 56.3° for glass and 53.1° for water. With $\sin\theta=n\sin\theta_t$ this happens when $\theta+\theta_t=90^\circ$, so the returning ray would stand at right angles to the passing one. For glass the average is 8.9% at 60°, 39% at 80° and 90% at 89°.
:::
:::::

### What this picture leaves out

Metals take up light and follow other numbers. A pane has two faces, and light bounces between them: straight on, 7.7% comes back. The index changes a little with colour. A rough surface sends the light back in many directions. From glass into air more can come back, even all of it: see [Light that cannot get out](../light-that-cannot-get-out/index.html).

## Say it back

Why does any light come back from clear glass?

<details><summary>One possible answer</summary>

Along the surface, the electric and the magnetic field must each be the same on both sides. The wave going in and the wave going on cannot in general match both, so a third wave goes back.

</details>

::: card
A surface sends some light back so that the fields can join. The flatter you look, the more comes back, and at one angle one swing gives none.
:::

## Check yourself

::: quiz
Window glass at night, compared with by day, sends back

- the same share. => Only what else you can see has changed.
- much more. -> The glass does not know the time.
- nothing. -> It is the mirror you see at night.
:::

::: quiz
Looking straight down into water, about how much light comes back?

- 2%. => Water is a weak mirror straight on.
- 20%. -> That is far more than water gives.
- none. -> Some always returns, straight on.
:::

::: quiz
At the special angle, what comes back from glass?

- only light that swings level with the surface. => The other swing has vanished.
- nothing at all. -> Only one of the two swings vanishes.
- all of it. -> That happens only along the surface.
:::

## Try it on paper

::::: two
::: txt
**1.** Light swinging level with the glass meets a window at 80° from straight on. $n=1.5$. How much comes back from one face?

<details><summary>Worked answer</summary>

$\sin\theta_t=\sin80^\circ/1.5=0.657$, so $\cos\theta_t=0.754$. $r_s=(0.174-1.131)/(0.174+1.131)=-0.73$. $R=0.54$, so 54%.

</details>
:::

::: txt
**2.** Light goes straight through five panes of index 1.5. Ignoring light that bounces more than once, how much gets through?

<details><summary>Worked answer</summary>

Ten faces, each letting 96% through: $0.96^{10}=0.66$, about two thirds.

</details>
:::
:::::

## Sources

- Wikipedia, [Fresnel equations](https://en.wikipedia.org/wiki/Fresnel_equations). The formulas, 4% and 8% for glass.
- Wikipedia, [Brewster's angle](https://en.wikipedia.org/wiki/Brewster%27s_angle). The special angle, the electrons, and polarising sunglasses.
- Wikipedia, [One-way mirror](https://en.wikipedia.org/wiki/One-way_mirror). Why the bright side sees itself.

## Go further

- **Do:** look at a shiny floor or a pond through polarising sunglasses, and tilt your head from side to side. When is the glare least?
- **Read:** [A filter that lets more through](../a-filter-that-lets-more-through/index.html), where the special angle turns ordinary light into one swing.
