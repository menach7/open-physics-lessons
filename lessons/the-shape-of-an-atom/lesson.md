---
title: The shape of an atom
topic: atomic orbitals
time: 30
needs: why-a-small-box-has-steps
colour: ψ=violet u=violet
goals:
- Read n, ℓ and m from the shape of a cloud.
- Count the empty shells and empty cones of any hydrogen state.
- Say what the cloud does and does not show.
---

::: lead
Pictures of atoms show balls, dumb-bells and rings. These are not orbits or solid things. So what are they?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[*In 3D*: 16,000 places where the electron could be found, drawn at random from the calculated chances. The colour shows the wave there: violet where it is positive, blue where it is negative. Nearer places are drawn larger and stronger, and the ring is the equator, dashed on the far side. The *slices* cut through the middle with the axis pointing up; faint parts are made stronger. The small circle looks down the axis.]{.soft}
:::

::: txt
They are waves, held by the pull of the nucleus. A drum skin can have lines that stay still, and its higher notes mostly have more. A place where a wave is always zero is a *node*. An atom's nodes are shells, flat cuts and cones. Three numbers count them.

- **n** sets the size and the energy.
- **ℓ** counts the cuts through the middle, where the wave changes sign.
- **m** says how many times the wave repeats on the way round the axis. That many of the cuts turn with the wave, so the still cloud does not show them.

Chemists write ℓ as a letter: s, p, d, f, g for 0, 1, 2, 3, 4. So n = 2, ℓ = 1 is 2p.

**Guess first.** Choose n = 3, ℓ = 0. How many empty shells will there be inside?

<details><summary>Check your guess</summary>

Two. The number of round empty shells is always $n-\ell-1$. All cuts together, shells and flat ones, make $n-1$.

</details>

Now choose n = 2, ℓ = 1, m = 1 and look at the small circle. The cloud stands still, but the *wave* goes round. This is how an electron can carry a turning motion in a cloud that does not move.
:::
:::::

## The physics

**The nucleus is the box.** In the lesson on the small box, walls let only some waves fit. Here the pull of the nucleus does the job, in three directions. So there are three whole numbers instead of one.

**Turning keeps the electron out.** With $\ell>0$ the electron has angular momentum, an amount of turning. Close to the nucleus it would have to turn ever faster, and it does not have the energy. So the middle is empty.

**Why molecules have shapes.** Atoms tend to join along the directions in which these shapes point, and that is much of why molecules have shapes: water is bent. But inside a molecule the shapes mix. From two unmixed dumb-bells water would get an angle of 90°, and the real one is 104.5°. So these pictures give no exact angles.

### The valley the electron lives in

::::: two
::: fig
<div id="fig2"></div>
:::

::: txt
The grey curve is the pull of the nucleus plus the cost of turning. The dashed line is the energy of the electron. A classical planet would move only between the two places where they cross. (For ℓ = 0 there is only one crossing, and it could fall right in to the nucleus.) Distances are in Bohr radii; one is 0.053 nm.

The electron does not stop there. The red parts of its cloud lie **outside** the crossing points, where its wave fades just as it does inside a wall. For n = 1 that is 24% of the time.

**Guess first.** Set n = 4 and raise ℓ from 0 to 3. Does the cloud get more humps, or fewer?

<details><summary>Check your guess</summary>

Fewer. The empty shells go one by one, and at ℓ = 3 one clean hump is left. The valley gets shallower (the picture is stretched each time to fill the frame; the energy stays at −0.85 eV), and the two crossings move together.

</details>

With ℓ = 3 and m = 3 the cloud is a flat ring, the closest an electron comes to an orbit.
:::
:::::

## The maths

::::: two
::: txt
### 1. Split the wave

The pull depends only on the distance $r$, so try $\psi=R(r)\,\Theta(\theta)\,e^{im\varphi}$. After a full turn $e^{2\pi im}=1$, so $m$ is a whole number.

### 2. The angles

The angular part has to satisfy
$$\frac1{\sin\theta}\frac{d}{d\theta}\left(\sin\theta\frac{d\Theta}{d\theta}\right)-\frac{m^2}{\sin^2\theta}\Theta=-\ell(\ell+1)\Theta .$$
It stays finite at both poles only for $\ell=0,1,2,\dots$ and $|m|\le\ell$. Check one: $\Theta=\cos\theta$ with $m=0$ gives
$$\frac{1}{\sin\theta}\frac{d}{d\theta}\left(-\sin^2\theta\right)=-2\cos\theta ,$$
so $\ell(\ell+1)=2$ and $\ell=1$. This is the dumb-bell. The angular momentum is $\sqrt{\ell(\ell+1)}\,\hbar$ in size and $m\hbar$ along the axis.

### 3. The distance

Put $u=rR$. What is left looks like motion along a line:
$$-\frac{\hbar^2}{2m_e}u''+\underbrace{\left[-\frac{e^2}{4\pi\varepsilon_0r}+\frac{\hbar^2\ell(\ell+1)}{2m_er^2}\right]}_{V_{\text{eff}}}u=Eu .$$
The second term is the cost of turning.
:::

::: txt
### 4. The smallest atom, by hand

For $\ell=0$ try $u=re^{-r/a}$. Then $u''=\left(\frac r{a^2}-\frac2a\right)e^{-r/a}$, and the equation becomes
$$-\frac{\hbar^2}{2m_e}\left(\frac r{a^2}-\frac2a\right)-\frac{e^2}{4\pi\varepsilon_0}=Er .$$
The parts without $r$ and with $r$ must agree separately:
$$a=\frac{4\pi\varepsilon_0\hbar^2}{m_ee^2}=0.0529\ \text{nm},\qquad E=-\frac{\hbar^2}{2m_ea^2}=-13.6\ \text{eV}.$$
Both the size and the energy of hydrogen come out of one line. The length $a$ is called the *Bohr radius*, and is also written $a_0$.

