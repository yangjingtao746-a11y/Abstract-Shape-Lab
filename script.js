const sourceCanvas = document.querySelector("#sourceCanvas");
const resultCanvas = document.querySelector("#resultCanvas");
const sourceCtx = sourceCanvas.getContext("2d", { willReadFrequently: true });
const resultCtx = resultCanvas.getContext("2d");

const controls = {
  imageInput: document.querySelector("#imageInput"),
  dropZone: document.querySelector("#dropZone"),
  resetButton: document.querySelector("#resetButton"),
  stashButton: document.querySelector("#stashButton"),
  compareButton: document.querySelector("#compareButton"),
  downloadPng: document.querySelector("#downloadPng"),
  downloadSvg: document.querySelector("#downloadSvg"),
  stashPanel: document.querySelector("#stashPanel"),
  stashBookmark: document.querySelector("#stashBookmark"),
  stashTray: document.querySelector("#stashTray"),
  stashCount: document.querySelector("#stashCount"),
  comparePanel: document.querySelector("#comparePanel"),
  compareGrid: document.querySelector("#compareGrid"),
  closeCompareButton: document.querySelector("#closeCompareButton"),
  preContrast: document.querySelector("#preContrast"),
  blackPoint: document.querySelector("#blackPoint"),
  whitePoint: document.querySelector("#whitePoint"),
  keepOriginal: document.querySelector("#keepOriginal"),
  originalOpacity: document.querySelector("#originalOpacity"),
  generationMode: document.querySelector("#generationMode"),
  detail: document.querySelector("#detailRange"),
  threshold: document.querySelector("#thresholdRange"),
  block: document.querySelector("#blockRange"),
  noise: document.querySelector("#noiseRange"),
  lumaDark: document.querySelector("#lumaDark"),
  lumaLight: document.querySelector("#lumaLight"),
  lumaComplexity: document.querySelector("#lumaComplexity"),
  darkHue: document.querySelector("#darkHue"),
  darkLight: document.querySelector("#darkLight"),
  darkSat: document.querySelector("#darkSat"),
  darkMode: document.querySelector("#darkMode"),
  darkPattern: document.querySelector("#darkPattern"),
  darkText: document.querySelector("#darkText"),
  darkPatternSize: document.querySelector("#darkPatternSize"),
  darkPatternGap: document.querySelector("#darkPatternGap"),
  darkPatternRowGap: document.querySelector("#darkPatternRowGap"),
  darkPatternGapLinked: document.querySelector("#darkPatternGapLinked"),
  midHue: document.querySelector("#midHue"),
  midLight: document.querySelector("#midLight"),
  midSat: document.querySelector("#midSat"),
  midMode: document.querySelector("#midMode"),
  midPattern: document.querySelector("#midPattern"),
  midText: document.querySelector("#midText"),
  midPatternSize: document.querySelector("#midPatternSize"),
  midPatternGap: document.querySelector("#midPatternGap"),
  midPatternRowGap: document.querySelector("#midPatternRowGap"),
  midPatternGapLinked: document.querySelector("#midPatternGapLinked"),
  lightHue: document.querySelector("#lightHue"),
  lightLight: document.querySelector("#lightLight"),
  lightSat: document.querySelector("#lightSat"),
  lightMode: document.querySelector("#lightMode"),
  lightPattern: document.querySelector("#lightPattern"),
  lightText: document.querySelector("#lightText"),
  lightPatternSize: document.querySelector("#lightPatternSize"),
  lightPatternGap: document.querySelector("#lightPatternGap"),
  lightPatternRowGap: document.querySelector("#lightPatternRowGap"),
  lightPatternGapLinked: document.querySelector("#lightPatternGapLinked"),
  transparentBg: document.querySelector("#transparentBg"),
  shapeHue: document.querySelector("#shapeHue"),
  shapeLight: document.querySelector("#shapeLight"),
  shapeSat: document.querySelector("#shapeSat"),
  shapeMode: document.querySelector("#shapeMode"),
  shapePattern: document.querySelector("#shapePattern"),
  shapeText: document.querySelector("#shapeText"),
  shapePatternSize: document.querySelector("#shapePatternSize"),
  shapePatternGap: document.querySelector("#shapePatternGap"),
  shapePatternRowGap: document.querySelector("#shapePatternRowGap"),
  shapePatternGapLinked: document.querySelector("#shapePatternGapLinked"),
  strokeEnabled: document.querySelector("#strokeEnabled"),
  strokeWidth: document.querySelector("#strokeWidth"),
  strokeHue: document.querySelector("#strokeHue"),
  strokeLight: document.querySelector("#strokeLight"),
  strokeSat: document.querySelector("#strokeSat"),
  strokeJoin: document.querySelector("#strokeJoin"),
  miterLimit: document.querySelector("#miterLimit"),
  strokeMode: document.querySelector("#strokeMode"),
  strokePattern: document.querySelector("#strokePattern"),
  strokeText: document.querySelector("#strokeText"),
  strokePatternSize: document.querySelector("#strokePatternSize"),
  strokePatternGap: document.querySelector("#strokePatternGap"),
  strokePatternRowGap: document.querySelector("#strokePatternRowGap"),
  strokePatternGapLinked: document.querySelector("#strokePatternGapLinked"),
  strokePatternNoise: document.querySelector("#strokePatternNoise"),
  bgHue: document.querySelector("#bgHue"),
  bgLight: document.querySelector("#bgLight"),
  bgSat: document.querySelector("#bgSat"),
  bgMode: document.querySelector("#bgMode"),
  bgPattern: document.querySelector("#bgPattern"),
  bgText: document.querySelector("#bgText"),
  bgPatternSize: document.querySelector("#bgPatternSize"),
  bgPatternGap: document.querySelector("#bgPatternGap"),
  bgPatternRowGap: document.querySelector("#bgPatternRowGap"),
  bgPatternGapLinked: document.querySelector("#bgPatternGapLinked"),
  keepParts: document.querySelector("#keepParts"),
  shapeCount: document.querySelector("#shapeCount"),
  loadState: document.querySelector("#loadState"),
  preContrastValue: document.querySelector("#preContrastValue"),
  blackPointValue: document.querySelector("#blackPointValue"),
  whitePointValue: document.querySelector("#whitePointValue"),
  originalOpacityValue: document.querySelector("#originalOpacityValue"),
  lumaDarkValue: document.querySelector("#lumaDarkValue"),
  lumaLightValue: document.querySelector("#lumaLightValue"),
  lumaComplexityValue: document.querySelector("#lumaComplexityValue"),
  darkHueValue: document.querySelector("#darkHueValue"),
  darkLightValue: document.querySelector("#darkLightValue"),
  darkSatValue: document.querySelector("#darkSatValue"),
  darkPatternSizeValue: document.querySelector("#darkPatternSizeValue"),
  darkPatternGapValue: document.querySelector("#darkPatternGapValue"),
  darkPatternRowGapValue: document.querySelector("#darkPatternRowGapValue"),
  midHueValue: document.querySelector("#midHueValue"),
  midLightValue: document.querySelector("#midLightValue"),
  midSatValue: document.querySelector("#midSatValue"),
  midPatternSizeValue: document.querySelector("#midPatternSizeValue"),
  midPatternGapValue: document.querySelector("#midPatternGapValue"),
  midPatternRowGapValue: document.querySelector("#midPatternRowGapValue"),
  lightHueValue: document.querySelector("#lightHueValue"),
  lightLightValue: document.querySelector("#lightLightValue"),
  lightSatValue: document.querySelector("#lightSatValue"),
  lightPatternSizeValue: document.querySelector("#lightPatternSizeValue"),
  lightPatternGapValue: document.querySelector("#lightPatternGapValue"),
  lightPatternRowGapValue: document.querySelector("#lightPatternRowGapValue"),
  detailValue: document.querySelector("#detailValue"),
  thresholdValue: document.querySelector("#thresholdValue"),
  blockValue: document.querySelector("#blockValue"),
  noiseValue: document.querySelector("#noiseValue"),
  shapeHueValue: document.querySelector("#shapeHueValue"),
  shapeLightValue: document.querySelector("#shapeLightValue"),
  shapeSatValue: document.querySelector("#shapeSatValue"),
  shapePatternSizeValue: document.querySelector("#shapePatternSizeValue"),
  shapePatternGapValue: document.querySelector("#shapePatternGapValue"),
  shapePatternRowGapValue: document.querySelector("#shapePatternRowGapValue"),
  strokeWidthValue: document.querySelector("#strokeWidthValue"),
  strokeHueValue: document.querySelector("#strokeHueValue"),
  strokeLightValue: document.querySelector("#strokeLightValue"),
  strokeSatValue: document.querySelector("#strokeSatValue"),
  miterLimitValue: document.querySelector("#miterLimitValue"),
  strokePatternSizeValue: document.querySelector("#strokePatternSizeValue"),
  strokePatternGapValue: document.querySelector("#strokePatternGapValue"),
  strokePatternRowGapValue: document.querySelector("#strokePatternRowGapValue"),
  strokePatternNoiseValue: document.querySelector("#strokePatternNoiseValue"),
  bgHueValue: document.querySelector("#bgHueValue"),
  bgLightValue: document.querySelector("#bgLightValue"),
  bgSatValue: document.querySelector("#bgSatValue"),
  bgPatternSizeValue: document.querySelector("#bgPatternSizeValue"),
  bgPatternGapValue: document.querySelector("#bgPatternGapValue"),
  bgPatternRowGapValue: document.querySelector("#bgPatternRowGapValue"),
};

