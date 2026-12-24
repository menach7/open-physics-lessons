"""The list of lessons. Everything that lists lessons (home page, menu, teacher page, before and next) comes from here.
The pictures are in pictures.py."""

# Each path's mark, one line: colour on the light page, on the dark page, panel behind it on the light page, on the dark page,
# and its sign (the inside of a 32 x 32 <svg>; lines take the path's colour, add fill="currentColor" stroke="none" for a solid part).
# Text in the colour must have a contrast of 4.5 on the panel. The dark panels are chosen by eye: mixing them from the colour turns brown.
MARKS = {
 "Follow the electron": ("#4b3cc9", "#a093ff", "#efedfb", "#1d1a48", '<path d="M2 17q3-13 6 0t6 0"/><circle cx="23.5" cy="16" r="6" fill="currentColor" stroke="none"/>'),
 "Follow the atom": ("#00756a", "#35c9b4", "#e4f3f1", "#0b3034", '<ellipse cx="16" cy="16" rx="14" ry="5.6" transform="rotate(35 16 16)"/><ellipse cx="16" cy="16" rx="14" ry="5.6" transform="rotate(-35 16 16)"/><circle cx="16" cy="16" r="3.2" fill="currentColor" stroke="none"/>'),
 "Follow the spin": ("#ad1f78", "#f583c4", "#f9e9f3", "#3a1538", '<path d="M16 30V4M9.5 10.5 16 3.5l6.5 7"/><path d="M12.5 16.6C7 17.2 3 18.8 3 20.8c0 2.5 5.8 4.5 13 4.5s13-2 13-4.5c0-2-4-3.6-9.5-4.2"/>'),
 "Follow the magnet": ("#b23a0e", "#ff9166", "#fcebe4", "#431b1c", '<path d="M8 20v-5.5a8 8 0 0 1 16 0V20" stroke-width="6.5" stroke-linecap="butt"/><path d="M8 23v5.5M24 23v5.5" stroke-width="6.5" stroke-linecap="butt"/>'),
 "Follow the light": ("#7d5a00", "#ffd166", "#faf1d8", "#352a0c", '<path d="M16 5 28 26H4Z"/><path d="M1 19.5 10 15.5M22 15.5l9 2M22.5 17l8 5.5"/>'),
 "Follow the ring": ("#0063ad", "#66b8ff", "#e4f0fa", "#0c2a4d", '<circle cx="16" cy="13.5" r="10"/><path d="M2 28h28"/><circle cx="23.5" cy="7" r="4" fill="currentColor" stroke="none"/>'),
 "Follow the laser": ("#2a7519", "#8bdc6c", "#e8f4e3", "#14320f", '<path d="M10 16H31" stroke-width="4"/><path d="M10 3v5M10 24v5M1 16h2.5M3.6 9.6l3 3M3.6 22.4l3-3M16.4 9.6l-3 3M16.4 22.4l-3-3"/><circle cx="10" cy="16" r="3.6" fill="currentColor" stroke="none"/>'),
 "Follow the sound": ("#8a2bb0", "#d79bff", "#f5e9fb", "#321245", '<circle cx="6" cy="16" r="4" fill="currentColor" stroke="none"/><path d="M13 9.5a9 9 0 0 1 0 13M18.5 5.5a15 15 0 0 1 0 21M24 1.5a21 21 0 0 1 0 29"/>'),
}

