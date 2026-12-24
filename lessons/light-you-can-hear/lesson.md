---
title: Light you can hear
topic: photoacoustic effect
time: 25
needs: what-waves-in-sound
goals:
- Say why a short flash on a drop makes a sound, and a steady light does not.
- Say what sets how loud the sound is and how long it lasts.
- Work out the size of a drop from the length of its sound.
---

::: lead
Lightning heats the air so fast that it booms. A short flash of light can do the same to a drop of blood: the drop gives a tiny click.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Left: a flash lamp over a dish of water, with a drop in it and a microphone for water 20 mm away. Right: the drop, enlarged. Below: the screen, with the pressure the microphone feels. The sound is shown far slower than real, and the drop's swelling is drawn far too large.]{.soft}
:::

::: txt
The drop swallows part of the light and warms by about a thousandth of a degree. The screen shows what reaches the microphone 13 millionths of a second later.

**Guess first.** You leave the light on, steady. Does the drop go on making a sound?

<details><summary>Check your guess</summary>

No. It warms once and stays warm. Only a sudden change of heat makes a sound.

</details>

**One more guess.** The same flash hits a drop of clear water. Louder or fainter?

<details><summary>Check your guess</summary>

Far fainter. Water swallows very little of this light.

</details>
:::
:::::

## The physics

**A flash warms it.** Some of the light is swallowed and turns into heat.

**It has no time to swell.** Warm things want to grow. The flash is over before the drop can make room, so the pressure inside it jumps.

**The pressure leaves as sound.** A push runs out from the drop, followed by a pull. The longer it lasts, the larger the drop. The more light was swallowed, the stronger it is. This is the *photoacoustic effect*. Bell heard it in 1880, with sunlight chopped on and off.

### Measuring films on computer chips

A very short flash makes a tiny click at the top of a thin layer on a chip. The click travels down, echoes off the bottom and comes back, and a second flash catches its return. The time gives the thickness of the layer. Chip makers use this.

### A longer flash

::::: two
::: fig
<div id="fig2"></div>

[The pressure from the same drop of blood, 1 mm across, for a flash of one length or another. Dashed: the sharpest pulse. The same light energy each time.]{.soft}
:::

::: txt
Spread the same light over a longer time.

**Guess first.** Is the sound then louder, the same or fainter?

<details><summary>Check your guess</summary>

Fainter, once the flash is not short next to the time sound takes to cross the drop. The drop has time to swell as it warms.

</details>

Find the longest flash that still keeps nine tenths of the peak.
:::
:::::

## The maths

::::: two
::: txt
### 1. The jump in pressure

With $F$ the light energy on each square centimetre and $\mu$ how strongly the stuff swallows light (in a very thin layer, the share swallowed is $\mu$ times the thickness), the heat in each cubic centimetre is $\mu F$. The pressure it sets up is
$$p_0=\Gamma\mu F,\qquad \Gamma=\frac{\beta c^2}{C_p},$$
with $\beta$ how much the stuff swells with warming, $c$ the speed of sound and $C_p$ the heat it takes to warm it. For blood $\Gamma$ is about 0.2 and, near 800 nm, $\mu$ about 4.4 per cm. A flash of 1 mJ/cm² gives 4.4 mJ per cm³, a warming of 1.1 thousandths of a degree, and $p_0=880$ Pa. (1 mJ in each cm³ is 1000 J in each m³, and that is 1000 Pa.)
:::

::: txt
### 2. The sound far away

A round drop of radius $a$ sends out, at distance $r$,
$$p=p_0\,\frac{r-ct}{2r}\quad\text{while}\quad |r-ct|<a.$$
The shell keeps its shape and weakens as $1/r$. It lasts $2a/c$. With $a=0.5$ mm and the microphone 20 mm away: a peak of 11 Pa, after 13 µs, lasting 0.67 µs.
:::
:::::

### What this picture leaves out

The light is taken to reach every part of the drop alike, which a large dark drop of ink would not allow. The drop is taken to carry sound as water does. The smearing by a long flash uses a smooth, bell-shaped flash. There are safety limits for light on skin: for a short flash of visible light about 20 mJ/cm² is quoted. Do not try this with a laser.

## Say it back

Why does a flash make a sound when a steady lamp does not?

<details><summary>One possible answer</summary>

The flash heats the drop faster than it can swell, so the pressure jumps and leaves as a sound. A steady lamp changes nothing from one moment to the next.

</details>

::: card
A sudden heating makes a jump of pressure, which leaves as a sound. Its height tells how much light was swallowed; its length tells the size.
:::

## Check yourself

::: quiz
A steady, bright light shines on the drop. It

- makes no sound once the drop is warm. => Only a change of heat makes a sound.
- makes a loud steady tone. -> Nothing changes from moment to moment.
- makes a louder click. -> A click needs a sudden change.
:::

::: quiz
The drop is twice as wide. Its sound lasts

- twice as long. => The shell is as thick as the drop is wide.
- half as long. -> The sound has further to go across it.
- just as long. -> The length follows the width.
:::

::: quiz
The same flash is spread over ten microseconds. The sound is

- far fainter. => The drop has plenty of time to swell as it warms.
- the same. -> The energy is the same, but not how fast it arrives.
- louder. -> Slower heating gives a gentler push.
:::

## Try it on paper

::::: two
::: txt
**1.** The sound from a drop lasts 0.20 µs. How wide is the drop? Sound goes 1500 m/s.

<details><summary>Worked answer</summary>

$2a=c\,t=1500\times0.20\times10^{-6}=0.30$ mm.

</details>
:::

::: txt
**2.** The microphone is moved twice as far away. What happens to the pressure?

<details><summary>Worked answer</summary>

It halves: the same energy is spread over four times the area, and energy goes as the pressure squared.

</details>
:::
:::::

## Sources

- Wikipedia, [Photoacoustic effect](https://en.wikipedia.org/wiki/Photoacoustic_effect). The need for changing light, and Bell in 1880.
- Wikipedia, [Photoacoustic imaging](https://en.wikipedia.org/wiki/Photoacoustic_imaging). The formula for the jump in pressure.
- S. Prahl, [Optical absorption of haemoglobin](https://omlc.org/spectra/hemoglobin/summary.html), OMLC. The light that blood swallows.
- [Optical absorption of water](https://omlc.org/spectra/water/data/hale73.txt), Hale and Querry's table at OMLC.
- K. H. Kim and others, [Air-coupled ultrasound detection using capillary-based optical ring resonators](https://pmc.ncbi.nlm.nih.gov/articles/PMC5427941/). The figure $\Gamma=0.2$ for blood and the safety limit of 20 mJ/cm².
- Wikipedia, [Picosecond ultrasonics](https://en.wikipedia.org/wiki/Picosecond_ultrasonics). Measuring thin films on chips.

## Go further

- **Do:** at the next storm, count the seconds from the lightning to the thunder. About three seconds make a kilometre. Stay indoors.
- **Read:** [Photophone](https://en.wikipedia.org/wiki/Photophone), Bell's telephone that spoke along a beam of light, on Wikipedia.
