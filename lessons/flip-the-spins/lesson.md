---
title: Flip the spins and the iron turns
topic: the Einstein-de Haas effect
time: 30
needs: why-iron-remembers spin-has-two-answers
goals:
- Say where the turning of the rod comes from.
- Predict how the kick depends on the size of the rod.
- Explain what the size of the kick says about spin.
colour: J=cyan ω=red
---

::: lead
Hang an iron rod on a thread and reverse its magnetism. Nothing touches it, yet it starts to turn. What set it turning?
:::

## See it

::::: two
::: fig
<div id="fig1"></div>

[An iron rod hangs inside a coil. The current in the coil decides which way the rod is magnetised. Beside it, a small piece of the rod is enlarged: each small arrow is the angular momentum of one electron's spin. It points against the magnetism, because the electron is negative. The rod's turning is shown 60 times faster than it is.]{.soft}
:::

::: txt
Magnetise the rod **up**, then **down**. Watch the mark on the rod.

**Guess first.** The coil's field points straight along the rod. It cannot twist it. So where does the turning come from?

<details><summary>Check your guess</summary>

From inside. Each electron spin carries angular momentum. Turn them all over and their total changes. The sum has to stay the same, so the rod turns to make up for it.

</details>

Now choose **in step**: the current is reversed each time the rod swings through the middle.

**One more guess.** Make the rod thinner. Does it turn more or less?

<details><summary>Check your guess</summary>

More. It has fewer spins, but it is much easier to turn. Half the radius gives four times the speed.

</details>
:::
:::::

## The physics

**Angular momentum is never lost.** Sit on a swivel chair holding a spinning wheel, and turn the wheel over: the chair starts to turn. Here the wheel is the electrons' spins, and the chair is the rod.

**A satellite turns the same way.** A motor inside speeds up an ordinary wheel one way, and the satellite turns the other way, with no fuel burned. Electron spins play no part.

**Magnetism and turning are tied together.** An electron is a small magnet *because* it carries angular momentum. You cannot turn one over without the other. You met this link in [A current is a magnet](../a-current-is-a-magnet/index.html).

**It was a real experiment.** Albert Einstein and Wander de Haas did it in Berlin in 1915. A single kick was too small to trust. So they reversed the current in step with the swinging rod and let the kicks add up.

**It works backwards too.** Spin an iron rod quickly and it becomes slightly magnetic. Samuel Barnett showed this in the same year.

### What the size of the kick says

::::: two
::: fig
<div id="fig2"></div>
:::

::: txt
If iron's magnetism came from electrons going round the nucleus, the kick would be twice as large as if it came from spin.

Einstein and de Haas expected electrons going round, and thought they had found it. More careful work soon gave only about half of that. Something else carried the magnetism. The idea of electron spin came ten years later, in 1925, and explained the missing half.

In iron about 96% of the magnetism is spin.
:::
:::::

## The maths

::::: two
::: txt
### 1. Magnetism per unit of turning

An electron going round has $m=\frac{e}{2m_e}L$. For spin the ratio is twice as large. In general write
$$m=\gamma J,\qquad\gamma=g'\frac e{2m_e},$$
with $g'=1$ for going round and $g'\approx2$ for spin. Moment and angular momentum point opposite ways, because the electron is negative.

### 2. What the electrons lose, the rod gains

Let the magnetisation go from $-M$ to $+M$ in a rod of volume $V$. The angular momentum of the electrons changes by
$$\Delta J=\frac{2MV}{\gamma}.$$
The rod takes up the same amount the other way.

### 3. How fast it turns

A solid rod of radius $R$ and density $\rho$ has moment of inertia $\tfrac12\rho VR^2$, so
$$\tfrac12\rho VR^2\,\omega=\frac{2MV}\gamma\quad\Rightarrow\quad\omega=\frac{4M}{\gamma\rho R^2}.$$
The volume has cancelled. The length of the rod does not matter.

### 4. Numbers for iron

$M=1.7\times10^6$ A/m, $\rho=7870$ kg/m³, $g'=1.92$, so $\gamma=1.69\times10^{11}$ per second per tesla. For $R=1$ mm:
$$\omega=\frac{4\times1.7\times10^6}{1.69\times10^{11}\times7870\times10^{-6}}=5.1\times10^{-3}\ \text{rad/s},$$
or 0.29° per second. A whole turn would take twenty minutes.
:::

::: txt
### 5. Why kicking in step helps

On its thread the rod swings with frequency $\Omega$. One kick gives the swing the size $\varphi_1=\omega/\Omega$. Each half swing, friction leaves a share $q<1$ of it, and a new kick adds $\varphi_1$. After many kicks
$$\varphi=\varphi_1(1+q+q^2+\dots)=\frac{\varphi_1}{1-q}.$$
If only 1% is lost each time, the swing becomes a hundred times larger.

