---
title: Sound that bends light
topic: acousto-optic effect and Bragg diffraction
time: 25
needs: squeezed-plastic-shows-colours what-waves-in-sound
goals:
- Say why sound in a crystal can send a light beam in a new direction.
- Say why this happens at one angle only.
- Work out the angle between the two beams from the pitch of the sound.
colour: Λ=violet λ=red η=red
---

::: lead
Tilt a CD under a lamp and colours fan out: its fine, even lines send light in new directions. Inside a clear crystal, sound can draw such lines. Switch the sound on, and part of a laser beam leaves another way.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Left: a sound maker is glued under a clear crystal. A source drives it millions of times a second, and sound runs up through the crystal. Right: a small piece inside. The sound is denser stripes and thinner ones, moving up. For each pitch the laser is aimed at the best slant; the tilt is counted from there.]{.soft}
:::

::: txt
Sound is a squeeze that travels. Where the crystal is squeezed, its *index* is a little higher: light goes slower there. So the sound is a row of even stripes in the index.

The beam meets the stripes at a small slant. Each stripe reflects a very little of it.

**Guess first.** Raise the pitch of the sound. Where does the new spot go?

<details><summary>Check your guess</summary>

Further from the straight one. A higher pitch packs the stripes closer, and closer stripes turn light through a larger angle.

</details>

**One more guess.** Turn the sound power up and up. Does the new beam keep getting brighter?

<details><summary>Check your guess</summary>

No. It reaches all of the light, and then more power sends some of it back into the straight beam.

</details>
:::
:::::

## The physics

**Many weak mirrors.** One stripe reflects almost nothing. But the beam crosses the sound for 20 mm, and every part of that path adds a little reflection. If all the little waves arrive *in step*, crest on crest, they add up, as in [the colours of a soap film](../colours-of-a-soap-film/index.html). The new beam can then take all the light.

**One angle only.** The little waves are in step only when the beam meets the stripes at the right slant. This is the *Bragg angle*. Tilt the beam a little, and each reflection is a bit behind the one before. Added up, they cancel.

::::: two
::: fig
<div id="fig2"></div>

[Tellurium dioxide with sound of 80 MHz at low power. Each arrow is the reflection from one slice of the path; its direction shows where it is in its swing.]{.soft}
:::

::: txt
**Guess first.** At the right slant the arrows make a straight line. What shape do they make when the new beam is dark?

<details><summary>Check your guess</summary>

A ring. Each arrow is turned a bit more than the last, and after a full turn the chain ends where it began. The reflections add up to nothing.

</details>

Tilt the beam and find the first ring.
:::
:::::

### Steering a beam with no moving part

Change the pitch of the sound, and the new beam swings to a new direction within microseconds. Nothing has to move. The slant is then no longer perfect, so the swing must stay small: in this crystal a step from 80 to 90 MHz still bends 92% of the light, but at 120 MHz only 2% is left. Machines that write fine patterns with a laser steer their beam this way, and so do some microscopes.

## The maths

::::: two
::: txt
### 1. The stripes

Their spacing is the wavelength of the sound, $\Lambda=v/f$, for speed $v$ and pitch $f$. In tellurium dioxide $v=4200$ m/s, so at 80 MHz $\Lambda=52.5$ µm.

### 2. The angle

Reflections from stripe to stripe are in step when
$$2\Lambda\sin\theta=\lambda/n,$$
with $\theta$ inside the crystal, $\lambda$ the wavelength of the light in air and $n$ the index. Outside, the new beam leaves at $\lambda f/v$ from the straight one: 12.1 mrad, or 0.69°, for red light at 633 nm.
:::

::: txt
### 3. How much is bent

$$\eta=\frac{X^2\,\sin^2\sqrt{X^2+Y^2}}{X^2+Y^2},$$
with $X=\dfrac{\pi}{2}\sqrt{P/P_{100}}$ for sound power $P$, and $Y=\pi L\,\delta\theta/\Lambda$ for a tilt $\delta\theta$ inside the crystal. All the light is bent by
$$P_{100}=\frac{\lambda^2H}{2M_2L}.$$
$M_2$ says how strongly a material couples sound to light. It is $n^6p^2/\rho v^3$, where $p$ is one number from the crystal's [table](../how-few-numbers-a-crystal-needs/index.html), here $p_{13}$, and $\rho$ is the density. For tellurium dioxide, $n=2.26$, $p_{13}=0.34$ and $\rho=6000$ kg/m³ give the value used here. With $M_2=35\times10^{-15}$ s³/kg, a path $L=20$ mm and a sound beam $H=2$ mm high, $P_{100}=0.57$ W. Half that bends 80%. At full power the first dark tilt is 5.1 mrad outside.
:::
:::::

