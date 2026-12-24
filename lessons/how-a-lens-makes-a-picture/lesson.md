---
title: How a lens makes a picture
topic: lenses and images
time: 25
needs: why-glass-splits-colours
goals:
- Say what a lens does with the light from one point.
- Predict where the sharp picture is and how large it gets.
- Explain why half a lens still makes a whole picture.
---

::: lead
Hold a magnifying glass between a window and a wall. At the right distance, the window appears on the wall, small and upside down. Now cover half of the glass with your hand. What do you see?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[A lens with a focal length of 10 cm: light from very far away meets 10 cm behind it. Violet: light from the top of the letter. Blue: light from its foot. Heights are drawn larger than lengths. Below, what appears on the screen.]{.soft}
:::

::: txt
Move the screen until the letter is sharp.

**Guess first.** Cover the top half of the lens. What happens to the picture?

<details><summary>Check your guess</summary>

It stays whole and gets half as bright. Light from *every* point of the letter goes through *every* part of the lens.

</details>

**One more guess.** Take the screen away. Is the picture gone?

<details><summary>Check your guess</summary>

The light still crosses at that place and goes on. Put your eye further back and you see the picture hanging in the air. The screen only scatters the light, so that you can see it from any side.

</details>
:::
:::::

## The physics

**Every point sends light everywhere.** A wall alone gets light from all points of the window at every place. So it is just bright.

**The lens sorts it.** All the light it catches from *one* point of the window is brought to *one* point of the wall. Then each place on the wall belongs to one place in the window. That is a picture.

**The rays we draw are only a choice.** School books draw two or three. The real light fills the whole lens. This is why a covered lens still gives the whole picture.

**Sharp at one distance only.** In front of that place, or behind it, the light of one point makes a spot. The spots overlap, and the picture is blurred. A small opening makes smaller spots. So you see better when you squint.

**Too near, no picture on a wall.** Closer than the focal length, the light from a point still spreads after the lens. Look *through* it, and you see a large, upright letter: a magnifying glass.

### Why does the light meet there?

::::: two
::: fig
<div id="fig2"></div>

[Light goes from a point 30 cm in front of a lens to a point 15 cm behind it. Left: how late each way arrives, in waves of green light. Right: the arrows of all ways, added head to tail.]{.soft}
:::

::: txt
Light is slower in glass. A way through the edge is longer, but has less glass. A way through the middle is shorter, but has more.

**Guess first.** When is the point behind the lens brightest?

<details><summary>Check your guess</summary>

When all ways take the *same time*. Then all waves arrive in step, and their arrows line up. This is what the round shape of the glass is for.

</details>

**Try this.** The strength of a lens is 1 divided by its focal length in metres. Here 10 per metre is right. Make the lens a little too weak. The arrows curl up, and hardly anything is left. You met such arrows in [Two ways at once](../two-ways-at-once/index.html).
:::
:::::

## The maths

::::: two
::: txt
### 1. The time of each way

A point lies at the distance $d$ in front of the lens, its picture at $i$ behind it. A way through the lens at the height $y$ has the length
$$\sqrt{d^2+y^2}+\sqrt{i^2+y^2}\approx d+i+\frac{y^2}2\left(\frac1d+\frac1i\right),$$
if $y$ is small.

### 2. The glass

The two faces are parts of balls with radii $R_1$ and $R_2$. A ball falls away from flat by $y^2/2R$. So the glass is thinner at the height $y$ by
$$\frac{y^2}2\left(\frac1{R_1}+\frac1{R_2}\right).$$
Each length of glass counts $n$ times, so less glass saves $(n-1)$ times this.

### 3. Equal times

The extra length must be paid by the saved glass, at every $y$. The $y^2/2$ cancels:
$$\frac1d+\frac1i=(n-1)\left(\frac1{R_1}+\frac1{R_2}\right)=\frac1f.$$
All ways fit at once. That is the lens formula, with its *focal length* $f$. From very far away, $1/d=0$ and $i=f$.
:::

::: txt
### 4. How large

Light through the very middle goes straight on. So letter and picture are seen from there at the same angle:
$$\frac{\text{picture}}{\text{letter}}=\frac id.$$
At $d=i=2f$ both have the same size. The two lines cross in the middle, so the picture is upside down.

