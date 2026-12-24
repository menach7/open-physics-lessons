---
title: Settle, spread or travel
topic: Laplace, diffusion and wave equations
time: 30
needs: a-wave-on-a-wire
goals:
- Say how a place is pushed by its neighbours in each of three equations.
- Tell a wave from spreading by how distance grows with time.
- Say why twice as long a cable was four times as slow.
---

::: lead
In 1858 it took 16 hours to send 98 words through the first telegraph cable under the Atlantic. The cable was faulty, but even a sound one would have been slow: a wave needs about fifteen thousandths of a second for the trip, and the signal took seconds to build up. What happened to the wave?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Not to scale. A key joins a battery to 3000 km of cable in the sea. At the far end a tiny mirror turns with the current. Red: the voltage along the cable. Dashed: where it ends up. Right: three places, much enlarged. The instrument joins the core to the sea, so at 2 Ω/km the voltage there stays near zero; it reads the current. The current comes back through the sea.]{.soft}
:::

::: txt
Put a drop of ink in still water and tap the surface. The ripple runs across the glass at once. The ink creeps.

**Guess first.** The key closes. Does the far end get nothing and then, all at once, everything?

<details><summary>Check your guess</summary>

Only if the core had no resistance. In the old cable the signal creeps in: faint at first, then slowly stronger.

</details>

Change the resistance and run the time.
:::
:::::

## The physics

**Look at your neighbours.** In all three rules, each place compares itself with the average of its two neighbours.

**Travel.** With no resistance, a difference changes the place's *speed*. It overshoots, and the change runs along the cable as a sharp front.

**Spread.** With much resistance, a difference changes the place's *value*: it moves toward the average and never overshoots. The front melts into a slope that creeps.

**Settled.** Wait long enough and every place equals the average of its neighbours. The voltage is then a straight line, and nothing changes any more. This is Laplace's equation at work.

### Twice as long, four times as slow

William Thomson, later Lord Kelvin, found the rule: on such a cable the signalling speed falls with the *square* of the length. Each dot has to die away before the next one is sent, or the two run together. So a cable that answers four times as slowly carries a quarter of the words. He built a mirror instrument to read the faint currents. On a very long line with 2 Ω and 0.2 µF for each kilometre, a point 3000 km away reaches 10% of the battery's voltage after 0.67 s, and half after 4.0 s. At 1500 km each takes a quarter of that.

The same square rules the thin wires inside a computer chip, so long ones are cut into pieces with amplifiers between them. It rules heat too: for heat to reach twice as deep into a roast takes about four times as long.

## Three rules, side by side

::::: two
::: fig
<div id="fig2"></div>

[The same bump on a stretched string and as warmth in a copper rod, and a rubber band held up by a finger. The blue point is compared with the average of the two points beside it.]{.soft}
:::

::: txt
**Guess first.** You release a bump in the middle of the string, and you warm the same shape into the rod. Which one keeps its height?

<details><summary>Check your guess</summary>

Neither, but in different ways. On the string it splits into two halves, which keep their shape and run off. In the rod it stays put and sags wider.

</details>

Try all three, and watch the line between the two outer points.
:::
:::::

## The maths

::::: two
::: txt
### 1. Three equations

