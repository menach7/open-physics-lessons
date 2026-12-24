---
title: Metal without resistance
topic: superconductivity and the Meissner effect
time: 30
needs: a-magnet-that-falls-slowly pulled-in-or-pushed-out
goals:
- Say what a superconductor does that a merely perfect metal would not.
- Work out how high a small magnet floats.
- Explain why the field through a superconducting ring comes in equal lumps.
colour: Ψ=violet Φ=cyan
---

::: lead
Cool some metals far enough and their resistance does not just get small. It is gone. A current in a ring then runs for years with no battery. And a magnet placed on top starts to float.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[A magnet 10 mm wide on a plate that becomes superconducting below 92 K. Drawn to scale for a large flat plate that lets no field in. The lines show the field in a cut through the middle.]{.soft}
:::

::: txt
The magnet lies on the warm plate. Its field goes straight through.

**Guess first.** You cool the plate and move nothing. Will anything happen to the magnet?

<details><summary>Check your guess</summary>

It rises by itself and floats. At 92 K the plate throws the field out, and the squeezed lines lift the magnet.

</details>

**Compare** with [the falling magnet](../a-magnet-that-falls-slowly/index.html). There, currents flowed only while something *moved*. Here nothing had to move.
:::
:::::

## The physics

### Floating, and no resistance

**Gone, not small.** In ordinary metal, electrons lose energy to the shaking crystal. In a superconductor a current has been watched for years without any loss that could be measured.

**The field is thrown out.** A metal that only had zero resistance would *keep* whatever field it had when it got cold. A superconductor pushes the field out, also a field that was there before. This is the *Meissner effect*. It shows that we have a new state of matter, and not just a very good wire.

**Currents at the surface do it.** They flow in a skin much thinner than a hair and cancel the field inside. It is the push you met in [Pulled in or pushed out](../pulled-in-or-pushed-out/index.html), about a hundred thousand times stronger.

**In a hospital scanner.** The strong field of a scanner comes from a coil of superconducting wire. Once the current is started, the supply can be switched off, and the field stays for years. The price is cold: the coil usually sits in liquid helium, about 4 degrees above absolute zero.

Why does the current never fade? The same answer explains why a ring holds field only in equal lumps.

### A wave that must fit round a ring

**Electrons pair up.** In many metals an electron pulls the crystal together a little as it passes, and this attracts a second one. A pair has whole spin, so pairs may all [share one state](../no-two-alike/index.html). Billions of pairs follow a single wave.

**One wave cannot be stopped bit by bit.** To slow the current, a bump in the crystal would have to break a pair or turn the wave of all pairs at once. When it is cold there is not enough energy for that.

::::: two
::: fig
<div id="fig2"></div>

[A ring 10 µm across, cooled in a field. Violet: the wave of the pairs, laid round the ring. Red arrow: the current that the ring makes by itself.]{.soft}
:::

::: txt
The wave of the pairs goes round the ring and must meet itself again, just as [light in a glass ball](../light-in-circles/index.html) must.

**Guess first.** Cool the ring in a weak field, warm it, and try again with a stronger one. Can any amount of field be caught inside?

<details><summary>Check your guess</summary>

No. Only whole numbers of equal lumps, $h/2e$ each. The ring starts a current to add or remove what is missing.

</details>

**The 2 is a message.** The lump is $h/2e$ and not $h/e$. This is how we know that the charges travel in pairs.
:::
:::::

## The maths

::::: two
::: txt
### 1. One wave for all

Write the wave of the pairs as $\Psi=\sqrt{n_p}\,e^{i\theta}$, with $n_p$ pairs per volume, each of charge $q=-2e$ and mass $2m$. In a magnetic field, momentum is $2m\vec v+q\vec A$, where $\vec B=\nabla\times\vec A$. A wave with phase $\theta$ has momentum $\hbar\nabla\theta$. So the current is
$$\vec j=n_pq\vec v=\frac{n_pq}{2m}\left(\hbar\nabla\theta-q\vec A\right).$$

### 2. The field dies out

Take the curl. $\nabla\theta$ drops out:
$$\nabla\times\vec j=-\frac{n_pq^2}{2m}\vec B.$$
With $\nabla\times\vec B=\mu_0\vec j$ this becomes
$$\nabla^2\vec B=\frac{\vec B}{\Lambda^2},\qquad\Lambda=\sqrt{\frac m{\mu_0ne^2}},$$
where $n=2n_p$ counts electrons. The solution falls as $e^{-x/\Lambda}$. For $n=2\times10^{28}$ per m³, $\Lambda=38$ nm.

### 3. Lumps of field

Go round the ring deep inside the metal, where no current flows. Then $\hbar\nabla\theta=q\vec A$. Once round, the phase must change by a whole number of turns, and $\oint\vec A\cdot d\vec l$ is the field through the ring, $\Phi$:
$$2\pi N\hbar=2e\Phi\quad\Rightarrow\quad\Phi=N\frac h{2e}=N\times2.07\times10^{-15}\ \text{Wb}.$$
:::

::: txt
### 4. How high it floats

