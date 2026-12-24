---
title: Why hot things glow
topic: blackbody radiation
time: 30
needs: light-comes-in-lumps
colour: T=red
goals:
- Say how the colour of a glowing thing tells its temperature.
- Explain why lumps of light stop hot things from glowing in the ultraviolet.
- Work out the peak colour and the power from the temperature.
---

::: lead
Heat a nail in a flame. First it glows dull red, then orange, then almost white. It never glows green or blue on the way. Why these colours, in this order? The answer started quantum physics.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Light from a black body, in equal steps of wavelength. A nail or a wire is only roughly one. The curve and the detectors are drawn compared with the brightest wavelength. Colours show the hue only: a real star close up would be far too bright to look at. The set-up is a drawing, not to scale. Real glass stops far ultraviolet and far infrared, so real instruments use other materials there.]{.soft}
:::

::: txt
Raise the temperature slowly from 1000 K.

**Guess first.** At 1000 K the nail glows red. Where is most of its light?

<details><summary>Check your guess</summary>

Far outside what you can see, in the infrared. You feel it on your skin as warmth. The red glow is only the thin end of the curve.

</details>

**One more guess.** The Sun is at 5772 K, and its peak lies in the green. Why does nothing glow green?

<details><summary>Check your guess</summary>

Because the curve is wide. When the peak is in the green, there is almost as much red and blue, and together they look white.

</details>

Now set about 5800 K and press **Old theory**. That was the best sum of 1900 without lumps. The longer the wave, the better it fits; towards short waves it goes to infinity.
:::
:::::

## The physics

**Everything glows.** You do too, with about 850 watts, all of it infrared, strongest near 9.5 µm. You do not freeze, because the walls glow back at you. Heat cameras see this light.

**Hotter means more light, and bluer.** Twice the temperature gives sixteen times the power, and the peak moves to half the wavelength. This holds for iron, coal and stars alike, as long as the thing is dark, that is, it absorbs what falls on it.

**The old theory failed.** Heat shares energy equally among everything that can swing. Light has more and more ways to swing at shorter wavelengths. So a warm stove should pour out endless ultraviolet. It does not.

**Lumps save the day.** Light of frequency $f$ can only be taken in steps of $hf$. For ultraviolet a step is large, and heat rarely has that much in one place. So those swings stay asleep. Max Planck found this in 1900. The same lumps knock electrons out of [metal](../light-comes-in-lumps/index.html).

### Why the short waves stay asleep

::::: two
::: fig
<div id="fig2"></div>

[Left: the energies that one swing of light can have. The violet bars show how often each one is found. Red line: the mean energy of the old theory, $k_BT$. Right: what the lumps leave of it.]{.soft}
:::

::: txt
**Guess first.** Make the wave shorter at a fixed temperature. The steps grow. What happens to the mean energy?

<details><summary>Check your guess</summary>

It drops quickly. When one step is much larger than $k_BT$, the swing sits at zero nearly all the time.

</details>

**What if** the steps are tiny? Then the ladder looks like a ramp, and the old theory is right. That is why radio engineers can still use it.
:::
:::::

## The maths

::::: two
::: txt
### 1. The mean energy of one swing

The energies are $0, hf, 2hf,\dots$ Heat gives the step $n$ a weight $e^{-nx}$, with $x=hf/k_BT$. The mean is
$$\bar E=hf\,\frac{\sum n\,e^{-nx}}{\sum e^{-nx}}.$$
The lower sum is $1/(1-e^{-x})$. The upper one is minus its slope, $e^{-x}/(1-e^{-x})^2$. So
$$\bar E=\frac{hf}{e^{hf/k_BT}-1}.$$
For small $x$ this is $k_BT$, the old result.

### 2. How many ways to swing

In a box of side $L$, half waves must fit along each side: $k=\pi(n_x,n_y,n_z)/L$. Count the whole numbers in one eighth of a ball of radius $kL/\pi$, times 2 for the two polarisations:
$$N=2\cdot\frac18\cdot\frac{4\pi}3\left(\frac{kL}\pi\right)^3=\frac{8\pi f^3}{3c^3}L^3.$$
Per volume and per step of frequency, that is $8\pi f^2/c^3$.

### 3. Planck's curve

Multiply the two:
$$u(f)=\frac{8\pi f^2}{c^3}\cdot\frac{hf}{e^{hf/k_BT}-1}.$$
For equal steps of wavelength, use $f=c/\lambda$, $|df|=c\,d\lambda/\lambda^2$:
$$u(\lambda)=\frac{8\pi hc}{\lambda^5}\,\frac1{e^{hc/\lambda k_BT}-1}.$$
:::

::: txt
### 4. Where the peak is

Set the slope of $u(\lambda)$ to zero. With $x=hc/\lambda k_BT$ this gives $x=5(1-e^{-x})$. Start with 5 and put the answer back in a few times: $x=4.965$. So
$$\lambda_{\text{peak}}T=\frac{hc}{4.965\,k_B}=2.90\ \text{mm K}.$$
The Sun: $2.90\times10^{-3}/5772=502$ nm.

