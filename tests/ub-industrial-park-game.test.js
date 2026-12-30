"use strict";

const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

function createElement(dataset = {}) {
  const attributes = new Map();
  const listeners = new Map();
  const classes = new Set();

  return {
    dataset,
    classList: {
      toggle(name, force) {
        if (force) {
          classes.add(name);
        } else {
          classes.delete(name);
        }
      },
      contains(name) {
        return classes.has(name);
      },
    },
    addEventListener(name, listener) {
      listeners.set(name, listener);
    },
    getAttribute(name) {
      return attributes.get(name);
    },
    setAttribute(name, value) {
      attributes.set(name, value);
    },
    listeners,
    attributes,
    classes,
    textContent: "",
    href: "",
  };
}

function loadPlotGame() {
  const hotspots = [
    createElement({ plotNumber: "32", plotArea: "2,108" }),
    createElement({ plotNumber: "2", plotArea: "1,036" }),
  ];
  const elements = {
    "#plot-selection-title": createElement(),
    "#plot-selection-status": createElement(),
    "#plot-message": createElement(),
  };
  const document = {
    querySelectorAll: () => hotspots,
    querySelector: (selector) => elements[selector],
  };
  const script = readFileSync(
    path.join(__dirname, "..", "ub-industrial-park-game.js"),
    "utf8",
  );

  vm.runInNewContext(script, { document });
  return { hotspots, elements };
}

test("selecting a plot updates its details, highlights, and WhatsApp enquiry", () => {
  const { hotspots, elements } = loadPlotGame();

  hotspots[0].listeners.get("click")();

  assert.equal(elements["#plot-selection-title"].textContent, "Plot 32");
  assert.equal(elements["#plot-selection-status"].textContent, "2,108 sq yd");
  assert.equal(hotspots[0].classList.contains("is-selected"), true);
  assert.equal(hotspots[0].getAttribute("aria-pressed"), "true");
  assert.equal(hotspots[1].getAttribute("aria-pressed"), "false");

  const messageUrl = new URL(elements["#plot-message"].href);
  assert.equal(messageUrl.hostname, "wa.me");
  assert.equal(messageUrl.pathname, "/919879644324");
  assert.match(messageUrl.searchParams.get("text"), /plot 32 \(2,108 sq yd\)/);

  hotspots[1].listeners.get("click")();
  assert.equal(elements["#plot-selection-title"].textContent, "Plot 2");
  assert.equal(hotspots[0].classList.contains("is-selected"), false);
  assert.equal(hotspots[1].classList.contains("is-selected"), true);
});

test("plot selection supports keyboard activation and provides the requested call link", () => {
  const { hotspots } = loadPlotGame();
  let prevented = false;

  hotspots[1].listeners.get("keydown")({
    key: " ",
    preventDefault() {
      prevented = true;
    },
  });

  assert.equal(prevented, true);
  assert.equal(hotspots[1].getAttribute("aria-pressed"), "true");

  const page = readFileSync(path.join(__dirname, "..", "ub-industrial-park-game.html"), "utf8");
  assert.match(page, /href="tel:\+919879644324"/);
});

test("UB Industrial Park card keeps its title and actions in separate layout containers", () => {
  const page = readFileSync(path.join(__dirname, "..", "index.html"), "utf8");

  assert.match(
    page,
    /<h3><a class="project-video" href="ub-industrial-park-video\.html">UB Industrial Park<\/a><\/h3>\s*<div class="project-actions">[\s\S]*?Play the 3D game[\s\S]*?View location/,
  );
});
