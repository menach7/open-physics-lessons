---
title: Light comes in lumps
topic: the photoelectric effect
time: 25
needs:
colour: K=violet
goals:
- Say what the colour of the light controls, and what the brightness controls.
- Predict whether a given light can free electrons from a given metal.
- Read Planck's constant from a straight line.
---

::: lead
Shine light on clean metal and electrons can jump out. This is the *photoelectric effect*. You would expect bright light to throw them out harder. It does not. Only the colour decides how hard.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Each streak is one photon. In this drawing every photon with enough energy frees one electron. In a real metal only a small share do. Electrons come out with different speeds. A red dot is one that the voltage turns back. Atoms are drawn to scale; the light and the freed electrons are not.]{.soft}
:::

::: txt
**Guess first.** The metal is sodium and the light is red (650 nm). Nothing comes out. Will turning up the brightness help?

<details><summary>Check your guess</summary>

No. More red light means more photons, but each one is still too weak. No electron gets enough energy to leave.

</details>

Now slide the wavelength (the distance from crest to crest) down. At about 504 nm, a blue-green, electrons start to appear, even in dim light. Go on to shorter waves and they come out faster.

**One more guess.** The light is blue and electrons are coming out. What does more brightness do?

<details><summary>Check your guess</summary>

More electrons come out each second, but not one of them is faster. Brightness sets how many. Colour sets how fast.

</details>

Now make the **voltage** negative. The collector pushes the electrons back, and the slowest turn round first. When even the fastest cannot cross, the current stops. So that voltage tells you their energy. With sodium at 400 nm it stops at about −0.65 V, and the fastest electrons keep 0.64 eV.
:::
:::::

## The physics

**Light arrives in lumps.** Each lump, a photon, carries an energy set only by the frequency: $E=hf$. Blue photons carry more than red ones.

**One photon, one electron.** An electron takes a whole photon or nothing. It cannot save up two weak ones.

**There is a price for leaving.** The metal holds its electrons. The least energy needed to free one is the *work function* $\phi$. What is left over is movement.

**Seeing single photons.** A *photomultiplier* starts with exactly this effect. A photon frees an electron from a thin coating, and that electron is multiplied until it can be counted. A night-vision tube does the same and shows the result on a glowing screen. Light of too long a wave frees nothing, however bright, so such a tube is blind beyond a certain colour. A camera chip uses a relative: the electron is lifted inside the crystal and stays there, as in [A current from light](../a-current-from-light/index.html).

### The straight line that settled it

::::: two
::: fig
<div id="fig2"></div>
:::

::: txt
Plot the energy of the fastest electrons against the frequency of the light. Every metal gives a straight line. The lines start at different places, because the price of leaving differs. But they all have **the same slope**, and that slope is Planck's constant $h$.

Robert Millikan measured such lines and published the result in 1916. He had hoped to prove the idea wrong.

**What if** light were only a smooth wave? Then dim light would need time to fill an electron up. Step 4 of the maths works out how long: many seconds. In the laboratory there is no delay that anyone could see.
:::
:::::

## The maths

::::: two
::: txt
### 1. The energy balance

One photon gives all its energy $hf$ to one electron. Of this, at least $\phi$ is spent on getting out. The fastest electrons keep the rest:
$$K_{\max}=hf-\phi.$$
Electrons from deeper in the metal lose more on the way, so $K_{\max}$ is an upper limit.

### 2. The threshold

Nothing comes out unless $K_{\max}\ge0$, so the lowest frequency that works is $f_0=\phi/h$. As a wavelength,
$$\lambda_0=\frac{hc}{\phi}=\frac{1239.8\ \text{eV nm}}{\phi}.$$
For sodium $\phi=2.46$ eV and $\lambda_0=504$ nm. For zinc $\phi=4.31$ eV and $\lambda_0=288$ nm, which is ultraviolet.

### 3. Measuring it with a voltage

Put a second plate in front of the metal and make it negative by a voltage $V$. An electron needs energy $eV$ to reach it. The current stops when
$$eV_s=K_{\max}\quad\Rightarrow\quad V_s=\frac hef-\frac{\phi}{e}.$$
So a graph of the stopping voltage against frequency has slope $h/e=4.14\times10^{-15}$ V s, whatever the metal.
:::

::: txt
### 4. How long would a smooth wave take?

Let the light bring 1 watt to each square metre. An atom of radius $r=0.1$ nm catches light over an area $\pi r^2=3.1\times10^{-20}$ m², so it collects $3.1\times10^{-20}$ W. To gather the 2.46 eV that sodium asks for would take
$$t=\frac{2.46\times1.602\times10^{-19}\ \text J}{3.1\times10^{-20}\ \text W}\approx13\ \text s.$$
The photon picture has no such wait. The first photon to be absorbed can do it.

### 5. Why light looks smooth

