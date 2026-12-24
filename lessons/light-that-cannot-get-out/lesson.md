---
title: Light that cannot get out
topic: total internal reflection
time: 25
needs: why-glass-splits-colours
goals:
- Work out the angle beyond which light is trapped.
- Say what is just outside the glass when all the light is reflected.
- Predict what a second piece of glass does.
---

::: lead
Dive into a pool, look up at a slant, and the surface turns into a perfect mirror. There is no silver on it. The light simply has no way out. And yet it reaches a little past the surface to check.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Light in glass meets the surface from below: the wave itself, drawn as a narrow beam on a picture about 10 micrometres wide. Violet and blue are its two directions of swing. Past the limit, what is left outside only runs along the surface and dies away within a wavelength.]{.soft}
:::

::: txt
Tilt the light slowly from straight up.

**Guess first.** The ray outside lies down more and more. What happens when it lies flat along the surface?

<details><summary>Check your guess</summary>

Beyond that there is no ray outside at all. From 41.8° on, all the light stays in the glass. A bathroom mirror loses about a tenth of the light. This one loses nothing.

</details>

Stay at 45° and choose **a second piece of glass** above.

**One more guess.** The two pieces do not touch. Can light get across the gap?

<details><summary>Check your guess</summary>

Yes, if the gap is thinner than a wavelength. The light that "only reaches out to check" finds glass on the other side and carries on.

</details>
:::
:::::

## The physics

**Too slanted to leave.** In air the crests are further apart than in glass. Along the surface they have to match. Past a certain slant, even a ray lying flat cannot match any more. All the light turns back in: this is *total internal reflection*.

**But the field does not stop dead.** Just outside the surface there is still light, which fades within a fraction of a wavelength. It carries no energy away. It is called an *evanescent* wave, which means "vanishing".

**It is the twin of tunnelling.** An electron at a wall that is too high for it also fades instead of stopping. If the wall is thin, some of it gets through. The maths is the same, line for line. See [Through the wall](../through-the-wall/index.html).

### Touch it

::::: two
::: fig
<div id="fig2"></div>

[How much light crosses the gap between two pieces of glass. A ridge of a finger touches: gap zero, the light goes out. A valley leaves a wide gap: the light stays in.]{.soft}
:::

::: txt
Hold a glass of water and look down through the surface at the inner side. It looks like silver, and your fingers behind it have disappeared. Now press with a wet finger. You see your **fingerprint**: the ridges touch the glass and take light out of it, the valleys do not.

Many fingerprint scanners work like this.

**What if** the light has to go round corners for thousands of kilometres? An optical fibre does this. Its core has a slightly higher index than its coat, so light that travels almost straight along it never gets out.
:::
:::::

## The maths

::::: two
::: txt
### 1. The limit

Bending at the surface obeys $n\sin\theta=\sin\theta_t$. The angle outside reaches $90^\circ$ when
$$\sin\theta_c=\frac1n .$$
For glass with $n=1.5$, $\theta_c=41.8^\circ$. For water it is $48.6^\circ$, for diamond ($n=2.42$) only $24.4^\circ$. A diamond traps light well, and this is half of its sparkle.

### 2. What is outside, past the limit

Let the surface be $z=0$ and $k_0=2\pi/\lambda$. The wave outside must keep step with the one inside along the surface, so $k_x=nk_0\sin\theta$. In air $k_x^2+k_z^2=k_0^2$, so
$$k_z^2=k_0^2(1-n^2\sin^2\theta)<0 .$$
Write $k_z=i\kappa$. The field is
$$E\propto e^{ik_xx}\,e^{-\kappa z},\qquad\kappa=k_0\sqrt{n^2\sin^2\theta-1}.$$

### 3. How far it reaches

It falls to $1/e$ at
$$\frac1\kappa=\frac{\lambda}{2\pi\sqrt{n^2\sin^2\theta-1}} .$$
Red laser light (633 nm) in glass at $45^\circ$: $\sqrt{1.125-1}=0.354$, so the depth is 285 nm.
:::

::: txt
### 4. Why nothing is lost

Match the field and its slope at $z=0$ (light polarised along the surface). With $k_1=nk_0\cos\theta$ inside,
$$1+r=t,\qquad ik_1(1-r)=-\kappa t\quad\Rightarrow\quad r=\frac{k_1-i\kappa}{k_1+i\kappa}.$$
Top and bottom have the same size, so $|r|^2=1$. All of it comes back, only shifted in phase.