### 5. The total power

Add up all frequencies. With $x$ again,
$$\int_0^\infty u\,df=\frac{8\pi(k_BT)^4}{(hc)^3}\int_0^\infty\frac{x^3dx}{e^x-1},$$
and the last integral is $\pi^4/15$. Light leaves a surface with $c/4$ times this: only half of it goes outwards, and on average with half the speed straight out. So each square metre sends out
$$P=\sigma T^4,\quad\sigma=\frac{2\pi^5k_B^4}{15h^3c^2}=5.67\times10^{-8}\ \frac{\text W}{\text m^2\text K^4}.$$

### 6. Why red comes first

At 1000 K, a step of blue light (450 nm) is $32\,k_BT$, and one of red light (650 nm) is $22\,k_BT$. Blue is then 3000 times weaker than red. At 5772 K the two are nearly equal.
:::
:::::

### What this picture leaves out

A real surface shines a little less than a black one, and not equally at all colours. Shiny metal shines much less. A gas is quite different: it glows only in [its own sharp lines](../how-atoms-make-light/index.html). And steel looks red from about 800 K upwards, since the eye needs only very little light in the dark.

## Say it back

Why does a hot stove not send out ultraviolet, although there are many ways for ultraviolet to swing?

<details><summary>One possible answer</summary>

Each of these swings can only take a large lump of energy at once. At the temperature of a stove, heat almost never has so much in one place. So the swings stay at zero.

</details>

::: card
Heat shares out energy, but light takes it in lumps. Large lumps are rarely paid. So the colour of the glow is a thermometer.
:::

## Check yourself

::: quiz
Which of these sends out light, visible or not?

- Only things that are hot enough to glow red. -> Cooler things glow too, in the infrared.
- Everything around you, ice included. => Whatever is warmer than absolute zero sends out some light.
- Only things that burn. -> The Sun does not burn, and a lamp wire does not either. Being hot is enough.
:::

::: quiz
One star is bluish, one is reddish. What can you say?

- The bluish one is hotter. => Its peak lies at a shorter wavelength.
- The reddish one is hotter, as on a water tap. -> The tap has it the wrong way round.
- Nothing, because stars are made of different things. -> The glow hardly depends on what the thing is made of.
:::

::: quiz
What did Planck change to get the right curve?

- He left out the ultraviolet by hand. -> The curve falls there by itself.
- He took a lower temperature. -> The temperature is measured and cannot be chosen.
- He let light take energy only in steps of $hf$. => Large steps are rarely paid, so short waves stay asleep.
:::

## Try it on paper

::::: two
::: txt
**1.** The wire in an old light bulb has 2800 K. Where is its peak? Why is this lamp a better heater than a lamp?

<details><summary>Worked answer</summary>

$2.90\times10^{-3}/2800=1.03$ µm, in the infrared. Only about 6% of the light lies between 400 and 700 nm. The rest is heat.

</details>
:::

::: txt
**2.** The Sun has 5772 K and a radius of $6.96\times10^8$ m. The Earth is $1.496\times10^{11}$ m away and glows as a ball at temperature $T$. Find $T$ if it absorbs all sunlight, and if it reflects 30%.

<details><summary>Worked answer</summary>

What comes in: $\sigma T_s^4(R_s/d)^2\,\pi r^2$. What goes out: $\sigma T^4\,4\pi r^2$. So $T=T_s\sqrt{R_s/2d}=278$ K. With 30% reflected, multiply by $0.7^{1/4}$: 255 K, or −18 °C. The real mean is about 15 °C. The difference is the greenhouse effect: the air lets sunlight in and holds back part of the infrared.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 3, [section 6.1](https://openstax.org/books/university-physics-volume-3/pages/6-1-blackbody-radiation).
- Wikipedia, [Planck's law](https://en.wikipedia.org/wiki/Planck%27s_law). All forms of the curve.
- Nobel Prize, [Physics 1918](https://www.nobelprize.org/prizes/physics/1918/summary/), to Max Planck.
- C. Wyman, P.-P. Sloan and P. Shirley, [Simple analytic approximations to the CIE XYZ color matching functions](https://jcgt.org/published/0002/02/01/) (2013). How the eye mixes colours, used for the disc.
- @BOOK Introduction (from p. 3).

## Go further

- **Try:** [Blackbody spectrum](https://phet.colorado.edu/en/simulations/blackbody-spectrum), PhET. The curve at its true height.
- **Read:** [Light that copies itself](../light-that-copies-itself/index.html) next. Einstein found the laser in Planck's curve.
- **Do:** look at the reflection of an old light bulb on a dimmer, or of a toaster in a dark room, in the shiny side of a CD. Tilt the CD until you see a rainbow. As it warms, first only the red end of the rainbow appears, then green, then blue.
