---
title: Light that copies itself
topic: how lasers work
time: 30
needs: how-atoms-make-light why-hot-things-glow
colour: n=violet q=red I=red u=red
goals:
- Name the three things that can happen between an atom and light.
- Say why a laser needs a pump and mirrors.
- Work out the growth a laser needs to start.
---

::: lead
Light from a lamp goes everywhere, in many colours, like a crowd leaving a station. Laser light marches in step. How can light make more light of exactly its own kind?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Two mirrors with atoms between them. The right mirror lets a little light out. The curve shows how much comes out for each pump strength. Brightness is in units chosen for the drawing. The set-up is a drawing, not to scale.]{.soft}
:::

::: txt
The *pump* lifts atoms to a higher energy. Lifted atoms drop back and give light. Light between the mirrors passes the atoms again and again.

**Guess first.** Turn the pump up slowly. Does the light grow evenly?

<details><summary>Check your guess</summary>

No. Below a certain pump there is almost nothing. Above it the beam rises quickly. That point is called the *threshold*.

</details>

**One more guess.** Above threshold, pump harder. Does the number of lifted atoms keep growing?

<details><summary>Check your guess</summary>

No. It stays where it was at threshold. Every extra lifted atom is brought down at once by the light and adds a photon to the beam.

</details>
:::
:::::

## The physics

**Three things can happen** between an atom and light of the right colour.

- A low atom **takes in** a photon and goes up.
- A high atom drops **by itself**, at a random time and in a random direction. This is *spontaneous emission*.
- A high atom drops because a photon **passes by**. The new photon is a perfect copy: same colour, same direction, same step.

The third was Einstein's idea, in 1917. It is what the letters S and E stand for in *laser*: stimulated emission.

**More up than down.** Light passing through is copied by the high atoms and swallowed by the low ones, equally well. So it grows only if more atoms are high than low, which is called *population inversion*.

**Mirrors do the rest.** One pass adds only a few percent. The mirrors send the light back again and again, often a hundred times or more. Only light that goes straight along the line survives, so the beam is narrow. Which colours fit between two mirrors is in [Light between two mirrors](../light-between-two-mirrors/index.html).

### Why heat is not enough

::::: two
::: fig
<div id="fig2"></div>
:::

::: txt
Heat always leaves more atoms low than high. Even at an enormous temperature it only gets close to half and half. So a hot gas can swallow light, or at best let it through. It can never make it grow.

A laser needs a trick: a third state. Lift atoms to a high state from which they quickly fall into a middle one, and stay there a while. There they pile up.
:::
:::::

### What the marching is good for

- **Straight.** Lenses focus the beam to a tiny spot, to cut steel or to seal leaking blood vessels in an eye.
- **One colour.** One glass fibre carries many messages at once, each on its own colour.
- **In step.** Split the beam, send one half out and back, and compare the two. Bright and dark swap as the far end moves, which measures distance to a fraction of a wave.

## The maths

::::: two
::: txt
### 1. Einstein's balance

Put atoms and light in a closed box at temperature $T$. Let $N_1$ atoms be low, $N_2$ high, and let $u$ be the energy of light at the right frequency. Up and down must balance:
$$N_1B_{12}\,u=N_2A+N_2B_{21}\,u .$$
Heat fixes $N_2/N_1=e^{-hf/k_BT}$. Solve for $u$:
$$u=\frac{A}{B_{12}\,e^{hf/k_BT}-B_{21}} .$$

### 2. Compare with Planck

