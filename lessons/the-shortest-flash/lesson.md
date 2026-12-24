---
title: The shortest flash
topic: mode locking
time: 30
needs: which-colours-a-laser-picks how-still-waves-move
goals:
- Say what many colours make when their crests meet.
- Say why a wider band of colours can make a shorter flash.
- Say how often the flash comes out of the laser.
---

::: lead
Clocks that tick at slightly different rates all strike together only now and then. Make the colours of a laser do that, and they give a flash lasting a few millionths of a billionth of a second.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Top left: the laser, not to scale. Top right: some of its colours at one place, at the moment their crests can meet. Below: all of them added, as the light reaches the right mirror, over one trip there and back. The tints only tell the waves apart.]{.soft}
:::

::: txt
A laser holds many [colours that fit](../which-colours-a-laser-picks/index.html), evenly spaced. Each is a steady wave. What you see is their sum.

**Guess first.** You add twenty colours whose crests start at random moments. Is the sum a sharp flash?

<details><summary>Check your guess</summary>

No. It goes up and down without a clear peak. A flash needs the crests to meet.

</details>

Add colours, and switch between random and in step.
:::
:::::

## The physics

**In step: one sharp peak.** At one moment all crests meet and add. A little later they have drifted apart and cancel. The more colours, the higher and narrower the peak.

**Round and round.** The peak runs to and fro between the mirrors. Each time it meets the leaky mirror, a little gets out: one flash for every round trip.

**Keeping them in step** is called *mode locking*. One way is a part inside the laser that lets strong light through more easily than weak, so the laser does best by gathering its light into one flash.

### Cutting in the eye with very little heat

In one kind of operation to mend sight, a thin flap is cut in the front of the eye. A laser with flashes of this kind can make the cut. Each flash, focused into the eye, leaves a tiny bubble, and a row of bubbles parts the flap. The flash is over so fast that the tissue around takes very little heat.

## How short can it be?

::::: two
::: fig
<div id="fig2"></div>

[The shortest flash, shaped like a bell, that a band of colours around 800 nm can make. The bar marks its length.]{.soft}
:::

::: txt
**Guess first.** You want a shorter flash. Do you need a narrower band of colours, or a wider one?

<details><summary>Check your guess</summary>

Wider. Colours far apart drift out of step sooner, so the peak is narrower.

</details>

A *femtosecond*, fs, is a millionth of a billionth of a second. One swing of this light takes 2.7 fs.
:::
:::::

## The maths

::::: two
::: txt
### 1. The sum

Add $N$ equal waves, evenly spaced in frequency and in step. Their strength is
$$\frac{\sin^2(Nx/2)}{\sin^2(x/2)},\qquad x=2\pi\,\Delta f\,t.$$
The peak is $N^2$ and the average $N$: the peak is $N$ times the average. It repeats every $1/\Delta f=2L/c$.
:::

::: txt
### 2. Band and length

For a bell-shaped flash of length $\Delta t$ made of a band $W$ wide,
$$\Delta t\ge\frac{0.441}{W}.$$
In wavelength the band is $\Delta\lambda=\lambda^2W/c$ wide.
Helium-neon, 1.5 GHz wide: about 300 ps at best. Titanium-sapphire, 128 THz wide: about 3.4 fs.

### 3. Numbers for one laser

A band 100 nm wide at 800 nm is 47 THz: at best 9.4 fs, a piece of light 2.8 µm long. In a laser 1.5 m long it holds about 470 000 colours and flashes 100 million times a second. At 1 W on average, each flash then carries 10 nJ, about 1 MW while it lasts.
:::
:::::

### What this picture leaves out

The colours here are all equally strong; real ones are not, which smooths the small ripples beside the peak. The same evenly spaced colours serve as [a ruler made of light](../a-ruler-made-of-light/index.html). Parts of the laser slow some colours more than others, which must be undone to reach the shortest flashes.

## Say it back

How can many steady waves make darkness most of the time and a bright flash now and then?

<details><summary>One possible answer</summary>

Their crests meet at one moment and add to a high peak. Because their rates differ, they soon drift apart and cancel, until the moment comes round again.

</details>

::: card
Many evenly spaced colours with their crests meeting make one sharp flash that runs round the laser. A wider band makes a shorter flash.
:::

## Check yourself

::: quiz
Ten equal colours are in step. The peak is how many times the average?

- 10 => The peak is $N$ times the average.
- 100 -> That is the peak compared with one colour alone.
- 2 -> Ten waves add at the peak.
:::

::: quiz
The laser is made twice as long. The flashes come

- half as often. => The round trip takes twice as long.
- twice as often. -> The flash has farther to go.
- just as often. -> The length sets the round trip.
:::

::: quiz
The same colours with random starting moments give

- the same average strength, with no clear flash. => The energy is spread out in time.
- no light at all. -> The waves do not all cancel.
- a flash half as high. -> There is no single moment when they meet.
:::

## Try it on paper

::::: two
::: txt
**1.** Flashes come out every 12.5 ns. How long is the laser?

<details><summary>Worked answer</summary>

$L=c\,T/2=3\times10^8\times12.5\times10^{-9}/2=1.9$ m.

</details>
:::

::: txt
**2.** How wide a band, in nm at 800 nm, does a flash of 1.0 ps need?

<details><summary>Worked answer</summary>

$W=0.441/1.0\text{ ps}=0.44$ THz. $\Delta\lambda=\lambda^2W/c=0.94$ nm.

</details>
:::
:::::

## Sources

- Wikipedia, [Mode locking](https://en.wikipedia.org/wiki/Mode_locking). Crests in step, the round trip, band and length, how lasers are locked, and the numbers for two lasers.
- Wikipedia, [Ti-sapphire laser](https://en.wikipedia.org/wiki/Ti-sapphire_laser). Flashes of a few femtoseconds.
- Wikipedia, [LASIK](https://en.wikipedia.org/wiki/LASIK). The flap cut with a femtosecond laser.
- EyeWiki, [Femtosecond lasers and LASIK](https://eyewiki.aao.org/Femtosecond_Lasers_and_Laser_Assisted_in_Situ_Keratomileusis_(LASIK)). The bubbles that part the flap.
- Wikipedia, [Laser ablation](https://en.wikipedia.org/wiki/Laser_ablation). Very short flashes and little heat.

## Go further

- **Do:** tap a steady beat with each hand, one a little faster than the other. Notice how your taps fall together now and then.
- **Read:** [How still waves move](../how-still-waves-move/index.html), for more on adding waves.
