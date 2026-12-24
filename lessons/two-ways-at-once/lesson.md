---
title: Two ways at once
topic: the double-slit experiment
time: 25
needs: light-comes-in-lumps
colour: ψ=violet P=violet
goals:
- Say why two open slits give empty places that one slit does not.
- Predict what happens to the stripes when something records the way taken.
- Work out how far apart the stripes are.
---

::: lead
Send electrons at a wall with two narrow slits, one electron at a time. Each lands as a single dot. After a few thousand dots, stripes appear. What did each electron know about the other slit? The same effect shows where the atoms sit in a crystal.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[The set-up is not to scale: the slits are 62 nm wide and 272 nm apart. The panel is the screen turned to face you, its upper end on the left. Dots are drawn at random from the calculated chances (the line), for electrons of wavelength 0.050 nm, as in a real experiment of 2013. The colours behind the wall are the wave, not the electron. At most one electron a second is shown setting off.]{.soft}
:::

::: txt
Start with **Slit 1**. The dots make one broad patch. **Slit 2** makes nearly the same patch.

**Guess first.** Open both. Will you get the two patches added together?

<details><summary>Check your guess</summary>

No. Stripes appear. At the empty places *fewer* electrons arrive than with one slit open. Opening a second door stopped them from getting there.

</details>

Now use **How well we watch the slits**. This is how surely something, anything, could tell which slit each electron took.

**One more guess.** What is left of the stripes at 100%?

<details><summary>Check your guess</summary>

Nothing. The two patches simply add. In between, the stripes fade little by little.

</details>
:::
:::::

## The physics

**Each electron lands once.** You never find half an electron. The dot is always whole, and you cannot predict where the next one will fall.

**The chance comes from a wave.** Each way of getting to a place has an *amplitude*, a number with a size and a phase. The phase says where the wave is in its cycle, like the direction of a clock hand. If nothing records which way was taken, you add the amplitudes first and square afterwards. Two ways can then cancel. This adding and cancelling is called *interference*, and the wave that gives the amplitudes is the *wave function*.

**A record kills the stripes.** If the two ways leave different marks anywhere in the world, they no longer cancel. It does not matter whether a person reads the mark.

This is what "two states at once" means, where a *state* is all there is to know about the electron at one moment. It is not one or the other with us not knowing which. If it were, the patches would add and there would be no empty stripes.

### Where the ways cancel

::::: two
::: fig
<div id="fig3"></div>

[The wave behind two slits, seen from above and not to scale. Violet and blue are the two directions of the swing. The gold curve is the chance along the screen on the right.]{.soft}
:::

::: txt
Each slit sends out rings. **Look for the still lines** between the strong beams. Along them, the crest from one slit always meets the valley from the other.

**Guess first.** Make the wave longer. Do the stripes on the screen move apart or together?

<details><summary>Check your guess</summary>

Apart. With a longer wave you must go further to the side before one way is half a wave longer than the other.

</details>
:::
:::::

### What sets the stripes

::::: two
::: fig
<div id="fig2"></div>

[Drawn for the same slits, 62 nm wide. A stronger colour means more electrons land there.]{.soft}
:::

::: txt
Two things set the distance between stripes: the wavelength of the electron and the distance between the slits.

Push the electrons harder and they go faster. A faster electron has a **shorter** wave, and the stripes close up. Four times the voltage halves the distance.

Move the slits closer together and the stripes spread out. That is why the slits must be so small: with slits a millimetre apart, the stripes would be thousands of times too fine to see.
:::
:::::

### Atoms as slits

A crystal is atoms in even rows. Send X-rays or electrons at it, and each atom sends out a wave, as a slit does. With so many, only sharp spots are left. Atoms closer together put the spots farther apart, as you have just seen with slits. So the spots show where the atoms sit. Patterns like these showed the shapes of DNA and of many medicines.

## The maths

::::: two
::: txt
### 1. Add, then square

