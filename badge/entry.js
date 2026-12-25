import { createElement } from "react";
import { createRoot } from "react-dom/client";
import LanyardPass from "./Kern_LanyardPass.js";

const b = CONTENT.badge;
const font = (size, weight, spacing) => ({ fontFamily: "Archivo, sans-serif", fontSize: size, fontWeight: weight, fontStyle: "normal", letterSpacing: spacing, lineHeight: "1em" });

function monogram() {
  const c = Object.assign(document.createElement("canvas"), { width: 256, height: 256 });
  const g = c.getContext("2d");
  g.fillStyle = "#e08a45"; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#221f26"; g.font = "170px Instrument, serif"; g.textAlign = "center"; g.fillText("a.", 128, 172);
  return c.toDataURL();
}

document.fonts.load("170px Instrument").finally(() => {
  // a page opened straight from disk cannot paint a local image onto the card, so it uses the embedded copy
  const photo = location.protocol === "file:" ? window.BADGE_PHOTO : b.photo;
  createRoot(document.getElementById("hang")).render(createElement(LanyardPass, {
    content: { attendeeName: b.name, ticketType: b.occupation, eventName: "Open to work", eventDate: b.year,
      ticketNumber: "Skopje", barcodeValue: "ANGELAALEXO", backText: "github.com/angelaalexo", strapText: "Angela Aleksovska" },
    look: { paper: "#221f26", ink: "#f4eee3", accent: "#e08a45", strapColor: "#963c36", strapStyle: "flat", finish: "gloss",
      sleeve: true, photo: { src: photo }, logo: { src: monogram() },
      nameFont: font("96px", 800, "-0.04em"), metaFont: font("36px", 500, "0.01em"), numberFont: font("46px", 700, "-0.03em") },
    layout: { size: 360 },
    light: { intensity: 1.25 },
    entrance: { entrance: "drop", entrancePlay: "load" },
  }));
});
