---
title: Why the sky is blue
topic: Rayleigh scattering
time: 30
needs: why-glass-splits-colours
colour: x=violet P=gold
goals:
- Say why the sky is blue and the setting Sun is red.
- Work out how much more one colour is scattered than another.
- Say which part of the sky has polarised light.
---

::: lead
Sunlight is white, and air is clear. So where does the blue come from? The air takes a little of the sunlight and sends it off to the sides, and it takes far more blue than red.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[The air is drawn far too thick. The two squares show only the hue, not how bright, and only roughly. White is set to sunlight above the air.]{.soft}
:::

::: txt
Sunlight comes through the air to you. On the way some of it hits molecules and goes off in other directions. This is called *scattering*. The bars show how much of each colour is still in the straight beam.

**Guess first.** The Sun sets. What is left of the blue in the light that comes straight from it?

<details><summary>Check your guess</summary>

Almost nothing. At the horizon the light crosses about 38 times as much air as from straight overhead. Only about 3 parts in 10 000 of the blue at 450 nm get through, but 15 in 100 of the red at 650 nm. So the low Sun looks orange or red.

</details>

**Where does the rest go?** Off to the sides. When the Sun is high, some of that reaches you from all over the sky. That is the blue you see. (Near sunset much of it is scattered again on the way, so you cannot read the colour of the sky straight off the bars.)
:::
:::::

## The physics

**Light shakes every molecule.** Air is mostly nitrogen and oxygen. Light pushes their electrons to and fro. The electrons have their own rhythm far in the ultraviolet, as in [glass](../why-glass-splits-colours/index.html). Red and blue light are both much slower than that. So they make the electrons swing about equally *wide*.

**A shaken electron sends out light.** Blue shakes it faster, and a faster shake sends out far more light. The power grows as the frequency to the fourth. Blue at 450 nm is scattered 4.4 times as strongly as red at 650 nm.

**Why it does not cancel.** In a perfect crystal the sideways light from neighbouring atoms cancels, and the light goes straight on. The molecules of a gas sit at random places. Their waves arrive in random step, so on average their *powers* add. Glass is uneven too, and [a fibre that listens](../a-fibre-that-listens/index.html) uses the light it sends back.

**Then why not violet?** Violet is scattered even more than blue. But sunlight holds less violet than blue, more of the violet is lost high up before it gets down to you, and your eye is less sensitive to it. The mix looks pale blue.

**Clouds are white.** A drop of water in a cloud is larger than the wavelength of light. Such a drop scatters all colours about alike.

### One molecule

::::: two
::: fig
<div id="fig2"></div>

[One molecule in sunlight. Slowed down enormously. The wave that comes to you is drawn taller where more power goes. The eye marks where you look from. The wave is always drawn in the page; its real swing is given by the two bars.]{.soft}
:::

::: txt
Sunlight swings the electron in every direction across the beam: up and down the page, and also in and out of it.

**Guess first.** You look from the side, at 90° to the sunlight. Is the light that reaches you still mixed, as sunlight is?

<details><summary>Check your guess</summary>

No. From the side, the up-and-down swing points straight at the eye, so it sends no light there. Only the in-and-out swing does. So the light vibrates in one direction: it is *polarised*.

</details>

**Look for it.** Turn polarising sunglasses in front of a patch of blue sky a quarter turn away from the Sun. With a low Sun, that is straight overhead. The sky gets darker and lighter. [A filter that lets more through](../a-filter-that-lets-more-through/index.html) says why. Never look at the Sun.
:::
:::::

## The maths

::::: two
::: txt
### 1. The swing

[Step 5 for glass](../why-glass-splits-colours/index.html) gave the swing of an electron with its own rate $\omega_0$, in a field $E_0\cos\omega t$:
$$x=-\frac{eE_0/m}{\omega_0^2-\omega^2}\cos\omega t\approx-\frac{eE_0}{m\omega_0^2}\cos\omega t .$$
Since $\omega$ is well below $\omega_0$, the width hardly depends on the colour. With $\omega_0$ at 100 nm, blue at 450 nm swings only 3% wider than red at 650 nm.

### 2. The shake

The acceleration is $\ddot x=-\omega^2x$. Same width, faster rhythm: it grows as $\omega^2$.

### 3. The light sent out

A charge that accelerates sends out the power
$$P=\frac{e^2\ddot x^2}{6\pi\varepsilon_0c^3}\ \propto\ \omega^4\ \propto\ \frac1{\lambda^4}.$$
So $(650/450)^4=4.35$ and $(700/400)^4=9.4$.

### 4. One molecule, from the index

Each molecule becomes a small dipole $p=\alpha E$. In a gas with $N$ molecules per volume, $n^2-1=N\alpha/\varepsilon_0$. The average power sent out is $\omega^4p_0^2/12\pi\varepsilon_0c^3$, with $p_0=\alpha E_0$, and the light brings $\tfrac12\varepsilon_0cE_0^2$ per area. The ratio of the two is an area, the *cross section*:
$$\sigma=\frac{8\pi^3(n^2-1)^2}{3N^2\lambda^4}.$$
For air, $n=1.000293$ and $N=2.69\times10^{25}$ per m³. At 550 nm, $\sigma=4.3\times10^{-31}$ m².
:::

