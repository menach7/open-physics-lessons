---
title: Light switched by sound
topic: acousto-optic modulators and frequency shift
time: 25
needs: sound-that-bends-light
goals:
- Say why the bent beam has a slightly different colour.
- Say what limits how fast the beam can be switched.
- Work out the switching time from the width of the beam.
---

::: lead
A passing siren sounds high as it comes and low as it goes. The stripes of sound in a crystal move too, and the light they turn changes its pitch. They can also switch a beam on and off.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Left: the crystal of the last lesson, with a switch on the sound and a detector in the new beam. Right: the front of the sound arriving at the laser beam, shown much slowed. Below: the light in the new beam.]{.soft}
:::

::: txt
The new beam exists only where there is sound. Switch the sound on: its front has to travel to the laser beam and across it, at the speed of sound.

**Guess first.** Which switches faster, a wide laser beam or a narrow one?

<details><summary>Check your guess</summary>

A narrow one. The front of the sound crosses it sooner.

</details>

**One more guess.** Glass carries sound faster than tellurium dioxide. Does it switch the same beam faster or slower?

<details><summary>Check your guess</summary>

Faster, because the front crosses the beam sooner. But glass bends far less light for the same sound power.

</details>
:::
:::::

## The physics

**Moving mirrors.** The stripes that turn the light are moving. A wave sent back by a mirror coming towards it comes back higher in pitch, and by a mirror going away, lower. For light, pitch is colour: higher is a little bluer, lower a little redder. For light in a crystal this gives a change of exactly the pitch of the sound. It is called the *Doppler shift*.

**Lumps add up.** Light comes in [lumps](../light-comes-in-lumps/index.html), and so does sound. The new beam is a lump of light that has taken one lump of sound, or given one up. Each lump carries a push along its wave, shown as an arrow, and the three arrows close into a triangle.

::::: two
::: fig
<div id="fig2"></div>

[Left: the arrows of the light going in, the sound and the light going out. Right: the straight beam and the new beam falling together on a detector flicker at the pitch of the sound.]{.soft}
:::

::: txt
The colour changes far too little to see. But let the straight beam and the new one fall on one detector, and their sum swells and fades.

**Guess first.** How often does it flicker with sound of 80 MHz?

<details><summary>Check your guess</summary>

80 million times a second: the two beams differ in pitch by just that.

</details>

Now make the new light lower by 100 MHz.
:::
:::::

### Cutting, marking and counting seconds

Many lasers that cut or mark give their light in short, strong bursts. A crystal with sound in it, inside the laser, can hold the light back and then let it go.

Atomic clocks need colours that differ by small, exact steps, to cool their atoms and throw them upwards. Sound of a known pitch adds just such a step to a laser beam.

## The maths

::::: two
::: txt
### 1. The change of pitch

For stripes moving at speed $v$, a distance $\Lambda=v/f$ apart,
$$\delta f=\frac{2nv\sin\theta}{\lambda}=\frac{v}{\Lambda}=f,$$
using $2\Lambda\sin\theta=\lambda/n$ from the last lesson. In lumps: $hf_{\text{out}}=hf_{\text{in}}\pm hf$, with $h$ Planck's constant.

On red light of 633 nm, 80 MHz changes the wavelength by 0.11 pm, a millionth of a millionth of a metre being 1 pm.
:::

::: txt
### 2. The switching time

Take a round beam, brightest in the middle, of width $d$ where its brightness has fallen to $1/e^2$, about a seventh. A sharp front of sound crossing it takes
$$t_{10\to90}=0.64\,\frac dv$$
to take the new beam from a tenth to nine tenths of its full light. The 0.64 is computed for this round beam in the site's `check.py`; the maker's note in the sources gives 0.65. In tellurium dioxide, $v=4200$ m/s: 15 ns for a 0.1 mm beam, about 150 ns for 1 mm.
:::
:::::

### What this picture leaves out

A narrow beam switches fast but spreads over more angles, and only those near the Bragg angle are bent, so less light gets across. The front of the sound is not perfectly sharp, and its source takes time to start. The film is slowed some twenty million times. The colour of the new beam is drawn the same, as the eye would see it.

## Say it back

Why is the bent beam a slightly different colour?

<details><summary>One possible answer</summary>

It is turned back by stripes that move. Stripes coming towards the light raise its pitch and stripes going away lower it, by the pitch of the sound.

</details>

::: card
Moving stripes change the pitch of the light they turn by the pitch of the sound. The beam switches only as fast as sound crosses it.
:::

## Check yourself

::: quiz
The sound runs away from the light. The new beam is

- lower in pitch. => The stripes move away, as a mirror going away.
- higher in pitch. -> That is for stripes coming towards it.
- unchanged. -> The stripes are moving.
:::

::: quiz
The beam is made half as wide. The switching time

- halves. => The front has half as far to go.
- doubles. -> A narrower beam is crossed sooner.
- stays the same. -> It is set by the width and the speed.
:::

::: quiz
On a detector, the straight beam and the new beam together

- flicker at the pitch of the sound. => Their pitches differ by just that.
- give a steady light. -> Two different pitches drift in and out of step.
- flicker at the pitch of the light. -> No detector follows that.
:::

## Try it on paper

::::: two
::: txt
**1.** In tellurium dioxide a beam must switch in 5.0 ns. How narrow must it be?

<details><summary>Worked answer</summary>

$d=tv/0.64=5.0\times10^{-9}\times4200/0.64=33$ µm.

</details>
:::

::: txt
**2.** A mirror sends the new beam back through the same sound, and it is bent again the same way. Each time it gains 80 MHz. By how much is it raised?

<details><summary>Worked answer</summary>

Twice the sound's pitch: 160 MHz.

</details>
:::
:::::

## Sources

- ISOMET, [Acousto-optic modulation](https://wiki.physics.wisc.edu/yavuz/images/f/fe/AO_Modulation_isomet.pdf), application note. The switching time and the speed of sound.
- Wikipedia, [Acousto-optic modulator](https://en.wikipedia.org/wiki/Acousto-optic_modulator). The change of pitch, and going through twice.
- Wikipedia, [Q-switching](https://en.wikipedia.org/wiki/Q-switching). Lasers that give bursts, held back by sound in a crystal.
- E. A. Donley and others, [Double-pass acousto-optic modulator system](https://www.nist.gov/publications/compact-double-pass-acousto-optic-modulator-system), NIST. The frequency shifter.
- E. A. Donley and others, [Laser cooling in an atomic fountain](https://tf.nist.gov/general/pdf/2085.pdf), NIST. Its use in a fountain clock.

## Go further

- **Do:** next time a siren passes, listen for the step down in pitch as it goes by. It is the same change.
- **Read:** [Doppler effect](https://en.wikipedia.org/wiki/Doppler_effect), on Wikipedia.
