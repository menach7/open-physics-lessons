---
title: Light in circles
topic: whispering-gallery resonators
time: 30
needs: light-that-cannot-get-out
goals:
- Say why only some colours stay in a ring.
- Work out how many waves fit, and how far apart the fitting colours are.
- Predict what lower losses do to the lines.
---

::: lead
Under the dome of St Paul's Cathedral in London you can whisper to the wall and be heard on the far side. The sound creeps round the curve. Light can do this too, inside a glass bead no wider than a hair, and it goes round tens of thousands of times.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[A wave runs round the edge of a round piece of glass. Each lap is drawn over the one before. On the right: the strength of all laps added up. Left, to scale: a ball about 0.1 mm wide and a thick hair. A real ball of this size holds some 300 waves in one lap, not 6 to 12.]{.soft}
:::

::: txt
Change the number of waves that fit into one lap.

**Guess first.** What is special when it is a whole number?

<details><summary>Check your guess</summary>

After each lap the wave lands exactly on itself. Crest meets crest, and the laps add up. In between, they cancel, and almost no light builds up.

</details>

**One more guess.** Raise the share of the wave's height that is **kept after each lap**. What happens when you are slightly off a whole number?

<details><summary>Check your guess</summary>

It falls further below the peak. More laps means more chances to fall out of step. A good ring is a picky ring.

</details>
:::
:::::

## The physics

**The wall holds the light.** At every point the light hits the edge at a very flat angle, so all of it turns back, as in [Light that cannot get out](../light-that-cannot-get-out/index.html). Many small bounces make a circle.

**Only some colours fit.** The way round must be a whole number of wavelengths. The electron in its box obeys the same rule, which is where [its steps](../why-a-small-box-has-steps/index.html) come from. Here the walls have been replaced by a loop. Light of a colour that fits builds up lap after lap. This is *resonance*. [Light between two mirrors](../light-between-two-mirrors/index.html) does the same with a straight path, there and back.

**Whispering gallery.** Lord Rayleigh explained the effect in the cathedral more than a hundred years ago. The name is still used for light.

### A very fine comb

::::: two
::: fig
<div id="fig2"></div>
:::

::: txt
The colours that fit form a comb. The less light is lost in each lap, the sharper its teeth. A bright ring can even make a comb of new colours itself: [A ruler made of light](../a-ruler-made-of-light/index.html).

In a very good glass sphere the light goes round for almost a hundred billionths of a second. That sounds short, but in this time it travels 17 metres inside something you can hardly see.

**What if** a single layer of molecules settles on the bead? The way round gets a tiny bit longer and every tooth moves. With teeth this sharp, you can see it. Such beads are used as very fine sensors. [A ring that feels a speck](../a-ring-that-feels-a-speck/index.html) shows how one particle can split a line in two.

Light also reaches a little outside the glass. So a thin fibre held close by, without touching, can pass light in and out. That is the gap from [Light that cannot get out](../light-that-cannot-get-out/index.html), put to work. [Getting light into a ring](../getting-light-into-a-ring/index.html) shows why closest is not best.
:::
:::::

## The maths

::::: two
::: txt
### 1. What fits

One lap has the length $2\pi R$, and in glass the wavelength is $\lambda/n$. So
$$2\pi Rn=m\lambda,\qquad m=1,2,3,\dots$$
A bead with $R=50$ µm and $n=1.45$, in infrared light of 1550 nm, holds $m\approx294$ waves.

### 2. Distance between teeth

In terms of frequency, $f_m=mc/2\pi Rn$, evenly spaced by
$$\Delta f=\frac c{2\pi Rn}=658\ \text{GHz}.$$
With $\Delta\lambda/\lambda=\Delta f/f$ this is 5.3 nm.

### 3. Adding the laps

Let each lap multiply the wave by $\rho e^{i\varphi}$, where $\rho<1$ is the share of the amplitude that is kept after each lap (the slider in the figure) and $\varphi=2\pi\cdot(\text{waves per lap})$. All laps together:
$$1+\rho e^{i\varphi}+\rho^2e^{2i\varphi}+\dots=\frac1{1-\rho e^{i\varphi}} .$$
Its strength is
$$S=\frac1{|1-\rho e^{i\varphi}|^2}=\frac1{(1-\rho)^2+4\rho\sin^2(\varphi/2)} .$$
At a whole number of waves, $S=1/(1-\rho)^2$. Halfway between, $S=1/(1+\rho)^2$.
:::

::: txt
### 4. How sharp

