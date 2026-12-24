---
title: A ring that feels a speck
topic: whispering-gallery sensors and mode splitting
time: 30
needs: light-in-circles getting-light-into-a-ring
goals:
- Say why one speck turns one colour into two.
- Say why only one of the two moves.
- Work out the size of a speck from the distance between two dips.
colour: a=gold b=gold r=red
---

::: lead
A speck too small for any light microscope to show its shape can split one colour into two. How?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[A polystyrene speck on a glass ball of radius 50 µm, light of 1550 nm. $Q$ tells how long light stays in the ball: $Q=10^8$ means some 16 million swings before most of it is gone. A real wave has hundreds of lumps, not 16. Arrow: the dip of the wave drawn; the laser below is tuned to it. The set-up is a drawing, not to scale.]{.soft}
:::

::: txt
Light can go round the ring both ways, with the same colour. A speck scatters a little of each into the other. Together they stand still, as lumps.

**Guess first.** A speck lands on the rim. There are two standing waves. Do both feel it, or only one?

<details><summary>Check your guess</summary>

Only one. One wave has a crest at the speck and feels it. The other has a node there, so there is nothing for the speck to feel.

</details>

Grow the speck, and switch between the two waves.
:::
:::::

## The physics

**Two waves that stand still.** The two ways round add up to lumps that do not travel. There are two ways to place them: with a crest at the speck, or with a gap there. A mug does this too: tap the rim opposite the handle, then 45 degrees round from there, and you hear two slightly different notes. The handle is the speck.

**One moves, one stays.** A speck is extra glass-like stuff in the light's way. It lowers the frequency of the wave that has a crest there. The other wave does not move at all. So one line becomes two.

**The distance tells the size.** The pull grows with the speck's volume: twice as wide, eight times the splitting.

**A good ruler.** A change of temperature moves both dips together, so the distance between them hardly changes. In 2009 a glass ring on a chip sized single particles this way, of polystyrene and of potassium chloride, down to 30 nanometres in radius, smaller than a flu virus.

### How small can it be?

::::: two
::: fig
<div id="fig2"></div>

[The splitting against the width of the line. We call a speck seen when the splitting is more than the width.]{.soft}
:::

::: txt
A small speck pulls very little. If the two dips are closer than their own width, they look like one.

**Guess first.** You make the ring lose less light, so that $Q$ is higher. Can you then see smaller specks?

<details><summary>Check your guess</summary>

Yes. A higher $Q$ makes each dip narrower, so two dips that were hidden come apart.

</details>

Find the smallest speck you can see.
:::
:::::

## The maths

::::: two
::: txt
### 1. A speck is a dipole

In a field a small ball becomes a dipole, with
$$\alpha=4\pi r^3\,\frac{n^2-1}{n^2+2}.$$
It grows with the volume. Here $n=1.57$, in air.

### 2. Two waves, joined

Let $a$ and $b$ be the two travelling waves. The speck shifts each and feeds one into the other, by the same $g$:
$$\frac{da}{dt}=ig(a+b),\qquad\frac{db}{dt}=ig(a+b).$$
The waves themselves turn as $e^{-i\omega t}$. Add them: $a+b$ gets an extra turn $e^{+2igt}$, the other way round, so its frequency is lower by $2g$. Subtract them, and $a-b$ does not change at all. It is the same move as with [two wells](../why-atoms-hold-together/index.html).

### 3. How large the splitting is

$$\frac{2g}{2\pi}=\frac{\alpha f^2 f_0}{n_g^2V}.$$
$V=2608$ µm³ is the space the light fills, $n_g=1.45$ is the glass, and $f^2=0.112$ is the brightness at the surface compared with the peak. At 1550 nm that gives 2.03 MHz for $r=50$ nm.
:::

::: txt
### 4. Against the width

The line is $f_0/Q$ wide: 19.3, 1.93 or 0.193 MHz for $Q=10^7$, $10^8$ or $10^9$. The splitting equals it at $r=106$, 49 or 23 nm.

### 5. The speck also throws light away

That widens the moving dip, by
$$\frac{\alpha^2f^2\omega^4}{3\pi c^3n_g^2V}\cdot\frac1{2\pi},$$
where $\omega=2\pi f_0$. It is 0.0074 MHz at 50 nm, 0.47 MHz at 100 nm and 5.4 MHz at 150 nm, growing as $r^6$. Only the wave with a crest at the speck shakes the speck's charges, so only its dip gets wider.
:::
:::::

### What this picture leaves out

Every ring has small bumps of its own, which can split the line before any speck lands. Where on the belt the speck lands also counts: away from the middle it pulls less. Some light is sent back along the fibre. The volume here is an estimate: an exact sphere gives a splitting about 7% larger.

## Say it back

Why does one dip stay still while the other moves?

<details><summary>One possible answer</summary>

The speck changes only what it can touch. One standing wave has a crest on it and is slowed, so its frequency drops. The other has a node there, no field at all, so nothing about it changes.

</details>

::: card
A speck on the rim splits one colour into two, and the distance between them tells its size.
:::

## Check yourself

::: quiz
Why does a speck split the line into two?

- It blocks the light, so half gets through each way. -> A speck this small blocks almost nothing.
- It joins the two ways round into two standing waves, and only one feels it. => So one frequency moves and one stays.
- It makes light of a second colour. -> No new light is made. These are two colours that fit.
:::

::: quiz
Two specks have the same size. One is much heavier. Which splits the line more?

- The heavier one. -> Weight does not come into it.
- They are the same, if the material bends light equally. => What counts is volume and refractive index.
- Neither splits it. -> Both do, if large enough.
:::

::: quiz
You see two dips. What do they mean?

- Two lasers are needed, one for each dip. -> One laser, swept in colour, finds both.
- The ring now has two nearly equal frequencies that fit. => They are the two standing waves.
- The ring has broken into two halves. -> The ring is the same. Its waves are different.
:::

## Try it on paper

::::: two
::: txt
**1.** A second speck is twice as wide as the first. How much larger is its splitting?

<details><summary>Worked answer</summary>

The splitting grows as $r^3$: $2^3=8$ times.

</details>
:::

::: txt
**2.** You measure a splitting of 5.0 MHz. How large is the speck, in this ring?

<details><summary>Worked answer</summary>

$r=50\times(5.0/2.03)^{1/3}=67.5$ nm in radius.

</details>
:::
:::::

## Sources

- J. Zhu and others, [On-chip single nanoparticle detection and sizing by mode splitting](https://arxiv.org/abs/0912.0078) (2009). The two standing waves, the splitting, the widening, and bumps that split a line by themselves.
- Wikipedia, [Polarizability](https://en.wikipedia.org/wiki/Polarizability). How easily a field makes a dipole.
- Wikipedia, [Orthomyxoviridae](https://en.wikipedia.org/wiki/Orthomyxoviridae). The size of a flu virus: 80 to 120 nanometres across.

## Go further

- **Do:** tap a mug at the rim opposite the handle, then 45 degrees round from there. Listen for two slightly different notes.
- **Read:** Wikipedia, [Whispering-gallery wave](https://en.wikipedia.org/wiki/Whispering-gallery_wave). Rings that hold light or sound, and what they sense.
- **Read:** Wikipedia, [Rayleigh scattering](https://en.wikipedia.org/wiki/Rayleigh_scattering). Why small specks throw away so little light, and larger ones so much more.
