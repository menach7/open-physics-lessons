---
title: Holding a bead with light
topic: optical tweezers
time: 30
needs: why-glass-splits-colours
colour: F=red
goals:
- Say why a clear bead is drawn to the brightest place.
- Work out the size of the force from the power of the light.
- Read the strength of the trap from the jitter.
---

::: lead
Light has no weight, yet it pushes. The push is so small that you never feel it. But a glass bead smaller than a cell feels it well, and a beam of light can pick it up and hold it still.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Light rises through a bead in water. The middle of the beam is brightest. Thicker lines carry more light. The red arrow is the sideways push on the bead, worked out ray by ray. The light also pushes the bead up, against the upper glass, which holds it there; a bubble floats up there by itself. The set-up is a drawing, not to scale.]{.soft}
:::

::: txt
Move the bead out of the middle.

**Guess first.** Light pushes things away. So will the bead be pushed out of the beam?

<details><summary>Check your guess</summary>

No, it is pulled **in**. The bead acts as a lens. It bends the strong light from the bright side outwards, towards the dark side. If the light is sent one way, the bead must go the other.

</details>

**One more guess.** Choose an **air bubble** instead of glass.

<details><summary>Check your guess</summary>

It is pushed out. In a bubble light is faster than in the water around it. It bends the light the other way, so the push turns round too.

</details>
:::
:::::

## The physics

**Light carries momentum.** Send light to one side and you are pushed to the other. A torch pushes your hand back too, but far too little to notice.

**The bright side wins.** Every ray through the bead is bent and pushes it. Rays from the bright side push harder. The sum points to the brightest place.

**Focus holds it in all directions.** Behind a strong lens the brightest place is a single point. The bead is pulled to it from every side, also from above and below. This is an *optical tweezer*. Arthur Ashkin built it, and won a share of the 2018 Nobel Prize for it.

::: fig
<div id="fig3"></div>

[A drawing, not to scale.]{.soft}
:::

### The bead never sits still

::::: two
::: fig
<div id="fig2"></div>

[A bead 1 µm across in water, simulated. On the left its position over the last hundredth of a second. On the right how often it was found at each place.]{.soft}
:::

::: txt
Water molecules hit the bead from all sides, all the time. The light pulls it back like a soft spring.

**Guess before you slide.** The light gets four times stronger. How much narrower does the jitter get?

<details><summary>Check your guess</summary>

Half as wide. The spring is four times stiffer, but the width goes only with the square root.

</details>

This jitter is useful. Measure it, and you know how stiff the spring is. Then you can use the bead as a scale for tiny forces. In this way people have measured how hard a single motor molecule in a cell can pull: about 6 piconewtons.
:::
:::::

## The maths

::::: two
::: txt
### 1. The push of light

A photon has energy $hf$ and momentum $h/\lambda=hf/c$. So light of power $P$ delivers the momentum $P/c$ each second. A mirror sends it back and gets twice that:
$$F=\frac{2P}c .$$
For 1 W this is 6.7 nN, about the weight of a speck of dust.

### 2. The push on a bead

A ray hits the bead at a distance $b$ from its middle (in units of the radius). It meets the surface at angle $\alpha$ with $\sin\alpha=b$, and goes on inside at $\beta$ with $\sin\beta=b\,n_w/n_b$. On entering it turns by $\alpha-\beta$, on leaving by the same again:
$$\delta=2(\alpha-\beta).$$
It enters with momentum $(0,1)$ and leaves with $(-\sin\delta,\cos\delta)$, times $n_wP/c$. The bead receives the difference:
$$F_x=\frac{n_wP}c\sin\delta,\qquad F_z=\frac{n_wP}c(1-\cos\delta).$$
For a ray on the right side $F_x$ points right. Two equal rays at $\pm b$ cancel. If the right one is brighter, the bead moves right, towards the light. With $n_b<n_w$, $\delta$ changes sign.

This is for a ray that comes straight up, and $F_z$ then always points up. In a sharp focus the rays come in at a slant. When the bead sits just above the focus, it makes the spreading rays straighter. The light then leaves with more momentum upwards than it came with, so the bead is pushed back down.
:::

::: txt
### 3. Is it enough?

If a tenth of the momentum of a 1 mW beam in water is turned into pull,
$$F=0.1\times\frac{1.33\times10^{-3}}{3\times10^8}=0.4\ \text{pN}.$$
A glass bead of 1 µm weighs, in water, about 0.005 pN. Light wins by nearly a hundred to one.

### 4. Heat against the spring

