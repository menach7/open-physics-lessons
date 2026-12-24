---
title: What waves in light?
topic: electromagnetic waves
time: 30
needs: a-magnet-that-falls-slowly
colour: E=violet B=cyan
goals:
- Say what goes up and down in a light wave, and what does not.
- Explain how a shaking charge sends out light.
- Work out the speed of light from two numbers measured with coils and capacitors.
---

::: lead
Water waves are moving water. Sound is moving air. But light crosses empty space for billions of years. So what is it that waves?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[A light wave going to the right. Violet: the electric field. Blue: the magnetic field. Drag to look from another side.]{.soft}
:::

::: txt
The arrows are *fields*: the electric arrow gives the push on any charge put there, the magnetic one only on a charge that moves.

**Guess first.** The picture looks like a snake. Is a ray of light a wiggly thing that is so wide?

<details><summary>Check your guess</summary>

No. The length of an arrow is a strength, not a distance. All the arrows belong to points on one straight line. Press **Everywhere** to see that the same happens at every point beside the line.

</details>

**One more guess.** Change the wavelength from a radio wave to an X-ray. What else changes?

<details><summary>Check your guess</summary>

The frequency, by the opposite factor. The speed does not. Radio, light and X-rays are the same thing.

</details>
:::
:::::

## The physics

**The two fields keep each other going.** You saw that [a changing magnetic field makes an electric one](../a-magnet-that-falls-slowly/index.html). It also works the other way: a changing electric field makes a magnetic one. So one change makes the next, a little further on. Nothing else is needed, no water and no air.

**Nothing moves sideways.** What travels is a pattern of pushes, with its energy. Bright sunlight has about 870 V/m at the peaks. An electron in its way is shaken. A piece of dust as a whole is not: it has as much plus as minus charge, and the two pushes cancel. Only the electrons inside it are shaken a little.

**The speed is fixed.** Maxwell worked it out in 1862 from measurements with coils and charged plates, and got the speed of light. That is how we learned what light is.

**Every wave needs a start.** A charge at rest has a field, but no light. A charge in steady motion takes its field along. Only a charge that *changes* its motion sends out a wave.

### News travels at the speed of light

::::: two
::: fig
<div id="fig2"></div>

[Lines of the electric field of one charge. The speed of light is slowed down so that you can watch. The shape on the right shows how much light goes each way.]{.soft}
:::

::: txt
**Guess first.** Give the charge one quick push. What do the lines far away do?

<details><summary>Check your guess</summary>

Nothing yet. They still point to where the charge *was*. The news runs outwards at the speed of light. Between old and new, each line has a kink. That moving kink is the light.

</details>

**Now let it shake.** One kink follows the next: a wave.

**One more guess.** The charge shakes up and down. In which direction does it send no light?

<details><summary>Check your guess</summary>

Up and down. Those lines are only pushed along themselves, so they get no kink. Most light goes out sideways.

</details>

**Follow a message.** A mast drives charges up and down a wire, and the kinks run out. Changes in the shaking carry the message. At your phone the passing field pushes charges in its aerial, in step, and the phone reads the changes. The push lies along the field arrows, so an upright sender is best caught by an upright wire, and a level one by a level wire. [An atom that shines](../how-atoms-make-light/index.html) sends too, in its own way.
:::
:::::

## The maths

::::: two
::: txt
### 1. Two rules

Let the wave run along $x$, with $E$ along $y$ and $B$ along $z$. Draw a thin loop of width $dx$ in the plane of $E$. The voltage round it is the change of the field through it (Faraday):
$$\frac{\partial E}{\partial x}=-\frac{\partial B}{\partial t}.$$
A loop in the plane of $B$ gives, in the same way (Ampère and Maxwell, no currents):
$$\frac{\partial B}{\partial x}=-\mu_0\varepsilon_0\frac{\partial E}{\partial t}.$$

### 2. The wave

Take the slope of the first rule and use the second:
$$\frac{\partial^2E}{\partial x^2}=\mu_0\varepsilon_0\frac{\partial^2E}{\partial t^2}.$$
Any shape $E(x-ct)$ solves this, if
$$c=\frac1{\sqrt{\mu_0\varepsilon_0}}=\frac1{\sqrt{1.257\times10^{-6}\times8.854\times10^{-12}}}=3.00\times10^8\ \frac{\text m}{\text s}.$$

### 3. In step

Put $E=E_0\cos k(x-ct)$ into the first rule: $B=E/c$. Both peak at the same place and time. In sunlight of 1000 W/m², $E_0=868$ V/m and $B_0=2.9$ µT, less than a tenth of the field of the Earth.
:::

::: txt
### 4. Energy and push

The energy per volume is $\tfrac12\varepsilon_0E^2+B^2/2\mu_0$. With $B=E/c$ the two parts are equal. It moves with speed $c$, and the mean of $\cos^2$ is one half:
$$I=\tfrac12\,c\,\varepsilon_0E_0^2.$$
Light that is absorbed pushes with the pressure $I/c$. This is what holds [a bead](../holding-a-bead/index.html).

### 5. How strong is the kink?

