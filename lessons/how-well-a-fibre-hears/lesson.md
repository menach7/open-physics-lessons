---
title: How well a fibre hears
topic: resolution and sensitivity of fibre sensing
time: 25
needs: a-fibre-that-listens
goals:
- Say what limits how close two sounds may be.
- Say why some sounds give no signal, however loud.
- Work out the highest pitch a length of fibre can follow.
---

::: lead
Try to read raised letters with your whole palm and they blur together; a fingertip tells them apart. A listening fibre also needs a small enough touch, and it has three limits that pull against each other.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Left: the trench and the box, with two sources on the ground, and below them the signal against the distance between the marks. Right: 40 m of the fibre, with the wave of the ground in it and two marks. The wave is shown far slower than real.]{.soft}
:::

::: txt
The box compares the echoes from two points of the fibre. The length between them is the *gauge length*. The ground's wave stretches some of that length and squeezes some, and the box hears only the sum.

**Guess first.** A louder sound is always easier to hear. Can a loud sound give no signal at all?

<details><summary>Check your guess</summary>

Yes. If a whole wave fits between the marks, as much is stretched as squeezed, and the sum is nothing.

</details>

**One more guess.** The same pitch travels in rock and in soil. In which is the wave longer?

<details><summary>Check your guess</summary>

In rock: the wave goes faster, so it gets further in one swing.

</details>
:::
:::::

## The physics

**The flash and the marks set the closest pair.** The fibre is read with short flashes. At any moment the echoes reaching the box come from a whole short piece of fibre, half as long as the flash itself. Two sounds closer than that blur into one. The same happens to two sounds closer than the two marks, because the box hears only the sum between them.

**The marks set what is felt.** A short gauge length gives little stretch, so a faint signal. A longer one gives more, up to half a wave; when a whole wave fits, the signal is gone.

**The length of the fibre sets the highest pitch.** A new flash waits for the last echo. To follow a swing, at least two flashes are needed in it. So a long fibre misses high notes.

::::: two
::: fig
<div id="fig2"></div>

[What the box reads along 100 m of fibre when two sources shake the ground, one weak. The red bar is the piece of fibre heard at one moment, drawn to the same scale. A simple model, with made-up noise. The marks are taken to be close together.]{.soft}
:::

::: txt
A short flash separates places well. But it brings back little light, so the noise is large.

**Guess first.** A flash twice as long: does the noise grow or fall?

<details><summary>Check your guess</summary>

It falls, because more light comes back. The price is a longer piece of fibre heard at once.

</details>

Now lift the weak source clear of the noise, and then tell two sources 10 m apart.
:::
:::::

### Choosing for the job

Someone setting up a fibre chooses the flash and the gauge length for what must be heard. Along a pipeline of 40 km a flash can leave only a few thousand times a second. That is enough to tell that someone is digging, but not to make out what they say: speech on a telephone reaches 3400 swings a second.

## The maths

::::: two
::: txt
### 1. Closest pair, highest pitch

A flash lasting $T$ gathers echoes from a piece of fibre $cT/2n$ long, with $n=1.468$. For 100 ns that is 10.2 m.

A fibre of length $L$ allows $c/2nL$ flashes a second, and two are needed for each swing:
$$f_{\max}=\frac{c}{4nL}.$$
For 10 km that is 5.1 kHz, for 50 km 1.02 kHz.
:::

::: txt
### 2. What the two marks feel

A wave of length $\Lambda=v/f$ stretches the fibre by a share $\varepsilon$ at most. Adding it up over a gauge length $G$, the largest signal is
$$\varepsilon G\,\frac{|\sin(\pi G/\Lambda)|}{\pi G/\Lambda}.$$
The shape $\sin x/x$ is called *sinc*.
It is nothing when $G=\Lambda,2\Lambda,\dots$ and largest when $G=\Lambda/2,3\Lambda/2,\dots$

**How faint?** If the noise turns the echo's arrow by 0.01 radians over 10 m, the smallest strain that shows is $1.1\times10^{-10}$.
:::
:::::

### What this picture leaves out

A sound that meets the fibre from the side is felt much less, by the square of the cosine of the angle. Real ground has many speeds: here the soil figure is for a wave along the surface, the others for a push wave. The fibre must also be held well by the ground.

## Say it back

Why is the longest gauge length not the best?

<details><summary>One possible answer</summary>

A wave that just fits into it stretches and squeezes equal amounts and is not felt. Short waves, the high pitches, fit first.

</details>

::: card
A short flash separates places but adds noise. A wave that fits between the marks is not felt. A long fibre cannot follow high pitches.
:::

## Check yourself

::: quiz
The flash is made half as long, and the marks are put half as far apart. Two sources can be told apart when they are

- half as far apart. => The piece heard at once and the gap between the marks are both half as long.
- twice as far apart. -> A shorter flash and closer marks separate better.
- just as far apart. -> Both limits have been halved.
:::

::: quiz
A sound whose wave is exactly as long as the gauge length gives

- no signal. => As much is stretched as squeezed.
- the largest signal. -> That needs half a wave between the marks.
- half the largest signal. -> The two halves cancel fully.
:::

::: quiz
A longer fibre can follow

- only lower pitches. => Its flashes must be further apart in time.
- higher pitches. -> Each echo takes longer to come home.
- the same pitches. -> The wait for the last echo sets the rate.
:::

## Try it on paper

::::: two
::: txt
**1.** Two sounds 2.0 m apart must be told apart, with marks closer than that. How long may the flash be?

<details><summary>Worked answer</summary>

$T=2nd/c=2\times1.468\times2.0/(3.0\times10^{8})=19.6$ ns: about 20 ns.

</details>
:::

::: txt
**2.** A fibre is 25 km long. What is the highest pitch it can follow?

<details><summary>Worked answer</summary>

$c/4nL=3.0\times10^{8}/(4\times1.468\times25\,000)=2.04$ kHz.

</details>
:::
:::::

## Sources

- Wikipedia, [Distributed acoustic sensing](https://en.wikipedia.org/wiki/Distributed_acoustic_sensing). Flash length, closest pair and rate of flashes.
- A. Xenaki and others, [Distributed acoustic sensing for ocean applications](https://arxiv.org/abs/2502.18344), arXiv. What the gauge length does.
- Wikipedia, [Rayleigh wave](https://en.wikipedia.org/wiki/Rayleigh_wave). Wave speeds near the surface of soil.
- US EPA CLU-IN, [Seismic reflection and refraction](https://clu-in.org/characterization/technologies/default2.focus/sec/Geophysical_Methods/cat/Seismic_Reflection_and_Refraction). Wave speeds in wet sand and rock.
- Wikipedia, [Voice frequency](https://en.wikipedia.org/wiki/Voice_frequency). The pitches of speech on a telephone.

## Go further

- **Do:** close your eyes and tell two coins apart by the ridges on their edges, first with a fingertip, then with your palm.
- **Read:** [Sinc function](https://en.wikipedia.org/wiki/Sinc_function), on Wikipedia.
