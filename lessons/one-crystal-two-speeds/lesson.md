---
title: One crystal, two speeds
topic: birefringence
time: 30
needs: a-filter-that-lets-more-through
goals:
- Say why calcite shows two images.
- Tell the two images apart with a filter.
- Work out how thick a crystal must be to change the kind of polarisation.
---

::: lead
Put a clear piece of calcite on this page and every word appears twice. Vikings may have used such a crystal to find the sun behind clouds. How can one crystal show two of everything?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[A dot and a word seen through a block of calcite: on the left from straight above, on the right on a printed page, seen at a slant. The small arrows show the direction in which the light of each image swings. Both views are sketches.]{.soft}
:::

::: txt
Turn the crystal.

**Guess first.** What will the two images do?

<details><summary>Check your guess</summary>

One stays where it is. The other walks round it in a circle. One kind of light goes straight on, as in glass. The other is carried off to the side.

</details>

Now add a **filter** that lets only one direction of swinging through, like the glass of some sunglasses.

**One more guess.** Turn the filter. What happens?

<details><summary>Check your guess</summary>

The images fade in turn. When one is gone, the other is brightest, a quarter turn apart. The crystal has sorted the light by the direction in which it swings.

</details>
:::
:::::

## The physics

**Light swings sideways.** It can swing in any direction across its path. This is its *polarisation*.

**A crystal is not the same in all directions.** In calcite, flat groups of atoms are stacked like plates. Light that swings along the plates shakes the electrons more easily than light that swings across them. More shaking means slower light, as in [Why glass splits colours](../why-glass-splits-colours/index.html).

**So there are two rays.** The *ordinary* one has the same speed whichever way it goes. The *extraordinary* one has a speed that depends on its direction. Having two speeds like this is called *birefringence*. A squeeze can give clear plastic the same: [Squeezed plastic shows colours](../squeezed-plastic-shows-colours/index.html). And squeezes that travel can steer light: [Sound that bends light](../sound-that-bends-light/index.html).

**One direction is special.** Along the *axis* of the crystal both speeds are the same, and the doubling disappears.

### An oval that knows everything

::::: two
::: fig
<div id="fig2"></div>

[Light goes in the direction of the grey arrow. The red line and the red dot (a line that points straight at you) give the two indices: the longer, the slower. The oval is drawn flatter than it is, so that you can see it.]{.soft}
:::

::: txt
One oval gives both speeds, whichever way the light goes. First, picture a squashed ball whose half widths are the two extreme *indices*: how many times slower light is than in empty space. Second, slice it through the middle, square to the light. The half width of the slice in the picture is the index of the extraordinary ray. The one *out of* the picture never changes: the ordinary ray's.

**A very thin sheet**, with the light crossing square to the axis, shows no double image, but one swing comes out later than the other. At the right thickness, straight swinging turns into light that goes round. Many 3D cinema glasses use such sheets:

1. The screen shows two pictures, one circling one way, one the other.
2. In each lens a thin sheet turns the circling back into straight swinging, one picture upright and the other level.
3. A filter behind the sheet lets one through and stops the other, the opposite way round in the two lenses. Each eye gets its own picture.
:::
:::::

## The maths

::::: two
::: txt
### 1. Two answers in one material

$\mathbf E$ is the field that pushes the electrons. $\mathbf D$ counts the field together with their answer. Along a direction in which the electrons give way more easily, the same push gives a larger $\mathbf D$, and the light is slower.

In calcite the field $\mathbf E$ and the response $\mathbf D$ are linked differently along the axis ($z$) and across it:
$$D_x=\varepsilon_0n_o^2E_x,\quad D_y=\varepsilon_0n_o^2E_y,\quad D_z=\varepsilon_0n_e^2E_z,$$
with $n_o=1.658$ and $n_e=1.486$ in yellow light.

### 2. The two indices

Let the light travel in the $xz$ plane at an angle $\theta$ to the axis. $\mathbf D$ is always across the path.

- **Ordinary:** $\mathbf D$ along $y$. The index is $n_o$, whatever $\theta$ is.
- **Extraordinary:** $\mathbf D=D(\cos\theta,0,-\sin\theta)$.

The second has $E_x=D\cos\theta/\varepsilon_0n_o^2$ and $E_z=-D\sin\theta/\varepsilon_0n_e^2$. What drives the wave on is only the part of $\mathbf E$ along $\mathbf D$, and $D=\varepsilon_0n^2E_\parallel$. So
$$\frac1{n^2(\theta)}=\frac{\cos^2\theta}{n_o^2}+\frac{\sin^2\theta}{n_e^2}.$$
This is the oval: a point at distance $n$, in the direction of $\mathbf D$, lies on
$$\frac{x^2}{n_o^2}+\frac{z^2}{n_e^2}=1 .$$
:::

::: txt
### 3. Why the ray walks off