let currentImage = null;
let currentImageDataUrl = "";
let lastShapes = [];
let currentRenderMode = "contour";
let stashItems = [];
let hasRenderedImage = false;
const size = sourceCanvas.width;
const MAX_STASH_ITEMS = 100;
const defaults = {
  preContrast: "1",
  blackPoint: "0",
  whitePoint: "255",
  originalOpacity: "35",
  generationMode: "contour",
  detail: "16",
  threshold: "48",
  block: "2",
  noise: "0",
  lumaDark: "85",
  lumaLight: "170",
  lumaComplexity: "48",
  darkHue: "0",
  darkLight: "10",
  darkSat: "0",
  darkMode: "solid",
  darkPattern: "circle",
  darkText: "DARK",
  darkPatternSize: "16",
  darkPatternGap: "28",
  darkPatternRowGap: "28",
  midHue: "0",
  midLight: "45",
  midSat: "0",
  midMode: "solid",
  midPattern: "circle",
  midText: "MID",
  midPatternSize: "14",
  midPatternGap: "34",
  midPatternRowGap: "34",
  lightHue: "0",
  lightLight: "85",
  lightSat: "0",
  lightMode: "solid",
  lightPattern: "circle",
  lightText: "LIGHT",
  lightPatternSize: "12",
  lightPatternGap: "42",
  lightPatternRowGap: "42",
  shapeHue: "0",
  shapeLight: "16",
  shapeSat: "22",
  shapeMode: "solid",
  shapePattern: "circle",
  shapeText: "TEXT",
  shapePatternSize: "18",
  shapePatternGap: "34",
  shapePatternRowGap: "34",
  strokeWidth: "6",
  strokeHue: "0",
  strokeLight: "8",
  strokeSat: "22",
  strokeJoin: "miter",
  miterLimit: "10",
  strokeMode: "solid",
  strokePattern: "text",
  strokeText: "LINE",
  strokePatternSize: "18",
  strokePatternGap: "28",
  strokePatternRowGap: "28",
  strokePatternNoise: "0",
  bgHue: "356",
  bgLight: "66",
  bgSat: "26",
  bgMode: "solid",
  bgPattern: "circle",
  bgText: "BG",
  bgPatternSize: "14",
  bgPatternGap: "42",
  bgPatternRowGap: "42",
};

function valuePairKeys() {
  return Object.keys(controls).filter((key) => {
    const baseKey = key.replace(/Value$/, "");
    return key.endsWith("Value") && controls[baseKey] instanceof HTMLInputElement && controls[baseKey].type === "range";
  });
}

function formatRangeValue(range) {
  const step = range.step;
  if (step && step !== "any" && step.includes(".")) {
    return Number(range.value).toFixed(step.split(".")[1].length);
  }
  return range.value;
}

function updateReadouts() {
  updateModePanels();
  valuePairKeys().forEach((valueKey) => {
    const range = controls[valueKey.replace(/Value$/, "")];
    controls[valueKey].value = formatRangeValue(range);
  });
  controls.compareButton.disabled = stashItems.length === 0;
  controls.stashButton.disabled = !hasRenderedImage;
}

function configureValueInputs() {
  valuePairKeys().forEach((valueKey) => {
    const input = controls[valueKey];
    const range = controls[valueKey.replace(/Value$/, "")];
    input.min = range.min;
    input.max = range.max;
    input.step = range.step || "1";
    input.inputMode = input.step.includes(".") ? "decimal" : "numeric";
  });
}

function syncLinkedGap(layer, source) {
  const linked = controls[`${layer}PatternGapLinked`];
  const gap = controls[`${layer}PatternGap`];
  const rowGap = controls[`${layer}PatternRowGap`];
  if (!linked?.checked) return;
  if (source === rowGap) gap.value = rowGap.value;
  else rowGap.value = gap.value;
}

function updateModePanels() {
  const isLuma = controls.generationMode.value === "luma";
  document.querySelectorAll(".mode-contour").forEach((item) => {
    item.hidden = isLuma;
  });
  document.querySelectorAll(".mode-luma").forEach((item) => {
    item.hidden = !isLuma;
  });
  collapsibleBoxes().forEach(syncPanelToggleLabel);
}

function collapsibleBoxes() {
  return [...document.querySelectorAll(".option-box")].filter((box) => !box.classList.contains("image-adjust"));
}

function syncPanelToggleLabel(box) {
  const button = box.querySelector(".panel-toggle");
  if (!button) return;
  const title = button.dataset.title || button.textContent.replace(/^[+−]\s*/, "");
  button.textContent = `${box.classList.contains("is-collapsed") ? "+" : "−"} ${title}`;
  button.setAttribute("aria-expanded", String(!box.classList.contains("is-collapsed")));
}