Call the amplitudes for reaching a point $x$ through each slit $\psi_1(x)$ and $\psi_2(x)$. With both open and no record,
$$P(x)=|\psi_1+\psi_2|^2=|\psi_1|^2+|\psi_2|^2+2\,\mathrm{Re}(\psi_1^*\psi_2).$$
The last term can be negative. It is the only one that knows about both slits.

### 2. Where the stripes are

Let the slits be $d$ apart and look in the direction $\theta$. One path is longer by $d\sin\theta$, so the phases differ by
$$\delta=\frac{2\pi}{\lambda}\,d\sin\theta .$$
For equal sizes, $P\propto1+\cos\delta$. Full stripes need $\delta=2\pi n$, so
$$d\sin\theta_n=n\lambda .$$

### 3. The wavelength of an electron

De Broglie: $\lambda=h/p$. An electron pushed by a voltage $V$ has $p^2/2m=eV$, so
$$\lambda=\frac{h}{\sqrt{2m\,eV}}=\frac{1.226\ \text{nm}}{\sqrt{V/\text{volt}}}.$$
For 600 V this is 0.050 nm. With $d=272$ nm the stripes are $\lambda/d=0.18$ thousandths of a radian apart: 0.18 mm on a screen one metre away.
:::

::: txt
### 4. Why the patch is broad

One slit of width $a$ is many ways at once. Add the amplitudes across it:
$$\psi(\theta)\propto\int_{-a/2}^{a/2}e^{2\pi i x\sin\theta/\lambda}\,dx\;\propto\;\frac{\sin\beta}{\beta},\qquad \beta=\frac{\pi a\sin\theta}{\lambda}.$$
The first empty place is at $\sin\theta=\lambda/a$. A narrower slit gives a *wider* patch. This is the uncertainty rule at work: pin down where, and you lose which way.

### 5. What a record does

Let something else in the world end in state $|D_1\rangle$ if the electron went through slit 1 and $|D_2\rangle$ if slit 2.

The sign $|D_1\rangle$, read *ket D one*, is only a name for a state: "the record says slit 1". Turned round, $\langle D_1|$ is called a *bra*. $\langle D_1|D_2\rangle$ is a number, the *overlap*: 1 if the two states are the same, 0 if they can be told apart for certain.

The whole state is
$$|\Psi\rangle=\tfrac1{\sqrt2}\left(\psi_1|D_1\rangle+\psi_2|D_2\rangle\right).$$
The chance of finding the electron at $x$, whatever the record says, is
$$P=\tfrac12|\psi_1|^2+\tfrac12|\psi_2|^2+\mathrm{Re}\left(\psi_1^*\psi_2\langle D_1|D_2\rangle\right).$$
The stripes are multiplied by the overlap $V=|\langle D_1|D_2\rangle|$. If the records are the same, $V=1$. If they can be told apart for certain, $\langle D_1|D_2\rangle=0$ and the stripes are gone.

The best guess about the slit has a sharpness $D=\sqrt{1-V^2}$, so
$$D^2+V^2=1 .$$
More knowledge about the way means less stripe. (The sum is exactly 1 when the record itself is as sharp as it can be. A noisy record spoils both, and the sum is smaller.) The slider sets $D$.
:::
:::::

### What this picture leaves out

The beam here is perfect: one speed, one direction. In a real beam the electrons differ a little, and the empty stripes are never quite empty.

## Say it back

How do the empty stripes show that the electron does not simply go through one slit or the other?

<details><summary>One possible answer</summary>

If each electron used one slit, opening the second could only add electrons everywhere. At an empty stripe it takes them away. So both ways count for each electron, and there they cancel.

</details>

::: card
If nothing can tell two ways apart, add their amplitudes, then square.
:::

## Check yourself

::: quiz
The electrons go through one at a time. Where do the stripes come from?

