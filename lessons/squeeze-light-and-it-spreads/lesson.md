---
title: Squeeze light and it spreads
topic: diffraction
time: 25
needs:
colour: I=violet
goals:
- Say why a narrower gap gives a wider patch of light.
- Work out where the dark bands fall.
- Explain why big telescopes see finer detail.
---

::: lead
Send light through a gap and make the gap narrower. You would expect a thinner and thinner line. At first you get one. Then the line starts to grow again.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Light of one colour on a screen 2 m behind the gap. The set-up, seen from above, is not to scale: its angles are drawn 10 times too wide. The panel is the framed part of the screen, turned to face you. Lines show where light would go in straight lines, dashed in the set-up. Bright parts are drawn a little too bright, so that the faint side bands show.]{.soft}
:::

::: txt
**Guess first.** Make the gap narrower. What happens to the patch on the screen?

<details><summary>Check your guess</summary>

It gets wider. Half the gap gives twice the spread. The straight-line shadow gets thinner, but the light does not follow it.

</details>

**One more guess.** Red or blue: which spreads more?

<details><summary>Check your guess</summary>

Red. Its waves are longer, and what counts is how the gap compares with the wave.

</details>
:::
:::::

## The physics

**Every point in the gap sends out light.** Think of a wave of water coming through a harbour mouth. It fans out on the other side. Light does the same. This spreading is called *diffraction*.

**Straight on, all parts agree.** The paths from every point of the gap are equally long, so all the waves arrive in step. That is the bright middle.

**To the side, they start to cancel.** Light from one edge has further to go than light from the other. At a certain angle the difference is one whole wave. Then each point in one half of the gap is cancelled by a point in the other half. That is the first dark band.

A **wide** gap reaches this after a tiny turn. A **narrow** one needs a large turn. So narrow means wide.

### Seen from above

::::: two
::: fig
<div id="fig3"></div>

[Every point of the gap sends out rings, and the picture is their sum. Violet and blue are the two directions of the swing.]{.soft}
:::

::: txt
Here you see the wave itself, coming from the left.

**Guess first.** Squeeze the gap until it is smaller than one wave. What shape comes out?

<details><summary>Check your guess</summary>

Half rings, as if from a single point. Nothing is left of the beam.

</details>

**Look for the still lines** beside the beam. Along them the parts of the wave cancel all the time. Where they meet a screen, you see a dark band.
:::
:::::

### Why far things blur

::::: two
::: fig
<div id="fig2"></div>

[Two headlights, 1.5 m apart, as a round opening shows them. Green light of 550 nm. Nothing else is wrong with the lens or the air.]{.soft}
:::

::: txt
Your pupil is a gap too. So every point of light becomes a small disc, and two points too close together become one.

A lens can be perfect and still do this. Only a **larger opening** helps. This is one reason why telescopes are big. The other is that they catch more light.

**What if** your pupil were as wide as a dinner plate? You could read a newspaper across a football field. Some birds of prey get part of the way with large eyes.
:::
:::::

## The maths

::::: two
::: txt
### 1. Add up the gap

Take a gap of width $w$. Light leaving a point $y$ in the direction $\theta$ has a path that is shorter by $y\sin\theta$. Add the waves from all points:
$$A(\theta)=\frac1w\int_{-w/2}^{w/2}e^{2\pi iy\sin\theta/\lambda}\,dy=\frac{\sin\beta}{\beta},\qquad\beta=\frac{\pi w\sin\theta}{\lambda}.$$
The brightness is $I=I_0\left(\frac{\sin\beta}\beta\right)^2$.

### 2. The dark bands

$\sin\beta=0$ but $\beta\ne0$, so $\beta=\pm\pi,\pm2\pi,\dots$:
$$w\sin\theta=m\lambda,\qquad m=\pm1,\pm2,\dots$$
On a screen at a distance $L$, the bright middle is $2\lambda L/w$ wide.

### 3. The side bands are weak

Halfway between dark bands, near $\beta=\frac32\pi$, the brightness is about $\left(\frac{2}{3\pi}\right)^2=0.045$. The exact peak is 0.047 of the middle.
:::

::: txt
### 4. A round opening

For a circle of diameter $D$ the sum gives a function called $J_1$ in place of the sine, with $u=\pi D\sin\theta/\lambda$:
$$I=I_0\left(\frac{2J_1(u)}{u}\right)^2 .$$
It is first zero at $u=3.83$, so
$$\sin\theta=1.22\,\frac\lambda D .$$