function setBoxCollapsed(box, collapsed) {
  box.classList.toggle("is-collapsed", collapsed);
  syncPanelToggleLabel(box);
}

function setupCollapsiblePanels() {
  collapsibleBoxes().forEach((box) => {
    const legend = box.querySelector("legend");
    if (!legend || legend.querySelector(".panel-toggle")) return;
    const title = legend.textContent.trim();
    const button = document.createElement("button");
    button.type = "button";
    button.className = "panel-toggle";
    button.dataset.title = title;
    legend.textContent = "";
    legend.append(button);
    button.addEventListener("click", () => setBoxCollapsed(box, !box.classList.contains("is-collapsed")));
    syncPanelToggleLabel(box);
  });
}

function drawEmptyState() {
  hasRenderedImage = false;
  currentImageDataUrl = currentImage ? currentImageDataUrl : "";
  controls.dropZone.classList.remove("has-image");
  sourceCtx.clearRect(0, 0, size, size);
  resultCtx.clearRect(0, 0, size, size);
  resultCtx.fillStyle = "#202327";
  resultCtx.font = "700 24px system-ui";
  resultCtx.textAlign = "center";
  resultCtx.textBaseline = "middle";
  resultCtx.fillText("上传图片开始处理", size / 2, size / 2 - 18);
  resultCtx.fillStyle = "#6d737c";
  resultCtx.font = "14px system-ui";
  resultCtx.fillText("可导出 PNG / SVG", size / 2, size / 2 + 24);
  updateReadouts();
}

function drawUploadedImage(image) {
  if (controls.loadState) controls.loadState.textContent = "已载入";
  controls.dropZone.classList.add("has-image");
  sourceCtx.fillStyle = "#f8f8f5";
  sourceCtx.fillRect(0, 0, size, size);
  const scale = Math.min(size / image.width, size / image.height);
  const width = image.width * scale;
  const height = image.height * scale;
  sourceCtx.drawImage(image, (size - width) / 2, (size - height) / 2, width, height);
  currentImageDataUrl = sourceCanvas.toDataURL("image/png");
  processImage();
}

function drawOriginalUnderlay(context) {
  if (!controls.keepOriginal.checked || !currentImage) return;
  context.save();
  context.globalAlpha = Number(controls.originalOpacity.value) / 100;
  context.drawImage(sourceCanvas, 0, 0, size, size);
  context.restore();
}

function getBackgroundColor(data, width, height) {
  const samples = [];
  const pad = Math.floor(width * 0.07);
  const areas = [
    [0, 0],
    [width - pad, 0],
    [0, height - pad],
    [width - pad, height - pad],
  ];
  areas.forEach(([sx, sy]) => {
    for (let y = sy; y < sy + pad; y += 3) {
      for (let x = sx; x < sx + pad; x += 3) {
        const i = (y * width + x) * 4;
        samples.push([data[i], data[i + 1], data[i + 2]]);
      }
    }
  });
  return samples.reduce((acc, item) => {
    acc[0] += item[0] / samples.length;
    acc[1] += item[1] / samples.length;
    acc[2] += item[2] / samples.length;
    return acc;
  }, [0, 0, 0]);
}

function hslColor(h, s, l) {
  return `hsl(${h}, ${s}%, ${l}%)`;
}

function getShapeColor() {
  return hslColor(controls.shapeHue.value, controls.shapeSat.value, controls.shapeLight.value);
}

function getStrokeColor() {
  return hslColor(controls.strokeHue.value, controls.strokeSat.value, controls.strokeLight.value);
}

function getBackgroundFill() {
  return hslColor(controls.bgHue.value, controls.bgSat.value, controls.bgLight.value);
}

function getDarkColor() {
  return hslColor(controls.darkHue.value, controls.darkSat.value, controls.darkLight.value);
}

function getMidColor() {
  return hslColor(controls.midHue.value, controls.midSat.value, controls.midLight.value);
}

function getLightColor() {
  return hslColor(controls.lightHue.value, controls.lightSat.value, controls.lightLight.value);
}

function getLayerSettings(layer, color) {
  const rawText = controls[`${layer}Text`].value.trim();
  const text = rawText || "TEXT";
  const hasLineBreak = /\n/.test(rawText);
  return {
    mode: controls[`${layer}Mode`].value,
    pattern: controls[`${layer}Pattern`].value,
    text,
    textUnits: hasLineBreak ? text.replace(/\s+/g, "").split("").filter(Boolean) : [text],
    size: Number(controls[`${layer}PatternSize`].value),
    gapX: Number(controls[`${layer}PatternGap`].value),
    gapY: Number(controls[`${layer}PatternRowGap`].value),
    noise: controls[`${layer}PatternNoise`] ? Number(controls[`${layer}PatternNoise`].value) : 0,
    color,
  };
}

function wantsSolid(layer) {
  return layer.mode === "solid" || layer.mode === "both";
}

function wantsPattern(layer) {
  return layer.mode === "pattern" || layer.mode === "both";
}

function pathShapes(context, shapes) {
  context.beginPath();
  shapes.forEach((shape) => {
    shape.forEach(([x, y], index) => context[index ? "lineTo" : "moveTo"](x, y));
    context.closePath();
  });
}

function textUnitFor(layer, x, y) {
  const units = layer.textUnits.length ? layer.textUnits : [layer.text || "TEXT"];
  const index = Math.floor(seededNoise(x * 0.37, y * 0.61, units.length) * units.length);
  return units[index] || units[0];
}

function drawStamp(context, layer, x, y, rotation = 0) {
  const stampSize = layer.size;
  context.save();
  context.translate(x, y);
  context.rotate(rotation);
  context.fillStyle = layer.color;
  context.strokeStyle = layer.color;
  context.lineWidth = Math.max(1, stampSize * 0.12);

  if (layer.pattern === "circle") {
    context.beginPath();
    context.arc(0, 0, stampSize * 0.5, 0, Math.PI * 2);
    context.fill();
  } else if (layer.pattern === "heart") {
    const s = stampSize / 32;
    context.beginPath();
    context.moveTo(0, 10 * s);
    context.bezierCurveTo(-28 * s, -8 * s, -12 * s, -26 * s, 0, -12 * s);
    context.bezierCurveTo(12 * s, -26 * s, 28 * s, -8 * s, 0, 10 * s);
    context.fill();
  } else if (layer.pattern === "star") {
    context.beginPath();
    for (let i = 0; i < 10; i += 1) {
      const radius = i % 2 === 0 ? stampSize * 0.52 : stampSize * 0.22;
      const angle = -Math.PI / 2 + i * Math.PI / 5;
      const px = Math.cos(angle) * radius;
      const py = Math.sin(angle) * radius;
      context[i ? "lineTo" : "moveTo"](px, py);
    }
    context.closePath();
    context.fill();
  } else if (layer.pattern === "square") {
    context.fillRect(-stampSize * 0.5, -stampSize * 0.5, stampSize, stampSize);
  } else if (layer.pattern === "triangle") {
    context.beginPath();
    context.moveTo(0, -stampSize * 0.58);
    context.lineTo(stampSize * 0.58, stampSize * 0.48);
    context.lineTo(-stampSize * 0.58, stampSize * 0.48);
    context.closePath();
    context.fill();
  } else {
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = `800 ${stampSize}px ui-sans-serif, system-ui, sans-serif`;
    context.fillText(textUnitFor(layer, x, y), 0, 0);
  }

  context.restore();
}

