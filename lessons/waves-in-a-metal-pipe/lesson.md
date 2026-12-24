---
title: Waves in a metal pipe
topic: waveguides and cutoff
time: 30
needs: waves-that-stand-on-a-line waves-in-every-direction
goals:
- Say why a pipe refuses long waves.
- Find the lowest frequency a pipe lets through.
- Say why a pulse in a pipe is slower than light.
---

::: lead
Drive into a long tunnel. The old AM radio fades almost at once, while FM plays on for longer. Why does a tunnel refuse long waves?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Top: a car at a tunnel under a hill, not to scale. Below: the tunnel seen from above, taken as a pipe with metal walls. Red: a graph of the electric field along the middle line. The field itself points up and down, so from above you would see it end on. The width is not to the same scale as the length.]{.soft}
:::

::: txt
The waves of an AM station are about 300 m long, those of an FM station about 3 m.

**Guess first.** The tunnel is 10 m wide. Which wave gets in?

<details><summary>Check your guess</summary>

The short one. A wave longer than twice the width dies away within a few metres of the mouth.

</details>

Try AM, FM and a phone. Then slide the frequency.
:::
:::::

## The physics

**The walls hold the field at zero.** Along a metal wall there can be no electric field. Here the field points up and down, along the side walls. So across the pipe the wave must start at zero and end at zero.

**Half a wave at least.** The simplest shape that does that is half a wave. A wave longer than twice the width cannot make it. This limit is the *cutoff*.

**Below the limit it dies.** A long wave does not bounce back all at once. It reaches a little way in, weaker with each metre.

**Above it, a zigzag.** A wave that fits can be seen as a flat wave bouncing from wall to wall. Near the limit it goes almost straight across, and gets along slowly.

### Pipes and doors

Radar sets and satellite links use metal pipes, called *waveguides*, to carry microwaves. The holes in a microwave oven's door are much smaller than the 12 cm waves: light passes and the microwaves do not.

A real tunnel is rough stone and concrete, not smooth metal. Even FM fades in a long one, as the walls take up the wave. Many tunnels therefore carry a cable with slots along the roof, which brings the radio in.

## Inside a waveguide

::::: two
::: fig
<div id="fig2"></div>

[A metal pipe 22.86 mm wide, a common size. Blue: the path of one of the flat waves. Red: the crests of the whole wave. Below: a race with light in open air.]{.soft}
:::

::: txt
**Guess first.** A short pulse goes down the pipe. Does it go faster than light, as fast, or slower?

<details><summary>Check your guess</summary>

Slower. Its parts zigzag, so they cover more path than the pipe is long.

</details>

Lower the frequency and watch the path steepen.
:::
:::::

## The maths

::::: two
::: txt
### 1. The limit

Half a wavelength must fit across the width $a$, so the limit is
$$f_c=\frac{c}{2a}.$$
For 10 m that is 15 MHz, and for 22.86 mm it is 6.56 GHz. With $x$ now across the pipe, $z$ along it and $k_z$ the part of the wave vector along it, put $\sin(\pi x/a)\cos(k_zz-\omega t)$ into the wave equation: $(\pi/a)^2+k_z^2=(\omega/c)^2$. So
$$k_z=\sqrt{\left(\frac{\omega}{c}\right)^2-\left(\frac{\pi}{a}\right)^2}.$$
Below the limit the number under the root is negative, and the field falls as $e^{-\kappa z}$, with $\kappa=\sqrt{(\pi/a)^2-(\omega/c)^2}$.
:::

::: txt
### 2. Two speeds

The zigzag makes the angle $\theta$ with the pipe, with $\sin\theta=f_c/f$. It runs at $c$, so along the pipe it gets $c\cos\theta$. A pulse therefore travels at $c\sqrt{1-(f_c/f)^2}$. The crests travel at $c/\sqrt{1-(f_c/f)^2}$, faster than $c$. No message rides on a crest: it is only the place where the two zigzag waves happen to add.

