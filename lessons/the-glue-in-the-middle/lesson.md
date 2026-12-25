---
title: The glue in the middle
topic: the strong force and binding energy
time: 25
needs: something-hard-in-the-middle
goals:
- Say what holds a nucleus together against the push of its protons.
- Tell why heavy nuclei need extra neutrons.
- Read the curve that shows why joining and splitting can both give energy.
---

::: lead
Protons push each other away, hard. So why does a nucleus not burst?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Left: a nucleus of your choosing. The balls are only a picture. Right: how much holds each proton or neutron, and how much the push and an uneven mix take away, worked out with a formula that is poor for the lightest nuclei. Pairs of protons, and of neutrons, hold a little better still, and the last bar counts that too.]{.soft}
:::

::: txt
Hold two strong magnets with like poles facing, and wrap them in sticky tape. The magnets push apart, and the tape holds them. But the tape works only while they touch.

A nucleus has such a tape: the *strong force*. It pulls protons and neutrons together, far harder than the protons push apart, but it reaches no further than about the width of a proton. We call both kinds of ball the *parts* of a nucleus.

**Guess first.** You make a nucleus of 30 protons and no neutrons. Does the glue hold it?

<details><summary>Check your guess</summary>

No. The push takes 6.6 of the glue's 10.0 MeV, and a second cost is far larger: a nucleus of one kind only. Protons and neutrons [fill their places two by two](../no-two-alike/index.html), so with no neutrons the protons must take high places. That costs 23.7.

</details>

Build some. Start with carbon, 6 and 6.
:::
:::::

## The physics

**The glue is short.** Each part holds only the parts that touch it. So the glue for each part stays much the same, however large the nucleus grows.

**The push is long.** Every proton pushes all the others. Each new proton meets more of them, so large nuclei need extra neutrons, and at last nothing holds them for long. That is why the table of elements ends.

**A mix holds best.** Light nuclei hold best with as many neutrons as protons. In heavy ones the push shifts the balance towards more neutrons.

**Binding energy.** The energy you would have to pay to take a nucleus apart is its *binding energy*. It is not stored inside, waiting to come out: a nucleus that holds better has *less* energy than its parts apart. It is counted in *MeV*, million electron volts, about a million times the energy in one chemical step of one atom.

::::: two
::: fig
<div id="fig2"></div>

[How hard each part is held, against the size of the nucleus. The line is the formula, with the best number of protons for each size. The dots are measured nuclei.]{.soft}
:::

::: txt
**Guess first.** Which holds its parts hardest: helium, iron or uranium?

<details><summary>Check your guess</summary>

Iron. The curve rises from the light nuclei to a top near iron and nickel, and then falls.

</details>

Slide along the curve and find its top.

### Where it is used

A power station that splits uranium moves from the far right of the curve towards the top. The Sun, which joins hydrogen into helium, moves from the far left. Both end with parts held harder, and the difference comes out as energy.
:::
:::::

## The maths

::::: two
::: txt
### 1. A formula for the whole table

With $A$ parts, $Z$ of them protons, the binding energy in MeV is close to
$$B=15.75A-17.8A^{2/3}-0.711\frac{Z(Z-1)}{A^{1/3}}-23.7\frac{(A-2Z)^2}{A}\pm\frac{11.18}{\sqrt A}.$$
The first term is glue, one share for each part. The second takes back the glue that parts on the surface miss. The third is the push of every proton on every other. The fourth is the cost of an uneven mix: protons and neutrons [fill their places two by two](../no-two-alike/index.html), and a lopsided nucleus must use higher ones. The last is a small bonus when both numbers are even, and a cost when both are odd. With one even and one odd it is nothing.

### 2. How hard is the push?

Two protons $r=2$ fm apart push with
$$F=\frac{ke^2}{r^2}=58\ \text{N},$$
the weight of a 6 kg bag, on a thing that weighs $1.7\times10^{-27}$ kg.
:::

::: txt
### 3. Try it on real nuclei

For each part, the formula and the measured value in MeV:

| Nucleus | Formula | Measured |
|---|---|---|
| iron-56 | 8.85 | 8.79 |
| uranium-235 | 7.64 | 7.59 |
| lead-208 | 7.86 | 7.87 |
| helium-4 | 5.7 | 7.07 |

The number after a name counts the parts.

It does well for heavy nuclei and fails for helium, which is held much harder than a drop of so few parts would be.
:::
:::::

### What this picture leaves out

The formula treats the nucleus like a drop of liquid. It misses the shells inside, which make some numbers of protons and neutrons hold specially well. It says how hard a nucleus is held, not how long it lasts: many that hold well still change in time. And the balls are not little balls, nor do they sit still.

## Say it back

Why can both joining and splitting give energy?

<details><summary>One possible answer</summary>

Parts are held hardest in middle-sized nuclei, near iron. Light nuclei that join, and heavy ones that split, both end nearer that top, and what they gain in binding comes out.

</details>

::: card
The strong force holds only neighbours. The push of the protons reaches all the way across. Binding is hardest near iron, so joining light nuclei and splitting heavy ones both give energy.
:::

## Check yourself

::: quiz
Why do heavy nuclei have more neutrons than protons?

- Neutrons add glue without adding push. => The push grows with every pair of protons, so extra neutrons help.
- Neutrons are heavier and weigh the nucleus down. -> Weight plays no part in what holds it.
- Neutrons pull the protons with an electric force. -> A neutron has no charge.
:::

::: quiz
The binding energy of a nucleus is

- what you would pay to take it apart. => It is energy the nucleus does not have, compared with its parts.
- energy stored inside it, ready to use. -> Taking it apart costs energy, it does not give it.
- the energy of the push of its protons. -> The push works against binding.
:::

::: quiz
Two protons are 4 fm apart instead of 2 fm. Their push is

- a quarter as strong. => It falls as one over the distance squared.
- half as strong. -> The distance counts twice over.
- gone. -> The electric push reaches far. It is the glue that stops.
:::

## Try it on paper

::::: two
::: txt
**1.** How hard do two protons 4 fm apart push each other?

<details><summary>Worked answer</summary>

Twice as far, a quarter as hard: $58/4\approx$ **14 N**.

</details>
:::

::: txt
**2.** By the formula, each part of lead-208 is held with 7.86 MeV. What would it cost to take the whole nucleus apart?

<details><summary>Worked answer</summary>

$208\times7.86\approx$ **1630 MeV**.

</details>
:::
:::::

## Sources

- Wikipedia, [Semi-empirical mass formula](https://en.wikipedia.org/wiki/Semi-empirical_mass_formula). The formula, these five numbers (Rohlf's set), and where it fails.
- Wikipedia, [Nuclear force](https://en.wikipedia.org/wiki/Nuclear_force). How far the glue reaches.
- NIST, [Atomic weights and isotopic compositions](https://physics.nist.gov/cgi-bin/Compositions/stand_alone.pl). The atomic masses from which the measured values are worked out.
- NIST, [neutron mass](https://physics.nist.gov/cgi-bin/cuu/Value?mnu). The other number needed for that.

## Go further

- **Do:** put small drops of water on a plate and nudge two together. They join into one with less surface, as the second term of the formula says parts prefer.
- **Play:** [Build a nucleus](https://phet.colorado.edu/en/simulations/build-a-nucleus), by PhET. Add protons and neutrons and see which nuclei last.
