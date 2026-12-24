---
title: Shapes that travel
topic: fibre modes and single-mode fibre
time: 30
needs: waves-in-a-metal-pipe light-that-cannot-get-out
goals:
- Say what a pattern, or mode, of a fibre is.
- Choose a core thin enough for one pattern.
- Say why long lines use thin cores.
---

::: lead
Send a laser through one glass fibre and one clean, round spot comes out. Through a thicker fibre comes a patchy pattern. Why?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Not to scale. A laser feeds a fibre, and its end lights a screen. Right: the end of the fibre, enlarged. Left: the light's strength along a level line through its middle; the shaded band is the core. The first six patterns can be shown.]{.soft}
:::

::: txt
A drum skin can swing only in certain patterns. So can the light in a fibre.

**Guess first.** You make the core of a thin fibre twice as wide. Does the spot just get twice as wide?

<details><summary>Check your guess</summary>

No. New patterns begin to fit, with dark lines and rings in them.

</details>

Choose a colour, widen the core, and look through the patterns.
:::
:::::

## The physics

**A pipe with soft walls.** A fibre is a thin *core* of glass inside glass of a slightly lower index. Light that meets the edge at a flat slant [turns back](../light-that-cannot-get-out/index.html). It is a pipe like the [metal one](../waves-in-a-metal-pipe/index.html), but the wave reaches a little into the glass around.

**Only some patterns keep their shape.** Across the core the wave must join smoothly to its fading edge. Only certain shapes do. Each is a *mode*, and each travels at its own speed.

**A thin core has room for one.** The number that counts is called $V$ (no voltage here, only a number). It grows with a wider core, a bluer colour and a larger *numerical aperture*, which says how steeply the fibre can take light in. Below $V=2.405$ only one pattern fits.

### Long lines and short ones

A short flash shared among many patterns arrives smeared, because each pattern takes its own time. So long lines use *single-mode* fibre, with a core about 8 to 10 µm across.

Thick cores, often 50 µm across, are easier to join. They serve over short distances, such as inside buildings.

## Two patterns together

::::: two
::: fig
<div id="fig2"></div>

[Red light in the same thin core, shared between the first two patterns. The light leans from side to side as it goes. Below: the end face if the fibre is cut at the line, and how much of each pattern sits in the core.]{.soft}
:::

::: txt
**Guess first.** Both patterns enter in step. Does the spot at the end stay the same, however long the fibre is?

<details><summary>Check your guess</summary>

No. One pattern is a little faster. They fall out of step and into step again, and the spot changes with them.

</details>

Slide the length, and find where the start comes back.
:::
:::::

## The maths

::::: two
::: txt
### 1. The number that counts

For a core of radius $a$ and vacuum wavelength $\lambda$,
$$V=\frac{2\pi a}{\lambda}\,\text{NA},\qquad\text{NA}=\sqrt{n_1^2-n_2^2}.$$
One pattern if $V<2.405$, the first zero of the Bessel function $J_0$. With $a=4.1$ µm and NA 0.12, $V=1.99$ at 1550 nm, and one pattern lasts down to 1285 nm. At 850 nm there are 2, at 633 nm 4. When $V$ is large there are about $V^2/2$, counting both directions of swing and both turned versions. The figure counts each shape once: at 633 nm with a 10 µm radius it shows 21, where $V^2/2$ gives 71.
:::

::: txt
### 2. The shape of a pattern

With $r$ the distance from the middle, $\varphi$ the angle round it and $\ell=0,1,2\ldots$ the number of dark lines through the middle: inside the core a pattern is a Bessel function $J_\ell(ur/a)$, the wavy curve that fits round things, outside one that fades, $K_\ell(wr/a)$, each times $\cos\ell\varphi$, with $u^2+w^2=V^2$. They join smoothly only if
$$\frac{u\,J_{\ell+1}(u)}{J_\ell(u)}=\frac{w\,K_{\ell+1}(w)}{K_\ell(w)}.$$
The figure solves this. In the first pattern at 1550 nm, 74% of the light is in the core. Measured where the strength has fallen to 14% ($1/e^2$), the spot is 9.7 µm wide, a little wider than the core of 8.2 µm.
:::
:::::

### What this picture leaves out

The fibre here has a sharp step and only a small difference of index; real profiles are shaped with care. Patterns that come in two turned versions, or two directions of swing, are counted once. A bend or a squeeze moves light from one pattern to another. On a screen far from the end the pattern changes somewhat from the one at the end face. Makers fit a bell curve to the spot and so give a slightly larger width, 10.4 µm. The values, 4.1 µm and NA 0.12, are chosen to behave like ordinary long-line fibre.

## Say it back

Why does a thicker core carry more patterns?

<details><summary>One possible answer</summary>

A wider core has room for more ripples across it. Each shape that joins smoothly to the fading edge is one more pattern.

</details>

::: card
A fibre carries only the patterns that fit its core. A thin enough core has room for one.
:::

## Check yourself

::: quiz
A fibre carries one pattern at 1550 nm. With visible red light, 633 nm, it may carry

- several. => A shorter wave fits more ripples into the same core.
- none. -> The first pattern always fits.
- still one, whatever the colour. -> V grows as the wavelength falls.
:::

::: quiz
Long lines use a thin core because

- one pattern cannot smear out against others. => There is nothing to arrive late.
- thin glass absorbs no light. -> It absorbs a little, as thick glass does.
- thin cores are easier to join. -> They are harder to join.
:::

::: quiz
The light of the first pattern is

- mostly in the core, and partly in the glass around. => At 1550 nm here, about three quarters is inside.
- only in the core. -> The wave does not stop at the edge.
- in a ring with a dark middle. -> That is a higher pattern.
:::

## Try it on paper

::::: two
::: txt
**1.** With NA 0.12, how large may the core radius be for one pattern at 633 nm?

<details><summary>Worked answer</summary>

$a=2.405\,\lambda/(2\pi\,\text{NA})=2.405\times0.633/(2\pi\times0.12)=2.0$ µm.

</details>
:::

::: txt
**2.** A thick core has a radius of 25 µm and NA 0.20. About how many patterns at 1310 nm?

<details><summary>Worked answer</summary>

$V=2\pi\times25\times0.20/1.31=24$, so about $V^2/2=290$.

</details>
:::
:::::

## Sources

- Wikipedia, [Single-mode optical fiber](https://en.wikipedia.org/wiki/Single-mode_optical_fiber). Core sizes and long links.
- Wikipedia, [Normalized frequency](https://en.wikipedia.org/wiki/Normalized_frequency_(fiber_optics)). V, the limit for one pattern, and the number of patterns.
- Wikipedia, [Multi-mode optical fiber](https://en.wikipedia.org/wiki/Multi-mode_optical_fiber). Thick cores, joining and short distances.
- Corning, [SMF-28e+ data sheet](https://www.corning.com/media/worldwide/csm/documents/Corning%20SMF28e%2B%C2%AE%20Photonic%20Specialty%20Fiber.pdf). A real fibre: core 8.2 µm, NA 0.12, spot 10.4 µm at 1550 nm.

## Go further

- **Do:** look at an end of a plastic light fibre from a toy lamp while the other end faces a window. It is so thick that a hundred thousand patterns and more fit, and you see an even disc.
- **Read:** [Light that cannot get out](../light-that-cannot-get-out/index.html), the same turning back, seen as rays.