function drawPatternGrid(context, layer) {
  const stepX = Math.max(4, layer.gapX);
  const stepY = Math.max(4, layer.gapY);
  for (let y = -stepY; y <= size + stepY; y += stepY) {
    for (let x = -stepX; x <= size + stepX; x += stepX) {
      const jitterX = (seededNoise(x, y, layer.size) - 0.5) * stepX * 0.12;
      const jitterY = (seededNoise(y, x, layer.gapY) - 0.5) * stepY * 0.12;
      const rotation = (seededNoise(x * 0.7, y * 0.9, 5) - 0.5) * Math.PI * 0.22;
      drawStamp(context, layer, x + jitterX, y + jitterY, rotation);
    }
  }
}

function drawShapePattern(context, shapes, layer) {
  context.save();
  pathShapes(context, shapes);
  context.clip();
  drawPatternGrid(context, layer);
  context.restore();
}

function drawStrokePattern(context, shapes, layer) {
  const step = Math.max(4, layer.gapX);
  const noise = layer.noise || 0;
  shapes.forEach((shape) => {
    for (let i = 0; i < shape.length; i += 1) {
      const start = shape[i];
      const end = shape[(i + 1) % shape.length];
      const dx = end[0] - start[0];
      const dy = end[1] - start[1];
      const distance = Math.hypot(dx, dy);
      const count = Math.max(1, Math.floor(distance / step));
      const angle = Math.atan2(dy, dx);
      const normal = angle + Math.PI / 2;
      for (let j = 0; j <= count; j += 1) {
        const t = j / count;
        const x = start[0] + dx * t;
        const y = start[1] + dy * t;
        const offTrack = (seededNoise(x, y, j) - 0.5) * noise * 0.9;
        const alongTrack = (seededNoise(y, x, j + 7) - 0.5) * noise * 0.35;
        const rotation = angle + (seededNoise(x * 0.5, y * 0.7, j + 19) - 0.5) * (noise / 100) * Math.PI * 1.4;
        drawStamp(
          context,
          layer,
          x + Math.cos(normal) * offTrack + Math.cos(angle) * alongTrack,
          y + Math.sin(normal) * offTrack + Math.sin(angle) * alongTrack,
          rotation,
        );
      }
    }
  });
}

function seededNoise(x, y, seed = 0) {
  const value = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
  return value - Math.floor(value);
}

function clamp(value, min = 0, max = 255) {
  return Math.max(min, Math.min(max, value));
}

function adjustedImageData(imageData) {
  const output = new ImageData(new Uint8ClampedArray(imageData.data), imageData.width, imageData.height);
  const data = output.data;
  const black = Number(controls.blackPoint.value);
  const white = Math.max(black + 1, Number(controls.whitePoint.value));
  const contrast = Number(controls.preContrast.value);
  const range = white - black;

  for (let i = 0; i < data.length; i += 4) {
    for (let channel = 0; channel < 3; channel += 1) {
      const leveled = ((data[i + channel] - black) / range) * 255;
      data[i + channel] = clamp((leveled - 128) * contrast + 128);
    }
  }

  return output;
}

function makeMask(imageData, threshold) {
  const { data, width, height } = imageData;
  const bg = getBackgroundColor(data, width, height);
  const mask = new Uint8Array(width * height);
  for (let i = 0; i < mask.length; i++) {
    const p = i * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const diff = Math.hypot(r - bg[0], g - bg[1], b - bg[2]);
    const saturation = max - min;
    mask[i] = diff + saturation * 0.28 > threshold && data[p + 3] > 18 ? 1 : 0;
  }
  return cleanMask(mask, width, height, Number(controls.block.value));
}

function cleanMask(mask, width, height, passes) {
  let current = mask;
  for (let pass = 0; pass < passes; pass++) {
    const next = new Uint8Array(current);
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        let count = 0;
        for (let yy = -1; yy <= 1; yy++) {
          for (let xx = -1; xx <= 1; xx++) count += current[(y + yy) * width + x + xx];
        }
        next[y * width + x] = count >= 5 ? 1 : 0;
      }
    }
    current = next;
  }
  return current;
}

function findComponents(mask, width, height) {
  const seen = new Uint8Array(mask.length);
  const components = [];
  const keepParts = controls.keepParts.checked;
  for (let start = 0; start < mask.length; start++) {
    if (!mask[start] || seen[start]) continue;
    const queue = [start];
    const points = [];
    seen[start] = 1;
    for (let q = 0; q < queue.length; q++) {
      const i = queue[q];
      points.push(i);
      const x = i % width;
      const y = Math.floor(i / width);
      const neighbors = [i - 1, i + 1, i - width, i + width];
      neighbors.forEach((n) => {
        if (n < 0 || n >= mask.length || seen[n] || !mask[n]) return;
        const nx = n % width;
        if (Math.abs(nx - x) > 1) return;
        seen[n] = 1;
        queue.push(n);
      });
    }
    if (points.length > 120) components.push(points);
  }
  components.sort((a, b) => b.length - a.length);
  return keepParts ? components.slice(0, 12) : [components.flat()];
}

function componentToPolygon(points, mask, width, height, bins) {
  let cx = 0;
  let cy = 0;
  const boundary = [];
  points.forEach((i) => {
    const x = i % width;
    const y = Math.floor(i / width);
    cx += x;
    cy += y;
    if (!mask[i - 1] || !mask[i + 1] || !mask[i - width] || !mask[i + width]) boundary.push([x, y]);
  });
  cx /= points.length;
  cy /= points.length;
  const slots = Array.from({ length: bins }, () => ({ distance: -1, point: null }));
  boundary.forEach(([x, y]) => {
    const angle = (Math.atan2(y - cy, x - cx) + Math.PI * 2) % (Math.PI * 2);
    const slot = Math.floor((angle / (Math.PI * 2)) * bins);
    const distance = (x - cx) ** 2 + (y - cy) ** 2;
    if (distance > slots[slot].distance) slots[slot] = { distance, point: [x, y] };
  });
  const polygon = slots.map((slot) => slot.point).filter(Boolean);
  return addEdgeNoise(
    simplifyPolygon(polygon, Math.max(1.2, 5 - Number(controls.block.value) * 0.7)),
    cx,
    cy,
  );
}

function makeMaskCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  return canvas;
}

function smoothedLumaSource(imageData) {
  const complexity = Number(controls.lumaComplexity.value);
  const blur = Math.max(0, (80 - complexity) * 0.28);
  if (blur <= 0.2) return imageData;

  const raw = makeMaskCanvas();
  const rawCtx = raw.getContext("2d", { willReadFrequently: true });
  rawCtx.putImageData(imageData, 0, 0);

  const smooth = makeMaskCanvas();
  const smoothCtx = smooth.getContext("2d", { willReadFrequently: true });
  smoothCtx.filter = `blur(${blur.toFixed(2)}px)`;
  smoothCtx.drawImage(raw, 0, 0);
  smoothCtx.filter = "none";
  return smoothCtx.getImageData(0, 0, size, size);
}