A weak laser pointer gives 1 mW at 650 nm. One photon has energy
$$E=\frac{hc}{\lambda}=\frac{1239.8}{650}\ \text{eV}=1.91\ \text{eV}=3.06\times10^{-19}\ \text J,$$
so the pointer sends out
$$\frac{10^{-3}\ \text W}{3.06\times10^{-19}\ \text J}=3.3\times10^{15}\ \text{photons each second}.$$
With that many, nobody sees the lumps.
:::
:::::

### What this picture leaves out

A photon is not a little ball that flies along a line. "One lump" is a statement about how much energy light can give or take at one place. How light travels is still ruled by waves. Extremely strong lasers can also make an electron take several photons at once, which this lesson ignores. A real measurement of the stopping voltage also contains the voltage between the two different metals used, which shifts the line but not its slope, so $h$ is safe.

## Say it back

Why can dim blue light do what bright red light cannot?

<details><summary>One possible answer</summary>

Light gives its energy in lumps of size $hf$, and one electron takes one lump. A blue lump is bigger than the price of leaving the metal. A red one is smaller, and sending more of them does not make any single one bigger.

</details>

::: card
Colour sets the size of each lump of light. Brightness sets how many there are.
:::

## Check yourself

::: quiz
Red light frees no electrons from sodium. You make the red light ten times brighter. What happens?

- A few slow electrons come out. -> More light means more photons, not stronger ones. Each electron meets one photon at a time, and each photon is still too weak.
- Electrons come out after a while, once they have saved up enough. -> An electron does not save up. It loses the energy of one weak photon long before the next one arrives.
- Still nothing. => Each red photon brings 1.9 eV. Sodium asks for 2.46 eV.
:::

::: quiz
Blue light frees electrons. What does twice the brightness do?

- It frees twice as many each second, with the same top speed. => Brightness counts photons. Colour sets the energy of each one.
- It frees the same number, but faster. -> That would need more energy in each photon, so a shorter wavelength.
- It frees more electrons, and they are faster. -> More, yes. But the energy of one photon has not changed, so the top speed has not changed either.
:::

::: quiz
In the usual experiment a battery joins two metal plates. What is it for?

- It pulls the electrons out of the metal. -> The light does that. Electrons leave even with no battery at all.
- It slows the electrons, so that their energy can be measured. => The voltage that just stops the fastest ones tells you their energy in electronvolts.
- It drives a current that follows Ohm's law, as in a wire. -> There is no wire between the plates. Without the right light, no current flows, whatever the voltage.
:::

## Try it on paper

::::: two
::: txt
**1.** Zinc needs 4.31 eV. What is the longest wavelength that frees an electron from it?

<details><summary>Worked answer</summary>

$$\lambda_0=\frac{hc}{\phi}=\frac{1239.8\ \text{eV nm}}{4.31\ \text{eV}}=288\ \text{nm}.$$
That is ultraviolet. No visible light frees electrons from zinc.

</details>
:::

::: txt
**2.** A violet laser (405 nm, 5 mW) shines on sodium ($\phi=2.46$ eV). How many photons arrive each second? How fast are the fastest electrons?

<details><summary>Worked answer</summary>

One photon carries $1239.8/405=3.06$ eV, or $4.90\times10^{-19}$ J. So $0.005/(4.90\times10^{-19})=1.0\times10^{16}$ photons arrive each second.

The fastest electrons keep $3.06-2.46=0.60$ eV, so
$$v=\sqrt{\frac{2K}{m}}=\sqrt{\frac{2\times0.60\times1.602\times10^{-19}}{9.11\times10^{-31}}}=4.6\times10^5\ \text{m/s}.$$

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 3, [section 6.2](https://openstax.org/books/university-physics-volume-3/pages/6-2-photoelectric-effect). The effect, and the work functions used here (sodium 2.46 eV, zinc 4.31 eV, copper 4.70 eV).
- HyperPhysics, [Photoelectric effect](http://hyperphysics.phy-astr.gsu.edu/hbase/mod2.html). Early measurements on sodium.
- Nobel Prize, [Albert Einstein, Physics 1921](https://www.nobelprize.org/prizes/physics/1921/einstein/facts/). The prize was given for this law.
- NIST, [value of the Planck constant](https://physics.nist.gov/cgi-bin/cuu/Value?h).
- Wikipedia, [Photomultiplier tube](https://en.wikipedia.org/wiki/Photomultiplier_tube), [Image intensifier](https://en.wikipedia.org/wiki/Image_intensifier) and [Charge-coupled device](https://en.wikipedia.org/wiki/Charge-coupled_device). Where the effect is used.
- @BOOK Introduction (from p. 3).

## Go further

- **Play:** [Photoelectric effect](https://phet.colorado.edu/en/simulations/photoelectric-effect), by PhET. Run the full experiment, with the voltage.
- **Watch:** [Quantum Physics I](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/), by Barton Zwiebach, MIT. The first lectures cover the photon.
- **Read:** *The Feynman Lectures on Physics*, volume III, [chapter 1](https://www.feynmanlectures.caltech.edu/III_01.html). What is strange about small things.
