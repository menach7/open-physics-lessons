---
title: Any shape from simple shapes
topic: Fourier series and separation of variables
time: 30
needs: settle-spread-or-travel how-still-waves-move
goals:
- Say what it means to take a shape apart into simple waves.
- Say why the place of a pluck changes the sound of a string.
- Say why fine detail in heat fades first.
---

::: lead
Pluck a guitar string near its end and it sounds bright. Pluck it in the middle and it sounds mellow. It is the same note. What is different?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Top: a finger pulls the string aside, much exaggerated. Right: the size of each simple wave. Below: the first five simple waves and, beside them, waves added up over the pulled shape.]{.soft}
:::

::: txt
Try it, with a guitar or a tight rubber band over a box: pluck near one end, then in the middle.

**Guess first.** Can a string with a sharp corner be built out of smooth, round waves?

<details><summary>Check your guess</summary>

Yes, as closely as you like, if you add enough of them. Each new one repairs a little more of the corner.

</details>

Move the finger, then add waves one by one.
:::
:::::

## The physics

**Simple waves.** A string held at both ends has shapes that keep their form: one arch, two arches, three, and so on. Each only grows and shrinks, at its own rate.

**Any shape is a sum.** The pulled string is one particular mix of these arches. This is a *Fourier series*. Let go, and each arch swings by itself. Add them at any later moment and you have the string.

**The pluck chooses the mix.** A wave that stands still at the place you pull gets nothing. Pull in the middle and every even wave is missing. Pull one fifth along and every fifth one is.

**So the sound differs.** Near the end, the higher waves get a larger share, and the note sounds brighter.

### Where one plays, and where one listens

A guitarist changes the tone by plucking nearer the bridge or farther from it. An electric guitar's pickup senses the string only where it sits: a wave that never moves at that place is missed.

A phone uses the same idea for pictures. The JPEG method cuts a picture into squares of 8 by 8 dots and writes each square as a sum of such waves. It keeps the fine ones only roughly, or drops them.

## Heat, taken apart

::::: two
::: fig
<div id="fig2"></div>

[A copper rod, warm in its middle half, with both ends held in ice. Red: the temperature, on the rod and in the graph. Dashed: the first and third simple waves. Right: what is left of each.]{.soft}
:::

::: txt
**Guess first.** The warm part starts with square shoulders. What goes first, the shoulders or the hump?

<details><summary>Check your guess</summary>

The shoulders. They are made of the fine waves, and those die fastest. Soon one smooth arch is left.

</details>

Run the time and watch the bars.
:::
:::::

## The maths

::::: two
::: txt
### 1. Separate the two

For a string, $\partial^2y/\partial t^2=v^2\,\partial^2y/\partial x^2$. Try $y=X(x)\,T(t)$ and divide:
$$\frac{T''}{v^2T}=\frac{X''}{X}.$$
The left side depends only on time and the right only on place, so both equal one constant. With both ends held, a distance $L$ apart (not the coil $L$ of a cable), only
$$X=\sin\frac{n\pi x}{L},\qquad n=1,2,3\ldots$$
fit, and then $T=\cos(n\pi vt/L)$ if the string is let go from rest. This is *separation of variables*.
:::

::: txt
### 2. How much of each

For a starting shape $f(x)$, multiply by one wave and take twice the average:
$$b_n=\frac{2}{L}\int_0^L f(x)\sin\frac{n\pi x}{L}\,dx.$$
Pulled in the middle to height 1, the first five are 0.81, 0, −0.090, 0 and 0.032. Pulled one fifth along: 0.74, 0.30, 0.134, 0.047 and 0.

For the rod each wave dies instead:
$$e^{-n^2\pi^2Dt/L^2}.$$
In 10 cm of copper the first falls to 37% in 9.1 s, the third in 1.0 s.
:::
:::::

### What this picture leaves out

How loud one of the higher waves, an *overtone*, sounds depends on more than its size: its pitch, the guitar's body and your ear all count. Where a shape jumps, the sum overshoots by about 9% of the jump, however many waves you add. And the whole method works because the equations are linear: two solutions added make another.

## Say it back

Why does the place of the pluck change the sound and not the note?

<details><summary>One possible answer</summary>

Every pluck mixes its sound from the same set of simple waves, and the lowest one, which sets the note, is always there. The place only changes how much of each there is, and leaves some out.

</details>

::: card
Take a shape apart into simple waves, let each one live by its own simple rule, and add them up again.
:::

## Check yourself

::: quiz
Pull a string exactly in the middle. Which simple waves are missing?

- the even ones: 2, 4, 6 and so on. => They stand still in the middle.
- the odd ones. -> Those swing most in the middle.
- none. -> A wave with a still place in the middle cannot be started there.
:::

::: quiz
In the warm rod, which wave lasts longest?

- the first, one arch. => The broader the wave, the more slowly it dies.
- the seventh. -> Fine waves die fastest.
- all the same. -> Each dies at its own rate.
:::

::: quiz
A JPEG picture saves space mostly by

- keeping the fine waves less accurately. => The eye hardly misses them.
- dropping the broadest waves. -> Those carry most of the picture.
- making the picture smaller. -> It keeps the same number of dots.
:::

## Try it on paper

::::: two
::: txt
**1.** A square wave of height 1 is $\frac{4}{\pi}\left(\sin x+\frac13\sin3x+\frac15\sin5x+\ldots\right)$. What do the first three terms give at $x=\pi/2$?

<details><summary>Worked answer</summary>

$\frac{4}{\pi}\left(1-\frac13+\frac15\right)=1.10$, ten percent above the true 1.

</details>
:::

::: txt
**2.** In the rod the first wave takes 9.1 s to fall to $1/e$. After 9.1 s, how much of the third is left?

<details><summary>Worked answer</summary>

It dies nine times as fast, so $e^{-9}$ is left: about 0.012% of its start.

</details>
:::
:::::

## Sources

- Wikipedia, [Fourier series](https://en.wikipedia.org/wiki/Fourier_series) and [Separation of variables](https://en.wikipedia.org/wiki/Separation_of_variables). The method.
- Daniel Russell, [Standing waves on a string](https://www.acs.psu.edu/drussell/demos/string/fixed.html). Which waves a pluck leaves out.
- Tillman, [Response effects of guitar pickup position](https://till.com/articles/PickupResponse). Where a pickup sits.
- Wikipedia, [JPEG](https://en.wikipedia.org/wiki/JPEG). Squares, cosine waves and what is dropped.
- Wikipedia, [Gibbs phenomenon](https://en.wikipedia.org/wiki/Gibbs_phenomenon). The overshoot at a jump.
- Wikipedia, [Thermal diffusivity](https://en.wikipedia.org/wiki/Thermal_diffusivity). The value for copper.

## Go further

- **Do:** on a guitar, pluck the string at its middle and then touch it lightly there. Then pluck near the bridge and touch the middle again. When does a higher note stay?
- **Read:** [How still waves move](../how-still-waves-move/index.html), where the same sum rules an electron in a box.
