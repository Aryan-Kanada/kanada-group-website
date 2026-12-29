"use strict";

const plotHotspots = document.querySelectorAll(".plot-hotspot");
const plotTitle = document.querySelector("#plot-selection-title");
const plotStatus = document.querySelector("#plot-selection-status");
const plotMessage = document.querySelector("#plot-message");

function selectPlot(hotspot) {
  const plotNumber = hotspot.dataset.plotNumber;
  const plotArea = hotspot.dataset.plotArea;

  if (!plotNumber || !plotArea || !plotTitle || !plotStatus || !plotMessage) {
    throw new Error("The selected plot is missing required details.");
  }

  plotHotspots.forEach((plot) => {
    const isSelected = plot === hotspot;
    plot.classList.toggle("is-selected", isSelected);
    plot.setAttribute("aria-pressed", String(isSelected));
  });

  plotTitle.textContent = `Plot ${plotNumber}`;
  plotStatus.textContent = `${plotArea} sq yd`;
  const message = `Hello, I am interested in plot ${plotNumber} (${plotArea} sq yd) at UB Industrial Park. Please share its current availability and pricing.`;
  plotMessage.href = `https://wa.me/919879644324?text=${encodeURIComponent(message)}`;
}

plotHotspots.forEach((hotspot) => {
  hotspot.addEventListener("click", () => selectPlot(hotspot));
  hotspot.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectPlot(hotspot);
    }
  });
});