# Path title, one line about it, then its lessons in order: folder, one line. A new path needs its line in MARKS too.
PATHS = [
 ("Follow the electron", "From a flash of light on metal to a wave that leaks through a wall.", [
  ("light-comes-in-lumps", "For some metals, dim blue light can knock an electron out and bright red light cannot."),
  ("two-ways-at-once", "Electrons arrive one by one, and still build up stripes."),
  ("one-photon-two-roads", "Close one road, and light arrives where none came before."),
  ("you-cannot-pin-it-down", "Squeeze a wave into a small place and its speed becomes a guess."),
  ("why-a-small-box-has-steps", "Trap a wave and only some energies fit."),
  ("how-still-waves-move", "One energy stands still. Mix two, and the electron swings."),
  ("a-spring-that-never-rests", "Cool a spring as far as you like. It still trembles."),
  ("through-the-wall", "A wave does not stop dead at a wall. A little gets through."),
 ]),
 ("Follow the atom", "From one electron cloud to lamps, chips and lasers.", [
  ("the-shape-of-an-atom", "Where the lobes and rings of an electron cloud come from."),
  ("how-atoms-make-light", "Two states beat, the cloud swings, and light comes out."),
  ("which-jumps-shine", "Put two shapes together. The shapes decide whether light can come out."),
  ("no-two-alike", "Every electron needs a place of its own. That builds the table of elements."),
  ("why-atoms-hold-together", "One shared electron can hold two nuclei together. It depends on the step."),
  ("why-metal-conducts", "Many atoms in a row turn sharp energies into bands."),
  ("light-from-a-junction", "An electron falls into an empty place, and the gap picks the colour."),
  ("a-current-from-light", "A slope sorts what light lifts, and a current flows."),
  ("why-hot-things-glow", "Red, orange, white, but never green. The glow is a thermometer."),
  ("light-that-copies-itself", "One photon goes in, two the same come out. Repeat between mirrors."),
 ]),
 ("Follow the spin", "From a loop of wire to the quantum bit.", [
  ("a-current-is-a-magnet", "Bend a current into a loop and it has a north and a south."),
  ("turned-or-pulled", "The same field can turn a magnet without pulling it at all."),
  ("spin-has-two-answers", "Ask an electron which way it points. It only ever says up or down."),
  ("why-a-spin-goes-round", "Push a spin over and it goes sideways. Hospitals use this every day."),
  ("turn-it-twice", "Turn a box twice. Swap the two turns and it ends up differently."),
  ("two-spins-one-answer", "Two far-apart particles match better than any plan allows."),
  ("the-quantum-bit", "An arrow that you can turn but never see. Reading it gives one plain bit."),
 ]),
 ("Follow the magnet", "From a copper pipe to floating magnets and the hidden turning inside iron.", [
  ("a-magnet-that-falls-slowly", "Drop a magnet down a copper pipe and it drifts like a feather."),
  ("a-force-that-only-turns", "A magnet never speeds an electron up. It only bends its path."),
  ("one-machine-two-jobs", "Turn a motor by hand and it makes electricity."),
  ("pulled-in-or-pushed-out", "Everything is magnetic. Most things only a little."),
  ("metal-without-resistance", "Cool it far enough and the resistance is gone. A magnet floats on top."),
  ("why-iron-remembers", "Neighbours agree, regions form, and the iron stays magnetic."),
  ("flip-the-spins", "Reverse the magnetism inside a hanging rod and the rod turns."),
 ]),
 ("Follow the light", "From what light is to tweezers made of it.", [
  ("what-waves-in-light", "No water, no air. Two fields that keep each other going."),
  ("why-glass-splits-colours", "Charges in the glass answer blue more strongly than red."),
  ("why-the-sky-is-blue", "Air sends blue sideways four times more than red."),
  ("light-that-cannot-get-out", "At a shallow angle, glass is a perfect mirror. Almost."),
  ("how-a-lens-makes-a-picture", "Cover half of the lens. The picture is still whole."),
  ("squeeze-light-and-it-spreads", "A narrower gap makes a wider patch of light."),
  ("colours-of-a-soap-film", "Two weak mirrors, far closer than a hair is wide, choose the colour."),
  ("a-filter-that-lets-more-through", "Put a third filter between two crossed ones and light comes back."),
  ("one-crystal-two-speeds", "Calcite shows you two of everything."),
  ("holding-a-bead", "Light has push. Focus it and it can hold a tiny ball in place."),
 ]),
 ("Follow the ring", "From two mirrors to light that circles in a bead.", [
  ("light-between-two-mirrors", "Two mirrors that each let 1% through can let all of it through."),
  ("light-in-circles", "Send light round a glass ball and only some colours fit."),
  ("getting-light-into-a-ring", "A thin fibre passes light in without touching. Closest is not best."),
  ("the-belt-of-light", "Light circling in a ball fills a thin belt just under the surface."),
  ("a-ring-that-feels-a-speck", "One speck on the rim splits one colour into two."),
  ("a-ring-that-warms-itself", "Strong light warms the ring, and the line leans over."),
  ("a-ruler-made-of-light", "One colour goes into a ring and many come out, evenly spaced."),
 ]),
 ("Follow the laser", "From a material that swallows light to a laser on a chip.", [
  ("how-a-material-swallows-light", "Each slice takes the same share of the light."),
 ]),
 ("Follow the sound", "From squeezed glass to a fibre that hears footsteps.", [
  ("what-waves-in-sound", "Rock carries two kinds of sound. Air carries only one."),
  ("stretch-squeeze-and-slide", "Any small change of shape is two stretches."),
  ("three-speeds-in-one-crystal", "Some crystals have two directions with no double image."),
  ("squeezed-plastic-shows-colours", "Bend a clear ruler and see where it is stressed."),
  ("how-few-numbers-a-crystal-needs", "Turn a block: if it looks the same, it must answer the same."),
  ("sound-that-bends-light", "Stripes of sound send a laser beam a new way."),
  ("light-switched-by-sound", "Moving stripes change the colour a little, and switch the beam."),
  ("a-fibre-that-listens", "A bare glass fibre hears a footstep and says where."),
  ("how-well-a-fibre-hears", "How close, how high and how faint a fibre can hear."),
  ("light-you-can-hear", "A flash of light makes a drop give a click."),
  ("seeing-blood-with-sound", "Light finds the blood, sound draws where it is."),
  ("light-that-bounces-off-sound", "The glass hums, and light picks out one of its sounds."),
  ("light-that-makes-its-own-sound", "Much light builds its own sound and is sent back."),
 ]),
]