No field enters the plate, so at its surface the lines run flat. The field above is the same as if a second magnet lay below, as in a mirror, pointing the other way.

Two small magnets of moment $M$ in line, a distance $d$ apart, push with $3\mu_0M^2/2\pi d^4$. (Take the field $\mu_0M/2\pi d^3$ on the axis. Its slope times $M$ is the force.) With $d=2z$, where $z$ is the height of the middle of the magnet:
$$F=\frac{3\mu_0M^2}{32\pi z^4}=mg\quad\Rightarrow\quad z=\left(\frac{3\mu_0M^2}{32\pi mg}\right)^{1/4}.$$
The magnet of the copper pipe, $M=0.81$ A m² and 5.9 g, floats with its middle at 26 mm.

### 5. How cold is cold

To break a pair takes an energy of about $3.5\,k_BT_c$. For niobium, $T_c=9.25$ K, that is 2.8 meV, a thousandth of a chemical bond. Microwaves with more than 680 GHz can do it. So can warmth.
:::
:::::

### What this picture leaves out

The first picture is for a plate that lets no field in at all. The materials that work at 92 K do let some in, as thin threads, once the field is strong. The threads get stuck, so a real magnet floats *lower* or higher depending on how you cooled the plate, and it stays put sideways too. The first picture also holds the magnet upright. Over a perfect plate a free magnet would tip onto its side; in real materials the stuck threads keep it as it is. Why these materials superconduct at such high temperatures is still an open question. Even a perfect superconductor stops working in a very strong field.

## Say it back

How does floating show that a superconductor is more than a wire with no resistance?

<details><summary>One possible answer</summary>

The magnet was already there when the plate was warm. With zero resistance alone, the field inside could never change, so nothing would happen on cooling. But the magnet rises. So the superconductor throws the field out by itself.

</details>

::: card
In a superconductor all pairs share one wave. It carries current without loss, throws magnetic field out, and lets it through a ring only in lumps of $h/2e$.
:::

## Check yourself

::: quiz
A current runs in a closed superconducting ring. The battery is taken away. What happens?

- The current stops at once. -> Not even in copper is it *at once*. And here nothing slows it.
- It goes on, for years. => No loss has ever been measured. Magnets in hospital scanners run like this.
- It goes on, and you can draw power from it for ever. -> Drawing power would use up the energy of its field. It is stored energy, not a source.
:::

::: quiz
Why does the magnet rise when the plate gets cold?

- The plate throws out the field that was in it. => The lines are squeezed between plate and magnet, and this lifts the magnet.
- Cold air under the magnet pushes it up. -> It also works without air.
- The plate becomes a permanent magnet. -> Its currents only follow the magnet. Take the magnet away and they stop.
:::

::: quiz
A ring holds 5 lumps of field. Can it change to 5.4?

- Yes, if the outer field changes slowly. -> The ring answers with a current and keeps its 5.
- Yes, 5.4 is the average of many rings. -> One ring is meant here, and it holds a whole number.
- No. The wave of the pairs must fit round the ring. => A whole number of turns is needed.
:::

## Try it on paper

::::: two
::: txt
**1.** A ring 10 µm across is cooled in the field of the Earth, 50 µT. How many lumps does it catch?

<details><summary>Worked answer</summary>

Area: $\pi(5\times10^{-6})^2=7.85\times10^{-11}$ m². Field times area: $3.9\times10^{-15}$ Wb. Divide by $2.07\times10^{-15}$: 1.9. The nearest whole number is 2. One lump needs 26 µT.

</details>
:::

::: txt
**2.** The current in a closed scanner magnet (inductance 50 H) falls by one part in ten million each hour. How large is the resistance of the whole coil, joints included?

<details><summary>Worked answer</summary>

A current in a coil falls as $e^{-Rt/L}$. So $R\times3600/50=10^{-7}$, and $R=1.4\times10^{-9}$ ohm. The wire is many kilometres long. What is left comes from the joints.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 3, [section 9.8](https://openstax.org/books/university-physics-volume-3/pages/9-8-superconductivity).
- Wikipedia, [Meissner effect](https://en.wikipedia.org/wiki/Meissner_effect), [London equations](https://en.wikipedia.org/wiki/London_equations) and [Magnetic flux quantum](https://en.wikipedia.org/wiki/Magnetic_flux_quantum).
- Nobel Prize, [Physics 2003](https://www.nobelprize.org/prizes/physics/2003/popular-information/). Superconductors that let threads of field in.
- Wikipedia, [Superconducting magnet](https://en.wikipedia.org/wiki/Superconducting_magnet) and [Persistent current](https://en.wikipedia.org/wiki/Persistent_current). The scanner coil.

## Go further

- **Read:** [BCS theory](https://en.wikipedia.org/wiki/BCS_theory), Wikipedia. How the pairs form.
- **Read:** [The quantum bit](../the-quantum-bit/index.html). Many quantum computers are built from superconducting rings and strips.
- **Do:** no cooling needed: fix two ring magnets on a pencil so that they push each other apart. The upper one floats, as over its mirror image. Push it down and feel how fast the force grows. Then take the pencil away and see what else a superconductor does for you.
