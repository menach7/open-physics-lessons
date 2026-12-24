---
title: A ruler made of light
topic: optical frequency combs
time: 35
needs: a-ring-that-warms-itself light-between-two-mirrors
goals:
- Say how one colour in a ring can make many, without breaking the law of energy.
- Say why the new colours are evenly spaced.
- Use a comb to work out the frequency of a laser.
---

::: lead
Send one colour into a ring and dozens of others can come out, evenly spaced. How does one colour become many?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[A glass ring 1 mm across, with $Q=10^8$. How far the comb reaches is a simple rule, not a simulation, and the heights and the way it fills up are only a sketch. The set-up is a drawing, not to scale.]{.soft}
:::

::: txt
In a small ring the light is very bright. Bright light in glass lets two photons turn into two others.

**Guess first.** One colour goes in. Can a colour with *more* energy per photon come out?

<details><summary>Check your guess</summary>

Yes. One new photon takes a little more, and its partner takes exactly that much less.

</details>

Turn **Power** up past 1. Then make the ring more even.
:::
:::::

## The physics

**Two in, two out.** Two photons of the pump vanish, and two new ones appear: one a step higher in frequency, one the same step lower. Together they carry just what the pump photons had.

**What makes them swap?** Strong light raises the index of the glass a little, at once. Two colours together make a beat, so the index beats too, and a beating index puts new colours on the light that passes. This is the [Kerr effect](../a-ring-that-warms-itself/index.html).

**Why it starts only above a threshold.** The new light leaks out of the ring, as all light there does. Below a certain brightness it leaks faster than it is made.

**Then they make more.** The new colours fit the ring too, so they build up, and take part in the same swap. Each new one sits a whole number of steps from the pump.

::::: two
::: fig
<div id="fig2"></div>