function makeLumaMasks(imageData) {
  const darkCut = Number(controls.lumaDark.value);
  const lightCut = Math.max(darkCut + 1, Number(controls.lumaLight.value));
  const lumaSource = smoothedLumaSource(imageData);
  const masks = {
    dark: makeMaskCanvas(),
    mid: makeMaskCanvas(),
    light: makeMaskCanvas(),
  };
  const maskData = {
    dark: new ImageData(size, size),
    mid: new ImageData(size, size),
    light: new ImageData(size, size),
  };

  for (let i = 0; i < lumaSource.data.length; i += 4) {
    if (imageData.data[i + 3] <= 18) continue;
    const luma = lumaSource.data[i] * 0.299 + lumaSource.data[i + 1] * 0.587 + lumaSource.data[i + 2] * 0.114;
    const key = luma < darkCut ? "dark" : luma < lightCut ? "mid" : "light";
    maskData[key].data[i] = 0;
    maskData[key].data[i + 1] = 0;
    maskData[key].data[i + 2] = 0;
    maskData[key].data[i + 3] = 255;
  }

  Object.entries(masks).forEach(([key, canvas]) => {
    canvas.getContext("2d").putImageData(maskData[key], 0, 0);
  });
  return masks;
}

function drawLayerThroughMask(context, maskCanvas, layer) {
  const temp = makeMaskCanvas();
  const tempCtx = temp.getContext("2d");
  if (wantsSolid(layer)) {
    tempCtx.fillStyle = layer.color;
    tempCtx.fillRect(0, 0, size, size);
  }
  if (wantsPattern(layer)) drawPatternGrid(tempCtx, layer);
  tempCtx.globalCompositeOperation = "destination-in";
  tempCtx.drawImage(maskCanvas, 0, 0);
  context.drawImage(temp, 0, 0);
}

function makeOutlineMask(maskCanvas) {
  const radius = Math.max(1, Math.ceil(Number(controls.strokeWidth.value) / 2));
  const outline = makeMaskCanvas();
  const outlineCtx = outline.getContext("2d");
  const steps = Math.max(8, Math.min(28, radius * 4));
  outlineCtx.drawImage(maskCanvas, 0, 0);
  for (let i = 0; i < steps; i += 1) {
    const angle = (Math.PI * 2 * i) / steps;
    outlineCtx.drawImage(maskCanvas, Math.cos(angle) * radius, Math.sin(angle) * radius);
  }
  outlineCtx.globalCompositeOperation = "destination-out";
  outlineCtx.drawImage(maskCanvas, 0, 0);
  return outline;
}

function drawLumaStroke(context, masks, layer) {
  if (!controls.strokeEnabled.checked) return;
  Object.values(masks).forEach((maskCanvas) => {
    const outline = makeOutlineMask(maskCanvas);
    drawLayerThroughMask(context, outline, layer);
  });
}

function drawBackgroundLayer(context) {
  const bgLayer = getLayerSettings("bg", getBackgroundFill());
  if (controls.transparentBg.checked) return;
  if (wantsSolid(bgLayer)) {
    context.fillStyle = bgLayer.color;
    context.fillRect(0, 0, size, size);
  }
  if (wantsPattern(bgLayer)) drawPatternGrid(context, bgLayer);
}

function addEdgeNoise(points, cx, cy) {
  const amount = Number(controls.noise.value);
  if (amount <= 0) return points;
  const scale = amount * 0.42;
  return points.map(([x, y], index) => {
    const angle = Math.atan2(y - cy, x - cx);
    const tangent = angle + Math.PI / 2;
    const radial = (seededNoise(x, y, index) - 0.5) * scale;
    const sideways = (seededNoise(y, x, index + 13) - 0.5) * scale * 0.55;
    return [
      Math.max(0, Math.min(size, x + Math.cos(angle) * radial + Math.cos(tangent) * sideways)),
      Math.max(0, Math.min(size, y + Math.sin(angle) * radial + Math.sin(tangent) * sideways)),
    ];
  });
}

function simplifyPolygon(points, minDistance) {
  const result = [];
  points.forEach((point) => {
    const last = result[result.length - 1];
    if (!last || Math.hypot(point[0] - last[0], point[1] - last[1]) >= minDistance) result.push(point);
  });
  return result.length >= 3 ? result : points;
}

function processImage() {
  if (controls.generationMode.value === "luma") {
    processLumaMode();
    return;
  }
  const imageData = adjustedImageData(sourceCtx.getImageData(0, 0, size, size));
  const mask = makeMask(imageData, Number(controls.threshold.value));
  const components = findComponents(mask, size, size);
  const bins = Number(controls.detail.value);
  lastShapes = components
    .map((component) => componentToPolygon(component, mask, size, size, bins))
    .filter((shape) => shape.length >= 3);
  hasRenderedImage = true;
  drawResult(lastShapes);
}

function processLumaMode() {
  const imageData = adjustedImageData(sourceCtx.getImageData(0, 0, size, size));
  lastShapes = [];
  hasRenderedImage = true;
  drawLumaResult(makeLumaMasks(imageData));
}

function drawLumaResult(masks) {
  currentRenderMode = "luma";
  updateReadouts();
  const layers = [
    ["dark", getLayerSettings("dark", getDarkColor())],
    ["mid", getLayerSettings("mid", getMidColor())],
    ["light", getLayerSettings("light", getLightColor())],
  ];
  const strokeLayer = getLayerSettings("stroke", getStrokeColor());
  resultCtx.clearRect(0, 0, size, size);
  drawOriginalUnderlay(resultCtx);
  drawBackgroundLayer(resultCtx);
  layers.forEach(([key, layer]) => drawLayerThroughMask(resultCtx, masks[key], layer));
  drawLumaStroke(resultCtx, masks, strokeLayer);
  if (controls.shapeCount) controls.shapeCount.textContent = "亮/灰/暗 3 层";
}

function drawResult(shapes) {
  currentRenderMode = "contour";
  updateReadouts();
  const shapeLayer = getLayerSettings("shape", getShapeColor());
  const strokeLayer = getLayerSettings("stroke", getStrokeColor());
  resultCtx.clearRect(0, 0, size, size);
  drawOriginalUnderlay(resultCtx);
  drawBackgroundLayer(resultCtx);

  resultCtx.fillStyle = shapeLayer.color;
  if (wantsSolid(shapeLayer)) {
    shapes.forEach((shape) => {
      resultCtx.beginPath();
      shape.forEach(([x, y], index) => resultCtx[index ? "lineTo" : "moveTo"](x, y));
      resultCtx.closePath();
      resultCtx.fill();
    });
  }
  if (wantsPattern(shapeLayer)) drawShapePattern(resultCtx, shapes, shapeLayer);

  resultCtx.strokeStyle = strokeLayer.color;
  resultCtx.lineWidth = Number(controls.strokeWidth.value);
  resultCtx.lineJoin = controls.strokeJoin.value;
  resultCtx.lineCap = "butt";
  resultCtx.miterLimit = Number(controls.miterLimit.value);
  if (controls.strokeEnabled.checked && wantsSolid(strokeLayer)) {
    shapes.forEach((shape) => {
      resultCtx.beginPath();
      shape.forEach(([x, y], index) => resultCtx[index ? "lineTo" : "moveTo"](x, y));
      resultCtx.closePath();
      resultCtx.stroke();
    });
  }
  if (controls.strokeEnabled.checked && wantsPattern(strokeLayer)) drawStrokePattern(resultCtx, shapes, strokeLayer);

  if (controls.shapeCount) controls.shapeCount.textContent = `${shapes.length} 个形`;
}