The light in a hot box is known from [Planck's law](../why-hot-things-glow/index.html):
$$u=\frac{8\pi hf^3}{c^3}\,\frac1{e^{hf/k_BT}-1}.$$
The two agree at every temperature only if
$$B_{12}=B_{21}=B,\qquad\frac AB=\frac{8\pi hf^3}{c^3}.$$
So copying must exist, and it is exactly as likely as taking in. Without the term $B_{21}$ the balance could not give Planck's law.

### 3. Why lamps do not do it

The ratio of copying to dropping alone is
$$\frac{Bu}{A}=\frac1{e^{hf/k_BT}-1}.$$
For red light (2 eV) in a flame at 2000 K it is $e^{-11.6}$, about one in 100,000.
:::

::: txt
### 4. Growth

A beam of strength $I$ meets $N_2$ high and $N_1$ low atoms per volume, each with a target area $\sigma$:
$$\frac{dI}{dz}=\sigma(N_2-N_1)\,I\quad\Rightarrow\quad I=I_0\,e^{gz},\quad g=\sigma(N_2-N_1).$$

### 5. Threshold

After one round trip of length $2L$, with mirrors that send back shares $R_1$ and $R_2$, the light must be at least as strong as before:
$$R_1R_2\,e^{2gL}\ge1\quad\Rightarrow\quad g\ge\frac1{2L}\ln\frac1{R_1R_2}.$$

### 6. Pumping harder

Let $n$ be the number of high atoms (few are low), $q$ the number of photons, $P$ the pump, $\tau$ the time an atom stays up, $\tau_c$ the time a photon stays between the mirrors, and $G$ the strength of copying:
$$\frac{dn}{dt}=P-\frac n\tau-Gnq,\qquad\frac{dq}{dt}=Gnq-\frac q{\tau_c}.$$
When things are steady and there is light, the second equation gives $n=1/G\tau_c$: a fixed number, whatever the pump. The first then gives
$$q=\tau_c\left(P-P_0\right),\qquad P_0=\frac1{G\tau\tau_c}.$$
Nothing below $P_0$, a straight line above it.
:::
:::::

### What this picture leaves out

The figure treats the light as a single number. In a real laser several colours can fit between the mirrors at once, as with light in circles, and they compete. The first spark is an atom that drops by itself. It takes quantum theory of light to explain that.

## Say it back

What is special about the photon that comes out when light makes an atom drop?

<details><summary>One possible answer</summary>

It is a copy of the photon that passed: same colour, same direction, in step with it. So the light grows without becoming mixed up. That is why a laser beam is narrow and has one colour.

</details>

::: card
Lift more atoms than you leave, put mirrors round them, and light copies itself.
:::

## Check yourself

::: quiz
A photon passes a lifted atom and the atom drops. What comes out?

- The photon splits into two weaker ones. -> Each of the two has the full energy. The second one's energy comes from the atom.
- Two photons, exactly alike. => Same colour, same direction, in step.
- Two photons in random directions. -> An atom that drops *by itself* sends its one photon in a random direction. Here the passing photon sets the direction.
:::

::: quiz
Can you make a laser just by heating a gas very strongly?

- Yes, if it is hot enough. -> Heat only comes close to half and half. It never gets more atoms up than down.
- No. => You need more atoms high than low, and heat always leaves more of them low.
- Yes, but only for red light. -> The rule is the same for every colour.
:::

::: quiz
Is a laser just a very strong lamp?

- Yes, only brighter. -> A small laser pointer has less than a thousandth of the power of a lamp. What is special is something else.
- No. Its light has one direction and one colour, and is in step. => So it can be focused to a tiny spot, and it can carry signals.
- Yes, and it makes energy out of nothing by copying light. -> Each copy takes its energy from an atom, and the pump paid for that.
:::

## Try it on paper

::::: two
::: txt
**1.** A red laser (632.8 nm) gives 1.0 mW. How many photons leave it each second?

<details><summary>Worked answer</summary>

Each carries $hc/\lambda=1.96$ eV $=3.14\times10^{-19}$ J, so $10^{-3}/(3.14\times10^{-19})=3.2\times10^{15}$ photons.

</details>
:::

::: txt
**2.** A laser is 20 cm long. One mirror sends back everything, the other 98%. How much must the light grow in each metre to start the laser?

<details><summary>Worked answer</summary>

$$g=\frac1{2L}\ln\frac1{R_1R_2}=\frac{1}{0.40}\ln\frac1{0.98}=0.051\ \text{per metre}.$$
Only about 5% in a metre. Good mirrors make up for weak growth.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 3, [section 8.6](https://openstax.org/books/university-physics-volume-3/pages/8-6-lasers).
- HyperPhysics, [Characteristics of laser light](http://hyperphysics.phy-astr.gsu.edu/hbase/optmod/qualig.html).
- Wikipedia, [Einstein coefficients](https://en.wikipedia.org/wiki/Einstein_coefficients).
- Nobel Prize, [Physics 1964](https://www.nobelprize.org/prizes/physics/1964/summary/). Townes, Basov and Prokhorov.
- Wikipedia, [Laser cutting](https://en.wikipedia.org/wiki/Laser_cutting), [Laser coagulation](https://en.wikipedia.org/wiki/Laser_coagulation), [Wavelength-division multiplexing](https://en.wikipedia.org/wiki/Wavelength-division_multiplexing) and [Length measurement](https://en.wikipedia.org/wiki/Length_measurement). The three uses.
- *The Feynman Lectures on Physics*, volume I, [chapter 42](https://www.feynmanlectures.caltech.edu/I_42.html), section 5. Einstein's argument.

## Go further

- **Read:** [Why hot things glow](../why-hot-things-glow/index.html). The curve in which Einstein found the copying.
- **Play:** [Lasers](https://phet.colorado.edu/en/simulations/lasers), by PhET. Build one from atoms, a lamp and mirrors. (An older one; it may need Java.)
- **Watch:** [Understanding lasers and fiberoptics](https://ocw.mit.edu/courses/res-6-005-understanding-lasers-and-fiberoptics-spring-2008/), MIT, lectures by Shaoul Ezekiel.
- **Do:** with a camera on your phone, compare the light of a red laser pointer on a wall with a red lamp. The laser patch is grainy, because its light is in step and adds up in places. Never look into the beam.
