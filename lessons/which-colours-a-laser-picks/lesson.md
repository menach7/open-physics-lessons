---
title: Which colours a laser picks
topic: laser modes
time: 30
needs: why-a-line-is-never-sharp light-between-two-mirrors light-that-copies-itself
goals:
- Say which colours can live between two mirrors.
- Say which of them the laser shines in.
- Say why the light presses the gain down to the loss.
---

::: lead
Blow across the end of a tube and it picks one note. A laser picks its colours in much the same way: from what fits inside it, and from what you feed it. The internet needs lasers that pick just one.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Top: the set-up, not to scale. Below left: waves that fit between the mirrors, with far fewer loops than real. Right: the gain of the gas, the loss, and short grey marks for the colours that fit. Violet marks a slightly higher frequency, red a slightly lower one; to the eye all are the same red. The gain is drawn as it would be with no laser light; the next figure shows how the light eats into it.]{.soft}
:::

::: txt
Two mirrors allow only waves that fit a whole number of half waves between them, as in [Light between two mirrors](../light-between-two-mirrors/index.html). These colours form a row of evenly spaced marks, a *comb*. Colours are named here by their *frequency*, in GHz: thousands of millions of beats a second.

The gas amplifies only near its own [line](../why-a-line-is-never-sharp/index.html). *Gain* is how strongly it amplifies; the *loss* is what leaks out through the mirrors.

**Guess first.** You move the mirrors further apart. Do the colours that fit get closer together, or further apart?

<details><summary>Check your guess</summary>

Closer together. A longer space has room for more, nearly equal, waves.

</details>

Change the length, move one mirror, and pump harder.
:::
:::::

## The physics

**A colour must fit and be fed.** The laser shines in the colours that fit between the mirrors *and* have more gain than loss. A short tube may give one, a long tube several.

**The light eats the gain.** As the light grows, it uses up excited atoms faster than the pump can replace them. The gain falls until it equals the loss, and there the light holds steady.

### One colour for each channel

A fibre can carry many messages at once, each on its own colour. So each laser must shine in exactly one colour and stay there. A plain chip laser can shine in many colours at once. So a row of fine ridges is made along it, half a wave apart inside the chip. Each sends back a little light, and only near one colour do all these bits add up. That colour is fed back best, so it wins.

## Who wins?

::::: two
::: fig
<div id="fig2"></div>

[The same gas with mirrors 30 cm apart, or an imagined material whose atoms are all alike.]{.soft}
:::

::: txt
**Guess first.** All atoms are alike and you pump much harder. Do more colours start?

<details><summary>Check your guess</summary>

No. The strongest colour presses the whole gain curve down until it just reaches the loss there. All the others are then below the loss.

</details>

In a gas, atoms move at different speeds, so one colour is fed only by atoms of certain speeds. It eats a *hole* in the gain and leaves the rest. So several colours can run side by side.
:::
:::::

## The maths

::::: two
::: txt
### 1. The comb

With the mirrors $L$ apart, the colours that fit are spaced by
$$\Delta f=\frac{c}{2L}.$$
For $L=30$ cm: 500 MHz. Moving a mirror by half a wave, 316 nm, slides the comb by one whole step.
:::

::: txt
### 2. The width above the loss

The gain is a bell of width $W$, about 1.5 GHz. If its peak is $r$ times the loss, the part above the loss is
$$W\sqrt{\log_2 r}$$
wide. For $r=2$ that is $W$ itself: room for 3 or 4 colours at 30 cm, and never more than one under 10 cm.

All of them lie within about 0.002 nm of each other, so the eye sees one red.
:::
:::::

### What this picture leaves out

A standing wave leaves some atoms unused, where it is always still, and a second colour can feed on them. So even a material with atoms all alike often runs on more than one. In a real tube each colour uses two groups of atoms, moving opposite ways. The mirrors and the gas also pull each colour very slightly. A chip laser is far shorter, so its colours lie much further apart, and its gain is far wider.

## Say it back

Why does a gas laser shine in a few colours, and not in one or in thousands?

<details><summary>One possible answer</summary>

Only colours that fit between the mirrors can build up, and only where the gain is above the loss. That part is narrow, so a few teeth of the comb fall inside it. Each feeds on atoms of its own speed.

</details>

::: card
A laser shines in the colours that fit between its mirrors and have more gain than loss. Its light presses the gain down until the two are equal.
:::

## Check yourself

::: quiz
The mirrors are moved twice as far apart. The colours that fit are

- twice as close together. => The step is $c/2L$.
- twice as far apart. -> A longer space fits more waves, not fewer.
- unchanged. -> The length sets them.
:::

::: quiz
While a laser shines steadily, the gain at its colour is

- equal to the loss. => More would make the light grow, less would make it fade.
- much larger than the loss. -> Then the light would still be growing.
- zero. -> Then nothing would make up the loss.
:::

::: quiz
In a gas, several colours can run together because

- they feed on atoms moving at different speeds. => Each eats its own hole.
- each mirror picks its own colour. -> Both mirrors serve all of them.
- the atoms are all alike. -> Then one colour tends to take all.
:::

## Try it on paper

::::: two
::: txt
**1.** The mirrors are 15 cm apart. How far apart are the colours that fit?

<details><summary>Worked answer</summary>

$c/2L=3\times10^8/0.30=1.0$ GHz.

</details>
:::

::: txt
**2.** A chip laser is 0.30 mm long, with index 3.6. How far apart are its colours, in GHz, and in nm at 850 nm?

<details><summary>Worked answer</summary>

$c/2nL=139$ GHz. In wavelength, $\lambda^2\Delta f/c=0.33$ nm.

</details>
:::
:::::

## Sources

- Wikipedia, [Longitudinal mode](https://en.wikipedia.org/wiki/Longitudinal_mode). The spacing of the colours that fit.
- Wikipedia, [Helium–neon laser](https://en.wikipedia.org/wiki/Helium%E2%80%93neon_laser). The width of the gain and the number of colours.
- Wikipedia, [Laser](https://en.wikipedia.org/wiki/Laser). The gain held down by the light.
- E. Roldán and others, [Multilongitudinal mode emission in ring cavity class B lasers](https://arxiv.org/html/physics/0412071v1). Its introduction: holes burnt in the gain let several colours run.
- Wikipedia, [Saturated absorption spectroscopy](https://en.wikipedia.org/wiki/Saturated_absorption_spectroscopy). One colour meets atoms of one speed.
- Wikipedia, [Active laser medium](https://en.wikipedia.org/wiki/Active_laser_medium). Atoms left unused by standing waves.
- Wikipedia, [Distributed-feedback laser](https://en.wikipedia.org/wiki/Distributed-feedback_laser). One colour for fibre links.

## Go further

- **Do:** blow across the end of a pen cap or a narrow straight tube closed at the bottom, then a shorter one. A shorter space holds a higher note.
- **Read:** [Mode locking](https://en.wikipedia.org/wiki/Mode_locking), on Wikipedia.