function currentParamsSummary() {
  if (currentRenderMode === "luma") {
    return `明度模式 / 复杂 ${controls.lumaComplexity.value} / 暗 ${controls.lumaDark.value} / 亮 ${controls.lumaLight.value} / ${controls.transparentBg.checked ? "透明底" : "有背景"}`;
  }
  return `轮廓概括 / 概括 ${controls.detail.value} / 噪音 ${controls.noise.value} / ${controls.transparentBg.checked ? "透明底" : "有背景"}`;
}

function isStateControl(control) {
  return (
    (control instanceof HTMLInputElement && control.type !== "file" && !control.classList.contains("value-input"))
    || control instanceof HTMLSelectElement
    || control instanceof HTMLTextAreaElement
  );
}

function captureDesignState() {
  const state = {};
  Object.entries(controls).forEach(([key, control]) => {
    if (!isStateControl(control)) return;
    state[key] = control instanceof HTMLInputElement && control.type === "checkbox"
      ? control.checked
      : control.value;
  });
  return state;
}

function applyDesignState(state) {
  if (!state) return false;
  Object.entries(state).forEach(([key, value]) => {
    const control = controls[key];
    if (!isStateControl(control)) return;
    if (control instanceof HTMLInputElement && control.type === "checkbox") control.checked = Boolean(value);
    else control.value = String(value);
  });
  updateReadouts();
  refreshPreview();
  return true;
}

function stashCurrent() {
  if (!hasRenderedImage) return;
  const id = Date.now();
  const item = {
    id,
    name: `stash-${stashItems.length + 1}`,
    summary: currentParamsSummary(),
    mode: currentRenderMode,
    shapes: lastShapes.length,
    state: captureDesignState(),
    sourceDataUrl: currentImageDataUrl,
    dataUrl: resultCanvas.toDataURL("image/png"),
    svgText: buildSvg(),
  };
  stashItems = [item, ...stashItems].slice(0, MAX_STASH_ITEMS);
  if (controls.loadState) controls.loadState.textContent = "已暂存";
  renderStash();
}

function renderStash() {
  controls.stashCount.textContent = String(stashItems.length);
  controls.compareButton.disabled = stashItems.length === 0;
  if (stashItems.length === 0) {
    controls.stashTray.innerHTML = `<div class="stash-empty">暂无</div>`;
    controls.compareGrid.innerHTML = "";
    controls.comparePanel.hidden = true;
    return;
  }

  controls.stashTray.innerHTML = stashItems
    .slice(0, 5)
    .map((item, index) => `
      <button class="stash-item" type="button" data-id="${item.id}" style="--i:${index}">
        <img src="${item.dataUrl}" alt="${item.name}">
      </button>
    `)
    .join("");

  controls.stashTray.querySelectorAll(".stash-item").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      openCompare();
    });
  });

  if (!controls.comparePanel.hidden) renderCompare();
}

function renderCompare() {
  controls.compareGrid.innerHTML = stashItems
    .map((item, index) => `
      <article class="compare-card">
        <button class="card-delete" type="button" data-action="delete" data-id="${item.id}" aria-label="删除暂存">×</button>
        <button class="restore-design" type="button" data-action="restore" data-id="${item.id}" aria-label="恢复暂存 ${stashItems.length - index} 的设置">
          <img src="${item.dataUrl}" alt="暂存图 ${index + 1}">
        </button>
        <div class="compare-info">
          <strong>暂存 ${stashItems.length - index}</strong>
          <span>${item.summary}</span>
          <span>${item.mode === "luma" ? "亮/灰/暗 3 层" : `${item.shapes} 个形`}</span>
        </div>
        <div class="compare-actions">
          <button type="button" data-action="download-png" data-id="${item.id}">下载 PNG</button>
          <button type="button" data-action="download-svg" data-id="${item.id}">下载 SVG</button>
        </div>
      </article>
    `)
    .join("");

  controls.compareGrid.querySelectorAll("button[data-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.id);
      if (button.dataset.action === "delete") deleteStash(id);
      if (button.dataset.action === "download-png") downloadStashPng(id);
      if (button.dataset.action === "download-svg") downloadStashSvg(id);
      if (button.dataset.action === "restore") restoreStashDesign(id);
    });
  });
}

function openCompare() {
  if (stashItems.length === 0) return;
  controls.comparePanel.hidden = false;
  renderCompare();
}

function deleteStash(id) {
  stashItems = stashItems.filter((item) => item.id !== id);
  renderStash();
  if (stashItems.length > 0) openCompare();
}

function restoreStashDesign(id) {
  const item = stashItems.find((entry) => entry.id === id);
  if (!item) return;
  const finishRestore = () => {
    if (!applyDesignState(item.state)) return;
    controls.comparePanel.hidden = true;
    if (controls.loadState) controls.loadState.textContent = "已恢复暂存";
  };
  if (item.sourceDataUrl && item.sourceDataUrl !== currentImageDataUrl) {
    const image = new Image();
    image.onload = () => {
      currentImage = image;
      finishRestore();
    };
    image.src = item.sourceDataUrl;
    return;
  }
  finishRestore();
}

function downloadStashPng(id) {
  const item = stashItems.find((entry) => entry.id === id);
  if (!item) return;
  download(`${item.name}.png`, item.dataUrl);
}