[The curve: how far the ring's own colour is from the even mark. Dashed: half a line width. The same simple rule as above.]{.soft}
:::

::: txt
**Why it stops.** The ring's own colours are not quite evenly spaced, since the index of glass is not the same for every colour, and each colour runs a little deeper or closer to the edge. Far from the pump an even mark misses the ring's colour, and no light can build up there.

New light builds up where the curve is below the dashed line.

**Guess first.** Make the ring four times as even. Is that stretch then four times as wide?

<details><summary>Check your guess</summary>

Only twice. The miss grows as the square of the line number.

</details>

Make the ring more even and watch that stretch grow.
:::
:::::

### Measure a colour

::::: two
::: fig
<div id="fig3"></div>

[Teeth of the comb near 193.4 THz, and a laser whose colour you want.]{.soft}
:::

::: txt
**Why measure a colour so well?** The best clocks tick with light, and a comb is what counts their ticks. A planet tugs its star, so the star's colours shift very slightly to and fro, and the teeth of a comb are marks to see that against. Mostly these combs come from pulsed lasers.

Light swings far too fast for electronics to count. But shine a laser and one tooth on the same detector, and the signal throbs at the difference of their frequencies: the *beat*. That is slow enough to count.

**Guess first.** You know the beat and the number of the nearest tooth. What else do you need?

<details><summary>Check your guess</summary>

The spacing and the offset of the teeth, which are radio frequencies too, and whether the laser is above or below the tooth.

</details>

Find the number of the tooth, and work out the frequency. Then check yourself with the button.
:::
:::::

## The maths

::::: two
::: txt
### 1. Energy

A photon has energy $hf$. Two pump photons become two new ones, so
$$2f_0=f_++f_-.$$

### 2. Even spacing

If $f_+=f_0+\Delta$, then $f_-=f_0-\Delta$. The new colours swap in pairs with the pump and with each other, and every swap keeps the sum. So all of them land on
$$f_0+m\,\Delta,$$
with $m$ a whole number. Here $\Delta=c/(\pi Dn)=65.8$ GHz for a ring of diameter $D=1.0$ mm and $n=1.45$.

### 3. How far it reaches

The ring's own colours are off these marks by about $\tfrac12D_2m^2$. A mark still works while that is less than half a line width:
$$m\approx\sqrt{\text{width}/D_2}.$$
With a width of 1.93 MHz and $D_2/2\pi=1$, 5 or 20 kHz, $m$ is 43, 19 or 9: so 87, 39 or 19 lines.
:::

::: txt
### 4. Flashes

Many evenly spaced colours, all in step, add up to one short flash that goes round the ring. It passes once every $1/\Delta=15.2$ ps. This is the [wave packet](../how-still-waves-move/index.html) again.

### 5. The ruler

Every tooth is at
$$f=f_\text{off}+N\,f_\text{rep},$$
with $N$ a large whole number: 193.4 THz is near tooth number 2939. A laser near tooth $N$ is at that frequency plus or minus the beat. So two radio frequencies and a count give a frequency of light.

### 6. Finding the offset

Double the frequency of tooth $N$ and compare it with tooth $2N$:
$$2(f_\text{off}+Nf_\text{rep})-(f_\text{off}+2Nf_\text{rep})=f_\text{off}.$$
For this the comb must be an *octave* wide: its top at twice the frequency of its bottom.
:::
:::::

### What this picture leaves out

Whether the lines are in step: often they are not. Strong light also moves the ring's colours, and that can hold one short pulse together, a *soliton*. Then the comb reaches much farther than this simple rule says. Combs also come from lasers that make short pulses. The Nobel Prize in Physics 2005, a share of it to John Hall and Theodor Hänsch, was for work with those, not with rings. A loop of light can also feed [its own sound](../light-that-makes-its-own-sound/index.html), in rings too.

## Say it back

Why are the new colours evenly spaced, when the ring's own colours are not quite?

<details><summary>One possible answer</summary>

Each new photon is made with a partner, and the energies must add up to those that vanished. That fixes every new colour at a whole number of equal steps from the pump. The ring only has to have a colour close enough to hold it.

</details>

::: card
Two photons become two others with the same total energy. Do it again and again, and one colour becomes an evenly spaced comb.
:::

## Check yourself

::: quiz
Where do the new colours in the ring come from?

- The ring splits white light, like a prism. -> Only one colour goes in.
- Each pump photon breaks into several smaller ones. -> Some new colours have higher frequencies than the pump.
- Pairs of photons swap energy and keep the total. => One goes up by what the other goes down.
:::

::: quiz
You turn the pump up. What happens to the spacing of the lines?

- It grows with the power. -> The swap fixes even steps whatever the power.
- It stays the same, set by the size of the ring. => More power changes how many lines there are, not their step.
- It becomes uneven. -> Evenness comes from energy, pair by pair.
:::

::: quiz
Why is the comb useful for measuring light?

- Its teeth are at known, evenly spaced frequencies. => Then only a small difference is left to measure.
- It is very bright. -> Brightness does not tell a frequency.
- It contains every colour. -> It contains separate teeth, with gaps between them.
:::

## Try it on paper

::::: two
::: txt
**1.** A ring 2.0 mm across has $n=1.45$. What is the spacing of its comb?

<details><summary>Worked answer</summary>

$\Delta=c/(\pi Dn)$. Twice the diameter gives half the spacing: 32.9 GHz.

</details>
:::

::: txt
**2.** A comb has spacing 10.000 GHz and offset 2.000 GHz. A laser gives a beat of 1.500 GHz above tooth 19 341. What is its frequency?

<details><summary>Worked answer</summary>

$2.000+19\,341\times10.000+1.500$ GHz $=193.4135$ THz.

</details>
:::
:::::

## Sources

- P. Del'Haye and others, [Optical frequency comb generation from a monolithic microresonator](https://arxiv.org/abs/0708.0611) (2007). Evenly spaced colours from one pump in a small glass ring.
- T. Herr and others, [Temporal solitons in optical microresonators](https://arxiv.org/abs/1211.0733) (2012). Pulses held together in such a ring.
- Wikipedia, [Optical clock](https://en.wikipedia.org/wiki/Optical_clock) and [Astro-comb](https://en.wikipedia.org/wiki/Astro-comb). Counting a clock's ticks, and watching stars.
- Nobel Prize outreach, [The Nobel Prize in Physics 2005](https://www.nobelprize.org/prizes/physics/2005/summary/).

## Go further

- **Do:** play two notes a little apart, from two phone tone generators. The loudness throbs at the difference of the two. Bring them together and the throbbing slows to a stop.
- **Read:** Wikipedia, [Frequency comb](https://en.wikipedia.org/wiki/Frequency_comb). The pulsed kind, and self-referencing.
