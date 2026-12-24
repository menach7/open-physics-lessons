---
title: A filter that lets more through
topic: polarisation and Malus's law
time: 25
needs:
colour: E=gold I=gold
goals:
- Say why a third filter can bring light back.
- Work out how much light passes any set of filters.
- Compare light and spin.
---

::: lead
Cross two polarising filters and they are black. Now slide a third filter between them. It can only take light away. Yet suddenly you can see through.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Ordinary light comes from the left. The lines on each filter show the direction it lets through. The gold curve is the push of the light on a charge at one moment, and it runs to the right. In ordinary light its direction keeps changing.]{.soft}
:::

::: txt
Start with **two filters**, crossed at 90°. No light gets through.

**Guess first.** Now choose **three filters**. The middle one is slanted. What will happen?

<details><summary>Check your guess</summary>

Light comes through. At 45° it is one eighth of what came in. So the middle filter does not just hold light back.

</details>

**One more guess.** Turn the middle filter until it lines up with the first. And then?

<details><summary>Check your guess</summary>

Black again. The middle filter then changes nothing, and the last one stops everything.

</details>
:::
:::::

## The physics

**Light vibrates sideways.** It can vibrate up and down, left and right, or along any slant in between. In ordinary light all directions are mixed. Light from the blue sky is partly sorted: see [Why the sky is blue](../why-the-sky-is-blue/index.html).

**A filter asks a question.** "Do you vibrate my way?" Light that vibrates partly this way is let through partly. And what comes out now vibrates *exactly* along the filter. The filter has changed it.

**That is the trick.** The slanted filter turns the light a little. The last filter is no longer at right angles to it.

**One photon at a time.** A photon cannot get through in part. It goes through whole or it is stopped, with a chance that depends on the angle. Then everything looks just like the three magnets in [Spin has only two answers](../spin-has-two-answers/index.html). Light and spin follow the same rule.

### In a calculator screen

The dark numbers on a calculator are places where light is stopped. The screen has two crossed filters with a thin layer of long molecules between them, twisted by a right angle from one filter to the other. The twist turns the light, so it passes both. A small voltage pulls the molecules out of the twist. The light is no longer turned, the second filter stops it, and that spot goes dark. Flat LCD screens also switch dot by dot between two filters, though many turn their molecules in another way.

**Notice it.** Look at a flat screen through polarising sunglasses and tilt your head. At one slant many screens go black.

### Turning light without loss

::::: two
::: fig
<div id="fig2"></div>
:::

::: txt
Each filter in the middle loses some light.

**Guess first.** Start with light that already vibrates upright. Turn it by 90° in many small steps, with many filters. Does more get through with more filters, or less?

<details><summary>Check your guess</summary>

More: it loses *less*. With 24 filters nine tenths come through. With endless filters, all of it would, and the light would have turned by a right angle.

</details>

**What if** the slices were thin layers of twisted molecules? The light would simply follow the twist.
:::
:::::

## The maths

::::: two
::: txt
### 1. Malus's rule

Light vibrates along a direction, with strength $E$. A filter turned by $\theta$ lets through the part $E\cos\theta$. Brightness goes as the square:
$$I=I_0\cos^2\theta .$$
In ordinary light all angles are equally common. The average of $\cos^2$ is $\frac12$, so the first filter passes half.

### 2. Three filters

Middle at $\alpha$, last at 90°:
$$\frac{I}{I_0}=\frac12\cos^2\alpha\,\cos^2(90°-\alpha)=\frac12\cos^2\alpha\sin^2\alpha=\frac18\sin^2 2\alpha .$$
The best is $\frac18$, at 45°.

### 3. Many small steps

Light that vibrates upright meets $N$ filters, each turned by $90°/N$ from the last:
$$\left(\cos\frac{\pi}{2N}\right)^{2N}\approx1-\frac{\pi^2}{4N}\longrightarrow1 .$$
:::

::: txt
### 4. One photon

A photon has two basic states, $|H\rangle$ and $|V\rangle$, lying and upright. ($|H\rangle$, read *ket H*, is only a name for a state: see [how to read such signs](../a-name-for-a-state/index.html).) Any other is a mix:
$$|\theta\rangle=\cos\theta\,|V\rangle+\sin\theta\,|H\rangle .$$
Two are enough, even though a filter can be turned to any angle: every slant is a mix of these two. A filter at angle $\alpha$ passes it with the chance
$$|\langle\alpha|\theta\rangle|^2=\cos^2(\alpha-\theta) .$$
Here $\langle\alpha|\theta\rangle$ is the *overlap* of the two states, a number that says how alike they are.

