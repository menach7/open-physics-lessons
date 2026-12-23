/* Parts of a set-up that more than one lesson's figure draws. build.py loads this file, after lab.js, only for a figure.js that
   uses Lab.parts. Everything is in the figure's own 900-wide units. */
(function () {
  "use strict";
  Lab.parts = {
    /* A battery whose voltage can be set: a box centred on x, y with the voltage written in it. 94 wide, 40 high. */
    battery(k, x, y, label) {
      const box = [[x - 47, y - 20], [x + 47, y - 20], [x + 47, y + 20], [x - 47, y + 20]];
      k.area(box, k.paper); k.line([...box, box[0]], k.ink, 2.5); k.text(label, x, y + 7, { align: "center", bold: true, size: 19 });
    },
    /* Where an enlarged view comes from: a frame from (l, t) to (r, b), and a line from its right corners to the points a and z. */
    frame(k, [l, t, r, b], a, z) {
      k.line([[r, t], a], k.soft, 1.5); k.line([[r, b], z], k.soft, 1.5);
      k.line([[l, t], [r, t], [r, b], [l, b], [l, t]], k.ink, 2);
    },
  };
})();