Near the middle $F=-kx$. Each direction of motion has on average the energy $\tfrac12k_BT$:
$$\tfrac12k\langle x^2\rangle=\tfrac12k_BT\quad\Rightarrow\quad x_{\text{rms}}=\sqrt{\frac{k_BT}k}.$$
Here $\langle x^2\rangle$ is the average of $x^2$ over many tries.
With $k=10$ pN/µm at room temperature, 20 nm.

### 5. How fast

Water holds back a small bead with $-\gamma v$, $\gamma=6\pi\eta a$. For $a=0.5$ µm, $\gamma=9.4\times10^{-9}$ kg/s. The bead's mass does not matter, and
$$\gamma\dot x=-kx+\text{kicks}.$$
Left alone it returns as $e^{-kt/\gamma}$, in about $\gamma/k=0.9$ ms. The jitter fades above the frequency
$$f_c=\frac k{2\pi\gamma}=169\ \text{Hz}.$$
Measure $f_c$ and you have $k$ without ever touching the bead.
:::
:::::

### What this picture leaves out

Drawing rays works for beads much larger than the wavelength. For very small ones it is better to think of the bead as a small antenna that is drawn to the strongest field. Also left out: the small part of the light that is reflected, which pushes the bead along the beam. That is why the focus has to be so sharp.

## Say it back

Why is a glass bead pulled *into* the light, though light only ever pushes?

<details><summary>One possible answer</summary>

The bead bends the light like a lens. The bright side sends more light towards the dark side than comes back. Momentum has to balance, so the bead moves the other way, to the bright side.

</details>

::: card
The bead bends light away from the bright side, so it is pushed towards it.
:::

## Check yourself

::: quiz
What pulls a clear bead towards the brightest part of the beam?

- Warm water rising around it. -> The bead takes in almost no light, so it hardly warms.
- The bead bends light, and pushes itself the other way. => More light is bent on the bright side, so the balance points towards it.
- Nothing. Light can only push things away from the lamp. -> That push exists, but bending the light sideways gives a sideways push too.
:::

::: quiz
An air bubble in water sits in the same beam. Where does it go?

- To the brightest place. -> A bubble bends light the opposite way.
- Out of the beam. => It is thinner than water to light, so every sideways push changes sign.
- It feels nothing, as it is only air. -> It bends light strongly at its surface.
:::

::: quiz
The light becomes four times stronger. How much smaller is the jitter?

- Four times. -> The *square* of the jitter is four times smaller.
- Twice. => Four times the stiffness, half the spread.
- It does not change, since the temperature is the same. -> The shaking is the same, but the spring that answers it is stiffer.
:::

## Try it on paper

::::: two
::: txt
**1.** A beam of 5 mW in water ($n=1.33$) holds a bead, and about a tenth of its push is used. How large is the force?

<details><summary>Worked answer</summary>

$$F=0.1\,\frac{nP}{c}=\frac{0.1\times1.33\times0.005}{3.00\times10^8}=2.2\ \text{pN}.$$
Tiny, but the motor molecules in a cell pull with forces of this size.

</details>
:::

::: txt
**2.** You watch a bead at 20 °C and find a spread of 10 nm. How stiff is the trap?

<details><summary>Worked answer</summary>

$$k=\frac{k_BT}{\langle x^2\rangle}=\frac{4.05\times10^{-21}}{(10^{-8})^2}=4.0\times10^{-5}\ \text{N/m}=40\ \text{pN/µm}.$$
You have measured the stiffness of a spring made of light, just by watching the bead shake.

</details>
:::
:::::

## Sources

- Nobel Prize 2018, [popular background](https://www.nobelprize.org/prizes/physics/2018/popular-information/) and [Arthur Ashkin](https://www.nobelprize.org/prizes/physics/2018/ashkin/facts/).
- OpenStax, *University Physics*, volume 2, [section 16.4](https://openstax.org/books/university-physics-volume-2/pages/16-4-momentum-and-radiation-pressure). The push of light.
- Wikipedia, [Optical tweezers](https://en.wikipedia.org/wiki/Optical_tweezers).

## Go further

- **Read:** [What waves in light?](../what-waves-in-light/index.html) The field that does the pushing.
- **Play:** [Optical tweezers and applications](https://phet.colorado.edu/en/simulations/optical-tweezers), by PhET. Has motor molecules and DNA.
- **Do:** hold a table-tennis ball in the stream of a hair dryer. It stays in the middle even when you tilt it. The cause is air, not light, but the logic is the same: the ball bends the stream and is pushed back.
