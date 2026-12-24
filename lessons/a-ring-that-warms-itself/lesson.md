---
title: A ring that warms itself
topic: thermal bistability and the Kerr effect
time: 30
needs: getting-light-into-a-ring
goals:
- Say why a strong light leans the line of a ring to one side.
- Say why the two sweep directions give different curves.
- Work out how far a little warming moves the line.
---

::: lead
A glass ring takes in light only in narrow ranges of colour. Each is called a *line*. Strong light warms the ring and moves the line. How can that hold the ring on a laser, all by itself?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[A laser's colour is swept across the line of a ring. Power is how far the line would move, in half-widths of the line, with the ring full. Dashed: a part the ring cannot stay on. The set-up is a drawing, not to scale, with the gap set so that a full ring takes all the light.]{.soft}
:::

::: txt
It is like a bent metal ruler: push it through and it snaps at one place, push back and it snaps at another.

A little of the light in the ring turns to heat. Warm glass slows light more, so the line moves to longer waves.

**Guess first.** You sweep the laser one way, and then back. Do you draw the same curve twice?

<details><summary>Check your guess</summary>

Not above a certain power. Then the light in the ring jumps, and it jumps at one place going and at another place coming back.

</details>

Sweep both ways. Then turn **Power** down and do it again.
:::
:::::

## The physics

**Going to longer waves, you push the line.** The laser meets the line from its short side. The ring warms and the line moves on ahead, so the light builds up for a long way and then lets go all at once.

**Coming back, you meet it late.** From the long side the line moves towards the laser. They rush past each other: the ring fills suddenly. From there on it follows the same warmed curve as on the way out, back down.

**It holds itself on the laser.** On the pushing side a small slip corrects itself. If the laser creeps towards the line, the ring warms and the line moves away again. No electronics are needed, though a long slow drift still wins. On the other side the same slip runs away. Combs of colours are usually started on the pushing side: [A ruler made of light](../a-ruler-made-of-light/index.html). Combs that make short pulses sit on the other side, which is harder to reach.

**Another effect, much faster.** Bright light also changes the glass at once: the *Kerr effect*. It leans the line the same way, and it is what makes a comb's new colours. Heat is far slower, yet in a slow sweep it usually wins.

### Why it holds or slips

::::: two
::: fig
<div id="fig2"></div>

[The laser stays at one colour, and power is 4. Violet: heat the light makes, for each amount of warming. Gold: heat the ring loses.]{.soft}
:::

::: txt
The ring stays at one warmth only where heat in equals heat out: where the two lines cross.

**Guess first.** There are three crossings. You nudge the ring a little warmer. Does it come back from every one?

<details><summary>Check your guess</summary>

No. From the lowest and highest it comes back. From the middle one it runs away, up or down, to one of the others.

</details>

A ring that can rest in two states is called *bistable*. Which one it is in depends on how you got there.
:::
:::::

## The maths

::::: two
::: txt
### 1. How far the line moves

Warm glass has a larger refractive index, $dn/dT=1.0\times10^{-5}$ per degree for silica, and it swells by $0.55\times10^{-6}$ per degree. Both lengthen the path:
$$\frac{\Delta\lambda}{\lambda}=\left(\frac{1}{n}\frac{dn}{dT}+\alpha\right)\Delta T\approx7.4\times10^{-6}\,\Delta T.$$
At 1550 nm that is 11.5 pm, or 1.44 GHz, per degree. With $Q=10^7$ a line is 19 MHz wide, so 0.013 degrees moves it by its own width.

### 2. The steady state

Let $x$ be the laser's distance from the cold line and $y$ the light in the ring, 1 at most. The warming moves the line by $p\,y$, so
$$y=\frac{1}{1+(x-py)^2},$$
with $x$ and $p$ in half-widths.
:::

::: txt
### 3. One answer or three

For one $x$ there can be three values of $y$. It happens when
$$p>\frac{8}{3\sqrt3}\approx1.54.$$
The line is full, $y=1$, at $x=p$. For $p=4$ it lets go just past there, at $x=4.06$. Coming back it jumps up at $x=2.72$. For $p=10$ the two places are 10.0 and 3.88.

### 4. The Kerr effect

The index also grows with brightness: $n=n_0+n_2I$, with $n_2=2.6\times10^{-20}$ m²/W. The line moves in proportion to the light inside, so step 2 is unchanged. To move a line with $Q=10^7$ by its width needs $I=n/(n_2Q)$: about 42 W going round in a belt of area 7.5 µm².
:::
:::::

### What this picture leaves out

The thin belt of light warms first and the whole ball later, so real traces have two speeds. Some materials move the line the other way. The figure sweeps slowly enough for the warmth to keep up. Published values for silica differ: one paper uses $6\times10^{-6}$ per degree for the whole shift.

## Say it back

Why does the ring draw a different curve in each direction?

<details><summary>One possible answer</summary>

The light warms the ring, and the warmth moves the line. Going to longer waves the line is pushed ahead of the laser, and the ring stays filled for a long way. Coming back, the ring stays cold and nearly empty until the laser is much closer, and then fills in one jump.

</details>

::: card
A ring warmed by its own light can rest in two states. Which one you find depends on the way you came.
:::

## Check yourself

::: quiz
You sweep towards longer waves and get a long sloping side ending in a sudden drop. Why is it long?

- The laser changes its colour more slowly there. -> The sweep is steady. It is the line that moves.
- The line is warmed and moves ahead of the laser. => The laser keeps chasing it until it lets go.
- The ring has many lines close together. -> This is one line, leaning.
:::

::: quiz
The two sweeps give different curves. What does it mean?

- The measurement is faulty. -> Both curves are real and repeat every time.
- The ring remembers how it was brought there. => Its warmth depends on the light it held a moment ago.
- The light has two colours. -> There is one colour at each moment.
:::

::: quiz
You double the power of a leaning line. What happens to its top?

- It grows taller at the same colour. -> The top also moves.
- It moves farther to longer waves. => More light means more warming, so the line moves farther.
- It moves back to the cold colour. -> Heat only moves it away from there.
:::

## Try it on paper

::::: two
::: txt
**1.** The ring warms by 0.10 degrees. How far does the line move, in pm, and in line widths at $Q=10^7$?

<details><summary>Worked answer</summary>

$0.10\times11.5=1.15$ pm. The width is $1550\ \text{nm}/10^7=0.155$ pm, so it moves 7.4 widths.

</details>
:::

::: txt
**2.** Rings can measure temperature. With $Q=10^8$, what change moves the line by one hundredth of its width?

<details><summary>Worked answer</summary>

The width is 0.0155 pm, which is $0.0155/11.5=0.00134$ degrees. One hundredth of that is $1.3\times10^{-5}$ degrees.

</details>
:::
:::::

## Sources

- T. Carmon, L. Yang and K. J. Vahala, "Dynamical thermal behavior and thermal self-stability of microcavities", *Optics Express* 12, 4742 (2004), [open article](https://opg.optica.org/oe/fulltext.cfm?uri=oe-12-20-4742).
- T. Herr and others, [Temporal solitons in optical microresonators](https://arxiv.org/abs/1211.0733) (2012). Which side of the line combs and pulses are made on.
- Wikipedia, [Kerr effect](https://en.wikipedia.org/wiki/Kerr_effect). The index that grows with brightness, and its size in glasses.
- Wikipedia, [Fused quartz](https://en.wikipedia.org/wiki/Fused_quartz). How much silica swells with warmth.

## Go further

- **Do:** hold a thin metal ruler between your hands and push the ends together, so it bows one way. Push the middle through: it snaps across. Push back: it snaps at a different place.
- **Read:** Wikipedia, [Optical bistability](https://en.wikipedia.org/wiki/Optical_bistability). Two states for the same light, and what they were hoped to do.