### What this picture leaves out

One clean new beam needs a long path through the sound. A thin layer of stripes sends light into many beams, as a grating does. The light does not travel with the sound: the stripes are slow, and only tilt it. The crystal's two indices, the fading of the sound and the spreading of both beams are left out. The pale lines inside the crystal only hint at the many reflections.

## Say it back

Why does the sound bend the light at one angle and not at others?

<details><summary>One possible answer</summary>

Each stripe reflects a little. Only at the Bragg angle do the little waves arrive in step and add. At other angles each is a bit behind the last, and they cancel.

</details>

::: card
Sound draws stripes in a crystal. At one slant their many weak reflections add, and the light leaves at an angle set by the pitch of the sound.
:::

## Check yourself

::: quiz
The pitch of the sound is doubled. The angle between the two beams

- doubles. => The stripes are twice as close.
- halves. -> Closer stripes turn light further, not less.
- stays the same. -> It follows the spacing of the stripes.
:::

::: quiz
With the sound on, the beam is tilted well away from the Bragg angle. The light

- goes straight on. => The little reflections cancel.
- is bent at a new angle. -> No angle but the right one gives a strong beam.
- is absorbed. -> The crystal stays clear.
:::

::: quiz
Glass instead of tellurium dioxide, same sound power. The new beam is

- much weaker. => Glass couples sound to light far less.
- brighter. -> Its $M_2$ is more than twenty times smaller.
- the same. -> The material matters greatly.
:::

## Try it on paper

::::: two
::: txt
**1.** In tellurium dioxide, what is the angle between the beams for sound of 200 MHz and light of 633 nm?

<details><summary>Worked answer</summary>

$\lambda f/v=633\times10^{-9}\times200\times10^6/4200=30$ mrad $=1.73°$.

</details>
:::

::: txt
**2.** The sound power is one tenth of $P_{100}$, with no tilt. What share is bent?

<details><summary>Worked answer</summary>

$X=(\pi/2)\sqrt{0.1}=0.50$ and $\eta=\sin^2X=0.23$, or 23%.

</details>
:::
:::::

## Sources

- ISOMET, [Acousto-optic modulation](https://wiki.physics.wisc.edu/yavuz/images/f/fe/AO_Modulation_isomet.pdf), application note. Speed of sound in tellurium dioxide; share bent against power.
- Wikipedia, [Acousto-optic modulator](https://en.wikipedia.org/wiki/Acousto-optic_modulator). The angle, and the power needed.
- J. B. Khurgin, [Optical isolation by temporal modulation](https://arxiv.org/abs/2211.11604), arXiv. $M_2$ of tellurium dioxide.
- MT-Berlin, [TeO₂ for acousto-optics](https://mt-berlin.com/frames_ao/descriptions/teo2.htm) and [crystal data](https://mt-berlin.com/frames_cryst/descriptions/teo2_pmo.htm). $p_{13}$, the index and the density of tellurium dioxide.
- [US patent 5,268,911](https://patents.google.com/patent/US5268911A/en). $M_2$ of glass (fused silica).
- RefractiveIndex.INFO, [TeO₂](https://refractiveindex.info/?shelf=main&book=TeO2&page=Uchida-o) and [SiO₂](https://refractiveindex.info/?shelf=main&book=SiO2&page=Malitson). The two indices.
- M. Koechlin and others, [Laser lithography with acousto-optic deflection](https://pubmed.ncbi.nlm.nih.gov/19725679/), Review of Scientific Instruments. A laser writer steered this way.
- K. Kobliha and P. Hauschwitz, [Programmable vs. static beam shaping](https://arxiv.org/abs/2608.11861), arXiv. Steering within microseconds.

## Go further

- **Do:** shine a laser pointer at a CD held flat, never towards anyone's eyes, and find the new spots on the wall. Its lines do what the sound does, but stand still.
- **Read:** [Acousto-optics](https://en.wikipedia.org/wiki/Acousto-optics), on Wikipedia.
