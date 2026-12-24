---
title: Light that bounces off sound
topic: Brillouin scattering
time: 25
needs: light-switched-by-sound a-fibre-that-listens
goals:
- Say why some light comes back from a fibre with a new pitch.
- Work out which sound sends it back.
- Say how this finds stretch and warmth along kilometres of fibre.
colour: Λ=violet λ=red
---

::: lead
A lorry rumbles past and your tea is covered in tiny ripples. Glass is never quite still either: it hums with faint sound, and light can hear it.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Left: a dam wall with a fibre in it, and a screen with the pitch of the echo. Right: the glass in the fibre, with one of its sounds as stripes of denser and thinner glass, drawn far stronger than real. 1 µm is a thousandth of a millimetre.]{.soft}
:::

::: txt
Send light of one colour down a fibre. A little comes back with a slightly different colour. Colour is the pitch of light, and this pitch has moved by about 11 GHz: 11 thousand million waves a second.

Nobody made a sound in the fibre. But warm glass hums with faint sound of every pitch, in every direction.

**Guess first.** Each stripe of denser glass sends back a tiny bit of light. For which sound do all the bits add up?

<details><summary>Check your guess</summary>

For stripes half a wave of light apart, as long as the wave is inside the glass. Then each echo is one whole wave behind the one before, and all are in step.

</details>

**One more guess.** That sound runs away from the light. Is the echo's pitch higher or lower?

<details><summary>Check your guess</summary>

Lower, like a [siren](../light-switched-by-sound/index.html) going away. From a sound that comes towards the light, it is higher. The lower one is called the *Stokes line*, the higher one the *anti-Stokes line*.

</details>
:::
:::::

## The physics

**The light picks its sound.** Of all the hum, only the sound with stripes half a wave apart sends light straight back. This is *Brillouin scattering*. The [blue of the sky](../why-the-sky-is-blue/index.html) is scattering too, but it keeps its colour.

**The sound moves, so the pitch moves.** It moves by exactly the pitch of the sound.

**Stretch and warmth change the sound's speed.** Sound runs a little faster in glass that is stretched or warmed. The stripes that answer stay the same distance apart, fixed by the light, so their pitch rises, and the line on the screen moves.

::::: two
::: fig
<div id="fig2"></div>

[The pitch of the echo from one place on the fibre. Dashed: cool and slack. Solid: now. The line is about 30 MHz wide; 1000 MHz make 1 GHz.]{.soft}
:::

::: txt
**Guess first.** The line has moved by 25 MHz. Was the fibre stretched or warmed?

<details><summary>Check your guess</summary>

One line cannot tell. 500 millionths of stretch and 25 °C of warming move it just as far.

</details>
:::
:::::

### Watching a dam

Send short flashes, and the time an echo takes says where it comes from, as in [A fibre that listens](../a-fibre-that-listens/index.html). Its pitch says how much that piece of fibre is pulled or warmed. So one fibre watches kilometres of dam, dyke or power cable for a wall that settles or a hot spot on a cable. To tell stretch from warmth, a second fibre can lie loose in a tube beside the first. It is not pulled, so it feels only the warmth, and its move is taken away.

## The maths

::::: two
::: txt
### 1. Which sound

The echoes are in step when the stripes are half a wave of light apart. In glass the light goes $n$ times slower, so its wave is $n$ times shorter: 1550 nm in air is 1056 nm in glass of index $n=1.468$. So
$$\Lambda=\frac{\lambda}{2n}=528\ \text{nm}.$$

### 2. Its pitch

Fibres send back a pitch of about 11 GHz, here 10.85. Pitch, speed and spacing are tied by
$$f=\frac{v}{\Lambda}=\frac{2nv}{\lambda}.$$
So the sound in the middle of the fibre runs at $v=5730$ m/s, a little slower than in pure glass, where it is 5960. In wavelength the light moves by $\lambda^2f/c=0.087$ nm.
:::

::: txt
### 3. How sharp the line is

Such a sound dies away in $\tau\approx10$ ns, after about 60 µm. A short life blurs the pitch: the line is about $1/(\pi\tau)\approx30$ MHz wide.

### 4. Reading stretch and warmth

