---
title: Pulled in or pushed out
topic: diamagnetism and paramagnetism
time: 25
needs: turned-or-pulled spin-has-two-answers
colour: B=violet F=red
goals:
- Tell materials that are pulled in from those that are pushed out.
- Say what heat does to each kind.
- Work out how strong a magnet must be to float water.
---

::: lead
Water, wood, copper, you: a strong enough magnet moves them all. Some things are pulled in, others are pushed out. With a very strong magnet, a living frog has floated in the air.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[A small piece of each material above the end of a strong coil. The slider is the strength of the field times how fast it changes with height. The arrows are drawn to the same scale for one material.]{.soft}
:::

::: txt
The coil is below. Water is pushed **up**, away from the strong field. Aluminium is pulled **down**, towards it.

**Guess first.** Can you make water float? What about aluminium?

<details><summary>Check your guess</summary>

Water floats when the push balances its weight. Aluminium never floats above the coil. More field only pulls it down harder.

</details>

**One more guess.** Which of these floats most easily?

<details><summary>Check your guess</summary>

Graphite. It is pushed out about fifty times more strongly than water, so a thin flake of it floats over a few small magnets on a table.

</details>
:::
:::::

## The physics

**Pushed out: every material does this.** Bring a magnet near and the field in the electron clouds changes. As in the copper pipe, small currents arise that work against the change. In an atom nothing slows them down, so they last as long as the field does. They push away from the magnet. This is *diamagnetism*. It is weak, and it does not care about temperature.

**Pulled in: only some do.** If an atom has an electron without a partner, it is a small magnet already. A field turns some of these the same way, and they are pulled in. This is *paramagnetism*. When it is there, it usually wins. Aluminium is pulled in by its free electrons instead, and cooling hardly changes that pull.

**Held together: a very few.** In iron the small magnets hold one another in line. See [Why iron remembers](../why-iron-remembers/index.html).

### The fight with heat

::::: two
::: fig
<div id="fig2"></div>

[A hundred small magnets, each with the strength of one electron spin.]{.soft}
:::

::: txt
Each small magnet wants to follow the field. Heat keeps shaking it.

At room temperature heat wins easily. Even in a field of 1 tesla, 501 out of a thousand point along the field and 499 against it. That small difference is all there is.

**What if** you cool it to near absolute zero? Then they nearly all line up, and more field cannot do any more.

Liquid oxygen is cold and its molecules have two unpaired electrons each. It sticks to a magnet.
:::
:::::

## The maths

::::: two
::: txt
### 1. Small magnets in a field

A spin has two choices: along the field, energy $-\mu_BB$, or against it, $+\mu_BB$. Heat gives them the weights $e^{\pm\mu_BB/k_BT}$. The average along the field, written $\langle\mu\rangle$ for the average of $\mu$ over many tries, is
$$\langle\mu\rangle=\mu_B\,\frac{e^{x}-e^{-x}}{e^{x}+e^{-x}}=\mu_B\tanh x,\qquad x=\frac{\mu_BB}{k_BT}.$$
At 300 K and 1 T, $x=0.0022$.

### 2. Curie's law

For small $x$, $\tanh x\approx x$. With $n$ magnets in each cubic metre,
$$M=n\mu_B\,\frac{\mu_BB}{k_BT},\qquad\chi=\frac{\mu_0M}{B}=\frac{\mu_0n\mu_B^2}{k_BT}.$$
The number $\chi$, the *susceptibility*, says how strongly a material answers the field. Half the temperature, twice the magnetism.

### 3. The force

A piece with volume $V$ gets a moment $m=\chi VB/\mu_0$. In an uneven field it feels
$$F=m\,\frac{dB}{dz}=\frac{\chi V}{\mu_0}\,B\,\frac{dB}{dz}.$$
For $\chi<0$ it points towards the weaker field.
:::

::: txt
### 4. Why everything is pushed out

Turn on a field $B$ through an electron cloud. While it grows, the changing flux through a circle of radius $r$ pushes the charge round:
$$2\pi r\,\mathcal E=-\pi r^2\frac{dB}{dt}\quad\Rightarrow\quad m_e\,\Delta v=\frac{e\,r}{2}\,B .$$
This extra motion is a current with the moment
$$\Delta\mu=-\frac{e\,\Delta v\,r}{2}=-\frac{e^2r^2}{4m_e}\,B .$$
Only the distance from the *field axis* counts, and on average $r^2=\frac23\langle R^2\rangle$, with $R$ the distance from the nucleus. For $n$ atoms per volume with $Z$ electrons each:
$$\chi=-\frac{\mu_0nZe^2}{6m_e}\langle R^2\rangle .$$
No temperature in it, and always negative.