At 10 GHz in the 22.86 mm pipe the crests are 39.7 mm apart and a pulse goes at $0.755\,c$. A square hole 1.5 mm wide acts on a far longer wave as a very short pipe in which the field falls to $1/e$ in $a/\pi=0.48$ mm.
:::
:::::

### What this picture leaves out

This is the simplest of many patterns that fit in a pipe; shorter waves can use others too. The walls here are perfect metal and take nothing. The pipe here has flat sides. In a round pipe the longest wave is 1.7 times the width, not twice. In the oven door both the decay inside each hole and the small size of the holes help.

## Say it back

Why does a wave longer than twice the width not get through?

<details><summary>One possible answer</summary>

The field must be zero at both walls, so at least half a wave must fit between them. A longer wave cannot do that, and it dies away from the mouth.

</details>

::: card
A metal pipe passes only waves shorter than twice its width. Longer ones die away near the mouth.
:::

## Check yourself

::: quiz
A pipe is made twice as wide. Its lowest frequency becomes

- half as high. => Twice as long a half wave now fits.
- twice as high. -> A wider pipe lets longer waves through.
- the same. -> The limit is set by the width.
:::

::: quiz
Just above the limit, a pulse in the pipe goes

- very slowly. => Its path is almost straight across.
- at the speed of light. -> That needs a path straight along.
- faster than light. -> Only the crests do that.
:::

::: quiz
The holes in an oven door let light through but not microwaves because

- the holes are far wider than light's waves and far narrower than the microwaves. => So only light fits.
- light has more power. -> Power does not decide what fits.
- glass stops microwaves. -> The metal mesh does.
:::

## Try it on paper

::::: two
::: txt
**1.** What is the lowest frequency in a pipe 4.0 cm wide?

<details><summary>Worked answer</summary>

$f_c=c/2a=3.0\times10^8/0.080=3.75$ GHz.

</details>
:::

::: txt
**2.** In that pipe, send 5.0 GHz. How far apart are the crests along the pipe, and how fast is a pulse?

<details><summary>Worked answer</summary>

$\sqrt{1-(3.75/5.0)^2}=0.66$. The wave in open air is 6.0 cm long, so along the pipe it is $6.0/0.66=9.1$ cm. A pulse goes at $0.66\,c$.

</details>
:::
:::::

## Sources

- Wikipedia, [Waveguide](https://en.wikipedia.org/wiki/Waveguide_(radio_frequency)). Pipes for microwaves and their uses.
- S. Ellingson, *Electromagnetics II*, [section 6.10](https://phys.libretexts.org/Bookshelves/Electricity_and_Magnetism/Electromagnetics_II_(Ellingson)/06:_Waveguides/6.10:_Rectangular_Waveguide-_Propagation_Characteristics). Cutoff, the two speeds, and the 22.86 mm pipe.
- Cochran and Heinrich, [Circular waveguides](https://phys.libretexts.org/Bookshelves/Electricity_and_Magnetism/Book%3A_Applications_of_Maxwells_Equations_(Cochran_and_Heinrich)/12%3A_Waveguides/12.05%3A_Circular_Waveguides), Physics LibreTexts, section 12.5. The longest wave in a round pipe.
- P.T. de Boer, [How does a waveguide work?](https://www.pa3fwm.nl/technotes/tn21-how-does-a-waveguide-work.html). The two zigzag waves.
- Wikipedia, [Microwave oven](https://en.wikipedia.org/wiki/Microwave_oven) and [Leaky feeder](https://en.wikipedia.org/wiki/Leaky_feeder). The door and the cable in the tunnel.
- Indiana Public Media, [Driving through a tunnel](https://www.ipm.org/amomentofscience/driving-through-a-tunnel/). AM and FM in a tunnel.

## Go further

- **Do:** look at the door of a microwave oven. Measure one hole, and compare it with the 12 cm of the waves inside.
- **Read:** [Waves that stand on a line](../waves-that-stand-on-a-line/index.html), for the standing wave that here fits across the pipe.
