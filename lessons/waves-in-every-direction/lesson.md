---
title: Waves in every direction
topic: plane waves and the wave equation in three dimensions
time: 30
needs: what-waves-in-light a-wave-on-a-wire
goals:
- Say why far from a source a wave looks flat.
- Describe a flat wave by one arrow and two fields.
- Say how the strength of a signal falls with distance.
---

::: lead
On a cable or a string a wave has one way to go. In open space it can go every way. A satellite sends its signal out in every direction. Yet your phone meets flat waves that all come from one side. How?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Not to scale. Left: a satellite sends waves shaped like balls, and some reach a phone. Right: a tiny piece of the wave at the phone. You may drag it to turn it.]{.soft}
:::

::: txt
Drop a stone into a pond. Near the stone the rings are sharply curved. At the far bank they arrive almost as straight lines.

**Guess first.** The satellite sinks toward the horizon. Which way do the fields at your phone swing then?

<details><summary>Check your guess</summary>

Across the direction of travel, whatever that is. If the wave now comes in nearly level, the fields can swing up and down or side to side, but not along its path.

</details>

Move the satellite. Then turn the swing direction.
:::
:::::

## The physics

**A piece of a large ball is flat.** The wave from a small source spreads as a ball. Far away, the small piece you meet is so little curved that it counts as flat: a *plane wave*.

**One arrow.** An arrow $\mathbf k$ says nearly everything. It points where the wave goes, and it is longer when the crests are packed more tightly. It is the *wave vector*.

**Three at right angles.** The electric field, the magnetic field and $\mathbf k$ stand at right angles to each other. How the two fields make each other is told in [What waves in light?](../what-waves-in-light/index.html).

**Weaker with distance.** The same power is spread over a larger and larger ball. Twice as far, it covers four times the area.

### Finding where you are

A satellite navigation receiver times waves from satellites about 20 200 km up: about 67 thousandths of a second for the nearest. They are radio waves of 1575.42 MHz, 19 cm long. An error of one thousand-millionth of a second is 30 cm of distance. The receiver's own clock is not that good, so it uses four satellites and works out its place and the time together.

## Across a line

::::: two
::: fig
<div id="fig2"></div>

[Flat crests coming down on a level line, such as the ground. The dots mark where the crests touch it.]{.soft}
:::

::: txt
**Guess first.** The crests are 19 cm apart and come in at a slant. How far apart do they touch the ground?

<details><summary>Check your guess</summary>

Farther than 19 cm, never nearer. The more nearly the wave comes from straight above, the farther apart.

</details>

Change the angle. Find the one that doubles the spacing.
:::
:::::

## The maths

::::: two
::: txt
### 1. Three bends add up

In space, each part of the field obeys
$$\frac{\partial^2E}{\partial x^2}+\frac{\partial^2E}{\partial y^2}+\frac{\partial^2E}{\partial z^2}=\frac{1}{c^2}\frac{\partial^2E}{\partial t^2}.$$
The flat wave $E=E_0\cos(\mathbf k\cdot\mathbf r-\omega t)$ fits if $|\mathbf k|=\omega/c$. Here $\omega=2\pi f$ is the frequency counted in radians each second, so $|\mathbf k|=2\pi/\lambda$. With no charge about, field lines neither start nor end, which needs $\mathbf k\cdot\mathbf E_0=0$. So light cannot swing along its own path, as sound in air does.
:::

::: txt
### 2. Along a line, and far away

A level line meets crests at the spacing
$$\lambda_\text{line}=\frac{\lambda}{\sin\theta},$$
where $\theta$ is the angle from straight above. A source of power $P$, sending evenly, gives at distance $r$
$$S=\frac{P}{4\pi r^2},\qquad E_0=\sqrt{2\times377\ \Omega\times S}.$$
Here $S$ is the power for each square metre. In empty space the electric field is 377 Ω times the magnetic field $H$ (the $B$ of the figure divided by the constant $\mu_0$); this is the *impedance of free space*. The 2 is there because $\cos^2$ is a half on average.
For 0.10 W at 1 m: 8.0 mW/m² and 2.4 V/m. At 10 m the field is 0.24 V/m.
:::
:::::

### What this picture leaves out

Real antennas do not send evenly: they favour some directions. The field of a navigation satellite does not swing along one line: it turns round and round as the wave comes in. The crests along a line can run faster than light, but no message runs with them: each point of the line only repeats what arrives from the source. The field falls as $1/r$ and the power as $1/r^2$. The waves drawn here have one frequency; a real signal is changed all the time to carry its message.

## Say it back

Why may a wave from a far source be treated as flat?

<details><summary>One possible answer</summary>

It is a piece of a very large ball. Over the small space you look at, the ball's surface hardly curves.

</details>

::: card
Far from its source a wave is flat. The arrow $\mathbf k$ gives its way and spacing, and both fields swing at right angles to it.
:::

## Check yourself

::: quiz
A plane wave goes straight down. Its electric field can swing

- in any level direction. => It must be at right angles to the path.
- up and down. -> That is along the path.
- only north and south. -> Any level direction will do.
:::

::: quiz
You move twice as far from a small source. The field there is

- half as large. => The field falls as one over the distance.
- a quarter as large. -> That is the power for each square metre.
- the same. -> The same power is spread over more area.
:::

::: quiz
Crests come from straight above onto level ground. They reach the ground

- everywhere at the same moment. => The crests are level.
- one point after another. -> That needs a slant.
- only below the source. -> A flat wave covers all of it.
:::

## Try it on paper

::::: two
::: txt
**1.** A 10 kW mast sends evenly. What are $S$ and $E_0$ at 10 km?

<details><summary>Worked answer</summary>

$S=10^4/(4\pi\times10^8)=7.96$ µW/m². $E_0=\sqrt{754\times7.96\times10^{-6}}=0.077$ V/m.

</details>
:::

::: txt
**2.** A wave has $\mathbf k=(3,4,0)$ per metre. What are its wavelength, frequency and direction?

<details><summary>Worked answer</summary>

$|\mathbf k|=5$, so $\lambda=2\pi/5=1.26$ m and $f=c/\lambda=239$ MHz. It goes at $53°$ from the $x$ axis, in the $x$-$y$ plane.

</details>
:::
:::::

## Sources

- Wikipedia, [Plane wave](https://en.wikipedia.org/wiki/Plane_wave) and [Wave vector](https://en.wikipedia.org/wiki/Wave_vector).
- OpenStax, *University Physics*, volume 2, [section 16.2](https://openstax.org/books/university-physics-volume-2/pages/16-2-plane-electromagnetic-waves). The fields of a plane wave.
- Wikipedia, [Electromagnetic radiation](https://en.wikipedia.org/wiki/Electromagnetic_radiation). The two fields at right angles.
- Wikipedia, [Global Positioning System](https://en.wikipedia.org/wiki/Global_Positioning_System) and [GPS signals](https://en.wikipedia.org/wiki/GPS_signals). Height, four satellites and the frequency.
- Navipedia, [Antennas](https://gssc.esa.int/navipedia/index.php/Antennas). Satellite navigation signals are circularly polarised.
- Wikipedia, [Inverse-square law](https://en.wikipedia.org/wiki/Inverse-square_law) and [Impedance of free space](https://en.wikipedia.org/wiki/Impedance_of_free_space).

## Go further

- **Do:** drop pebbles into a still pond or a bath. Compare the curve of a ring near the splash and at the far side.
- **Read:** [What waves in light?](../what-waves-in-light/index.html), how the two fields carry each other along.