function downloadStashSvg(id) {
  const item = stashItems.find((entry) => entry.id === id);
  if (!item) return;
  download(`${item.name}.svg`, `data:image/svg+xml;charset=utf-8,${encodeURIComponent(item.svgText)}`);
}

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function svgStamp(layer, x, y, rotation = 0) {
  const stampSize = layer.size;
  const transform = `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${(rotation * 180 / Math.PI).toFixed(2)})`;
  const fill = escapeXml(layer.color);
  if (layer.pattern === "circle") {
    return `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${(stampSize * 0.5).toFixed(2)}" fill="${fill}"/>`;
  }
  if (layer.pattern === "heart") {
    const s = stampSize / 32;
    return `<path transform="${transform}" fill="${fill}" d="M0 ${10 * s}C${-28 * s} ${-8 * s} ${-12 * s} ${-26 * s} 0 ${-12 * s}C${12 * s} ${-26 * s} ${28 * s} ${-8 * s} 0 ${10 * s}Z"/>`;
  }
  if (layer.pattern === "star") {
    const points = Array.from({ length: 10 }, (_, i) => {
      const radius = i % 2 === 0 ? stampSize * 0.52 : stampSize * 0.22;
      const angle = -Math.PI / 2 + i * Math.PI / 5;
      return `${(Math.cos(angle) * radius).toFixed(2)},${(Math.sin(angle) * radius).toFixed(2)}`;
    }).join(" ");
    return `<polygon transform="${transform}" points="${points}" fill="${fill}"/>`;
  }
  if (layer.pattern === "square") {
    return `<rect transform="${transform}" x="${(-stampSize * 0.5).toFixed(2)}" y="${(-stampSize * 0.5).toFixed(2)}" width="${stampSize}" height="${stampSize}" fill="${fill}"/>`;
  }
  if (layer.pattern === "triangle") {
    const p = `0,${(-stampSize * 0.58).toFixed(2)} ${(stampSize * 0.58).toFixed(2)},${(stampSize * 0.48).toFixed(2)} ${(-stampSize * 0.58).toFixed(2)},${(stampSize * 0.48).toFixed(2)}`;
    return `<polygon transform="${transform}" points="${p}" fill="${fill}"/>`;
  }
  return `<text transform="${transform}" x="0" y="0" fill="${fill}" font-size="${stampSize}" font-weight="800" font-family="ui-sans-serif, system-ui, sans-serif" text-anchor="middle" dominant-baseline="middle">${escapeXml(textUnitFor(layer, x, y))}</text>`;
}

function svgPatternDef(id, layer) {
  const stepX = Math.max(4, layer.gapX);
  const stepY = Math.max(4, layer.gapY);
  const stamp = svgStamp(layer, stepX / 2, stepY / 2, 0);
  return `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${stepX}" height="${stepY}">${stamp}</pattern>`;
}

function svgStrokeStamps(shapes, layer) {
  const step = Math.max(4, layer.gapX);
  const noise = layer.noise || 0;
  const stamps = [];
  shapes.forEach((shape) => {
    for (let i = 0; i < shape.length; i += 1) {
      const start = shape[i];
      const end = shape[(i + 1) % shape.length];
      const dx = end[0] - start[0];
      const dy = end[1] - start[1];
      const distance = Math.hypot(dx, dy);
      const count = Math.max(1, Math.floor(distance / step));
      const angle = Math.atan2(dy, dx);
      const normal = angle + Math.PI / 2;
      for (let j = 0; j <= count; j += 1) {
        const t = j / count;
        const x = start[0] + dx * t;
        const y = start[1] + dy * t;
        const offTrack = (seededNoise(x, y, j) - 0.5) * noise * 0.9;
        const alongTrack = (seededNoise(y, x, j + 7) - 0.5) * noise * 0.35;
        const rotation = angle + (seededNoise(x * 0.5, y * 0.7, j + 19) - 0.5) * (noise / 100) * Math.PI * 1.4;
        stamps.push(svgStamp(
          layer,
          x + Math.cos(normal) * offTrack + Math.cos(angle) * alongTrack,
          y + Math.sin(normal) * offTrack + Math.sin(angle) * alongTrack,
          rotation,
        ));
      }
    }
  });
  return stamps.join("");
}

function download(filename, href) {
  const link = document.createElement("a");
  link.href = href;
  link.download = filename;
  link.click();
}

function buildSvg() {
  if (currentRenderMode === "luma") {
    const image = resultCanvas.toDataURL("image/png");
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><image href="${escapeXml(image)}" x="0" y="0" width="${size}" height="${size}" preserveAspectRatio="none"/></svg>`;
  }

  const shapeLayer = getLayerSettings("shape", getShapeColor());
  const strokeLayer = getLayerSettings("stroke", getStrokeColor());
  const bgLayer = getLayerSettings("bg", getBackgroundFill());
  const defs = [];
  if (wantsPattern(shapeLayer)) defs.push(svgPatternDef("shapePatternDef", shapeLayer));
  if (!controls.transparentBg.checked && wantsPattern(bgLayer)) defs.push(svgPatternDef("bgPatternDef", bgLayer));

  const polygons = lastShapes
    .map((shape) => shape.map(([x, y]) => `${Math.round(x)},${Math.round(y)}`).join(" "))
    .map((points) => {
      const parts = [];
      if (wantsSolid(shapeLayer)) parts.push(`<polygon points="${points}" fill="${escapeXml(shapeLayer.color)}"/>`);
      if (wantsPattern(shapeLayer)) parts.push(`<polygon points="${points}" fill="url(#shapePatternDef)"/>`);
      if (controls.strokeEnabled.checked && wantsSolid(strokeLayer)) {
        parts.push(`<polygon points="${points}" fill="none" stroke="${escapeXml(strokeLayer.color)}" stroke-width="${controls.strokeWidth.value}" stroke-linejoin="${controls.strokeJoin.value}" stroke-miterlimit="${controls.miterLimit.value}"/>`);
      }
      return parts.join("");
    })
    .join("");

  const background = controls.transparentBg.checked
    ? ""
    : `${wantsSolid(bgLayer) ? `<rect width="${size}" height="${size}" fill="${escapeXml(bgLayer.color)}"/>` : ""}${wantsPattern(bgLayer) ? `<rect width="${size}" height="${size}" fill="url(#bgPatternDef)"/>` : ""}`;
  const originalUnderlay = controls.keepOriginal.checked && currentImageDataUrl
    ? `<image href="${escapeXml(currentImageDataUrl)}" x="0" y="0" width="${size}" height="${size}" preserveAspectRatio="none" opacity="${Number(controls.originalOpacity.value) / 100}"/>`
    : "";
  const strokePattern = controls.strokeEnabled.checked && wantsPattern(strokeLayer) ? svgStrokeStamps(lastShapes, strokeLayer) : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">${defs.length ? `<defs>${defs.join("")}</defs>` : ""}${originalUnderlay}${background}${polygons}${strokePattern}</svg>`;
}

function exportSvg() {
  const svg = buildSvg();
  download("abstract-shape.svg", `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`);
}

controls.imageInput.addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  loadFile(file);
});

function loadFile(file) {
  if (!file) return;
  const image = new Image();
  image.onload = () => {
    currentImage = image;
    drawUploadedImage(image);
    URL.revokeObjectURL(image.src);
  };
  image.src = URL.createObjectURL(file);
}