Energy flows across $\mathbf E$, not across $\mathbf D$. The two are not parallel. The angle $\rho$ between them is given by the part of $\mathbf E$ along the path, divided by the part along $\mathbf D$:
$$\tan\rho=\frac{n^2(\theta)}2\left(\frac1{n_e^2}-\frac1{n_o^2}\right)\sin2\theta .$$
At $\theta=45^\circ$: $n^2=2.450$ and the bracket is 0.0890, so $\tan\rho=0.109$ and $\rho=6.2^\circ$. Through a block 10 mm thick the second image is shifted by 1.1 mm.

### 4. Through a filter

If the light of one image swings at an angle $\alpha$ to the filter, the part $E\cos\alpha$ gets through. The brightness goes as $\cos^2\alpha$. The other image swings a quarter turn away and gets $\sin^2\alpha$. Together they are always the same.

### 5. A thin sheet

Light crosses a sheet of thickness $d$, straight across the axis. The two swings get out of step by
$$\Delta=\frac{2\pi}\lambda(n_o-n_e)\,d .$$
For a quarter of a turn, $\Delta=\pi/2$:
$$d=\frac\lambda{4(n_o-n_e)} .$$
Calcite in yellow light (589 nm): $589/(4\times0.172)=856$ nm. Quartz, with a difference of only 0.009, needs about 16 µm and is easier to make. Send in light at 45° to the axis, and two equal swings a quarter turn apart come out:
$$(E_x,E_z)=\tfrac{E_0}{\sqrt2}(\cos\omega t,\ \sin\omega t),$$
a field that goes round in a circle.
:::
:::::

### What this picture leaves out

Many crystals have *two* special directions and three different indices. Then neither ray is ordinary. Colours have been left out too: both indices change a little with colour, so the second image has faint coloured edges. The story about the Vikings is a serious idea, but nobody has proved it.

## Say it back

Why do you see two images through calcite, and why does one of them vanish behind a filter?

<details><summary>One possible answer</summary>

Light that swings one way travels straight on, and light that swings the other way is carried to the side. So each image is made of light with a single direction of swinging. A filter turned across that direction blocks it.

</details>

::: card
In a crystal the speed of light depends on the direction in which it swings. Two swings, two speeds, two images.
:::

## Check yourself

::: quiz
How does the light of the two images differ?

- In colour. -> Both have all the colours of the word below.
- It vibrates in two directions, at right angles to each other. => A filter can remove one and keep the other.
- One is only a reflection inside the crystal. -> Both go straight through. Each takes its own way.
:::

::: quiz
You look along the special axis of the crystal. How many images are there?

- One. => Along the axis both kinds of light meet the same crystal and go equally fast.
- Two, as always. -> They come from two speeds. Along the axis there is only one.
- None. -> The crystal is clear in every direction.
:::

::: quiz
A thin slice delays one kind of light by a quarter of a wave. Equal parts of both kinds go in. What comes out?

- Light that vibrates along a new line. -> That takes *half* a wave of delay.
- Light whose field goes round in a circle. => One part is at its peak when the other passes zero, like the shadows of a wheel.
- Ordinary light with no fixed direction. -> The two parts keep a fixed relation, so the result is still perfectly ordered.
:::

## Try it on paper

::::: two
::: txt
**1.** Quartz has two indices that differ by 0.0091. How thick is a slice that delays yellow light (589 nm) by half a wave?

<details><summary>Worked answer</summary>

$0.0091\,d=589/2$ nm, so $d=32$ µm. That is thinner than a hair. Real plates often add many whole waves to be easier to handle.

</details>
:::

::: txt
**2.** In calcite at 45° the second ray walks off by 6.2°. How far apart are the two images through a piece 10 mm thick?

<details><summary>Worked answer</summary>

$10\tan6.2°=1.1$ mm. That is enough to see with the naked eye, and it is why this crystal made the effect famous.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 3, [section 1.7](https://openstax.org/books/university-physics-volume-3/pages/1-7-polarization).
- HyperPhysics, [Birefringent materials](http://hyperphysics.phy-astr.gsu.edu/hbase/phyopt/biref.html).
- Refractiveindex.info, measured values for [calcite](https://refractiveindex.info/?shelf=main&book=CaCO3&page=Ghosh-o).
- Wikipedia, [Index ellipsoid](https://en.wikipedia.org/wiki/Index_ellipsoid).
- Wikipedia, [Polarized 3D system](https://en.wikipedia.org/wiki/Polarized_3D_system). What is in the glasses.

## Go further

- **Read:** [Birefringence](https://www.rp-photonics.com/birefringence.html), RP Photonics Encyclopedia.
- **Do:** put strips of clear sticky tape on a sheet of glass. Look at them between two pairs of polarising sunglasses, or in front of a laptop screen through one pair. The tape is not a crystal, but it was stretched, and it lights up in colours.