::: txt
### 5. From one molecule to the sky

The weight of the air gives its pressure, so we can count it: about $2.15\times10^{29}$ molecules stand above each square metre. Multiply by $\sigma$:
$$t=4.3\times10^{-31}\times2.15\times10^{29}=0.092 .$$
The full calculation gives 0.097. The rest is because the molecules are not round. In other colours,
$$t=0.097\left(\frac{550\ \text{nm}}\lambda\right)^4,$$
so 0.216 at 450 nm and 0.050 at 650 nm. The share left in the straight beam is
$$e^{-t\,m}.$$
Here $m$, the *air mass*, says how much air the light crosses, compared with straight down. For the Sun at a height of $h$ degrees a good fit is
$$m=\frac1{\sin h+0.50572\,(h+6.07995)^{-1.6364}} .$$
It is 1 overhead and 38 at the horizon, not endless, since the Earth is round.

### 6. Which way

The swing in and out of the page always sends you its full light. The swing up and down the page sends the share $\cos^2a$, where $a$ is the angle from the beam. So the brightness goes as $1+\cos^2a$, and the polarised share is
$$\frac{1-\cos^2a}{1+\cos^2a}=\frac{\sin^2a}{1+\cos^2a}.$$
:::
:::::

### What this picture leaves out

Light is often scattered more than once. This makes the sky pale near the horizon, and less polarised than the figure says. Dust and haze are larger than molecules and make the sky whiter. Ozone high up takes out some orange light, and that helps to keep the sky blue after sunset. The colours of the two squares are rough.

## Say it back

The air takes blue out of sunlight. Why is the noon Sun still nearly white, while the sky is blue?

<details><summary>One possible answer</summary>

High in the sky, the Sun's light crosses little air. About 80 parts in 100 of the blue at 450 nm still come straight through, so the Sun stays nearly white. What was taken out is mostly blue, and it comes to you from the whole sky.

</details>

::: card
Air scatters blue far more than red. So the sky is blue, and a low Sun is red.
:::

## Check yourself

::: quiz
Where does the blue of the sky come from?

- The sky mirrors the sea. -> The sky is blue over deserts far from any sea.
- Molecules in the air scatter blue sunlight more strongly than red. => The blue comes to you from all parts of the sky.
- Air is a blue material, like blue glass. -> Blue glass soaks up red. Then the Sun would turn bluer at sunset, not redder.
:::

::: quiz
Why does air treat blue and red so differently?

- Blue shakes the electrons faster, and a faster shake sends out far more light. => The power grows as the fourth power of the frequency.
- Blue light is slower or heavier, so it is knocked off more easily. -> In empty space all colours go equally fast, and none has any weight at rest.
- Red waves are long enough to pass between the molecules. -> Both are more than a hundred times longer than the gaps between molecules.
:::

::: quiz
The Sun is low in the west. Where is the light of the blue sky most polarised?

- Close to the Sun. -> There the light has hardly turned, so both swings still reach you.
- Straight overhead. => That is a quarter turn from the Sun: one of the two swings points straight at you and sends nothing.
- Everywhere the same. -> It depends on the angle from the Sun.
:::

## Try it on paper

::::: two
::: txt
**1.** How many times more does air scatter light of 450 nm than light of 650 nm?

<details><summary>Worked answer</summary>

The power goes as $1/\lambda^4$, so $(650/450)^4=4.35$ times.

</details>
:::

::: txt
**2.** The Sun is at the horizon, so the air mass is 38. What share of the straight light is left at 450 nm and at 650 nm?

<details><summary>Worked answer</summary>

At 450 nm, $t=0.216$ and $e^{-0.216\times38}=2.7\times10^{-4}$. At 650 nm, $t=0.050$ and $e^{-0.050\times38}=0.15$. The red share is about 560 times the blue one.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 3, [section 1.7](https://openstax.org/books/university-physics-volume-3/pages/1-7-polarization). Shaken electrons and light from the sky.
- Wikipedia, [Rayleigh scattering](https://en.wikipedia.org/wiki/Rayleigh_scattering). The fourth power, molecules at random places, and why not violet.
- Wikipedia, [Air mass](https://en.wikipedia.org/wiki/Air_mass_%28astronomy%29). The fit in step 5.
- B. Bodhaine and others, [On Rayleigh optical depth calculations](https://reef.atmos.colostate.edu/~odell/at721/resources/rayleighOpticalDepth.pdf), 1999. Table 3 gives 0.097 at 550 nm.
- Wikipedia, [Diffuse sky radiation](https://en.wikipedia.org/wiki/Diffuse_sky_radiation). Clouds and ozone.

## Go further

- **Read:** [Why is the sky blue?](https://spaceplace.nasa.gov/blue-sky/en/), NASA Space Place.
- **Read:** [Chappuis absorption](https://en.wikipedia.org/wiki/Chappuis_absorption), Wikipedia. What ozone does to the evening sky.
- **Do:** stir a few drops of milk into a glass of water and shine a torch through it in a dark room. From the side the water looks bluish. Let the light that comes straight through fall on white paper: it looks orange.