### 5. How blurred

Put the screen at $s$ instead of $i$. The light from one point fills the lens, of width $D$, and narrows to a point at $i$. By similar triangles, the spot has the width
$$D\,\frac{|s-i|}i.$$

### 6. The smallest spot

Even at the right place, the spot is not a point. A lens is a round hole, and [light spreads behind a hole](../squeeze-light-and-it-spreads/index.html):
$$\text{radius}=1.22\,\frac{\lambda f}D.$$
For a wide camera lens with $f/D=2$ and green light, this is 1.3 µm, about one dot of the camera chip.
:::
:::::

### What this picture leaves out

Step 1 holds for small $y$. Far from the middle, the ways through a round face no longer take equal times, and the picture gets soft at the edge. Also, $n$ is not the same for all colours, so red and blue meet at slightly different places. Good lenses use several pieces of glass to cancel both faults.

## Say it back

Why does half a lens still make the whole picture?

<details><summary>One possible answer</summary>

Light from each point of the thing falls on the whole lens, and each part of the lens sends its share to the same point of the picture. Cover a part, and every point loses some light, but no point is lost.

</details>

::: card
A lens brings all the light from one point together again in one point. It works because all ways take the same time.
:::

## Check yourself

::: quiz
You cover the upper half of a lens. What happens to the picture on the screen?

- The upper half is missing. -> The most common guess. But each point of the picture gets light from the whole lens.
- The lower half is missing, since the picture is upside down. -> A clever idea, but no half is missing at all.
- It stays whole but gets dimmer. => Every point loses half of its light.
:::

::: quiz
The letter is sharp on the screen. You move the screen further away. What happens?

- The picture gets blurred. => The light of each point has met already and spreads again.
- The picture gets larger and stays sharp, as with a projector. -> A projector must be focused again when you move it.
- Nothing. -> There is only one distance at which the light meets.
:::

::: quiz
What is a lens for, when you take a photo?

- It makes the light brighter. -> It gathers light, but a bare chip gets even more light in total.
- It gives each point of the chip the light from one direction only. => Without it, each point gets light from everywhere, and the photo is plain grey.
- It turns the picture the right way up. -> It turns it upside down. The camera turns it back.
:::

## Try it on paper

::::: two
::: txt
**1.** A camera lens has $f=50$ mm. A person 1.7 m tall stands 2.0 m away. Where must the chip be, and how tall is the person on it?

<details><summary>Worked answer</summary>

$1/i=1/50-1/2000$, so $i=51.3$ mm, 1.3 mm further back than for the stars. Height: $1700\times51.3/2000=44$ mm. The person does not fit on a chip 24 mm high. Step back, or use a shorter lens.

</details>
:::

::: txt
**2.** Someone sees clearly only from 1.0 m on. They want to read at 25 cm. What glasses do they need?

<details><summary>Worked answer</summary>

Light from 25 cm must seem to come from 1.0 m. Before the glasses the light spreads with strength $1/0.25=4$ per metre, afterwards it should be $1/1.0=1$ per metre. The lens must take away 3 per metre: $f=33$ cm. The shop calls this +3.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 3, [section 2.4](https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses) and [section 2.5](https://openstax.org/books/university-physics-volume-3/pages/2-5-the-eye).
- F. Goldberg and L. McDermott, [Student understanding of the real image formed by a converging lens](https://doi.org/10.1119/1.15254), *American Journal of Physics* 55, 108 (1987). Where the question with the covered lens comes from.
- Wikipedia, [Fermat's principle](https://en.wikipedia.org/wiki/Fermat%27s_principle). The way of least time.

## Go further

- **Try:** [Geometric optics](https://phet.colorado.edu/en/simulations/geometric-optics), PhET. Move the lens, change its shape, use a mirror.
- **Read:** [Thin lens](https://en.wikipedia.org/wiki/Thin_lens), Wikipedia. With the signs for all cases.
- **Do:** in a dark room, use a magnifying glass to put the picture of a bright window or a phone screen on white paper. Measure $d$ and $i$ for five positions and work out $f$ each time. Then cover half of the glass. (Never point it at the Sun.)