The chance of finding the electron at a distance $r$ goes as $u^2$. Made to add up to one, it is $4x^2e^{-2x}$, with $x=r/a$.

### 5. All the others

Far away $u\sim e^{-r/na}$ and close in $u\sim r^{\ell+1}$. In between comes a polynomial with $n-\ell-1$ zeros. It has to stop, or $u$ would blow up, and that fixes
$$E_n=-\frac{13.6\ \text{eV}}{n^2},\qquad n\ge\ell+1 .$$
Zeros of the polynomial are the empty shells. Zeros of $\Theta$ between the poles are the empty cones, and there are $\ell-|m|$ of them. (A flat cut is a cone opened all the way.)

### 6. The crossing points

In units of $a$ and $\hbar^2/m_ea^2$, the energy is $-1/2n^2$. Setting $V_{\text{eff}}=E$ gives a quadratic in $r$ with
$$r_\pm=n^2\left(1\pm\sqrt{1-\frac{\ell(\ell+1)}{n^2}}\right).$$
For the largest allowed $\ell=n-1$ the root is $1/\sqrt n$, so for large $n$ the two crossings close in on $r=n^2$, Bohr's old orbit.
:::
:::::

### What this picture leaves out

Hydrogen has one electron. In larger atoms the electrons push on each other, and the shapes are only approximately these. The electron's spin, a turning of its own, is left out too, and so are small relativistic shifts. A single atom in a gas also has no built-in "up": the axis is set by how you prepare or measure it.

## Say it back

Why is the middle of a dumb-bell shape empty?

<details><summary>One possible answer</summary>

The electron has angular momentum. Near the nucleus the cost of turning grows faster than the pull, so the wave has to go to zero there. In the angles the same thing shows as a flat cut where the wave changes sign.

</details>

::: card
An orbital is a standing wave held by the nucleus. Three directions, three whole numbers.
:::

## Check yourself

::: quiz
What does the cloud show?

- The path of the electron, blurred because it is fast. -> There is no path to blur. In these states the cloud does not change, though the wave can go round.
- The chance of finding the electron at each place. => Look many times, at many atoms in the same state, and the dots fill in this cloud.
- An electron spread out like jelly, a bit of it everywhere. -> Whenever you look you find a whole electron in one place. The cloud is about where.
:::

::: quiz
Which number sets the energy of hydrogen?

- n alone. => In plain hydrogen all shapes with the same n have the same energy. Tiny corrections split them a little.
- ℓ, because it sets the shape. -> The shape changes with ℓ, but in hydrogen the energy does not.
- All three equally. -> m only says how the cloud is turned. Turning an atom costs nothing.
:::

::: quiz
In the lowest state, does the electron go round the nucleus?

- Yes, in a circle of one Bohr radius. -> That was Bohr's old picture. One Bohr radius is the most likely *distance*, but nothing goes round.
- Yes, but too fast to see. -> Its angular momentum is zero, not large.
- No. Its angular momentum is zero. => The cloud is a ball, the same in all directions.
:::

## Try it on paper

::::: two
::: txt
**1.** How many different states have $n=4$? How many electrons could they hold, with two in each?

<details><summary>Worked answer</summary>

$\ell$ can be 0, 1, 2, 3, and each has $2\ell+1$ values of $m$: $1+3+5+7=16=n^2$. With two electrons each, 32.

</details>
:::

::: txt
**2.** In the lowest state of hydrogen, how likely is it to find the electron closer to the nucleus than one Bohr radius?

<details><summary>Worked answer</summary>

With $x=r/a_0$, the chance is
$$\int_0^1 4x^2e^{-2x}\,dx=\left[-(2x^2+2x+1)\,e^{-2x}\right]_0^1=1-5e^{-2}=0.32 .$$
About one time in three.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 3, [section 8.1](https://openstax.org/books/university-physics-volume-3/pages/8-1-the-hydrogen-atom).
- *The Feynman Lectures on Physics*, volume III, [chapter 19](https://www.feynmanlectures.caltech.edu/III_19.html). The full solution.
- Wikipedia, [Table of spherical harmonics](https://en.wikipedia.org/wiki/Table_of_spherical_harmonics). The angular shapes used in the figure.
- Wikipedia, [Atomic orbital](https://en.wikipedia.org/wiki/Atomic_orbital) and [Vibrations of a circular membrane](https://en.wikipedia.org/wiki/Vibration_of_a_circular_membrane). The drum comparison.
- Liberty Science Center, [Homemade Chladni plate](https://lsc.org/news-and-social/news/homemade-chladni-plate), and Wikipedia, [Ernst Chladni](https://en.wikipedia.org/wiki/Ernst_Chladni). Salt and still lines.
- OpenStax, *Chemistry 2e*, [section 8.2](https://openstax.org/books/chemistry-2e/pages/8-2-hybrid-atomic-orbitals). How the shapes mix in water and other molecules.
- @BOOK Angular momentum (from p. 53), central potential (from p. 58) and the hydrogen atom (from p. 60).

## Go further

- **Do:** put a phone playing a steady tone in a plastic tub, stretch kitchen foil tight over the top and sprinkle on a little salt. Change the note slowly, no louder than is comfortable. At some notes the salt gathers in lines, the places that stay still, like the nodes of the drum above. Expect rough lines.
- **Play:** [Hydrogen atom orbital viewer](https://www.falstad.com/qmatom/), by Paul Falstad. The same shapes in three dimensions.
- **Watch:** [Quantum Physics II](https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/), by Barton Zwiebach, MIT. Angular momentum and central forces in full.