- The electrons push one another as they fly. -> There is only one electron in the machine at a time. It has nobody to push.
- The wave of each electron goes through both slits. => The two parts add up in some directions and cancel in others. Each dot is drawn from that one pattern.
- Each electron splits into two halves. -> No half electron is ever found. Each one lands whole, as one dot.
:::

::: quiz
A detector marks which slit each electron took. Nobody reads it. What appears on the screen?

- Stripes, because nobody looked. -> It is the record that matters, not a person. The two ways now leave different marks, so they cannot cancel.
- No stripes. => The mark is enough. The two patches simply add.
- Stripes, but fainter by half. -> That happens when the record is only partly reliable. A sure record removes them completely.
:::

::: quiz
You speed the electrons up. What happens to the stripes?

- They move closer together. => A faster electron has a shorter wavelength, so a smaller change of direction puts the two ways out of step.
- They move further apart. -> That needs a longer wavelength, so slower electrons.
- Nothing. Only the slits matter. -> The slits matter, but so does the wavelength, and the wavelength depends on the speed.
:::

## Try it on paper

::::: two
::: txt
**1.** Electrons are pushed by 100 V and sent at slits 272 nm apart. How far apart are the stripes on a screen 2 m away?

<details><summary>Worked answer</summary>

$\lambda=1.226/\sqrt{100}=0.123$ nm. The angle between stripes is $\lambda/d=0.1226/272=4.5\times10^{-4}$. Over 2 m that is 0.90 mm.

</details>
:::

::: txt
**2.** Football-shaped molecules of 60 carbon atoms (mass 720 u) fly at 200 m/s through a grating with slits 100 nm apart. How far apart are the stripes 1.25 m further on?

<details><summary>Worked answer</summary>

$$\lambda=\frac{h}{mv}=\frac{6.63\times10^{-34}}{720\times1.66\times10^{-27}\times200}=2.8\times10^{-12}\ \text{m}.$$
That is hundreds of times smaller than the molecule itself. The stripes are $1.25\times2.8\times10^{-12}/10^{-7}=35$ µm apart. An experiment much like this one [saw them in 1999](https://www.nature.com/articles/44348).

</details>
:::
:::::

## Sources

- R. Bach, D. Pope, S.-H. Liou and H. Batelaan, [Controlled double-slit electron diffraction](https://iopscience.iop.org/article/10.1088/1367-2630/15/3/033018), *New Journal of Physics* 15, 033018 (2013). The slit sizes, 600 eV beam and one-by-one dots.
- OpenStax, *University Physics*, volume 3, [section 6.5](https://openstax.org/books/university-physics-volume-3/pages/6-5-de-broglies-matter-waves) (the wavelength) and [section 6.6](https://openstax.org/books/university-physics-volume-3/pages/6-6-wave-particle-duality) (the slits).
- *The Feynman Lectures on Physics*, volume III, [chapter 1](https://www.feynmanlectures.caltech.edu/III_01.html). The same thought experiment, with watching.
- OpenStax, *University Physics*, volume 3, [section 4.6](https://openstax.org/books/university-physics-volume-3/pages/4-6-x-ray-diffraction). Spots from crystals, and DNA.
- Wikipedia, [X-ray crystallography](https://en.wikipedia.org/wiki/X-ray_crystallography) (medicines) and [Diffraction grating](https://en.wikipedia.org/wiki/Diffraction_grating) (many slits, and the CD).
- @BOOK Superposition and measurement (from p. 25).

## Go further

- **Do:** tilt the shiny side of a CD under a lamp and see the colours. Its fine tracks act as many slits for light, and each wavelength leaves at its own angle. A laser pointer bounced off it onto a wall makes several spots. Never let the beam reach an eye.
- **Play:** [Quantum wave interference](https://phet.colorado.edu/en/simulations/quantum-wave-interference), by PhET. The same with light, electrons and atoms.
- **Play:** [Ripple tank](https://www.falstad.com/ripple/), by Paul Falstad. Two slits with water waves.
- **Watch:** [Quantum Physics I](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/), by Barton Zwiebach, MIT.
