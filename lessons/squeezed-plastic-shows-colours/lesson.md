---
title: Squeezed plastic shows colours
topic: photoelastic effect
time: 25
needs: stretch-squeeze-and-slide a-filter-that-lets-more-through
goals:
- Say why a stretched or squeezed clear solid can let light past crossed filters.
- Say why the light comes out coloured, and when it stays dark.
- Work out the stress from the number of dark lines.
---

::: lead
Look at a white computer or phone screen (LCD) through polarised sunglasses, and turn the screen or your head until it goes dark: its light is already polarised, so these are two crossed filters. Hold a clear plastic fork in between, and it lights up in colours. What does the plastic add?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Left: a clear ruler held at its ends and bent, between two filters that are crossed. Its colours are worked out from the stress in each thin strip. Right: a sketch of one small block, with its change of shape drawn far too large.]{.soft}
:::

::: txt
The two filters are crossed: the second stops what the first lets through. Between them is a clear ruler. Its ends are bent down, so its top is stretched and its bottom squeezed. The force that the parts of a solid then put on each other is called *stress*. It is counted in MPa: millions of newtons on each square metre. Bend the ruler more, and watch.

**Guess first.** Turn the filters so that one lies along the ruler and one across it. What is left?

<details><summary>Check your guess</summary>

Nothing. The ruler is stretched and squeezed along its length. Light swinging along or across that direction goes through unchanged, and the second filter stops it.

</details>

**One more guess.** The same turning push at the ends, now on a glass ruler. Brighter or darker?

<details><summary>Check your guess</summary>

Much darker. For the same stress, glass answers about 28 times more weakly than this plastic. (Glass is also far stiffer, so it would hardly curve: the picture draws its bend too large.)

</details>
:::
:::::

## The physics

**A squeeze makes two speeds.** A clear plastic is a tangle of long molecules. Glass is a network of atoms in no regular order. Both look the same in every direction, so light has one speed. Stretch or squeeze them and that changes: light swinging along the stretch now goes at a slightly different speed from light swinging across it. It behaves like the crystal in [One crystal, two speeds](../one-crystal-two-speeds/index.html).

**Out of step.** The first filter sends the light in swinging at 45° to the stretch. That swing is two swings together, one along and one across. They travel at different speeds and come out out of step. Added up again, they no longer swing the same way as before, so part of the light passes the second filter.

**Why colours.** White light is many colours, and each has its own wavelength. A delay of one whole wave for green is less than a whole wave for red. After a whole wave a colour is as it started, and the crossed filter stops it. White without green looks purple.

### Checking car windows

Side and rear windows of cars are often *tempered* glass. The hot pane is cooled quickly, which leaves its surfaces squeezed and its inside stretched. This locked-in stress makes the pane strong, and makes it break into small blunt pieces.

Stress shows in polarised light. Glass makers measure it that way to check a tempered pane without breaking it. You can often see its pattern in a car window through polarised sunglasses.

### One spot, three colours

::::: two
::: fig
<div id="fig2"></div>

[One spot of the plastic ruler, with the filters at 45° to the stretch. The curves are for blue (450 nm), green (550 nm) and red (650 nm). The square shows the colour of white light after it.]{.soft}
:::

::: txt
Raise the stress at one spot and follow the three colours. Each goes from dark to bright and back, and red is the slowest.

**Guess first.** At which stress does green first go dark again: before or after red?

<details><summary>Check your guess</summary>

Before. Green has the shorter wave, so a smaller delay makes a whole wave of it.

</details>

Now find a stress where green is stopped and the other two get through.
:::
:::::

## The maths

::::: two
::: txt
### 1. The stress-optic law

The difference of the two indices grows with the difference of the two main stresses:
$$\Delta n=C\,(\sigma_1-\sigma_2).$$
$C$ belongs to the material: $78\times10^{-12}$ per pascal for polycarbonate and $2.75\times10^{-12}$ for a soda-lime glass, in size. A stress is in pascals, newtons on each square metre; a million of them is 1 MPa.

### 2. How much gets through

In a thickness $t$ one swing falls behind by $\Delta n\,t$. With crossed filters at an angle $\alpha$ to the main stresses, the share that gets through is
$$\sin^{2}2\alpha\;\sin^2\!\frac{\pi C(\sigma_1-\sigma_2)t}{\lambda}.$$
:::

