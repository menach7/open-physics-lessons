---
title: Why metal conducts and glass does not
topic: band theory
time: 30
needs: why-a-small-box-has-steps no-two-alike
colour: E=violet
goals:
- Say how sharp energies turn into bands.
- Tell from its bands whether a solid conducts.
- Work out which light a solid lets through.
---

::: lead
Copper and glass are both packed with electrons. Copper lets them run. Glass holds them so well that it is used to keep power lines apart from their towers. The difference is an empty strip on an energy ladder.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[A rod 5 cm long and 5 mm thick, in the circuit of a 6 V lamp. Only outer electrons are shown, not to scale. In copper the drift is really tiny beside the jiggling. Glass is drawn flat, with one bond of each silicon left out. Gaps on the ladder are to scale, bands are not.]{.soft}
:::

::: txt
The rod is copper, and the lamp is bright. All three rods are full of electrons. What counts is whether any are free to move.

**Guess first.** Change the rod to pure silicon, the stuff of computer chips. Will the lamp light?

<details><summary>Check your guess</summary>

No. A current does flow, but it is about a hundred thousand times too small.

</details>

Now **heat** the silicon rod.

**One more guess.** What will the lamp do?

<details><summary>Check your guess</summary>

At about 300 °C it starts to glow. Heat has lifted some electrons over the gap, and each of them can move. The ladder beside the atoms shows the gap. In glass it is eight times wider, and heat like this does nothing.

</details>
:::
:::::

::::: two
::: fig
<div id="fig2"></div>

[A simple model: atoms in a row, each with two energy levels, −5 eV and +2 eV. The left side shows how the levels spread as the atoms come closer. The right side shows the levels at the chosen spacing, filled from the bottom.]{.soft}
:::

::: txt
Start with **one atom**: two sharp levels. Add atoms.

**Guess first.** Ten atoms stand in a row. How many levels does each sharp level become?

<details><summary>Check your guess</summary>

Ten. One for each atom. With a real crystal's $10^{23}$ atoms they lie so close that they form a solid *band*.

</details>

Give each atom **one electron**. The lower band is half full. The top electrons have free places just above them, so the smallest push moves them. That is a metal.

**One more guess.** Now give each atom **two electrons**, far apart. Does it conduct?

<details><summary>Check your guess</summary>

No. The lower band is exactly full. The next free place is across the gap, far out of reach. But push the atoms closer until the bands overlap, and it becomes a metal again.

</details>
:::
:::::

## The physics

**Neighbours share.** An electron can hop from atom to atom. Two atoms side by side have two shared waves: one a little lower in energy, one a little higher. Many atoms give a whole band.

**Each place holds two.** By the Pauli principle, one spin up and one spin down. So electrons fill the ladder from the bottom.

**To carry current, an electron must change.** It has to pick up a little speed, which means moving to a free place slightly higher up. In a full band there is none. For every electron going left there is one going right, and a voltage cannot tip the balance.

### Between metal and glass

::::: two
::: fig
<div id="fig3"></div>
:::

::: txt
Heat can throw a few electrons across a gap between bands, the *band gap*. How many depends steeply on the width of the gap.

In silicon the gap is 1.12 eV and a few make it. That is a semiconductor: poor on its own, but easy to control. In diamond (5.5 eV) and in the silica of glass (about 9 eV) you would wait for ever.

The gap also decides which light gets through. A photon with less energy than the gap cannot lift an electron across it, so it passes. Glass and pure diamond are clear to our eyes. Silicon lets none of the light we see through, but it does let infrared through.

**Try this.** Warm silicon from 300 K to 400 K. The share grows more than two hundred times. A metal does the opposite: warm it and it conducts a little *worse*, because the shaking atoms get in the way.
:::
:::::

## The maths

::::: two
::: txt
### 1. A row of atoms

Let $c_j$ be the amplitude for the electron to be on atom $j$. On its own an atom gives energy $\alpha$. Hopping to a neighbour adds an energy $\beta$. Then
$$\alpha c_j+\beta(c_{j-1}+c_{j+1})=E\,c_j .$$

### 2. Solve it

Try $c_j=\sin j\theta$. Since $\sin(j-1)\theta+\sin(j+1)\theta=2\cos\theta\sin j\theta$,
$$E=\alpha+2\beta\cos\theta .$$
The row ends after atom $N$, so $c_0=c_{N+1}=0$, which needs $\theta=\pi q/(N+1)$ with $q=1,\dots,N$:
$$E_q=\alpha+2\beta\cos\frac{\pi q}{N+1}.$$
$N$ atoms, $N$ levels. They never spread wider than $4|\beta|$, however long the row.

### 3. In a long crystal

Travelling waves $c_j=e^{ikaj}$ give $E(k)=\alpha+2\beta\cos ka$, where $a$ is the spacing. Near the bottom of the band, with $\beta<0$,
$$E\approx\alpha-2|\beta|+|\beta|a^2k^2 .$$
Compare with $\hbar^2k^2/2m^*$ for a free particle:
$$m^*=\frac{\hbar^2}{2|\beta|a^2}.$$
The crystal gives the electron a new mass. For $|\beta|=1$ eV and $a=0.3$ nm it is 0.42 of the usual one. Easy hopping means a light electron.
:::