### 5. What an eye can tell apart

Two points can just be told apart when the middle of one falls on the first dark ring of the other. For a pupil of 3 mm and green light, $\theta=1.22\times550\times10^{-9}/0.003=2.2\times10^{-4}$. Headlights 1.5 m apart merge at
$$\frac{1.5}{2.2\times10^{-4}}=6.7\ \text{km}.$$

### 6. The same rule as for electrons

Going through the gap settles the place of a photon to about $w$. The spread of angle $\lambda/w$ means a spread of sideways momentum of about $p\lambda/w=h/w$. The two multiply to about $h$. It is the uncertainty rule, seen with a lamp.
:::
:::::

### What this picture leaves out

The formula is for a screen far from the gap. Close up, for a wide gap, you see the shadow with a few fine lines along its edges. Real eyes are a little worse than the limit, because of the lens and the spacing of the cells at the back.

## Say it back

Why does a narrower gap give a wider patch?

<details><summary>One possible answer</summary>

Light turns dark where the waves from the two halves of the gap cancel. That needs a path difference of one wave across the gap. In a narrow gap you must look further to the side before the difference is that large.

</details>

::: card
Spread = wavelength divided by gap. Narrower gap, wider light.
:::

## Check yourself

::: quiz
You halve the width of the gap. What happens to the bright middle?

- It gets half as wide. -> That is what straight lines would do, and for very wide gaps it is nearly right.
- It gets twice as wide, and dimmer. => Its width goes as wavelength divided by gap.
- It keeps its width and gets dimmer. -> It gets dimmer, but it also spreads.
:::

::: quiz
How does the first dark band come about?

- The edges of the gap throw a shadow there. -> A shadow would lie outside the straight lines, and it would not have light on both sides.
- Light from one half of the gap cancels light from the other half. => It happens where the paths from the two edges differ by one whole wave.
- No light goes in that direction. -> Every point of the gap sends light that way. It is the sum that is zero.
:::

::: quiz
A camera maker promises a perfect lens that shows every detail, however small. Is it possible?

- Yes, with good enough glass. -> Even perfect glass has an edge, and the light spreads at it.
- No. The size of the opening sets a limit. => Only a larger opening, or shorter waves, can show more.
- Yes, with more pixels. -> More pixels show the blur more exactly.
:::

## Try it on paper

::::: two
::: txt
**1.** You hold a hair, 80 µm thick, in the beam of a red laser pointer (633 nm). (Never look into the beam.) Away from the middle, a hair gives the same pattern as a gap of its width. How far from the middle is the first dark band on a wall 3.0 m away?

<details><summary>Worked answer</summary>

$x=\lambda L/w=633\times10^{-9}\times3.0/(80\times10^{-6})=24$ mm. Turn it round: measure $x$, and you have measured your hair.

</details>
:::

::: txt
**2.** The Hubble telescope has a mirror 2.4 m across. What is the smallest thing it could tell apart on the Moon, 384,000 km away, in green light?

<details><summary>Worked answer</summary>

$\theta=1.22\times550\times10^{-9}/2.4=2.8\times10^{-7}$. On the Moon that is $2.8\times10^{-7}\times3.84\times10^8=107$ m. It cannot see the flags.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 3, [section 4.1](https://openstax.org/books/university-physics-volume-3/pages/4-1-single-slit-diffraction) and [section 4.5](https://openstax.org/books/university-physics-volume-3/pages/4-5-circular-apertures-and-resolution).
- *The Feynman Lectures on Physics*, volume I, [chapter 30](https://www.feynmanlectures.caltech.edu/I_30.html).
- HyperPhysics, [Single slit diffraction](http://hyperphysics.phy-astr.gsu.edu/hbase/phyopt/sinslit.html).

## Go further

- **Read:** [How a lens makes a picture](../how-a-lens-makes-a-picture/index.html), and why the picture can never be perfectly sharp.
- **Play:** [Wave interference](https://phet.colorado.edu/en/simulations/wave-interference), by PhET. Try the slits screen with water, sound and light.
- **Play:** [Ripple tank](https://www.falstad.com/ripple/), by Paul Falstad. Choose the single slit.
- **Do:** hold two fingers close together in front of one eye and look at a distant lamp through the gap. Just before they touch, you see fine dark lines in the gap.