### 6. How much is spin

Let a share $x$ of the magnetism come from electrons going round and $1-x$ from spin. Per unit of magnetism, the first carries $2m_e/e$ of angular momentum, the second half of that:
$$\frac1\gamma=\frac{2m_e}e\left(x+\frac{1-x}2\right)=\frac{2m_e}e\,\frac{1+x}2\quad\Rightarrow\quad g'=\frac2{1+x}.$$
The measured $g'=1.92$ gives $x=0.04$.

### 7. Backwards

Seen from a rod that turns at rate $\omega$, everything behaves as if there were a field
$$B=\frac\omega\gamma .$$
At 100 turns per second, $B=628/1.69\times10^{11}=3.7\times10^{-9}$ T, ten thousand times weaker than the Earth's field. Barnett managed to measure it.
:::
:::::

### What this picture leaves out

The spins do not hand their angular momentum to the rod directly. They pass it to vibrations of the atoms, and those to the whole rod. In the real experiment the hard part is keeping other twists away. The Earth's field alone, pulling on a rod that is slightly crooked, is much stronger than the effect.

## Say it back

How does a swinging iron rod show that an electron's spin is real angular momentum, and not just a name?

<details><summary>One possible answer</summary>

Only the spins were turned over, and the rod began to turn. Turning can only come from turning. So the spins must have carried it.

</details>

::: card
Reverse the magnetism and the iron turns: the spins hand over their angular momentum.
:::

## Check yourself

::: quiz
The rod hangs still. You reverse its magnetism, and it turns. Where does the turning come from?

- The coil twists it like a motor. -> The field points straight along the rod. It has nothing to twist it with.
- From the electrons, which carry angular momentum. => Turn them over and their angular momentum changes. The total must stay the same, so the rod takes up the difference.
- From air currents around the warm coil. -> These are a real nuisance in the experiment, but the effect stays when they are removed.
:::

::: quiz
You use a thinner rod of the same iron. How fast does it turn after one flip?

- Slower, because it has fewer electrons. -> It has fewer electrons, but it is also far easier to turn.
- The same. -> The angular momentum falls with the area. The resistance to turning falls with the area *squared*.
- Faster. => Half the radius gives four times the speed.
:::

::: quiz
The kick shows that nearly all the magnetism of iron comes from what?

- Electrons going round the nuclei. -> Then the kick would be about twice as large as measured.
- The spin of the electrons. => Spin gives twice as much magnetism for its angular momentum, so the kick is half as large.
- The nuclei. -> They are about two thousand times weaker as magnets.
:::

## Try it on paper

::::: two
::: txt
**1.** Iron magnetised to $1.7\times10^6$ A/m has $g'=1.92$. A rod has a radius of 1 mm and a length of 10 cm. How much angular momentum changes hands when it flips?

<details><summary>Worked answer</summary>

In each cubic metre there is $M/\gamma=1.7\times10^6/(1.92\times8.79\times10^{10})=1.0\times10^{-5}$ J s. The rod has a volume of $3.14\times10^{-7}$ m³, and a flip changes the sign, so
$$2\times1.0\times10^{-5}\times3.14\times10^{-7}=6.3\times10^{-12}\ \text{J s}.$$

</details>
:::

::: txt
**2.** Suppose all the magnetism came from electrons going round ($g'=1$). How much larger would the kick be than the one measured in iron?

<details><summary>Worked answer</summary>

For a given magnetism the kick goes as $1/g'$, so it would be $1.92/1=1.92$ times larger. The first experiments were hard enough that Einstein and de Haas at first believed they saw this larger value.

</details>
:::
:::::

## Sources

- Wikipedia, [Einstein–de Haas effect](https://en.wikipedia.org/wiki/Einstein%E2%80%93de_Haas_effect). History, and the measured values of $g'$.
- *The Feynman Lectures on Physics*, volume II, [chapter 34](https://www.feynmanlectures.caltech.edu/II_34.html) and [chapter 37](https://www.feynmanlectures.caltech.edu/II_37.html).
- Wikipedia, [Reaction wheel](https://en.wikipedia.org/wiki/Reaction_wheel). How a satellite turns itself.
- OpenStax, *University Physics*, volume 3, [section 8.3](https://openstax.org/books/university-physics-volume-3/pages/8-3-electron-spin).

## Go further

- **Do:** sit on an office chair with your feet up and hold a spinning bicycle wheel by its axle. Turn the wheel over. You start to turn. You are the rod and the wheel is the spin.
- **Read:** [Ferromagnetic materials](https://www.doitpoms.ac.uk/tlplib/ferromagnetic/index.php), University of Cambridge.