$S$ falls to half its peak where $4\rho\sin^2(\varphi/2)=(1-\rho)^2$, that is at $\varphi\approx\pm(1-\rho)/\sqrt\rho$. The spacing divided by the full width is
$$F=\frac{2\pi}{2(1-\rho)/\sqrt\rho}=\frac{\pi\sqrt\rho}{1-\rho}.$$
Light's power goes as the square of its height, so 85% of the height is 72% of the power.

### 5. Quality

The number usually quoted is $Q=f/\delta f=mF$, where $\delta f$ is the width of a tooth. The energy dies out as $e^{-t/\tau}$ with $\tau=Q/2\pi f$. For $Q=10^8$ at 1550 nm:
$$\tau=\frac{10^8}{2\pi\times1.93\times10^{14}}=82\ \text{ns}.$$
The path is $c\tau/n=17$ m, or 54 000 laps.

### 6. One more layer

From step 1, $\delta\lambda/\lambda=\delta R/R$. A layer 0.1 nm thick on the 50 µm bead moves a tooth by
$$\delta\lambda=1550\ \text{nm}\times\frac{0.1}{50\,000}=3.1\ \text{pm}.$$
The tooth itself is only $\lambda/Q=0.016$ pm wide. The shift is two hundred widths.
:::
:::::

### What this picture leaves out

In a real sphere the light fills a thin belt under the surface, and there are many shapes of belt, each with its own comb. The light travels slightly inside the edge, so the best value for $R$ is a little smaller than the bead. [The belt of light](../the-belt-of-light/index.html) shows these shapes, and why.

## Say it back

Why does a round piece of glass keep only certain colours?

<details><summary>One possible answer</summary>

After each lap the light meets itself. If the lap holds a whole number of waves, crest falls on crest and the light builds up. For every other colour the laps are out of step and cancel each other.

</details>

::: card
Light builds up in a ring when a whole number of waves fits into one lap.
:::

## Check yourself

::: quiz
The ball grows a little. What happens to the colours that fit?

- They move to longer waves. => The same number of waves must now fill a longer lap.
- They move to shorter waves. -> The same number of waves over a longer path means each is longer.
- Nothing. -> The lap sets the colours. A change of far less than an atom can be seen.
:::

::: quiz
The ball loses less light on each lap. What happens to the lines?

- They get wider. -> Wider lines come from light that leaves early.
- They get narrower and higher. => More laps add up, so a smaller error is enough to spoil the sum.
- They move apart. -> The spacing depends on the length of the lap, not on the losses.
:::

::: quiz
How does light get into the ball in the first place?

- Through a small hole. -> A hole would ruin it. The surface must be perfect.
- You shine a lamp at it from the side. -> Light that comes in like this goes straight out again. The way in is the way out.
- Across a tiny gap, from a thin fibre held close. => The fading field outside the fibre reaches the ball. It is the leak from *Light that cannot get out*.
:::

## Try it on paper

::::: two
::: txt
**1.** A glass ball ($n=1.45$) has a radius of 100 µm. About how many waves of 1550 nm fit in one lap?

<details><summary>Worked answer</summary>

$2\pi\times100\times1.45/1.55=588$.

</details>
:::

::: txt
**2.** A layer 0.1 nm thick, less than one molecule, covers a ball of radius 50 µm. How far does a line at 1550 nm move? The ball has $Q=10^8$. Can you see it?

<details><summary>Worked answer</summary>

The lap grows by $0.1\ \text{nm}/50\ \text{µm}=2\times10^{-6}$ of itself, and the wavelength with it: 3.1 pm. The line is $1550\ \text{nm}/10^8=0.0155$ pm wide. It moves by 200 times its own width.

</details>
:::
:::::

## Sources

- Wikipedia, [Whispering-gallery wave](https://en.wikipedia.org/wiki/Whispering-gallery_wave).
- K. J. Vahala, "Optical microcavities", *Nature* 424, 839 (2003), [abstract](https://www.nature.com/articles/nature01939).
- OpenStax, *University Physics*, volume 3, [section 1.4](https://openstax.org/books/university-physics-volume-3/pages/1-4-total-internal-reflection) (why the light stays in).

## Go further

- **Do:** draw a circle and try to draw a wavy line round it with $7\tfrac12$ waves. See where it ends.
- **Do:** run a wet finger round the rim of a wine glass. The rim sings at the note whose waves fit round it.
- **Read:** R. Fitzpatrick, [Oscillations and waves](https://farside.ph.utexas.edu/teaching/315/Waveshtml/index.html).