### 5. A second piece of glass

Now the field in the gap is a mix of $e^{-\kappa z}$ and $e^{+\kappa z}$. Matching at both faces, a distance $d$ apart, gives
$$T=\left[1+\left(\frac{k_1^2+\kappa^2}{2k_1\kappa}\right)^2\sinh^2\kappa d\right]^{-1}.$$
Compare it with the electron and its wall: it is the same formula, with the same letters.

### 6. Numbers

Glass at $45^\circ$, 633 nm. The bracket squared is 2.78.

- Gap 100 nm: $\kappa d=0.351$, $T=74\%$.
- Gap 633 nm: $\kappa d=2.22$, $T=1.7\%$.

### 7. A fibre

Core 1.450, coat 1.445. The limit is $\arcsin(1.445/1.450)=85.2^\circ$, so rays up to $4.8^\circ$ from the axis are kept.
:::
:::::

### What this picture leaves out

The figures use light polarised along the surface. For the other polarisation the numbers differ (at 45° up to 2.5 times as much gets across), but the limit is the same. A real beam is also not infinitely wide, and it comes back shifted sideways by about a wavelength, as if it had gone a little way outside.

## Say it back

If all the light is reflected, how can a finger on the *outside* of the glass change anything?

<details><summary>One possible answer</summary>

The light reaches a fraction of a wavelength past the surface before it turns back. Normally nothing is there. A finger that touches the glass is inside this thin layer. It lets the light go on instead of fading, so less comes back.

</details>

::: card
Past the critical angle all the light turns back, but it reaches a fraction of a wavelength outside first.
:::

## Check yourself

::: quiz
Can light going from air *into* glass be totally reflected?

- Yes, if it comes in flat enough. -> It is reflected strongly, but some always gets in.
- No. => Going into the slower material it bends towards the upright line, so there is always a direction for it to take.
- Only red light. -> The colour changes the numbers a little, not the rule.
:::

::: quiz
The light is totally reflected inside the glass. What is just outside?

- Nothing at all. -> The field cannot stop dead at the surface.
- A weak beam going away. -> Then the reflection would not be total. No energy leaves.
- A field that fades within a fraction of a wavelength. => It hugs the surface and carries nothing away, unless something comes close enough to catch it.
:::

::: quiz
Light is trapped in a piece of glass. You bring a second piece very close, without touching. What happens?

- Nothing, until they touch. -> The field reaches a little way out of the glass, so a small gap is enough.
- Some of the light crosses, and more as the gap shrinks. => The second piece catches the field before it has faded, and light runs on in it.
- All of it crosses, at any distance. -> A wavelength or so away, hardly any does.
:::

## Try it on paper

::::: two
::: txt
**1.** A diver is 2.0 m below calm water ($n=1.333$). How wide is the round window of sky?

<details><summary>Worked answer</summary>

The edge is at $\arcsin(1/1.333)=48.6°$. The radius is $2.0\tan48.6°=2.3$ m, so the window is 4.5 m across.

</details>
:::

::: txt
**2.** In a glass fibre 10 km long ($n=1.450$ inside, 1.445 outside), one ray goes straight and another bounces at the limiting angle. How much later does the second one arrive?

<details><summary>Worked answer</summary>

The bouncing ray travels longer by the factor $1/\sin\theta_c=1.450/1.445$, so 0.35% more. The straight one takes $10^4\times1.45/(3.00\times10^8)=48.3$ µs. The delay is $0.167$ µs. Pulses closer together than this would run into one another, which is why long lines use fibres too thin for a second path.

</details>
:::
:::::

## Sources

- OpenStax, *University Physics*, volume 3, [section 1.4](https://openstax.org/books/university-physics-volume-3/pages/1-4-total-internal-reflection).
- HyperPhysics, [Total internal reflection](http://hyperphysics.phy-astr.gsu.edu/hbase/phyopt/totint.html).
- Wikipedia, [Total internal reflection](https://en.wikipedia.org/wiki/Total_internal_reflection). Has the fading wave and the second prism.

## Go further

- **Play:** [Bending light](https://phet.colorado.edu/en/simulations/bending-light), by PhET. Start the light in glass or water.
- **Play:** [Ripple tank](https://www.falstad.com/ripple/), by Paul Falstad. Choose total internal reflection from the list.
- **Read:** R. Fitzpatrick, [Oscillations and waves](https://farside.ph.utexas.edu/teaching/315/Waveshtml/index.html).
