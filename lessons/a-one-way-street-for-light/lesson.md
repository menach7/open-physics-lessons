---
title: A one-way street for light
topic: Faraday rotation and optical isolators
time: 30
needs: crystals-that-turn-light a-current-is-a-magnet
goals:
- Say what a magnet does to the direction in which light swings.
- Explain why that lets light through one way only.
- Work out the field that turns the swing by 45 degrees.
---

::: lead
A turnstile lets you in but not out. With mirrors and glass, if you can see me, I can see you. Can anything let light pass one way and not come back?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Top: a laser, a filter, a crystal inside a ring magnet, a filter turned by 45°, and a mirror that sends the light back. Not to scale. The circles show the direction of swing as seen by someone facing the laser. Below: inside the crystal.]{.soft}
:::

::: txt
In the magnet sits a clear crystal called TGG, made for this job. The first filter passes a swing that stands upright. In the crystal, the swing turns, a little more at every step. The second filter passes a swing at 45°.

**Guess first.** The mirror sends the light back through the same crystal. Does the swing turn back to upright, or turn on?

<details><summary>Check your guess</summary>

It turns on, the same way round as before. It arrives at the first filter lying flat, at 90°, and is stopped.

</details>

Set the field so that the swing turns by 45°. Then try sugar water.
:::
:::::

## The physics

**A magnetic field along the beam turns the swing.** This is *Faraday rotation*. The turn goes the same way round the magnet's field, whichever way the light travels. In the field, charges circle one way round, as in [A force that only turns](../a-force-that-only-turns/index.html).

**So there and back add up.** Forty-five degrees going and forty-five coming back make a right angle.

**Sugar water is different.** It also turns the swing, without any magnet, but its turn goes with the light. On the way back it undoes itself.

**The magnet sets the direction.** Turn the magnet round, and the one-way street points the other way. The light that is stopped is swallowed by the filter, or sent aside.

### Guarding a laser

Light that comes back into a laser can make it unsteady, or damage it. So many laser set-ups have this device just after the laser. It is called an *optical isolator*.

## How much it turns

::::: two
::: fig
<div id="fig2"></div>

[The turn in a TGG crystal, and the share of the light that passes going and leaks back.]{.soft}
:::

::: txt
**Guess first.** You make the crystal twice as long. What field turns the swing by 45° now?

<details><summary>Check your guess</summary>

Half as much. The turn is the field times the length, times a number that belongs to the material.

</details>
:::
:::::

## The maths

::::: two
::: txt
### 1. The turn

In a field $B$ along a path $L$, the swing turns by
$$\theta=V B L,$$
with $V$ the material's Verdet constant. For TGG at 633 nm its size is 134 rad/(T·m). A turn of 45° in 20 mm needs 0.29 T.

### 2. Going and coming back

With the second filter at 45°, the share that passes going is $\cos^2(45^\circ-\theta)$, and the share that leaks back is $\cos^2(45^\circ+\theta)$.
:::

::: txt
### 3. A small error

If the turn misses 45° by $\varepsilon$, the share leaking back is $\sin^2\varepsilon$. An error of 1° leaks 0.03%.

Sugar water turns the swing by an angle $\alpha$ going and $-\alpha$ coming back, so what returns passes $\cos^2(45^\circ-\alpha)$: the same as going.
:::
:::::

### What this picture leaves out

The constant changes with colour, so an isolator is made for one colour. The crystal swallows a little light and warms, which matters for strong lasers. This one works for light that swings upright; other designs use sorting cubes or crystals to handle any swing. No rule about mirrors is broken: it is the magnet that tells the two directions apart.

## Say it back

Why does the swing not turn back on the way home?

<details><summary>One possible answer</summary>

The turn is set by the magnet, not by the way the light goes. It turns the same way round on both passes, so the two turns add to 90°, which the first filter stops.

</details>

::: card
A magnet along the beam turns the swing of light the same way whichever way it goes. With filters 45° apart, light passes forward and is stopped on its way back.
:::

## Check yourself

::: quiz
Light passes a Faraday rotator that turns it by $45^\circ$, then a mirror sends it back. In total the swing has turned by

- $90^\circ$. => The two turns add.
- $0^\circ$. -> That is what sugar water does.
- $45^\circ$. -> It passes the crystal twice.
:::

::: quiz
The magnet is turned round. The one-way street

- points the other way. => The sense of turning follows the field.
- stays as it was. -> The field sets the sense.
- stops working for both ways. -> It still lets one way through.
:::

::: quiz
Sugar water between the same filters

- cannot make a one-way street. => Its turn undoes itself on the way back.
- works as well as the crystal. -> Its turn goes with the light.
- turns nothing. -> It does turn the swing.
:::

## Try it on paper

::::: two
::: txt
**1.** A field of 0.10 T and a TGG crystal 50 mm long: how far does the swing turn?

<details><summary>Worked answer</summary>

$\theta=134\times0.10\times0.050=0.67$ rad, about $38^\circ$.

</details>
:::

::: txt
**2.** In the infrared the constant is 40 rad/(T·m). What field turns the swing by $45^\circ$ in 20 mm?

<details><summary>Worked answer</summary>

$B=\dfrac{\pi/4}{40\times0.020}=0.98$ T.

</details>
:::
:::::

## Sources

- Wikipedia, [Verdet constant](https://en.wikipedia.org/wiki/Verdet_constant). TGG at 633 and 1064 nm.
- Wikipedia, [Faraday effect](https://en.wikipedia.org/wiki/Faraday_effect). The turn, its doubling on reflection, and terbium glass.
- Wikipedia, [Faraday rotator](https://en.wikipedia.org/wiki/Faraday_rotator). Why sugar water differs.
- Wikipedia, [Optical isolator](https://en.wikipedia.org/wiki/Optical_isolator). The two filters and the rotator.
- Wikipedia, [Sucrose](https://en.wikipedia.org/wiki/Sucrose). How strongly sugar turns the swing.

## Go further

- **Do:** hold two pairs of polarising sunglasses one behind the other and turn one. The light passes, then stops.
- **Read:** [Optical rotation](https://en.wikipedia.org/wiki/Optical_rotation), on Wikipedia.