A charge $q$ moves with speed $v$ and is stopped within a short time $\tau$. After a time $t$ the news has reached the distance $r=ct$. Outside, the lines point to where the charge would be now, a distance $vt$ further on. In the shell of thickness $c\tau$, a line must run sideways by $vt\sin\theta$. So the ratio of the fields across and along is
$$\frac{E_\perp}{E_r}=\frac{vt\sin\theta}{c\tau}.$$
With $E_r=q/4\pi\varepsilon_0r^2$, $a=v/\tau$ and $t=r/c$:
$$E_\perp=\frac{q\,a\sin\theta}{4\pi\varepsilon_0c^2r}.$$
It falls as $1/r$, and not as $1/r^2$. That is why light gets so far.

### 6. The power

The power per area is $c\varepsilon_0E_\perp^2$, which goes as $\sin^2\theta$. The sum over a ball, with $\int\sin^2\theta\,d\Omega=8\pi/3$, is
$$P=\frac{q^2a^2}{6\pi\varepsilon_0c^3}.$$
:::
:::::

### What this picture leaves out

This is the wave side of light. It does not show that energy is taken in [lumps](../light-comes-in-lumps/index.html). Our wave is also endless and has one colour. The lamp above you sends short pieces in all directions, with the electric field turned every way. In glass or water the charges join in, and the wave is slower.

## Say it back

What is it that waves in light, and why does it need no air or water?

<details><summary>One possible answer</summary>

The strength of the electric and the magnetic field at each place. A change of one makes the other, right next to it. So the pattern carries itself on, also through empty space.

</details>

::: card
Shake a charge and its field gets kinks that run out at speed $c$. Changing $E$ makes $B$, changing $B$ makes $E$. That is light.
:::

## Check yourself

::: quiz
In the picture of a light wave, what does the height of the curve mean?

- How far the light moves to the side. -> The light moves straight on. This is the most common way to misread the picture.
- How strong the field is at that point of the line. => A strength, drawn as an arrow. It has no width in space.
- How far the photons are apart. -> The wave picture says nothing about single photons.
:::

::: quiz
Which charge sends out light?

- One that is at rest. -> It has a field, but the field does not change.
- One that flies straight on at a steady speed. -> Its field comes along with it. Ride beside it and it is at rest.
- One that goes round in a circle. => Its direction changes all the time, so it is always being pushed.
:::

::: quiz
What is the difference between radio waves and visible light?

- Radio waves are sound and light is not. -> A radio *turns* the wave into sound. The wave itself crosses empty space.
- Radio waves are slower. -> In empty space both have the same speed.
- Only the wavelength, and with it the frequency. => Metres for radio, half a millionth of a metre for light.
:::

## Try it on paper

::::: two
::: txt
**1.** A laser pointer has 1 mW in a spot 1.0 mm wide. How large is $E_0$ in the beam? Compare with sunlight.

<details><summary>Worked answer</summary>

Area $\pi(0.5\times10^{-3})^2=7.9\times10^{-7}$ m², so $I=1270$ W/m². $E_0=\sqrt{2I/c\varepsilon_0}=980$ V/m. A little more than full sunlight, and from one direction only. So never look into it.

</details>
:::

::: txt
**2.** A microwave oven works at 2.45 GHz. With the plate standing still, chocolate melts in spots about 6.1 cm apart. The wave runs to and fro, so the spots are half a wavelength apart. What speed do you get?

<details><summary>Worked answer</summary>

$\lambda=2\times6.1=12.2$ cm. $c=\lambda f=0.122\times2.45\times10^9=2.99\times10^8$ m/s. The speed of light, from a bar of chocolate.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 2, [section 16.2](https://openstax.org/books/university-physics-volume-2/pages/16-2-plane-electromagnetic-waves) and [section 16.1](https://openstax.org/books/university-physics-volume-2/pages/16-1-maxwells-equations-and-electromagnetic-waves).
- B. Ambrose and others, [Student understanding of light as an electromagnetic wave](https://doi.org/10.1119/1.19144), *American Journal of Physics* 67, 891 (1999). Why the usual picture misleads. It shaped the first guess and the first question.
- Wikipedia, [Antenna](https://en.wikipedia.org/wiki/Antenna_(radio)) and [Dipole antenna](https://en.wikipedia.org/wiki/Dipole_antenna). Sending, catching and which way the wire lies.
- Wikipedia, [Larmor formula](https://en.wikipedia.org/wiki/Larmor_formula). The kink and its power.

## Go further

- **Try:** [Radio waves](https://phet.colorado.edu/en/simulations/radio-waves), PhET. Shake an electron and watch another one follow.
- **Read:** [Tour of the electromagnetic spectrum](https://science.nasa.gov/ems/01_intro/), NASA. From radio to gamma rays, with pictures.
- **Do:** the chocolate experiment. Take out the turning plate, put a flat bar without its wrapper on an ordinary plate that stands still, and heat it for about 20 seconds, only until the first spots melt. Measure the distance between them. The number 2.45 GHz is on the back of most ovens. (The spots are hot. Let them cool before you eat your data.)
