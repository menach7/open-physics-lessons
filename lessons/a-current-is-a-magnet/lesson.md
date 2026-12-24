---
title: A current is a magnet
topic: the magnetic moment
time: 25
needs:
colour: B=violet I=red
goals:
- Say why a loop of current has a north and a south.
- Predict how the field falls with distance.
- Work out the strength of a small loop.
---

::: lead
A bar magnet looks like it is doing nothing. Inside, charge is going round and round. Bend a current into a loop and you have made the simplest magnet there is.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Field lines worked out from the current. The wire is copper, and the red dots show which way the current runs. The thick red arrow stands for the magnet the loops make, from south to north; it grows with the number of loops. Small dots move along the lines to show their direction. In the cut, a dot in a circle comes towards you and a cross goes away.]{.soft}
:::

::: txt
One loop: field comes out of the top, goes round, and comes back in at the bottom. The top is a north pole.

**Guess first.** Stack more and more loops. What will the field outside start to look like?

<details><summary>Check your guess</summary>

Like a bar magnet. Inside the stack the lines run straight and even. Outside they spread from one end to the other.

</details>

**One more guess.** Cut a bar magnet in half between north and south. Do you get one north and one south?

<details><summary>Check your guess</summary>

No, you get two whole magnets. Every slice is itself a loop with two sides. Take away loops and those left still have a top and a bottom.

</details>
:::
:::::

## The physics

**Moving charge makes magnetism.** The strength of a small loop is its *magnetic moment*: current times area, $m=IA$. It points along the axis.

**A magnet is a coil without a battery.** In iron the "loops" are the atoms' own electrons. Neighbouring loops cancel inside the material. Only the outside edge is left, as if a current ran round the surface.

**A magnet you can switch off.** Every turn of a coil adds to the field. Iron inside helps: its own loops line up, and the field grows many times stronger. A scrapyard crane lifts steel with such an *electromagnet* and drops it by cutting the current, which a bar magnet could not do. In a loudspeaker the current in a coil keeps changing, so a magnet's push on the coil changes too, and a cone moving with the coil makes sound.

**Going round means angular momentum too.** An electron has mass, so if it goes round it is also a tiny flywheel. [Turned or pulled](../turned-or-pulled/index.html) shows what follows.

### How fast it fades

::::: two
::: fig
<div id="fig2"></div>
:::

::: txt
Close to a loop the field depends on its size. Far away only the moment counts, and the field falls as the **cube** of the distance. Twice as far, eight times weaker.

From about four radii away the simple rule is less than ten per cent off. That is why two magnets seem to do nothing, and then suddenly snap together.
:::
:::::

## The maths

::::: two
::: txt
### 1. Field on the axis of a loop

A piece of wire $d\mathbf l$ with current $I$ makes the field
$$d\mathbf B=\frac{\mu_0I}{4\pi}\frac{d\mathbf l\times\hat{\mathbf r}}{r^2}.$$
Take a loop of radius $R$ and a point at height $z$ on its axis. Every piece is at the same distance $r=\sqrt{R^2+z^2}$. Going round, the sideways parts cancel. The part along the axis is the fraction $R/r$:
$$B=\frac{\mu_0I}{4\pi}\,\frac{2\pi R}{r^2}\,\frac Rr=\frac{\mu_0IR^2}{2(R^2+z^2)^{3/2}} .$$

### 2. Far away

For $z\gg R$ this becomes $\mu_0IR^2/2z^3$. With $m=I\pi R^2$,
$$B=\frac{\mu_0}{4\pi}\,\frac{2m}{z^3}.$$
The exact field is smaller by the factor $(1+R^2/z^2)^{-3/2}$. At $z=4R$ that is 0.913.

### 3. A stack of loops

Let a cylinder of length $L$ carry a surface current $K$ per unit length. Add the rings, with $z$ measured from the centre:
$$B=\int_{-L/2}^{L/2}\frac{\mu_0KR^2\,dz'}{2\left(R^2+(z-z')^2\right)^{3/2}}
=\frac{\mu_0K}2\left[\frac{z+\frac L2}{\sqrt{(z+\frac L2)^2+R^2}}-\frac{z-\frac L2}{\sqrt{(z-\frac L2)^2+R^2}}\right].$$
:::

::: txt
### 4. A magnet you can hold

A magnet has a moment $M$ per unit volume. A slice of thickness $dz$ and area $A$ has moment $MA\,dz$, the same as a current $M\,dz$ round its edge. So a magnet is a cylinder with $K=M$.

For a strong neodymium magnet $\mu_0M\approx1.3$ T. Take a disc of radius 5 mm and thickness 5 mm. At the middle of its face, $z=L/2$:
$$B=\frac{1.3\ \text T}2\cdot\frac{5}{\sqrt{5^2+5^2}}=0.46\ \text T .$$
The matching surface current is $K=1.3/\mu_0\approx10^6$ A per metre: over 5000 A round a disc you can hold between two fingers. It costs nothing to keep going.

### 5. One electron going round