::: txt
### 3. One whole wave

For 550 nm and $t=3$ mm, $C\sigma t=\lambda$ gives $\sigma=2.35$ MPa in polycarbonate. In the glass it takes 66.7 MPa.

### 4. The bent ruler

Bending stretches one edge and squeezes the other, with
$$\sigma=\sigma_{max}\,\frac{y}{h/2},\qquad\sigma_{max}=\frac{6M}{th^2},$$
where $y$ is the height above the middle and $M$ the bending moment, the turning push at each end. With $h=30$ mm, $t=3$ mm and $M=4.23$ N m, $\sigma_{max}=9.40$ MPa: four whole waves at each edge. The middle line, with no stress, stays dark.
:::
:::::

### What this picture leaves out

The filters only feel the *difference* of the two main stresses: an equal squeeze from all sides stays dark. In a real part the directions of the stress change from place to place, and dark bands also appear where they line up with a filter. $C$ changes a little with colour. A new ruler often shows colours unbent: stress frozen into it when it was moulded.

## Say it back

Why does a bent ruler between crossed filters show coloured stripes?

<details><summary>One possible answer</summary>

Stretch and squeeze give the plastic two speeds of light. The two swings come out out of step, so some light passes the second filter. The delay grows towards the edges and matters differently for each colour.

</details>

::: card
A squeezed clear solid splits light into two speeds. Between crossed filters its colours show how large the stress difference is.
:::

## Check yourself

::: quiz
Why is the middle line of the bent ruler dark?

- No light reaches the middle. -> The lamp lights the whole ruler alike.
- It is neither stretched nor squeezed, so it has one speed. => The second filter then stops all of it.
- The two filters touch there. -> The filters are the same all over.
:::

::: quiz
A block is squeezed equally from every side. Between crossed filters it is

- dark. => The two main stresses are equal, so there is no difference in speed.
- bright white. -> That needs two different speeds.
- coloured. -> Colours need a difference between the two main stresses.
:::

::: quiz
Green light comes out one whole wave apart at a spot. There, green is

- at its brightest. -> A whole wave apart is the same as in step.
- stopped. => The light swings as it did when it left the first filter.
- turned into red. -> The colour of a wave does not change.
:::

## Try it on paper

::::: two
::: txt
**1.** A glass 10 mm thick has $C=2.77\times10^{-12}$ per pascal and a stress difference of 5.0 MPa. How far apart do the swings come out, and what share of 550 nm light passes, with filters at 45°?

<details><summary>Worked answer</summary>

$C\sigma t=2.77\times10^{-12}\times5.0\times10^6\times0.010=139$ nm. The share is $\sin^2(\pi\times139/550)=0.51$.

</details>
:::

::: txt
**2.** A polycarbonate bar is 6 mm thick. At what stress does the first dark line of 550 nm light now appear?

<details><summary>Worked answer</summary>

One whole wave: $\sigma=\lambda/(Ct)=550\times10^{-9}/(78\times10^{-12}\times0.006)=1.18$ MPa. Twice the thickness needs half the stress.

</details>
:::
:::::

## Sources

- Wikipedia, [Photoelasticity](https://en.wikipedia.org/wiki/Photoelasticity). The stress-optic law and what is seen.
- DoITPoMS, University of Cambridge, [Photoelasticity](https://www.doitpoms.ac.uk/tlplib/photoelasticity/activities.php). $C$ for polycarbonate.
- SCHOTT, [B 270 technical details](https://www.schott.com/en-gb/products/b-270/technical-details). $C$ for a soda-lime glass.
- Wikipedia, [Tempered glass](https://en.wikipedia.org/wiki/Tempered_glass). Car windows, and seeing their strain with a polariser.
- H. B. Spencer, [US patent 3,520,608](https://patents.google.com/patent/US3520608A/en). Testing toughened glass for vehicle windows with polarised light.

## Go further

- **Do:** show a white area on a computer or phone screen (LCD). Hold clear plastic cutlery in front of it and look through polarised sunglasses, tilting your head. Press the two ends of a fork together and watch.
- **Read:** [Introduction to photoelasticity](https://www.doitpoms.ac.uk/tlplib/photoelasticity/index.php), by DoITPoMS.
