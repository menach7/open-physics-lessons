---
title: One giant flash
topic: Q-switching
time: 30
needs: light-that-copies-itself getting-light-into-a-ring
goals:
- Say what a shutter between the mirrors does to the lifted atoms.
- Say why the flash is short and strong, though no extra energy appears.
- Say why a fuller store gives a shorter flash.
---

::: lead
Fill a bucket slowly, then tip it all at once. A small laser does the same with energy, and gives for a few billionths of a second as much power as five thousand kettles draw.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Top left: the set-up, not to scale. Top right: the atoms in the rod, a few dots standing for very many. Below: how many are lifted, and how much light runs between the mirrors, as time goes on. The first moments, while the light grows from a spark too faint to draw, are left out. With the shutter always open the light is steady, but far too weak to show on this graph.]{.soft}
:::

::: txt
A lamp lifts atoms in a crystal rod to a higher energy step, the *store*. In an open laser the light starts as soon as there is a little more gain than loss, and then empties new atoms as fast as they come. So the store cannot get far past that limit.

A *shutter* between the mirrors blocks the light. Now nothing empties the store. A laser that loses its light quickly has a low *quality factor*, Q. The shutter switches Q from low to high, so this is called *Q-switching*.

**Guess first.** The shutter stays closed while the lamp fills the store to four times the limit. Then it opens. Is a quarter of the lifted atoms used, or nearly all?

<details><summary>Check your guess</summary>

Nearly all. The light grows from a tiny spark to a huge crowd before it has used them up, and it goes on using them well below the limit.

</details>

Fill the store, then open, or leave open.
:::
:::::

## The physics

**Closed: save.** With no light running to and fro, the atoms give up only by themselves, slowly.

**Open: spend it all.** Far above the limit, each trip multiplies the light. It grows enormously, takes the lifted atoms, and then dies.

**Short, so strong.** No more energy comes out than the lamp put in. It comes out in a far shorter time.

### Taking off a tattoo

The ink of a tattoo is specks too large for the body to carry off. A flash lasting a few billionths of a second is soaked up by a speck before its heat can spread. The speck shakes itself to pieces, which the body can clear, and the skin around it is largely spared.

## How short, and how strong?

::::: two
::: fig
<div id="fig2"></div>

[Worked out for the same simple laser. A photon's stay is the time light stays between the mirrors before it leaks out.]{.soft}
:::

::: txt
**Guess first.** You fill the store further. Is the flash longer, because there is more to give?

<details><summary>Check your guess</summary>

Shorter. With more gain the light grows and dies faster, and it is higher too.

</details>

A store filled to twice the limit gives up 80% of it. At three times, 94%.
:::
:::::

## The maths

::::: two
::: txt
### 1. Two counts

Count the lifted atoms $n$ in units of the limit, the light $q$ in the same units, and time in photon stays. Once the shutter is open,
$$\frac{dn}{dt}=-nq,\qquad\frac{dq}{dt}=(n-1)q.$$
Each atom that drops makes one photon; each photon leaks out after about one stay.
:::

::: txt
### 2. What is left, and how long

Divide the two and add up. From a start at $r$ to the end at $n_f$, the share used $\eta=1-n_f/r$ obeys
$$\eta=-\frac{\ln(1-\eta)}{r}.$$
The height is $r-1-\ln r$, and the length is about $r\eta/(r-1-\ln r)$ photon stays.

### 3. Numbers for a small laser

A laser 30 cm long with one mirror that returns half the light keeps a photon about 2.9 ns. Filled to three times the limit it flashes for about 9 ns. A flash of 0.10 J in 10 ns is 10 MW.
:::
:::::

### What this picture leaves out

A real shutter takes some time to open. It is often a crystal with a voltage on it, as in [A voltage that switches light](../a-voltage-that-switches-light/index.html), or a crystal with sound in it, as in [Light switched by sound](../light-switched-by-sound/index.html). Ruby's atoms drop back all the way to rest, so far more of them must be lifted before it can lase at all. Nd:YAG holds its atoms about 0.23 ms and ruby about 3 ms.

## Say it back

Why is the flash so much stronger than the lamp's steady light?

<details><summary>One possible answer</summary>

With the shutter closed, the lamp's energy piles up in lifted atoms for a long time. When it opens, the light takes nearly all of it within a few billionths of a second. The same energy in much less time is much more power.

</details>

::: card
Block the light and the lifted atoms pile up. Let go, and one short flash takes nearly all of them: the same energy, in far less time.
:::

## Check yourself

::: quiz
Why can the store rise past the limit only with the shutter closed?

- Without light running to and fro, nothing empties it quickly. => The light is what drains the store.
- The shutter adds energy. -> It only blocks.
- The lamp is brighter then. -> The lamp is the same.
:::

::: quiz
A flash has 0.1 J and lasts 10 ns. Compared with a flash of 0.1 J lasting 10 ms, its power is

- a million times larger. => The same energy in a millionth of the time.
- the same. -> Power is energy divided by time.
- a thousand times larger. -> From ms to ns is a factor of a million.
:::

::: quiz
You fill the store from twice to four times the limit. The flash is

- shorter and higher. => More gain, faster growth.
- longer and higher. -> It also dies faster.
- the same length. -> Length depends on how full the store was.
:::

## Try it on paper

::::: two
::: txt
**1.** A laser gives ten flashes of 0.10 J each second. Each lasts 8 ns. What are its average power and its power during a flash?

<details><summary>Worked answer</summary>

On average $10\times0.10=1.0$ W. During a flash $0.10/(8\times10^{-9})=12.5$ MW, twelve million times as much.

</details>
:::

::: txt
**2.** A store that empties by itself with a time of 230 µs is pumped for 230 µs. How full is it, compared with pumping for ever?

<details><summary>Worked answer</summary>

$1-e^{-1}=63\%$. Much longer pumping adds little.

</details>
:::
:::::

## Sources

- Wikipedia, [Q-switching](https://en.wikipedia.org/wiki/Q-switching). The shutter, the stored atoms and the short flash.
- Wikipedia, [Nd:YAG laser](https://en.wikipedia.org/wiki/Nd:YAG_laser). How long its atoms hold, and its colour.
- Wikipedia, [Ruby laser](https://en.wikipedia.org/wiki/Ruby_laser). The same for ruby.
- Wikipedia, [Tattoo removal](https://en.wikipedia.org/wiki/Tattoo_removal). Short flashes and ink.

## Go further

- **Do:** fill a cup under a dripping tap, then pour it out at once. Time both. The same water, very different rates.
- **Read:** [Light between two mirrors](../light-between-two-mirrors/index.html), for how long light stays between them.