With neighbours a distance $h$ away, the *bend* of a curve is
$$\frac{\partial^2u}{\partial x^2}\approx\frac{2}{h^2}\left(\text{neighbours' average}-u\right).$$
Then:
$$\frac{\partial^2u}{\partial t^2}=v^2\,\frac{\partial^2u}{\partial x^2}\qquad\text{(wave)}$$
$$\frac{\partial u}{\partial t}=D\,\frac{\partial^2u}{\partial x^2}\qquad\text{(diffusion)}$$
$$0=\frac{\partial^2u}{\partial x^2}\qquad\text{(Laplace)}$$
:::

::: txt
### 2. The cable does all three

With $R$, $L$ and $C$ for each metre,
$$LC\,\frac{\partial^2V}{\partial t^2}+RC\,\frac{\partial V}{\partial t}=\frac{\partial^2V}{\partial x^2}.$$
Fast changes, above about $f=R/(2\pi L)$, travel as waves. Slow ones spread, with $D=1/(RC)$. On a very long line a battery switched on then gives
$$V=V_0\,\text{erfc}\!\left(\frac{x}{2}\sqrt{\frac{RC}{t}}\right),$$
where erfc is a standard curve falling from 1 to 0.

A wave goes a distance $vt$. A spreading bump grows to a width of about $\sqrt{2Dt}$. In copper ($D=1.11\times10^{-4}$ m²/s) heat spreads 10 cm in about 45 s. For a small molecule in still water, with $D\approx1.2\times10^{-9}$ m²/s, 1 cm takes about 12 hours.
:::
:::::

### What this picture leaves out

The cable's 2 Ω and 0.2 µF for each kilometre are round values chosen for the model, not measurements of the 1858 cable. A real cable also leaks a little. The times above are for a point on a very long line; at an open end the voltage would be twice as high. In the diffusion equation there is no front: a tiny bit is everywhere at once. Ink in a real glass moves faster than diffusion, because the water flows.

## Say it back

All three rules compare a place with its neighbours. How do they differ?

<details><summary>One possible answer</summary>

In a wave, the difference changes the speed of the place. In diffusion, it changes the value itself. In the settled state there is no difference left.

</details>

::: card
A wave goes twice as far in twice the time. Spreading needs four times the time to go twice as far.
:::

## Check yourself

::: quiz
A cable with much resistance is made twice as long. The signal takes

- four times as long. => Spreading goes with the square of the distance.
- twice as long. -> That holds for a wave.
- the same time. -> The far end is farther away.
:::

::: quiz
A place equals the average of its neighbours, everywhere, and stays so. This is

- the settled state: Laplace's equation. => No difference is left to change anything.
- a wave. -> A wave has differences that change the speed.
- diffusion at work. -> Diffusion changes values only where there is a difference.
:::

::: quiz
A bump on a string is released. It

- splits into two that run apart. => A wave keeps its shape and travels.
- sags and widens where it is. -> That is diffusion.
- stays as it was. -> Its points differ from their neighbours' average.
:::

## Try it on paper

::::: two
::: txt
**1.** Heat spreads 10 cm along copper in 45 s. How long for 30 cm?

<details><summary>Worked answer</summary>

Three times the distance takes nine times as long: $9\times45=405$ s, about 6.8 minutes.

</details>
:::

::: txt
**2.** A cable has 0.04 Ω and 250 nH for each metre. Above what frequency do its signals travel as waves?

<details><summary>Worked answer</summary>

$f=R/(2\pi L)=0.04/(2\pi\times250\times10^{-9})\approx25$ kHz. Well above that, they are waves.

</details>
:::
:::::

## Sources

- Wikipedia, [Transatlantic telegraph cable](https://en.wikipedia.org/wiki/Transatlantic_telegraph_cable). The 1858 message and its time.
- Wikipedia, [Lord Kelvin](https://en.wikipedia.org/wiki/William_Thomson,_1st_Baron_Kelvin). Signalling speed and the square of the length.
- Wikipedia, [Mirror galvanometer](https://en.wikipedia.org/wiki/Mirror_galvanometer). The instrument for long cables.
- Wikipedia, [Telegrapher's equations](https://en.wikipedia.org/wiki/Telegrapher%27s_equations). The line with resistance.
- Wikipedia, [Repeater insertion](https://en.wikipedia.org/wiki/Repeater_insertion). Wires on chips.
- Wikipedia, [Fourier number](https://en.wikipedia.org/wiki/Fourier_number). The time for heat to go a distance.
- Wikipedia, [Thermal diffusivity](https://en.wikipedia.org/wiki/Thermal_diffusivity) and [Mass diffusivity](https://en.wikipedia.org/wiki/Mass_diffusivity). The values for copper and for molecules in water.

## Go further

- **Do:** drop a little food colouring into a glass of still water, without stirring, and tap the glass. Time the ripple and the colour.
- **Read:** [A wave on a wire](../a-wave-on-a-wire/index.html), the same cable with no resistance.