An electron at speed $v$ on a circle of radius $r$ passes $v/2\pi r$ times each second, so $I=ev/2\pi r$ and
$$m=I\pi r^2=\frac{evr}2=\frac e{2m_e}\,L,\qquad L=m_evr .$$
The radius has dropped out. The moment is proportional to the angular momentum, and points the other way because the electron is negative. With $L=\hbar$,
$$\mu_\text{B}=\frac{e\hbar}{2m_e}=9.27\times10^{-24}\ \text{A m}^2,$$
the Bohr magneton, the natural unit for the magnetism of atoms.

Spin does not follow this rule: an electron's spin has only $\hbar/2$ along any axis, and yet gives about one whole $\mu_\text{B}$, twice what the rule says.
:::
:::::

### What this picture leaves out

Most of the magnetism of iron does not come from electrons going round the nucleus. It comes from their *spin*, which no picture of a small loop can explain fully. See [Spin has only two answers](../spin-has-two-answers/index.html).

## Say it back

Why can you never cut the north pole off a magnet?

<details><summary>One possible answer</summary>

Because the magnet is made of loops of current, and a loop has two sides. The field that comes out at the top has to come back in at the bottom. Any piece you cut off is again made of loops.

</details>

::: card
Magnetic moment = current × area. Far away its field falls with the cube of the distance.
:::

## Check yourself

::: quiz
What sits at the north pole of a bar magnet?

- Positive charge. -> A magnet has no net charge at its ends. A charge at rest beside it feels nothing from its field.
- Loose magnetic charge, which you could collect by cutting the end off. -> Nobody has ever found any. Cut the end off and it has two poles again.
- Nothing special. It is where the field lines come out. => They run on through the inside, back to the south end. They never start or stop.
:::

::: quiz
Far from a small loop, on its axis, you double the distance. How strong is the field now?

- A half. -> That is how the field of a long straight wire falls.
- A quarter. -> That is how the field of a single charge falls. A loop is weaker far away, because its two sides pull in opposite senses.
- An eighth. => The far field falls with the cube of the distance.
:::

::: quiz
A bar magnet has no battery. What keeps its field going?

- Its atoms' own electrons, each acting as a tiny loop. => Neighbours cancel inside, and only the edge is left, as if a current ran round it.
- Heat from the room. -> Heat does the opposite: it shakes the small loops out of line.
- A current left over from when it was made, slowly dying. -> Nothing runs down, and nothing has to feed it. It is how the atoms are built.
:::

## Try it on paper

::::: two
::: txt
**1.** A loop of radius 5 cm carries 2 A. How strong is the field at its centre? Compare it with the field of the Earth, about 50 µT.

<details><summary>Worked answer</summary>

$$B=\frac{\mu_0I}{2R}=\frac{4\pi\times10^{-7}\times2}{2\times0.05}=25\ \text{µT}.$$
About half the field of the Earth. That is why useful coils have many turns.

</details>
:::

::: txt
**2.** Now wind 100 turns. What is the magnetic moment, and what is the field on the axis half a metre away?

<details><summary>Worked answer</summary>

$m=NI\pi R^2=100\times2\times\pi\times0.05^2=1.57$ A m². Half a metre is ten radii, so the far rule is good to about 1.5%:
$$B=\frac{\mu_0m}{2\pi z^3}=\frac{2\times10^{-7}\times1.57}{0.5^3}=2.5\ \text{µT}.$$

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 2, [section 12.4](https://openstax.org/books/university-physics-volume-2/pages/12-4-magnetic-field-of-a-current-loop) (field of a loop); volume 3, [section 8.2](https://openstax.org/books/university-physics-volume-3/pages/8-2-orbital-magnetic-dipole-moment-of-the-electron) (one electron going round).
- HyperPhysics, [Magnetic field of a current loop](http://hyperphysics.phy-astr.gsu.edu/hbase/magnetic/curloo.html).
- NIST, [value of the Bohr magneton](https://physics.nist.gov/cgi-bin/cuu/Value?mub).
- Wikipedia, [Electromagnet](https://en.wikipedia.org/wiki/Electromagnet) and [Loudspeaker](https://en.wikipedia.org/wiki/Loudspeaker). Iron in a coil, and a coil that makes sound.
- Industrial Magnetics, [scrap magnets](https://www.magnetics.com/knowledge-center/articles/scrap-magnets-deep-dive). The crane magnet.
- The Naked Scientists, [make your own electromagnet](https://thenakedscientists.com/get-naked/experiments/make-your-own-electromagnet). The nail experiment and its cautions.

## Go further

- **Do:** wind insulated wire many times round an iron nail and touch the bare ends of the wire to one 1.5 V battery of size C or D. The nail picks up paper clips. Let go after a few seconds, because the wire gets hot. Never use a rechargeable battery, a car battery or the mains.
- **Play:** [Magnets and electromagnets](https://phet.colorado.edu/en/simulations/magnets-and-electromagnets), by PhET.
- **Play:** [Magnetostatic fields in 3D](https://www.falstad.com/vector3dm/), by Paul Falstad.
- **Read:** *The Feynman Lectures on Physics*, volume II, [chapter 34](https://www.feynmanlectures.caltech.edu/II_34.html). The magnetism of matter.
