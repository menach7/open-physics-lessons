---
title: Why iron remembers
topic: ferromagnetism
time: 30
needs: pulled-in-or-pushed-out
colour: m=violet
goals:
- Say why iron can stay magnetic and copper cannot.
- Describe what happens at the Curie temperature.
- Read a hysteresis loop.
---

::: lead
Stroke a needle with a magnet and it stays magnetic for years. Heat it red hot and it forgets. Nobody tells its atoms what to do. Each one only copies its neighbours.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[A sheet of 5760 tiny magnets, each up (violet) or down (background). They prefer to match their four neighbours, and heat shakes them. Temperature is given as a share of the *Curie temperature*, where the order breaks down, 1043 K for iron. The field comes from the current in the coil; a minus sign turns it round. The set-up is a drawing, and the sheet is a model, not a picture of the bar's atoms.]{.soft}
:::

::: txt
It starts cold and mixed up. Patches form and grow, though no outside field is telling them which way to go.

First make the patches agree: set the field to 1, then back to 0. The average stays near 98%.

**Guess first.** Now heat it slowly past 100%. Does the order fade evenly, or does it break?

<details><summary>Check your guess</summary>

It holds on for a long time and then breaks down quickly near 100%. Above that the patches come and go, and the average is zero.

</details>

Cool it to 70% and choose **sweep the field**. The field now goes up, down and up again.

**One more guess.** When the field is back at zero, is the magnetism back at zero?

<details><summary>Check your guess</summary>

No. It is still almost full. To turn it round, the field has to go well past zero to the other side. The curve makes a loop. That loop is the memory.

</details>
:::
:::::

## The physics

**Copying wins over shaking, or loses.** Lining up saves energy. Heat scatters at random. Below the Curie temperature copying wins and the whole piece agrees. Above it, each atom goes its own way. A material that orders itself like this, as iron does, is a *ferromagnet*.

**Flipping back is costly.** A single atom that turns against its neighbours is pulled straight back. A whole patch has to turn together. Without a strong push that does not happen, so iron stays as it was.

**The neighbours do not hold each other by magnetism.** That force is far too weak. It would be undone at less than one degree above absolute zero, but iron holds until 1043 K. The real cause is quantum mechanical and is called *exchange*. Electrons with matching spins must keep out of each other's way, by the Pauli principle. That lowers their electric repulsion, and in iron it pays to match.

### How the order breaks

::::: two
::: fig
<div id="fig2"></div>
:::

::: txt
The violet curve is the exact result for a flat sheet, found by Lars Onsager and C. N. Yang in the 1940s and 50s. The red one is a simple estimate, derived below. Both agree on the main point: the order ends at a sharp temperature.

| Metal | Curie temperature |
|---|---|
| Cobalt | 1388 K |
| Iron | 1043 K |
| Nickel | 627 K |
| Gadolinium | 293 K |

**What if** you hold a piece of gadolinium in your warm hand? A magnet then hardly holds it. Put it in the fridge and it sticks like iron again.
:::
:::::

## The maths

::::: two
::: txt
### 1. The rule of the game

Give each atom $s=+1$ or $-1$. The energy is
$$E=-J\sum_{\text{neighbours}}s_is_j-h\sum_is_i ,$$
where $J$ is what a matching pair saves and $h$ stands for the outside field. This is the *Ising model*.

### 2. How the computer plays

Pick an atom. Turning it over costs
$$\Delta E=2s\Big(J\sum_{\text{4 neighbours}}s_j+h\Big).$$
If $\Delta E\le0$, do it. If not, do it with chance $e^{-\Delta E/k_BT}$. Between any two arrangements $a$ and $b$ the traffic then balances when
$$P_a\,e^{-(E_b-E_a)/k_BT}=P_b\quad\Rightarrow\quad\frac{P_b}{P_a}=e^{-(E_b-E_a)/k_BT},$$
which is exactly the law of heat.

### 3. A simple estimate

Replace the four neighbours by their average $m$. One atom then feels the field $H=4Jm+h$. It has two states with energies $\mp H$, so its average is
$$m=\frac{e^{H/k_BT}-e^{-H/k_BT}}{e^{H/k_BT}+e^{-H/k_BT}}=\tanh\frac{4Jm+h}{k_BT}.$$
The average has to produce itself.
:::

::: txt
### 4. Where the order ends

With $h=0$, $m=0$ always works. For small $m$, $\tanh x\approx x-x^3/3$. With $k_BT_c=4J$,
$$m=\frac{T_c}Tm-\frac13\Big(\frac{T_c}T\Big)^3m^3 .$$
A second answer $m\neq0$ exists only if $T_c/T>1$. Just below $T_c$ it is
$$m\approx\sqrt{3\,(1-T/T_c)} .$$

### 5. How good is it

The exact answer for the sheet is
$$k_BT_c=\frac{2J}{\ln(1+\sqrt2)}=2.269\,J,\qquad m=\Big[1-\sinh^{-4}\frac{2J}{k_BT}\Big]^{1/8}.$$
The estimate puts $T_c$ too high ($4J$) because it ignores that neighbours wobble together. The figure draws each curve against its own $T_c$.

### 6. It is not magnetism that holds iron

Each iron atom has a moment of about $2.2\,\mu_B=2.0\times10^{-23}$ A m². Two of them in line, 0.25 nm apart, have the energy
$$\frac{\mu_0m^2}{2\pi r^3}=5\times10^{-24}\ \text J=k_B\times0.4\ \text K .$$
The order survives to 1043 K, more than two thousand times higher. If you wanted to make up for it with a real field, you would need
$$B\approx\frac{k_BT_c}{2.2\,\mu_B}=\frac{1.44\times10^{-20}}{2.0\times10^{-23}}\approx700\ \text T .$$
:::
:::::

### What this picture leaves out

Iron is three-dimensional, and its spins can point any way, not just up or down. In a real piece the patches, called *domains*, also have a purpose: they keep the magnet's own field from spilling out. That is why a fresh nail is not a magnet, though every small part of it is. Hard magnets remember well because grains and impurities stop the walls between domains from moving.

## Say it back

Why does a magnet lose its strength when it is heated enough, and why does it not come back by itself as strong as before?

<details><summary>One possible answer</summary>

Heat shakes the spins until they no longer hold each other in line. On cooling they line up again, but in many patches that point different ways and cancel. A field is needed to make the patches agree.

</details>

::: card
Each spin copies its neighbours. Below the Curie temperature the copies win, and iron remembers.
:::

## Check yourself

::: quiz
An ordinary iron nail is not a magnet. Why not?

- Its atoms are not magnetic. -> Each one is. A magnet brought near shows it at once.
- Whole regions of it are magnetic, but they point different ways. => From outside they cancel. A field makes some regions grow at the cost of others.
- It is too cold. -> Cold helps the order. Heat destroys it.
:::

::: quiz
What changes above the Curie temperature?

- The atoms lose their little magnets. -> They keep them. Only the agreement between neighbours is gone.
- The neighbours can no longer hold one another in line. => Heat shakes each one harder than its neighbours hold it.
- The iron melts. -> Iron melts at about 1811 K. It loses its order at 1043 K, still solid.
:::

::: quiz
What makes neighbouring atoms in iron line up?

- The magnetic pull between them. -> It is about two thousand times too weak. It would be beaten by heat at less than one degree above absolute zero.
- The magnetic field of the Earth. -> Iron orders just as well far from the Earth.
- Electric repulsion, together with the rule that no two electrons can be in the same state. => Electrons with the same spin keep out of each other's way, and that can lower the energy.
:::

## Try it on paper

::::: two
::: txt
**1.** Each atom of iron carries $2.2\,\mu_B$, and there are $8.49\times10^{28}$ atoms in a cubic metre. How strong is the field inside fully magnetised iron?

<details><summary>Worked answer</summary>

$M=2.2\times9.27\times10^{-24}\times8.49\times10^{28}=1.73\times10^6$ A/m, so $\mu_0M=2.2$ T. This is why strong electromagnets have iron in them, and why they stop gaining so quickly near 2 T.

</details>
:::

::: txt
**2.** In the simple estimate, $m=\tanh(m/t)$ with $t=T/T_C$. How much magnetism is left at $t=0.97$?

<details><summary>Worked answer</summary>

$m$ is small, so use $\tanh x\approx x-x^3/3$:
$$m=\frac mt-\frac{m^3}{3t^3}\quad\Rightarrow\quad m=t\sqrt{3(1-t)}=0.97\sqrt{0.09}=0.29 .$$
Three hundredths below the limit, almost a third is already back. That is what a square root does.

</details>
:::
:::::

## Sources

- HyperPhysics, [Ferromagnetism](http://hyperphysics.phy-astr.gsu.edu/hbase/Solids/ferro.html).
- Wikipedia, [Curie temperature](https://en.wikipedia.org/wiki/Curie_temperature) (the table) and [Ising model](https://en.wikipedia.org/wiki/Ising_model) (the exact result).
- *The Feynman Lectures on Physics*, volume II, [chapter 36](https://www.feynmanlectures.caltech.edu/II_36.html) and [chapter 37](https://www.feynmanlectures.caltech.edu/II_37.html).
- OpenStax, *University Physics*, volume 2, [section 12.7](https://openstax.org/books/university-physics-volume-2/pages/12-7-magnetism-in-matter).

## Go further

- **Play:** [Ising model](https://physics.weber.edu/schroeder/software/demos/IsingModel.html), by Daniel Schroeder, Weber State University.
- **Read:** [Ferromagnetic materials](https://www.doitpoms.ac.uk/tlplib/ferromagnetic/index.php), University of Cambridge. Domains and real loops.
- **Do:** magnetise a needle with thirty strokes of a magnet, all in the same direction. Float it on a leaf in a bowl of water. Then drop it on a hard floor a few times and try again.
