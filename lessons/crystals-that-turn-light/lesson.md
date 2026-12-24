---
title: Crystals that turn light
topic: wave plates and polarising beam splitters
time: 30
needs: one-crystal-two-speeds a-filter-that-lets-more-through
goals:
- Say how a sheet with two speeds changes the way light swings.
- Work out how thick a sheet must be to turn the swing.
- Say how a disc player can send returning light to a detector.
---

::: lead
Stick a few layers of clear packing tape on a piece of clear plastic. Hold it in front of an LCD computer screen that shows plain white (its light already swings one way only) and look through sunglasses that are polarising. The clear tape shows colours.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Left: the reading head of a disc player, not to scale: a laser, a cube, a thin crystal sheet, a lens, the disc and a detector. Right: inside the sheet, with far fewer waves than real. The disc's surface is taken as a plain mirror.]{.soft}
:::

::: txt
Light is a wave that swings from side to side. The direction of that swing is its *polarisation*.

The cube lets one direction of swing through and throws the crosswise one out sideways. The laser's light passes it. To reach the detector, the light coming back from the disc must swing the other way.

**Guess first.** The light passes the crystal sheet twice, going and coming. Can two passes turn its swing to the crosswise direction?

<details><summary>Check your guess</summary>

Yes, if each pass delays one swing by a quarter of a wave. Two passes make half a wave, and that turns the swing.

</details>
:::
:::::

## The physics

**The sheet has two directions of its own.** Light swinging along one travels a little slower than light swinging along the other. Any swing is a mix of those two.

**So one falls behind.** When they come out, they add up again, but out of step. Now the tip of the arrow can trace a slanting line, an oval or a circle.

**A quarter of a wave** behind, with the sheet at $45^\circ$: a circle. **Half a wave** behind: a straight swing again, turned.

### In a disc player

One design of a reading head uses just this. The laser's light goes through the cube and a *quarter-wave sheet* to the disc. It comes back through the same sheet. Now its swing is crosswise, so the cube sends all of it to the detector, and almost none back into the laser. The cube is a *polarising beam splitter*: it throws nothing away, it sorts.

## Before and after

::::: two
::: fig
<div id="fig2"></div>

[One light wave before and after a sheet. The arrows show the swing at each place along the beam.]{.soft}
:::

::: txt
**Guess first.** A sheet turns red light by exactly a right angle. Does it do the same to blue light?

<details><summary>Check your guess</summary>

No. The sheet delays by a length, and that length is a different fraction of a blue wave. A sheet is right for one colour. That is why clear tape shows colours.

</details>
:::
:::::

## The maths

::::: two
::: txt
### 1. The delay

In a sheet of thickness $d$, the slower swing falls behind by
$$\frac{\Delta n\,d}{\lambda}\ \text{waves},$$
where $\Delta n$ is how much the two indices differ. A quarter wave needs $d=\lambda/4\Delta n$; a half wave, twice that.

For red light, 633 nm: quartz, $\Delta n\approx0.009$, needs 17.6 µm for a quarter. Calcite, 0.17, needs under 1 µm. One measured packing tape, 0.012, needs 13 µm.
:::

::: txt
### 2. What comes out

Take the two parts along the sheet's directions, and multiply one by $e^{i\delta}$, with $\delta$ the delay as an angle. For half a wave, $\delta=\pi$: a swing at $\theta$ to the sheet leaves at $-\theta$, so it has turned by $2\theta$.

### 3. Back through the cube

Going and coming, the delay is $2\delta$. The share sent to the detector is
$$\sin^2 2\theta\ \sin^2\delta.$$
With $\theta=45^\circ$ and a quarter wave it is 1.
:::
:::::

### What this picture leaves out

A real quartz sheet is often some whole waves thicker than the thinnest one, which is too thin to handle; then it is even fussier about colour. The delay also changes if light crosses it at a slant. A real disc is covered in tiny pits that the laser reads; here it is only a mirror. Many reading heads use other parts for the same job.

## Say it back

Why does the light coming back from the disc go to the detector and not back into the laser?

<details><summary>One possible answer</summary>

It passes the quarter-wave sheet twice, so one swing ends up half a wave behind the other. That turns its swing by a right angle, and the cube throws that direction sideways, to the detector.

</details>

::: card
A crystal sheet slows one swing more than the other. A quarter wave makes a circle, a half wave turns the swing, and a sorting cube sends each swing its own way.
:::

## Check yourself

::: quiz
A half-wave sheet has its own direction at $20^\circ$ to the swing. The swing turns by

- $40^\circ$. => Twice the angle.
- $20^\circ$. -> The swing is mirrored about the sheet's direction, so it moves twice as far.
- $90^\circ$. -> Only for a sheet at $45^\circ$.
:::

::: quiz
The swing lies along one of the sheet's own directions. The light comes out

- swinging as before. => There is nothing crosswise to fall behind.
- in a circle. -> A circle needs equal parts of both.
- turned by $45^\circ$. -> The sheet cannot turn what has one part only.
:::

::: quiz
A polarising beam splitter

- sends the two swings different ways. => Nothing is lost.
- swallows one swing. -> That is a polarising filter.
- turns the swing. -> The crystal sheet does that.
:::

## Try it on paper

::::: two
::: txt
**1.** A half-wave sheet is turned $15^\circ$ from the swing. How much of the light then passes a filter set along the old direction?

<details><summary>Worked answer</summary>

The swing turns by $30^\circ$. The filter passes $\cos^2 30^\circ=75\%$.

</details>
:::

::: txt
**2.** You stick two layers of packing tape on glass, the same way round, 26 µm together, with $\Delta n=0.012$. What do they do to red light of 633 nm that swings at $45^\circ$ to the tape?

<details><summary>Worked answer</summary>

$0.012\times26/0.633=0.49$ of a wave, almost exactly half. So it is a half-wave sheet, and it turns the swing by $2\times45^\circ=90^\circ$. Between crossed filters the tape looks bright.

</details>
:::
:::::

## Sources

- Wikipedia, [Waveplate](https://en.wikipedia.org/wiki/Waveplate). Turning by twice the angle, the circle, the thickness and whole-wave sheets.
- Wikipedia, [Birefringence](https://en.wikipedia.org/wiki/Birefringence). The indices of quartz and calcite.
- A. D. Slepkov, [Quantitative measurement of birefringence in transparent films across the visible spectrum](https://arxiv.org/abs/2206.06983). The packing tape.
- R. Kawasaki and H. Shindo, [US patent 8054731](https://patents.google.com/patent/US8054731), Photodetector and optical pickup apparatus. A reading head with a sorting cube and a quarter-wave sheet.

## Go further

- **Do:** put clear packing tape, in layers at different angles, on clear plastic between a white LCD computer screen and polarising sunglasses. Tilt your head and watch the colours change.
- **Read:** [Polarizer](https://en.wikipedia.org/wiki/Polarizer), on Wikipedia.