### 5. Floating water

The push balances the weight when
$$\frac{|\chi|}{\mu_0}\,B\,\frac{dB}{dz}=\rho g .$$
For water, $\chi=-9.0\times10^{-6}$ and $\rho=1000$ kg/m³, so $B\,dB/dz=1370$ T²/m. A 16 T magnet can do that, and frogs are mostly water.
:::
:::::

### What this picture leaves out

In metals the free electrons add effects of their own, which this lesson does not work out. Graphite is so strong because its electrons can go round large rings, and only when the field goes straight through its layers. The frog was not harmed. The sum in step 4 gives the right answer only because quantum physics fixes the size of the electron cloud; in purely classical physics the push would cancel exactly.

## Say it back

Why is water pushed out of a strong field, while oxygen is pulled in?

<details><summary>One possible answer</summary>

In water all electrons are paired, so there are no small magnets to turn. Only the currents that fight the change are left, and they push it out. An oxygen molecule has unpaired electrons. They turn along the field, and that pulls it in.

</details>

::: card
Everything is pushed out a little. Unpaired electrons are pulled in, and usually win.
:::

## Check yourself

::: quiz
Which materials react to a magnet?

- Only iron, nickel and cobalt. -> These react hundreds of thousands of times more strongly, or more, so we notice only them.
- All of them. => Most are pushed out so weakly that you need a very strong magnet, or patience, to see it.
- Only metals. -> Water, wood and oxygen react too.
:::

::: quiz
Water is pushed away by the north pole of a strong magnet. What does the south pole do?

- It pulls it in. -> That would happen to a magnet with fixed poles. Here the magnet makes its own opponent.
- It pushes it away too. => The currents always work against the change, whichever pole comes.
- Nothing. -> The two poles act the same way.
:::

::: quiz
You cool a material that is *pulled in* because of unpaired electrons. What happens to the pull?

- It grows. => Heat shakes the small magnets less, so more of them follow the field.
- It gets weaker. -> Cooling helps order. It is heat that spoils it.
- It stays the same. -> That is nearly true for aluminium, whose free electrons do the pulling, and for materials that are pushed out. Here the electrons without partners are small magnets, and heat shakes them.
:::

## Try it on paper

::::: two
::: txt
**1.** In a field of 1.0 T at 300 K, how much larger is the share of spins along the field than against it?

<details><summary>Worked answer</summary>

$$\tanh\frac{\mu_BB}{k_BT}=\frac{9.27\times10^{-24}\times1.0}{1.38\times10^{-23}\times300}=0.0022,$$
so 0.22%: about 501 against 499 in every thousand.

</details>
:::

::: txt
**2.** Water has $3.34\times10^{28}$ molecules per m³ with 10 electrons each, and $\chi=-9.0\times10^{-6}$. How large does this make the electron cloud of a molecule?

<details><summary>Worked answer</summary>

$$\langle R^2\rangle=\frac{6m_e|\chi|}{\mu_0nZe^2}=\frac{6\times9.11\times10^{-31}\times9.0\times10^{-6}}{4\pi\times10^{-7}\times3.34\times10^{29}\times(1.602\times10^{-19})^2}=4.6\times10^{-21}\ \text{m}^2,$$
so $R\approx0.07$ nm. A simple push on a drop of water has measured the size of its molecules.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 2, [section 12.7](https://openstax.org/books/university-physics-volume-2/pages/12-7-magnetism-in-matter).
- Wikipedia, [Magnetic susceptibility](https://en.wikipedia.org/wiki/Magnetic_susceptibility) and [Diamagnetism](https://en.wikipedia.org/wiki/Diamagnetism) (tables of values).
- M. V. Berry and A. K. Geim, [Of flying frogs and levitrons](https://doi.org/10.1088/0143-0807/18/4/012), *European Journal of Physics*, 1997.
- *The Feynman Lectures on Physics*, volume II, [chapter 34](https://www.feynmanlectures.caltech.edu/II_34.html) and [chapter 35](https://www.feynmanlectures.caltech.edu/II_35.html).

## Go further

- **Watch:** [the floating frog](https://en.wikipedia.org/wiki/File:Frog_diamagnetic_levitation.jpg) and other things that floated, on Wikipedia, filmed at the High Field Magnet Laboratory in Nijmegen.
- **Read:** [Magnetic levitation](https://en.wikipedia.org/wiki/Magnetic_levitation), Wikipedia. Why magnets alone cannot float one another, and graphite can.
- **Do:** hang a drinking straw with a grape on each end from a thread. Bring a strong magnet slowly to one grape. It moves *away*, very gently. Try both poles.