With the stretch $\varepsilon$ in millionths and the warming $\Delta T$ in °C,
$$\Delta f\approx0.05\ \text{MHz}\times\varepsilon+1\ \text{MHz}\times\Delta T.$$
:::
:::::

### What this picture leaves out

Both pitches come back at once, about equally strong, since warm glass hums in all directions. Sounds with other stripes send light sideways, out of the fibre. The echo is very weak, and its change of colour is far too small to see. The numbers differ a little from one kind of fibre to another. [A fibre that listens](../a-fibre-that-listens/index.html) follows quick shakes; this follows slow stretch and warmth. Send in much more light and it [makes its own sound](../light-that-makes-its-own-sound/index.html).

## Say it back

Why does the light come back with a new pitch, when nobody made a sound?

<details><summary>One possible answer</summary>

Warm glass hums with faint sound of every pitch. The sound with stripes half a wave of light apart sends light back in step, and because it is moving, the light's pitch changes by the pitch of the sound.

</details>

::: card
Warm glass is never still. Light picks out the sound whose stripes are half its wave apart, and comes back moved by that sound's pitch, which tells stretch and warmth.
:::

## Check yourself

::: quiz
Which sound sends the light straight back?

- The one with stripes half a wave of light apart. => Then all the echoes are in step.
- The loudest one. -> Loud or faint, its echoes must be in step.
- Any sound. -> Other echoes spoil each other.
:::

::: quiz
The sound comes towards the light. The echo's pitch is

- higher. => Like a siren coming closer.
- lower. -> That is for a sound running away.
- unchanged. -> The stripes are moving.
:::

::: quiz
The line has moved by 10 MHz. The fibre was

- stretched, warmed or both: one line cannot tell. => Both make the sound faster.
- surely stretched. -> Warming moves it too.
- surely warmed. -> Stretching moves it too.
:::

## Try it on paper

::::: two
::: txt
**1.** Green light of 532 nm meets sound in water, with $n=1.333$ and $v=1480$ m/s. By how much does the pitch of the light that comes straight back move?

<details><summary>Worked answer</summary>

$f=2nv/\lambda=2\times1.333\times1480/(532\times10^{-9})=7.4$ GHz.

</details>
:::

::: txt
**2.** Two fibres lie side by side on a bridge. One is glued to it, and its line has moved by 65 MHz. The other lies loose in a tube and cannot be stretched; its line has moved by 25 MHz. How much warmer is the bridge, and how much is it stretched?

<details><summary>Worked answer</summary>

The loose fibre feels only warmth: 25 °C. The other 40 MHz come from the stretch: $40/0.05=800$ millionths, 0.8 mm for each metre.

</details>
:::
:::::

## Sources

- X. Bao and L. Chen, [Recent progress in Brillouin scattering based fiber sensors](https://www.mdpi.com/1424-8220/11/4/4152), Sensors, 2011. The glass's own hum as the source, the sound's life and the line's width, and dams.
- Y. Muanenda, C. J. Oton and F. Di Pasquale, [Application of Raman and Brillouin scattering phenomena in distributed optical fiber sensing](https://www.frontiersin.org/journals/physics/articles/10.3389/fphy.2019.00155/full), Frontiers in Physics, 2019. About 11 GHz, and the move with stretch and warmth.
- T. Kapa, A. Schreier and K. Krebber, [A 100-km BOFDA assisted by Raman amplification](https://www.mdpi.com/1424-8220/19/7/1527), Sensors, 2019. Watching dykes and high-voltage cables.
- Wikipedia, [Brillouin scattering](https://en.wikipedia.org/wiki/Brillouin_scattering). The names Stokes and anti-Stokes.
- Fosco Connect, [Nonlinear optical effects](https://www.fiberoptics4sale.com/blogs/wave-optics/nonlinear-optical-effects). The sound in pure glass: 5.96 km/s.
- X. Gui and others, [Intelligent distributed optical fiber sensing in transportation infrastructures](https://arxiv.org/abs/2601.13891), arXiv, 2026. A fibre loose in a tube is not strained, so it gives the warmth alone.

## Go further

- **Do:** set a full cup of tea on a table and tap the table leg. The ripples make fine rings that send the light of a lamp in new directions.
- **Read:** [Brillouin scattering](https://en.wikipedia.org/wiki/Brillouin_scattering), on Wikipedia.