### 5. Light and spin

For a spin the chance is $\cos^2\frac\theta2$, with *half* the angle. For light, "opposite" means 90° apart. For a spin it means 180°. Otherwise the two are the same.

### 6. Light from a lake

Light reflected from water or glass is partly sorted by direction. At one angle, the light that vibrates in the upright plane is not reflected at all. There the reflected ray and the ray in the water are at right angles, and
$$\tan\theta_B=n .$$
For water this is 53°. Sunglasses with upright filters take away that glare.
:::
:::::

### What this picture leaves out

Real filters are not perfect. Even along the right direction they lose about a tenth. Light can also vibrate in circles, when the two parts are a quarter of a wave out of step. That comes in [One crystal, two speeds](../one-crystal-two-speeds/index.html).

## Say it back

How can adding a filter let *more* light through?

<details><summary>One possible answer</summary>

A filter does not only stop light. What gets through it vibrates along the filter's own direction. The slanted filter turns the light part of the way, so the last filter is no longer at right angles to it and lets some of it pass.

</details>

::: card
A filter does not just choose light. It changes what it lets through.
:::

## Check yourself

::: quiz
Light vibrating upright meets a filter at 45°. What comes out?

- Half the light, still vibrating upright. -> Half is right. But what comes out always vibrates along the filter.
- Half the light, vibrating at 45°. => The filter lets through the part along its own direction.
- All of it, turned to 45°. -> Only the part that already vibrates that way passes. The rest is stopped.
:::

::: quiz
A single photon meets a filter at 45°. What happens?

- Half of the photon goes through. -> Nobody has ever caught half a photon. A detector clicks once or not at all.
- It goes through whole, or it is stopped, with equal chance. => Many photons together then give half the brightness.
- It always goes through, but weaker. -> A weaker photon would have another colour. The colour does not change.
:::

::: quiz
A filter can be turned to any angle. How many basic states of polarisation does a photon need?

- Endlessly many, one for each angle. -> Each slant is a mix of the same two. This puzzles many students, who have no trouble with "up" and "down" for a spin.
- Two. => Every other one, slanted or round, is a mix of these two.
- Three, one for each direction of space. -> Light does not vibrate along the way it travels, so one direction drops out.
:::

## Try it on paper

::::: two
::: txt
**1.** Ordinary light passes two filters that are 30° apart. How much comes out?

<details><summary>Worked answer</summary>

The first passes half. The second passes $\cos^2 30°=0.75$ of that. Together 37.5%.

</details>
:::

::: txt
**2.** At which height of the Sun is its glare on a calm lake ($n=1.333$) removed best by sunglasses?

<details><summary>Worked answer</summary>

$\tan\theta_B=1.333$ gives $\theta_B=53.1°$ from the upright line. The Sun is then $90°-53.1°=36.9°$ above the horizon.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 3, [section 1.7](https://openstax.org/books/university-physics-volume-3/pages/1-7-polarization).
- HyperPhysics, [Polarization by a filter](http://hyperphysics.phy-astr.gsu.edu/hbase/phyopt/polcross.html).
- Wikipedia, [Twisted nematic field effect](https://en.wikipedia.org/wiki/Twisted_nematic_field_effect). How a twisted layer between two filters switches a spot dark.
- All About Vision, [Polarized sunglasses and LCD screens](https://www.allaboutvision.com/eyewear/sunglasses/lenses/polarized-lenses-and-lcd-screens/). Why a screen can look black, and that turning it helps.
- *The Feynman Lectures on Physics*, volume I, [chapter 33](https://www.feynmanlectures.caltech.edu/I_33.html).
- C. Singh and E. Marshman, [Review of student difficulties in upper-level quantum mechanics](https://arxiv.org/abs/1504.02056), 2015. Why step 4 says that two states are enough.

## Go further

- **Play:** [QuVis](https://www.st-andrews.ac.uk/physics/quvis/), University of St Andrews. Single photons and polarisers.
- **Watch:** [Quantum physics I](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/), MIT, Barton Zwiebach. The first lectures use photons and polarisers.
- **Do:** look at a phone or laptop screen through polarising sunglasses and turn your head. Then hold clear sticky tape between them and see colours appear.