::: txt
### 4. Why a full band carries nothing

The speed is $v=\frac1\hbar\frac{dE}{dk}$, and $E(k)=E(-k)$, so $v(-k)=-v(k)$. In a full band every $k$ comes with its $-k$, and the currents cancel. A voltage shifts all the $k$ values together, but a full band shifted is still the same full band.

### 5. Where a gap comes from

Look at it from the other side: a free electron meets a weak wavy pull $V=2V_1\cos(2\pi x/a)$. Waves of length $2a$ bounce back from every atom in step, so they become standing waves. Two are possible:
$$\psi_+\propto\cos\frac{\pi x}{a},\qquad\psi_-\propto\sin\frac{\pi x}{a}.$$
One piles up on the atoms and the other between them. Their mean energies of position are
$$\frac2a\int_0^a\cos^2\!\frac{\pi x}a\,V\,dx=+V_1,\qquad\frac2a\int_0^a\sin^2\!\frac{\pi x}a\,V\,dx=-V_1 .$$
Same speed, different energy. In between lies a gap of $2|V_1|$ with no states at all.

### 6. Heat against the gap

At temperature $T$ the share of electrons lifted across a gap $E_g$ goes as
$$e^{-E_g/2k_BT}.$$
At 300 K, $2k_BT=0.0517$ eV. Silicon: $e^{-21.7}\approx4\times10^{-10}$. Diamond: $e^{-106}\approx10^{-46}$.

Light lifts an electron if its photon has at least the energy $E_g$, so for wavelengths up to $\lambda=hc/E_g$, with $hc=1239.8$ eV nm.
:::
:::::

### What this picture leaves out

Real crystals are three-dimensional, with several overlapping bands. When two bands cross they also mix, which this figure ignores. Electrons push on each other too, and a few materials that should be metals by this count are insulators because of it. Glass has no regular lattice, but its atoms still hold their electrons with a wide gap.

## Say it back

Glass has far more electrons than it needs to carry a current. Why does it not?

<details><summary>One possible answer</summary>

Its electrons fill a band completely, and the next free places are about 9 eV higher. To drift, an electron has to change its state a little, and there is no free state nearby to change to.

</details>

::: card
A half-full band conducts. A full band with a gap above it does not.
:::

## Check yourself

::: quiz
A band is completely full. Why does it carry no current?

- Its electrons are stuck, each to its own atom. -> Their waves run through the whole solid. That is what made the band.
- For every electron going right there is one going left, and there is no free place to change that. => A push from a battery cannot upset the balance.
- There are too few electrons in it. -> It has as many as it can hold.
:::

::: quiz
You warm a piece of silicon. How well does it conduct?

- Better. => Heat lifts electrons over the gap. Each one can move, and so can the empty place it leaves.
- Worse, like a copper wire. -> In copper the number of moving electrons is fixed, and heat only gets in their way. In silicon the number grows fast.
- The same. -> The gap stays, but the number of electrons that heat lifts across it changes a great deal.
:::

::: quiz
What makes a metal a metal?

- Its electrons belong to no atom, while in glass each belongs to one. -> In both, the waves spread over many atoms.
- Its atoms are packed more tightly. -> Diamond is packed very tightly and does not conduct.
- The electrons have free places just above them. => Even the weakest push can then change how they move.
:::

## Try it on paper

::::: two
::: txt
**1.** Silicon has a gap of 1.12 eV. What is the longest wavelength it can take in?

<details><summary>Worked answer</summary>

$1239.8/1.12=1107$ nm. Longer waves pass straight through. Silicon looks like metal to our eyes, but an infrared camera can see straight through it.

</details>
:::

::: txt
**2.** About what share of electrons does heat lift across the gap of germanium (0.66 eV) at 300 K? Use $e^{-E_g/2k_BT}$.

<details><summary>Worked answer</summary>

$2k_BT=0.0517$ eV, so $e^{-0.66/0.0517}=e^{-12.77}=2.9\times10^{-6}$: about three in a million. For silicon it is under one in a billion.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 3, [section 9.5](https://openstax.org/books/university-physics-volume-3/pages/9-5-band-theory-of-solids) (bands) and [section 9.6](https://openstax.org/books/university-physics-volume-3/pages/9-6-semiconductors-and-doping) (semiconductors).
- HyperPhysics, [Band theory of solids](http://hyperphysics.phy-astr.gsu.edu/hbase/solids/band.html).
- *The Feynman Lectures on Physics*, volume III, [chapter 13](https://www.feynmanlectures.caltech.edu/III_13.html). The row of atoms with hopping.
- @BOOK Electrons in a periodic potential (from p. 84), the Kronig–Penney model (from p. 88) and wave packets with effective mass (from p. 94).

## Go further

- **Read:** [Metal without resistance](../metal-without-resistance/index.html). What happens when some metals get very cold.
- **Play:** [Band structure](https://phet.colorado.edu/en/simulations/band-structure), by PhET. Build a crystal well by well.
- **Read:** [Introduction to semiconductors](https://www.doitpoms.ac.uk/tlplib/semiconductors/index.php), University of Cambridge.