controls.resetButton.addEventListener("click", () => {
  controls.preContrast.value = defaults.preContrast;
  controls.blackPoint.value = defaults.blackPoint;
  controls.whitePoint.value = defaults.whitePoint;
  controls.keepOriginal.checked = false;
  controls.originalOpacity.value = defaults.originalOpacity;
  controls.generationMode.value = defaults.generationMode;
  controls.detail.value = defaults.detail;
  controls.threshold.value = defaults.threshold;
  controls.block.value = defaults.block;
  controls.noise.value = defaults.noise;
  controls.lumaDark.value = defaults.lumaDark;
  controls.lumaLight.value = defaults.lumaLight;
  controls.lumaComplexity.value = defaults.lumaComplexity;
  controls.darkHue.value = defaults.darkHue;
  controls.darkLight.value = defaults.darkLight;
  controls.darkSat.value = defaults.darkSat;
  controls.darkMode.value = defaults.darkMode;
  controls.darkPattern.value = defaults.darkPattern;
  controls.darkText.value = defaults.darkText;
  controls.darkPatternSize.value = defaults.darkPatternSize;
  controls.darkPatternGap.value = defaults.darkPatternGap;
  controls.darkPatternRowGap.value = defaults.darkPatternRowGap;
  controls.darkPatternGapLinked.checked = true;
  controls.midHue.value = defaults.midHue;
  controls.midLight.value = defaults.midLight;
  controls.midSat.value = defaults.midSat;
  controls.midMode.value = defaults.midMode;
  controls.midPattern.value = defaults.midPattern;
  controls.midText.value = defaults.midText;
  controls.midPatternSize.value = defaults.midPatternSize;
  controls.midPatternGap.value = defaults.midPatternGap;
  controls.midPatternRowGap.value = defaults.midPatternRowGap;
  controls.midPatternGapLinked.checked = true;
  controls.lightHue.value = defaults.lightHue;
  controls.lightLight.value = defaults.lightLight;
  controls.lightSat.value = defaults.lightSat;
  controls.lightMode.value = defaults.lightMode;
  controls.lightPattern.value = defaults.lightPattern;
  controls.lightText.value = defaults.lightText;
  controls.lightPatternSize.value = defaults.lightPatternSize;
  controls.lightPatternGap.value = defaults.lightPatternGap;
  controls.lightPatternRowGap.value = defaults.lightPatternRowGap;
  controls.lightPatternGapLinked.checked = true;
  controls.shapeHue.value = defaults.shapeHue;
  controls.shapeLight.value = defaults.shapeLight;
  controls.shapeSat.value = defaults.shapeSat;
  controls.shapeMode.value = defaults.shapeMode;
  controls.shapePattern.value = defaults.shapePattern;
  controls.shapeText.value = defaults.shapeText;
  controls.shapePatternSize.value = defaults.shapePatternSize;
  controls.shapePatternGap.value = defaults.shapePatternGap;
  controls.shapePatternRowGap.value = defaults.shapePatternRowGap;
  controls.shapePatternGapLinked.checked = true;
  controls.strokeEnabled.checked = false;
  controls.strokeWidth.value = defaults.strokeWidth;
  controls.strokeHue.value = defaults.strokeHue;
  controls.strokeLight.value = defaults.strokeLight;
  controls.strokeSat.value = defaults.strokeSat;
  controls.strokeJoin.value = defaults.strokeJoin;
  controls.miterLimit.value = defaults.miterLimit;
  controls.strokeMode.value = defaults.strokeMode;
  controls.strokePattern.value = defaults.strokePattern;
  controls.strokeText.value = defaults.strokeText;
  controls.strokePatternSize.value = defaults.strokePatternSize;
  controls.strokePatternGap.value = defaults.strokePatternGap;
  controls.strokePatternRowGap.value = defaults.strokePatternRowGap;
  controls.strokePatternGapLinked.checked = true;
  controls.strokePatternNoise.value = defaults.strokePatternNoise;
  controls.bgHue.value = defaults.bgHue;
  controls.bgLight.value = defaults.bgLight;
  controls.bgSat.value = defaults.bgSat;
  controls.bgMode.value = defaults.bgMode;
  controls.bgPattern.value = defaults.bgPattern;
  controls.bgText.value = defaults.bgText;
  controls.bgPatternSize.value = defaults.bgPatternSize;
  controls.bgPatternGap.value = defaults.bgPatternGap;
  controls.bgPatternRowGap.value = defaults.bgPatternRowGap;
  controls.bgPatternGapLinked.checked = true;
  controls.transparentBg.checked = false;
  if (currentImage) drawUploadedImage(currentImage);
  else drawEmptyState();
});
controls.downloadPng.addEventListener("click", () => download("abstract-shape.png", resultCanvas.toDataURL("image/png")));
controls.downloadSvg.addEventListener("click", exportSvg);
controls.stashButton.addEventListener("click", stashCurrent);
controls.compareButton.addEventListener("click", openCompare);
controls.stashPanel.addEventListener("click", () => {
  controls.stashPanel.classList.add("is-collapsed");
});
controls.stashBookmark.addEventListener("click", (event) => {
  event.stopPropagation();
  controls.stashPanel.classList.remove("is-collapsed");
});
controls.closeCompareButton.addEventListener("click", () => {
  controls.comparePanel.hidden = true;
});

controls.dropZone.addEventListener("dragover", (event) => {
  event.preventDefault();
  controls.dropZone.classList.add("is-dragging");
});

controls.dropZone.addEventListener("dragleave", () => {
  controls.dropZone.classList.remove("is-dragging");
});

controls.dropZone.addEventListener("drop", (event) => {
  event.preventDefault();
  controls.dropZone.classList.remove("is-dragging");
  loadFile(event.dataTransfer.files?.[0]);
});

function refreshPreview() {
  if (currentImage) drawUploadedImage(currentImage);
  else drawEmptyState();
}

function syncLinkedLayerForControl(control) {
  ["dark", "mid", "light", "shape", "stroke", "bg"].forEach((layer) => {
    if (control === controls[`${layer}PatternGap`] || control === controls[`${layer}PatternRowGap`]) {
      syncLinkedGap(layer, control);
    }
  });
}

function syncValueInputToRange(input) {
  const rangeKey = Object.keys(controls).find((key) => controls[`${key}Value`] === input);
  const range = controls[rangeKey];
  if (!(range instanceof HTMLInputElement)) return false;
  if (input.value.trim() === "") return false;
  const raw = Number(input.value);
  if (!Number.isFinite(raw)) return false;
  const min = Number(range.min);
  const max = Number(range.max);
  const value = Math.max(min, Math.min(max, raw));
  range.value = String(value);
  syncLinkedLayerForControl(range);
  return true;
}

valuePairKeys().forEach((valueKey) => {
  const input = controls[valueKey];
  input.addEventListener("input", () => {
    if (syncValueInputToRange(input)) refreshPreview();
  });
  input.addEventListener("change", () => {
    syncValueInputToRange(input);
    refreshPreview();
  });
});

Object.values(controls).forEach((control) => {
  if (control instanceof HTMLInputElement && control.classList.contains("value-input")) return;
  if (
    (control instanceof HTMLInputElement && control.type !== "file")
    || control instanceof HTMLSelectElement
    || control instanceof HTMLTextAreaElement
  ) {
    control.addEventListener("input", () => {
      syncLinkedLayerForControl(control);
      refreshPreview();
    });
    control.addEventListener("change", () => {
      ["dark", "mid", "light", "shape", "stroke", "bg"].forEach((layer) => {
        if (control === controls[`${layer}PatternGapLinked`] && control.checked) {
          syncLinkedGap(layer, controls[`${layer}PatternGap`]);
        }
      });
      refreshPreview();
    });
  }
});

configureValueInputs();
setupCollapsiblePanels();
updateReadouts();
drawEmptyState();
renderStash();
