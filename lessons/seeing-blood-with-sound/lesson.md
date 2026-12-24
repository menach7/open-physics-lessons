---
title: Seeing blood with sound
topic: photoacoustic imaging and gas sensing
time: 25
needs: light-you-can-hear
goals:
- Say why sound can draw a sharper picture than light, a few centimetres into the body.
- Say how several detectors find where a sound began.
- Say how two colours of light read the oxygen in blood.
---

::: lead
Hold a torch behind your fingers: the light comes through red and blurred. Sound goes through flesh almost straight. So let light do the finding and sound do the drawing.
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[Left: an arm in water, with light from above and a ring of detectors that hear. Right: one place in the arm, enlarged, and below it the screen, which adds up every detector's arcs. Seen as a flat slice.]{.soft}
:::

::: txt
A flash of light goes into the arm. It blurs, but it still reaches the blood, and every vessel gives a [click](../light-you-can-hear/index.html).

A detector knows only when a click arrived, so only how far away it began. That could be anywhere on an arc.

**Guess first.** With one detector, what does the screen show?

<details><summary>Check your guess</summary>

Only arcs. It knows the distances, not the directions.

</details>

**One more guess.** With two detectors, how many places can one pair of arcs cross?

<details><summary>Check your guess</summary>

Two. A third detector is needed to say which.

</details>
:::
:::::

## The physics

**Light blurs, sound does not.** Within about a millimetre of skin, light has been knocked about so often that it forgets its direction. The sound from the vessels is scattered hundreds of times less.

**Arcs cross where the sound began.** Draw every detector's arcs and add them. Where many cross, the colour on the screen is strongest: there is a vessel. This is *photoacoustic imaging*.

**Two colours read the oxygen.** Blood that carries oxygen and blood that has given it up swallow colours differently. Flash once in each of two colours and compare the loudness.

::::: two
::: fig
<div id="fig2"></div>

[One vessel flashed with 750 and with 850 nm, both just beyond red. Left: how loud each click is. Right: their ratio for blood with more or less oxygen. The same light is taken to reach the vessel in both colours.]{.soft}
:::

::: txt
**Guess first.** A vessel clicks louder at 750 nm than at 850 nm. Does it hold much oxygen or little?

<details><summary>Check your guess</summary>

Little. Without oxygen, blood swallows more at 750 nm; with it, more at 850 nm.

</details>

Now set the oxygen for an artery, and then for a vein.
:::
:::::

### Finding small vessels

A tumour grows new small blood vessels to feed itself. Light and sound together can show them a few centimetres under the skin, and how much oxygen their blood holds, without X-rays. Doctors and researchers are building this into scanners.

### Smelling a gas by ear

Switch a light on and off at the pitch a small tube rings at, in a colour that one gas swallows. A microphone in the tube then hears only that gas. Methane, the gas of a kitchen leak, is found this way with light near 1651 nm.

## The maths

::::: two
::: txt
### 1. From time to place

With the flash at $t_0$, a click heard at $t$ began at a distance
$$r=c\,(t-t_0),\qquad c=1500\ \text{m/s}.$$
3 cm takes 20 µs. Two circles cross in two places, so three fix a point in a plane. The finest detail is about one wavelength of the sound, $c/f$: 0.3 mm at 5 MHz.
:::

::: txt
### 2. Oxygen from two colours

With a share $s$ of the blood carrying oxygen, the ratio of the loudness at 750 and 850 nm is
$$R=\frac{518\,s+1405\,(1-s)}{1058\,s+691\,(1-s)},$$
The four numbers say how strongly blood swallows light: 518 (750 nm) and 1058 (850 nm) with oxygen, 1405 and 691 without, for each centimetre and each mole of haemoglobin in a litre. So
$$s=\frac{1405-691R}{887+367R}.$$
$R$ is 0.49 at full oxygen, 0.83 at 70%, and 2.03 with none.
:::
:::::

### What this picture leaves out

Light fades on its way in, so this sees a few centimetres deep and no further, and the deeper a vessel lies, the fainter its click; the picture gives all three the same light. The two colours do not reach a deep vessel with the same strength, and a real scanner must correct for that. Sound goes a little faster in muscle than in fat. Real arms are not flat slices, the arcs are drawn much wider than real ones, and real scanners use many more detectors.

## Say it back

Why use light to find the blood and sound to draw it?

<details><summary>One possible answer</summary>

Light is swallowed by blood, which picks the vessels out, but it blurs within a millimetre or so. The sound they give goes nearly straight, so its arrival times say where it began.

</details>

::: card
Light finds the blood, sound says where it is. Many arcs cross where the sound began, and two colours tell how much oxygen is there.
:::

## Check yourself

::: quiz
One detector alone can tell

- how far away a sound began. => Time gives distance, not direction.
- from which direction it came. -> It hears all directions alike.
- the exact place. -> That takes arcs from several places.
:::

::: quiz
The sound reaches a detector 10 µs after the flash. It began

- 15 mm away. => $1500\times10\times10^{-6}$ m.
- 30 mm away. -> The sound goes one way only.
- 3 km away. -> That would be the light.
:::

::: quiz
Blood that has lost its oxygen clicks, compared with blood full of it,

- louder at 750 nm and fainter at 850 nm. => It swallows the two colours the other way round.
- louder at both. -> At 850 nm it swallows less.
- the same at both. -> Then oxygen could not be read.
:::

## Try it on paper

::::: two
::: txt
**1.** A vessel gives $R=1.2$. How much of its blood carries oxygen?

<details><summary>Worked answer</summary>

$s=(1405-829)/(887+440)=0.43$: 43%.

</details>
:::

::: txt
**2.** A click arrives after 20 µs at one detector and after 24 µs at another. What do you know? The detectors hear pitches up to 30 MHz. How fine a detail can they show?

<details><summary>Worked answer</summary>

It began 30 mm from the first and 36 mm from the second. Two circles cross in two places of a plane, so one more detector is needed.

The detail is about $c/f=1500/(30\times10^6)=50$ µm. Such high pitches fade quickly in the body, so this works only near the skin.

</details>
:::
:::::

## Sources

- M. Xu and L. V. Wang, [Photoacoustic imaging in biomedicine](https://authors.library.caltech.edu/72157/1/1.2195024.pdf). Light loses its way within about 1 mm, sound is scattered far less, and detectors on a circle.
- L. Li and L. V. Wang, [Recent advances in photoacoustic tomography](https://www.its.caltech.edu/~coil/epub/2021/Li-2021-BME%20Frontiers.pdf), BME Frontiers, 2021. How deep it reaches: some centimetres of living tissue.
- Wikipedia, [Photoacoustic imaging](https://en.wikipedia.org/wiki/Photoacoustic_imaging). Arrays of detectors, and the oxygen in blood.
- S. Prahl, [Optical absorption of haemoglobin](https://omlc.org/spectra/hemoglobin/summary.html), OMLC. The four numbers in the ratio.
- S. Mallidi, G. P. Luke and S. Emelianov, [Photoacoustic imaging in cancer detection, diagnosis, and treatment guidance](https://pmc.ncbi.nlm.nih.gov/articles/PMC3080445/). Tumour vessels and their oxygen.
- Z. Gong and others, [Ppb-level detection of methane based on an optimized T-type photoacoustic cell](https://pmc.ncbi.nlm.nih.gov/articles/PMC7771108/). The gas example.

## Go further

- **Do:** hold a torch against your fingertips in a dark room. You see the glow, but no bone and no vessel clearly.
- **Read:** [Photoacoustic spectroscopy](https://en.wikipedia.org/wiki/Photoacoustic_spectroscopy), on Wikipedia.
