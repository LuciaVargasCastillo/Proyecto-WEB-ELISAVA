const garden = document.querySelector('.jardin');
const canvas = document.querySelector('#flores');
const scene = canvas.parentElement;
const flowerLinks = new Map(
  Array.from(scene.querySelectorAll('[data-flor-enlace]'), link => [link.dataset.florEnlace, link]),
);
const still = document.querySelector('#jardin-estatico');
const paint = canvas.getContext('2d');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const backgroundColor = '#929661';
const accents = [
  { name: 'rosa', x: .16, height: .75, lean: .12, size: .09, color: '#a44c79', petals: 5, startsOpen: true },
  { name: 'naranja', x: .71, height: .68, lean: -.055, size: .103, color: '#a16339', petals: 6, startsOpen: true },
  { name: 'verde', x: .91, height: .76, lean: -.072, size: .075, color: '#487a68', petals: 7, startsOpen: true },
  { name: 'azul', x: .46, height: .81, lean: -.022, size: .096, color: '#8fb3e2', petals: 7, startsOpen: true },
];
const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

function randomField(seed) {
  let state = seed;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function wildflowers(count, seed, depth) {
  const random = randomField(seed);
  return Array.from({ length: count }, (_, index) => ({
    x: random() * 1.35 - .17,
    height: (.09 + random() ** 1.25 * .77) * depth,
    lean: (random() - .5) * .34,
    size: (.014 + random() ** 2 * .047) * depth,
    petals: 4 + Math.floor(random() * 6),
    color: backgroundColor,
    startsOpen: (index + seed) % 4 === 0,
  }));
}

const layers = [
  { plants: wildflowers(72, 203, .91), alpha: .27, travel: 8 },
  {
    plants: [
      ...wildflowers(54, 425, 1),
      ...wildflowers(14, 784, 1).map((plant, index) => ({
        ...plant,
        x: .015 + (index + .5) / 14 * .38,
        height: .38 + plant.height * .55,
        size: .028 + plant.size * .88,
        startsOpen: index % 3 === 0,
      })),
    ],
    alpha: .43,
    travel: 20,
  },
  { plants: [], alpha: .46, travel: 25 },
  {
    plants: [
      ...wildflowers(26, 562, .73),
      { x: .41, height: .38, lean: -.055, size: .071, color: backgroundColor, petals: 8 },
      ...accents,
    ],
    alpha: .68,
    travel: 38,
  },
].map(layer => ({ ...layer, image: document.createElement('canvas') }));
const wideLayer = layers[2];

function drawStem(ctx, plant, width, height, opacity, sparse = false) {
  const { x, height: reach, lean, size, color, petals } = plant;
  const unit = Math.min(width, height * 1.7);
  const stem = height * reach;
  const bend = lean * unit;
  const radius = size * unit;

  ctx.save();
  ctx.translate(x * width, height * 1.03);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.globalAlpha = opacity;
  ctx.lineWidth = Math.max(.6, radius * .033);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(bend * .1, -stem * .62, bend, -stem);
  ctx.stroke();

  const leafCount = Math.max(2, Math.round(reach * 6));
  for (let leaf = 0; leaf < (sparse ? 1 : leafCount); leaf++) {
    const t = .16 + leaf / leafCount * .67;
    const direction = leaf % 2 === 0 ? 1 : -1;
    const length = (1.5 + Math.sin(leaf * 2 + x * 10) * .45) * radius * (1 - t * .6);
    ctx.save();
    ctx.translate(bend * (.2 * t + .8 * t * t), -stem * (1.24 * t - .24 * t * t));
    ctx.rotate(direction * (.62 + t * .58));
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-length * .33, -length * .54, 0, -length);
    ctx.quadraticCurveTo(length * .27, -length * .51, 0, 0);
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();
}

function drawBud(ctx, plant, radius, opacity) {
  const { x, height: reach, lean, color } = plant;
  const variation = randomField(Math.round((x + 1) * 8803 + reach * 2137));
  const height = radius * (.76 + variation() * .23);
  const width = height * (.26 + variation() * .08);
  const slant = .13 + variation() * .22;
  ctx.save();
  ctx.rotate(Math.atan2(lean * 2.1, reach) + slant);
  ctx.globalAlpha = opacity;

  // Long, narrow bracts project from the lower half of the bud.
  ctx.fillStyle = color;
  for (const side of [-1, 1]) {
    for (let bract = 0; bract < 2; bract++) {
      const base = height * (.035 + bract * .09 + (side > 0 ? .09 : 0));
      const tipX = width * (1.03 + variation() * .31) * side;
      const tipY = -base - height * (.11 + bract * .06 + variation() * .06);
      ctx.beginPath();
      ctx.moveTo(side * width * .2, -base + height * .034);
      ctx.quadraticCurveTo(tipX * .65, -base - height * .025, tipX, tipY);
      ctx.quadraticCurveTo(tipX * .64, -base - height * .11, side * width * .17, -base);
      ctx.fill();
    }
  }

  const gradient = ctx.createLinearGradient(width * .38, 0, -width * .4, -height);
  gradient.addColorStop(0, color);
  gradient.addColorStop(.45, color + 'ec');
  gradient.addColorStop(.8, color + 'ad');
  gradient.addColorStop(1, color + '68');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.moveTo(-width * .09, height * .07);
  ctx.bezierCurveTo(-width * .81, -height * .09, -width * .98, -height * .32, -width * .78, -height * .49);
  ctx.quadraticCurveTo(-width * .63, -height * .63, -width * .46, -height * .77);
  ctx.lineTo(-width * .3, -height * .72);
  ctx.quadraticCurveTo(-width * .09, -height * .89, width * .17, -height);
  ctx.lineTo(width * .39, -height * 1.05);
  ctx.quadraticCurveTo(width * .35, -height * .9, width * .51, -height * .86);
  ctx.lineTo(width * .57, -height * .91);
  ctx.bezierCurveTo(width * .62, -height * .71, width * 1.14, -height * .4, width * .7, -height * .18);
  ctx.quadraticCurveTo(width * .46, -height * .05, -width * .09, height * .07);
  ctx.fill();

  // Overlapping scales break up the outline without a smooth oval border.
  ctx.fillStyle = color + '81';
  for (let scale = 0; scale < 5; scale++) {
    const side = scale % 2 ? -1 : 1;
    const y = -height * (.13 + scale * .13);
    const length = height * (.21 + variation() * .12);
    const tip = width * (.56 + variation() * .37) * side;
    const base = width * (.13 + variation() * .25) * side;
    ctx.beginPath();
    ctx.moveTo(base, y);
    ctx.quadraticCurveTo(tip * .33, y - length * .62, tip, y - length);
    ctx.quadraticCurveTo(tip * .71, y - length * .43, base, y);
    ctx.fill();
  }
  ctx.restore();
}

function drawBloom(ctx, plant, radius, opacity, progress) {
  const { x, height, lean, color, petals } = plant;
  const variation = randomField(Math.round((x + 1) * 17381 + height * 101111));
  const turn = lean * 2 + variation() * Math.PI;
  const budVisibility = Math.max(0, 1 - progress / .64);
  if (budVisibility > 0) drawBud(ctx, plant, radius, Math.min(.9, opacity + .29) * budVisibility);
  if (progress === 0) return;
  ctx.save();
  ctx.rotate(turn);
  ctx.scale(1, .56 + variation() * .41);
  for (let petal = 0; petal < petals; petal++) {
    const order = (petal + Math.floor(x * petals + petals)) % petals;
    const delay = .62 * order / (petals - 1);
    const step = Math.max(0, Math.min(1, (progress - delay) / (1 - .62)));
    const open = step * step * (3 - 2 * step);
    const rest = .22 + variation() * .23;
    const length = radius * (.57 + variation() * .57) * (rest + (1 - rest) * open);
    const breadth = radius * (.41 + variation() * .42) * (.36 + .64 * open);
    const bias = (variation() - .5) * .85;
    const shoulder = .84 + variation() * .18;
    const cleft = .025 + variation() * .095;
    const angle = (petal + (variation() - .5) * .52) * Math.PI * 2 / petals;
    ctx.save();
    ctx.rotate(angle + (1 - open) * .34 * Math.sin(petal * 2.4));
    ctx.globalAlpha = (opacity + (.86 + variation() * .11 - opacity) * open) * Math.min(1, open * 3);
    const gradient = ctx.createLinearGradient(0, 0, breadth * bias, -length);
    gradient.addColorStop(0, color);
    gradient.addColorStop(.3, color + 'e0');
    gradient.addColorStop(.72, color + 'a8');
    gradient.addColorStop(1, color + '75');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-breadth * .29, -length * .29, breadth * (bias - .65), -length * .66, breadth * (bias - .48), -length * shoulder);
    ctx.bezierCurveTo(breadth * (bias - .36), -length * 1.04, breadth * (bias - .15), -length * 1.08, breadth * bias, -length * (1 - cleft));
    ctx.bezierCurveTo(breadth * (bias + .24), -length * 1.075, breadth * (bias + .57), -length * .95, breadth * (bias + .5), -length * .79);
    ctx.bezierCurveTo(breadth * (bias + .42), -length * .49, breadth * .23, -length * .24, 0, 0);
    ctx.fill();
    ctx.restore();
  }

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.globalAlpha = (opacity + (.87 - opacity) * progress) * (1 - budVisibility);
  ctx.ellipse(0, 0, radius * (.085 + .075 * progress), radius * (.065 + .055 * progress), .25, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function stipple(ctx, width, height, opacity = 207) {
  const pixels = ctx.getImageData(0, 0, width, height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const alpha = (y * width + x) * 4 + 3;
      const threshold = (bayer[(y % 4) * 4 + x % 4] + .5) * 16;
      const dot = Math.min(pixels.data[alpha], 184) > threshold;
      pixels.data[alpha] = dot ? opacity : 0;
    }
  }
  ctx.putImageData(pixels, 0, 0);
}

function makePrint(layer, width, height) {
  const image = layer.image;
  image.width = width;
  image.height = height;
  const ctx = image.getContext('2d');
  for (const plant of layer.plants) {
    drawStem(ctx, plant, width, height, layer.alpha, true);
  }

  stipple(ctx, width, height);
}

function createBloom(plant, layer, open = plant.startsOpen) {
  return {
    plant,
    layer,
    openness: Number(Boolean(open)),
    opening: false,
    holdUntil: 0,
    image: document.createElement('canvas'),
    branches: document.createElement('canvas'),
  };
}

let blooms = layers.flatMap(layer =>
  layer.plants.map(plant => createBloom(plant, layer)));
const changing = new Set();
let coverActive = true;
let restoreAt;
let frame;
let previousTime;
let pointer;
let pointerMoved = false;
let lastPointerMove;
let active;

function adjustWideLayer(width, height) {
  const count = Math.min(94, Math.max(0, Math.round((width / height - 2.75) * 43)));
  if (count === wideLayer.plants.length) return;

  // Keep the existing garden and its animation state when the viewport changes.
  blooms = blooms.filter(bloom => {
    if (bloom.layer !== wideLayer) return true;
    changing.delete(bloom);
    if (active === bloom) active = undefined;
    return false;
  });

  wideLayer.plants = wildflowers(count, 883, 1).map((plant, index) => ({
    ...plant,
    x: (index + .5) / count,
    height: .12 + plant.height * .85,
    lean: plant.lean * .65,
    size: plant.size * 1.23,
    startsOpen: index % 3 === 0,
  }));
  blooms.push(...wideLayer.plants.map(plant => createBloom(plant, wideLayer, coverActive && plant.startsOpen)));
}

function bloomPosition(plant, width, height) {
  const unit = Math.min(width, height * 1.7);
  return {
    x: plant.x * width + plant.lean * unit,
    y: height * (1.03 - plant.height),
    radius: plant.size * unit,
  };
}

function findBloom(width, height, offsets, nearby) {
  if (!pointer) return undefined;
  const rect = canvas.getBoundingClientRect();
  let nearest;
  let best = Infinity;
  for (const bloom of blooms) {
    const offset = offsets.get(bloom.layer);
    const px = (pointer.x - rect.left + offset) * width / (width + offset * 2);
    const py = (pointer.y - rect.top + offset) * height / (height + offset);
    const { x, y, radius } = bloomPosition(bloom.plant, width, height);
    const headDistance = Math.hypot(px - x, py - y);
    const brushRadius = Math.max(34, Math.min(98, width * .085));
    if (headDistance < brushRadius) nearby.push(bloom);
    const headRadius = Math.max(9, radius * (.69 + .38 * bloom.openness));
    let score = headDistance <= headRadius ? headDistance / headRadius : Infinity;

    if (score === Infinity && py >= y && py <= height * 1.03) {
      const base = bloom.plant.x * width;
      const stem = height * bloom.plant.height;
      const fraction = (height * 1.03 - py) / stem;
      const t = 2 * fraction / (1.24 + Math.sqrt(1.24 ** 2 - .96 * fraction));
      const stemX = base + (x - base) * (.2 * t + .8 * t * t);
      const reach = Math.max(4, radius * (.72 - .22 * t));
      const gap = Math.abs(px - stemX);
      if (gap <= reach) score = 1 + gap / reach;
    }

    if (score < best) {
      nearest = bloom;
      best = score;
    }
  }
  return nearest;
}

function paintBranches(bloom, width, height) {
  const growth = Math.round(bloom.openness * 20) / 20;
  if (growth === 0) {
    bloom.branchGrowth = 0;
    return;
  }
  if (growth === bloom.branchGrowth && width === bloom.branchWidth && height === bloom.branchHeight) return;
  bloom.branchGrowth = growth;
  bloom.branchWidth = width;
  bloom.branchHeight = height;

  const { plant, branches, layer } = bloom;
  const { x, y, radius } = bloomPosition(plant, width, height);
  const base = plant.x * width;
  const bottom = height * 1.03;
  const stem = bottom - y;
  const bend = x - base;
  const pad = Math.ceil(radius * 2);
  const left = Math.floor((Math.min(base, x) - pad) / 4) * 4;
  const top = Math.floor((y - pad) / 4) * 4;
  const w = Math.ceil(Math.max(base, x) + pad - left);
  const h = Math.ceil(bottom - top);
  bloom.branchLeft = left;
  bloom.branchTop = top;
  if (branches.width !== w || branches.height !== h) {
    branches.width = w;
    branches.height = h;
  }

  const ctx = branches.getContext('2d', { willReadFrequently: true });
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.translate(base - left, bottom - top);
  ctx.fillStyle = plant.color;
  ctx.strokeStyle = plant.color;
  ctx.lineWidth = Math.max(.75, radius * .028);

  const count = plant.height > .42 ? 4 : 3;
  for (let i = 0; i < count; i++) {
    const delay = i * .14;
    const amount = Math.max(0, Math.min(1, (growth - delay) / (1 - delay)));
    if (amount === 0) continue;

    const t = .21 + i * .16;
    const side = (i + Math.floor(plant.x * 19)) % 2 === 0 ? 1 : -1;
    const startX = bend * (.2 * t + .8 * t * t);
    const startY = -stem * (1.24 * t - .24 * t * t);
    const reach = radius * (1.45 - i * .13) * amount;
    ctx.globalAlpha = Math.min(.85, layer.alpha + .12) * amount;
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.quadraticCurveTo(startX + side * reach * .46, startY - reach * .12, startX + side * reach * .84, startY - reach * .67);
    ctx.stroke();

    for (let leaf = 0; leaf < 2; leaf++) {
      const leafGrowth = Math.max(0, (amount - .2 - leaf * .24) / (.8 - leaf * .24));
      if (leafGrowth === 0) continue;
      const along = .45 + leaf * .55;
      const length = radius * (.41 - leaf * .07) * leafGrowth;
      ctx.save();
      ctx.translate(startX + side * reach * .84 * along, startY - reach * .67 * along ** 2);
      ctx.rotate(side * (leaf ? .82 : -.6));
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-length * .35, -length * .42, 0, -length);
      ctx.quadraticCurveTo(length * .28, -length * .47, 0, 0);
      ctx.fill();
      ctx.restore();
    }
  }
  ctx.restore();
  stipple(ctx, w, h);
}

function paintBloom(bloom, width, height) {
  paintBranches(bloom, width, height);
  const { x, y, radius } = bloomPosition(bloom.plant, width, height);
  const padding = Math.ceil(radius * 1.4) + 2;
  bloom.x = x;
  bloom.y = y;
  bloom.left = Math.floor((x - padding) / 4) * 4;
  bloom.top = Math.floor((y - padding) / 4) * 4;
  const size = padding * 2 + 4;
  const image = bloom.image;
  if (image.width !== size || image.height !== size) {
    image.width = size;
    image.height = size;
  }

  const ink = image.getContext('2d', { willReadFrequently: true });
  ink.clearRect(0, 0, size, size);
  ink.save();
  ink.translate(x - bloom.left, y - bloom.top);
  drawBloom(ink, bloom.plant, radius, bloom.layer.alpha * .66, bloom.openness);
  ink.restore();
  stipple(ink, size, size);
}

function drawBloomImage(bloom, time, motion) {
  const moving = motion > 0 && bloom.openness === 1;
  if (moving) {
    const phase = bloom.plant.x * 18 + bloom.plant.height * 9;
    paint.save();
    paint.translate(bloom.x, bloom.y);
    paint.rotate(motion * (Math.sin(time / 980 + phase) * .045 + Math.sin(time / 630 + phase) * .012));
    paint.drawImage(bloom.image, bloom.left - bloom.x, bloom.top - bloom.y);
    paint.restore();
  } else {
    paint.drawImage(bloom.image, bloom.left, bloom.top);
  }
  return moving;
}

function renderGarden(time) {
  frame = undefined;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!paint || !width || !height) return;

  if (canvas.width !== width || canvas.height !== height ||
      layers[0].image.width !== width || layers[0].image.height !== height) {
    canvas.width = width;
    canvas.height = height;
    paint.imageSmoothingEnabled = false;
    adjustWideLayer(width, height);
    layers.forEach(layer => makePrint(layer, width, height));
    blooms.forEach(bloom => paintBloom(bloom, width, height));
  }

  const travel = Math.max(1, height * .6);
  const progress = reducedMotion.matches
    ? 0
    : Math.max(0, Math.min(1, -garden.getBoundingClientRect().top / travel));
  const offsets = new Map(layers.map(layer => [layer, Math.round(progress * layer.travel)]));
  if (restoreAt === 0) restoreAt = time + 1100;
  if (restoreAt !== undefined && time >= restoreAt) {
    coverActive = true;
    restoreAt = undefined;
    for (const bloom of blooms) {
      if (bloom.plant.startsOpen) {
        bloom.opening = bloom.openness < 1;
        changing.add(bloom);
      }
    }
  }

  const nearby = [];
  const hovered = findBloom(width, height, offsets, nearby);
  const next = hovered ?? (pointer ? active : undefined);
  if (next !== active && active) changing.add(active);
  active = next;
  if (hovered) nearby.push(hovered);

  for (const bloom of nearby) {
    bloom.holdUntil = time + 2700;
    bloom.opening = bloom.openness < 1;
    changing.add(bloom);
  }


  const elapsed = previousTime === undefined ? 16 : Math.min(50, time - previousTime);
  previousTime = time;
  for (const bloom of changing) {
    const before = bloom.openness;
    const staysOpen = bloom === active || (coverActive && bloom.plant.startsOpen);
    if (reducedMotion.matches) {
      bloom.openness = Number(staysOpen || nearby.includes(bloom));
      bloom.opening = false;
      bloom.holdUntil = 0;
      changing.delete(bloom);
    } else if (bloom.opening) {
      bloom.openness = Math.min(1, bloom.openness + elapsed / 1350);
      if (bloom.openness === 1) {
        bloom.opening = false;
        bloom.holdUntil = Math.max(bloom.holdUntil, time + 320);
      }
    } else if (staysOpen) {
      changing.delete(bloom);
    } else if (time < bloom.holdUntil) {
      continue;
    } else {
      bloom.openness = Math.max(0, bloom.openness - elapsed / 2600);
      if (bloom.openness === 0) changing.delete(bloom);
    }

    if (bloom.openness !== before) paintBloom(bloom, width, height);
  }


  if (pointerMoved) {
    lastPointerMove = time;
    pointerMoved = false;
  }
  const motion = pointer && lastPointerMove !== undefined && !reducedMotion.matches
    ? Math.max(0, 1 - (time - lastPointerMove) / 420)
    : 0;
  let swaying = false;
  paint.clearRect(0, 0, width, height);
  for (const layer of layers) {
    const offset = offsets.get(layer);
    paint.save();
    paint.translate(-offset, -offset);
    paint.scale((width + offset * 2) / width, (height + offset) / height);
    paint.drawImage(layer.image, 0, 0);
    for (const bloom of blooms) {
      if (bloom.layer === layer && bloom.branchGrowth > 0) {
        paint.drawImage(bloom.branches, bloom.branchLeft, bloom.branchTop);
      }
    }
    for (const bloom of blooms) {
      if (bloom.layer === layer && bloom !== active) swaying = drawBloomImage(bloom, time, motion) || swaying;
    }
    if (active?.layer === layer) swaying = drawBloomImage(active, time, motion) || swaying;
    paint.restore();
  }

  for (const bloom of blooms) {
    const link = flowerLinks.get(bloom.plant.name);
    if (!link) continue;
    const offset = offsets.get(bloom.layer);
    const scaleX = (width + offset * 2) / width;
    const scaleY = (height + offset) / height;
    const radius = bloom.plant.size * Math.min(width, height * 1.7);
    link.style.left = (bloom.x * scaleX - offset) + 'px';
    link.style.top = (bloom.y * scaleY - offset) + 'px';
    link.style.width = Math.max(44, radius * 1.85 * scaleX) + 'px';
    link.style.height = Math.max(44, radius * 1.85 * scaleY) + 'px';
    link.hidden = false;
  }
  still.hidden = true;
  if (changing.size || swaying || restoreAt !== undefined) scheduleGarden();
}

function scheduleGarden() {
  if (frame === undefined) frame = requestAnimationFrame(renderGarden);
}

function locatePointer(event) {
  pointerMoved = event.pointerType !== 'touch';
  restoreAt = undefined;
  if (coverActive) {
    coverActive = false;
    for (const bloom of blooms) {
      if (bloom.plant.startsOpen) changing.add(bloom);
    }
  }
  pointer = { x: event.clientX, y: event.clientY };
  scheduleGarden();
}

function clearPointer() {
  pointerMoved = false;
  lastPointerMove = undefined;
  if (!coverActive) restoreAt = 0;
  pointer = undefined;
  scheduleGarden();
}

scene.addEventListener('pointermove', event => {
  if (event.pointerType !== 'touch') locatePointer(event);
});
scene.addEventListener('pointerdown', locatePointer);
scene.addEventListener('pointerleave', event => {
  if (event.pointerType !== 'touch') clearPointer();
});
scene.addEventListener('pointercancel', clearPointer);
addEventListener('scroll', scheduleGarden, { passive: true });
addEventListener('resize', scheduleGarden);
reducedMotion.addEventListener('change', scheduleGarden);
scheduleGarden();

for (const button of document.querySelectorAll('[data-postal-giro]')) {
  const front = button.querySelector('.postal-anverso, .historia-foto-anverso');
  const back = button.querySelector('.postal-reverso, .historia-foto-reverso');
  const label = button.getAttribute('aria-label');

  button.addEventListener('click', () => {
    const turned = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(turned));
    button.setAttribute('aria-label', turned ? 'Volver a ver la foto' : label);
    button.setAttribute('aria-describedby', turned ? back.id : front.id);
    front.setAttribute('aria-hidden', String(turned));
    back.setAttribute('aria-hidden', String(!turned));
  });
}

// Escribe un texto letra a letra, como a mano. Devuelve cuánto tarda en segundos.
function writeByHand(element, text, start = 0, speed = 1) {
  element.textContent = '';
  let delay = start;
  text.split(' ').forEach((word, index) => {
    if (index) element.append(' ');
    const wordBox = document.createElement('span');
    wordBox.className = 'palabra';
    for (const letter of word) {
      const span = document.createElement('span');
      span.className = 'letra';
      span.textContent = letter;
      const duration = (.12 + Math.random() * .1) / speed;
      span.style.setProperty('--retraso', delay.toFixed(2) + 's');
      span.style.setProperty('--dur', duration.toFixed(2) + 's');
      delay += duration * .85;
      wordBox.append(span);
    }
    element.append(wordBox);
    delay += .12 / speed;
  });
  return delay;
}

// Nombre escrito a mano sobre el cursor al pasar por cada flor protagonista.
{
  const people = {
    rosa: { name: 'Mamá' },
    azul: { name: 'Gonzalo' },
    naranja: { name: 'Papá' },
    verde: { name: 'Ana' },
  };
  const label = scene.querySelector('.flor-nombre');
  let shown;
  let currentLink;
  let hideTimer;

  function follow(event) {
    const box = scene.getBoundingClientRect();
    let x = event.clientX;
    let y = event.clientY;
    // El nombre no se aleja de su flor: se queda dentro del área de esa flor aunque el
    // cursor siga moviéndose por el resto del jardín.
    if (currentLink) {
      const flor = currentLink.getBoundingClientRect();
      const margin = 6;
      x = Math.min(Math.max(x, flor.left + margin), flor.right - margin);
      y = Math.min(Math.max(y, flor.top + margin), flor.bottom - margin);
    }
    label.style.setProperty('--x', (x - box.left) + 'px');
    label.style.setProperty('--y', (y - box.top) + 'px');
  }

  function showName(flower, event, link) {
    const person = people[flower];
    if (!person) return;
    clearTimeout(hideTimer);
    if (link) currentLink = link;
    if (event) follow(event);
    if (shown === flower) return;
    shown = flower;
    writeByHand(label, person.name, 0, 1.4);
    label.hidden = false;
    label.classList.add('es-visible');
  }

  function hideName() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      shown = undefined;
      currentLink = undefined;
      label.classList.remove('es-visible');
    }, 180);
  }

  for (const [flower, link] of flowerLinks) {
    link.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'touch') showName(flower, event, link);
    });
    link.addEventListener('pointermove', event => {
      if (event.pointerType !== 'touch') follow(event);
    });
    link.addEventListener('pointerleave', hideName);
    link.addEventListener('focus', () => {
      const box = link.getBoundingClientRect();
      showName(flower, { clientX: box.left + box.width / 2, clientY: box.top + box.height / 2 }, link);
    });
    link.addEventListener('blur', hideName);
  }
}

// Pantalla de bienvenida: se escribe el saludo y después se desvanece sobre el jardín.
{
  const welcome = document.querySelector('#bienvenida');
  const title = welcome.querySelector('.bienvenida-texto');
  let gone = false;
  let fadeTimer;

  function fadeOut() {
    if (gone) return;
    gone = true;
    clearTimeout(fadeTimer);
    welcome.classList.add('se-va');
    document.body.classList.remove('con-bienvenida');
    setTimeout(() => { welcome.hidden = true; }, 1300);
  }

  const start = () => {
    const writing = reducedMotion.matches ? 0 : writeByHand(title, title.textContent, .3, 2);
    title.classList.add('lista');
    fadeTimer = setTimeout(fadeOut, (writing + (reducedMotion.matches ? 2 : .9)) * 1000);
  };
  (document.fonts?.load('italic 700 40px "Lletra de Palo"') ?? Promise.resolve()).catch(() => {}).finally(start);

  welcome.addEventListener('click', fadeOut);
  addEventListener('keydown', event => {
    if (!gone && (event.key === 'Enter' || event.key === 'Escape' || event.key === ' ')) fadeOut();
  });
}

// Al empezar a recorrer el jardín desaparecen la cita, el título y los botones.
{
  const home = document.querySelector('.inicio');
  const welcome = document.querySelector('#bienvenida');
  const explore = () => {
    if (welcome && !welcome.hidden && !welcome.classList.contains('se-va')) return;
    home.classList.add('explorando');
    scene.removeEventListener('pointermove', explore);
    scene.removeEventListener('pointerdown', explore);
  };
  scene.addEventListener('pointermove', explore);
  scene.addEventListener('pointerdown', explore);
}

{
  // Las flores sin postal diseñada todavía no abren nada.
  for (const [flower, link] of flowerLinks) {
    if (!document.querySelector(`.postal-flor[data-flor="${flower}"]`)) {
      link.addEventListener('click', event => event.preventDefault());
    }
  }
}

// Historias y Kleine-Levin se abren en ventanas encima del jardín.
{
  const openWindow = name => {
    const target = document.querySelector('#ventana-' + name);
    if (!target) return;
    for (const other of document.querySelectorAll('dialog[open]')) other.close();
    target.scrollTop = 0;
    if (typeof target.showModal === 'function') target.showModal();
    else target.setAttribute('open', '');
  };
  for (const button of document.querySelectorAll('[data-abrir]')) {
    button.addEventListener('click', () => openWindow(button.dataset.abrir));
  }
  for (const panel of document.querySelectorAll('.ventana')) {
    panel.addEventListener('click', event => {
      if (event.target.closest('[data-cerrar-ventana]')) {
        event.preventDefault();
        panel.close();
        return;
      }
      if (event.target.classList.contains('carpeta')) {
        panel.close();
        return;
      }
      if (event.target === panel) {
        const box = panel.getBoundingClientRect();
        const inside = event.clientX >= box.left && event.clientX <= box.right &&
          event.clientY >= box.top && event.clientY <= box.bottom;
        if (!inside) panel.close();
      }
    });
  }
}

// Postales de las flores: composiciones sueltas sobre el jardín.
{
  // Flor pixelada grande dibujada con el mismo sistema que el jardín.
  function paintPostcardFlower(canvas, color) {
    const ctx = canvas.getContext('2d');
    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);
    const unit = Math.min(width, height * 1.7);
    const plants = [
      { x: .42, height: .72, lean: .14, size: .34, color, petals: 5 },
      { x: .62, height: .42, lean: -.04, size: .26, color, petals: 6 },
      { x: .18, height: .26, lean: .06, size: .2, color, petals: 5 },
    ];
    for (const plant of plants) drawStem(ctx, plant, width, height, .95);
    for (const plant of plants) {
      ctx.save();
      ctx.translate(plant.x * width + plant.lean * unit, height * (1.03 - plant.height));
      drawBloom(ctx, plant, plant.size * unit, .95, 1);
      ctx.restore();
    }
    stipple(ctx, width, height, 235);
  }

  // Flor trazada a mano: bucles sueltos para los pétalos y un tallo que se enreda.
  function drawScribbleFlower(group) {
    const random = randomField(7741);
    const jitter = amount => (random() - .5) * amount;
    const paths = [];
    const cx = 330;
    const cy = 400;
    const petals = 6;
    for (let pass = 0; pass < 3; pass++) {
      let d = `M${cx + jitter(20)} ${cy + jitter(20)}`;
      for (let petal = 0; petal < petals; petal++) {
        const angle = (petal / petals) * Math.PI * 2 + pass * .35 + jitter(.4);
        const reach = 270 + jitter(130);
        const width = .45 + random() * .35;
        const tipX = cx + Math.cos(angle) * reach;
        const tipY = cy + Math.sin(angle) * reach * .85;
        const a1 = angle - width;
        const a2 = angle + width;
        d += ` C${cx + Math.cos(a1) * reach * .9 + jitter(30)} ${cy + Math.sin(a1) * reach * .8 + jitter(30)},`
          + ` ${tipX + jitter(40)} ${tipY + jitter(40)}, ${tipX} ${tipY}`;
        d += ` C${tipX + jitter(50)} ${tipY + jitter(50)},`
          + ` ${cx + Math.cos(a2) * reach * .8 + jitter(30)} ${cy + Math.sin(a2) * reach * .7 + jitter(30)},`
          + ` ${cx + jitter(40)} ${cy + jitter(40)}`;
      }
      paths.push({ d, width: [14, 9, 6][pass] });
    }
    // Corazón enmarañado de la flor.
    let knot = `M${cx} ${cy}`;
    for (let turn = 0; turn < 7; turn++) {
      const r = 40 + random() * 50;
      knot += ` q${jitter(r * 2)} ${-r - jitter(r)}, ${jitter(r * 2)} ${jitter(r * 2)}`;
    }
    paths.push({ d: knot, width: 18 });
    // Tallo que baja y se escapa por la izquierda con algún bucle.
    paths.push({ d: `M${cx - 10} ${cy + 40} C ${cx - 40} 470, ${cx + 30} 560, ${cx - 60} 640 S ${cx - 200} 700, ${cx - 160} 760 S 40 790, -40 830`, width: 10 });
    paths.push({ d: `M${cx + 20} ${cy + 60} C ${cx + 60} 520, ${cx + 160} 600, ${cx + 300} 700 S 700 760, 800 800`, width: 7 });
    paths.push({ d: `M${cx - 30} 600 c -60 -40, -140 10, -90 60 s 120 0, 70 -70 S ${cx - 260} 520, ${cx - 330} 470`, width: 8 });
    paths.push({ d: `M80 60 C 140 140, 180 220, ${cx - 120} ${cy - 20}`, width: 6 });

    let delay = .45;
    group.innerHTML = paths.map(path => {
      const duration = .7 + path.d.length / 900;
      const markup = `<path pathLength="1" d="${path.d}" stroke-width="${path.width}" style="--retraso:${delay.toFixed(2)}s;--dur:${duration.toFixed(2)}s"></path>`;
      delay += duration * .55;
      return markup;
    }).join('');
  }

  const option = new URLSearchParams(location.search).get('opcion');
  for (const postcard of document.querySelectorAll('.postal-flor')) {
    const flower = postcard.dataset.flor;
    if (postcard.dataset.opcion !== (['a', 'b'].includes(option) ? option : 'c')) continue;
    const link = flowerLinks.get(flower);
    const canvasFlower = postcard.querySelector('.postal-flor-flor');
    const scribble = postcard.querySelector('.postal-papel-trazo-lineas');
    const sheet = postcard.querySelector('.postal-flor-composicion, .postal-papel-hoja, .sobre-caja');
    const color = getComputedStyle(sheet).getPropertyValue('--rosa').trim() || '#c35d8a';
    let painted = false;
    link?.addEventListener('click', event => {
      event.preventDefault();
      if (!painted) {
        if (canvasFlower) paintPostcardFlower(canvasFlower, color);
        if (scribble) drawScribbleFlower(scribble);
        painted = true;
      }
      if (typeof postcard.showModal === 'function') postcard.showModal();
      else postcard.setAttribute('open', '');
    });
    postcard.addEventListener('click', event => {
      // La hoja abierta es más grande que el sobre: un clic dentro de ella (también su cruz)
      // no cierra la postal.
      if (event.target.closest('.carta-abierta')) return;
      const box = sheet.getBoundingClientRect();
      const inside = event.clientX >= box.left && event.clientX <= box.right &&
        event.clientY >= box.top && event.clientY <= box.bottom;
      if (!inside) postcard.close();
    });
  }
}

// Postal rosa · opción C: la carta abre la hoja con el texto; la tira de fotomatón abre
// el reverso de la hoja con las tres flores.
for (const postcard of document.querySelectorAll('.postal-sobre')) {
  {
    const closed = postcard.querySelector('.cartas');
    const letter = postcard.querySelector('.cartas-carta');
    const strip = postcard.querySelector('.cartas-fotomaton');
    const sheets = { carta: postcard.querySelector('.carta-doblada:not(.carta-flores)'), flores: postcard.querySelector('.carta-flores') };

    const open = sheet => {
      if (!closed.hidden) {
        const show = () => {
          closed.hidden = true;
          sheet.hidden = false;
          if (!reducedMotion.matches) {
            sheet.animate([{ scale: '.55', opacity: 0 }, { scale: '1', opacity: 1 }], { duration: 650, easing: 'cubic-bezier(.2, .75, .2, 1)' });
          }
          sheet.querySelector('.carta-abierta-volver').focus({ preventScroll: true });
        };
        if (reducedMotion.matches) return show();
        closed.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: 'ease-in' }).onfinish = show;
      }
    };
    const reset = () => {
      Object.values(sheets).forEach(sheet => { if (sheet) sheet.hidden = true; });
      closed.hidden = false;
    };

    letter.addEventListener('click', () => open(sheets.carta));
    strip?.addEventListener('click', () => open(sheets.flores));
    for (const [name, sheet] of Object.entries(sheets)) {
      sheet?.querySelector('.carta-abierta-volver').addEventListener('click', () => {
        reset();
        (name === 'flores' ? strip : letter).focus({ preventScroll: true });
      });
    }
    postcard.querySelector('.sobre-cerrar')?.addEventListener('click', () => postcard.close());
    postcard.addEventListener('close', reset);
  }
}

// Historias: libreta limpia en el centro. Cada página cambia de foto a su propio ritmo,
// irregular, como en el vídeo de referencia (entre 0,5 y 1,1 s). Al terminar quedan las cuatro
// fotos de siempre; al pasar el ratón se amplían, al hacer clic viajan al centro y se dan la vuelta.
// Un clic en la libreta (fuera de las fotos) vuelve a empezar la animación.
{
  const panel = document.querySelector('#ventana-historias');
  const book = panel?.querySelector('.libreta2');
  if (book) {
    const controls = panel.querySelector('.album-controles');
    const pages = [...book.querySelectorAll('.libreta2-pagina')];
    const cards = [...book.querySelectorAll('.final-carta')];
    const closeStory = book.querySelector('.final-cerrar');
    const finals = new Set(cards.map(card => card.querySelector('img').getAttribute('src')));
    const photos = book.dataset.fotos.split('|').map(item => {
      const [src, style] = item.split('::');
      return { src, style: (style || '').split(' ').filter(Boolean) };
    }).filter(photo => !finals.has(photo.src));
    let timers = [];

    const wide = new Map();
    for (const photo of photos) {
      const probe = new Image();
      probe.onload = () => wide.set(photo.src, probe.naturalWidth > probe.naturalHeight * .8);
      probe.src = photo.src;
    }

    function show(page, photo) {
      const [front, back] = [...page.querySelectorAll('.escena-foto')].sort((a, b) => b.classList.contains('visible') - a.classList.contains('visible'));
      back.className = 'escena-foto ' + photo.style.join(' ') + (wide.get(photo.src) ? ' apaisada' : '');
      back.src = photo.src;
      back.classList.add('visible');
      front.classList.remove('visible');
    }

    function closeCard() {
      book.classList.remove('leyendo');
      cards.forEach(card => card.setAttribute('aria-pressed', 'false'));
    }

    function reset() {
      timers.forEach(clearTimeout);
      timers = [];
      book.classList.remove('terminado');
      closeCard();
      for (const image of book.querySelectorAll('.escena-foto')) {
        image.className = 'escena-foto';
        image.removeAttribute('src');
      }
      if (controls) controls.hidden = true;
    }

    function play() {
      reset();
      const queue = [...photos].sort(() => Math.random() - .5);
      if (reducedMotion.matches) {
        book.classList.add('terminado');
        return;
      }
      // Cada página cambia de foto a su propio ritmo, irregular entre .5 y 1.1 s,
      // para que las dos páginas no vayan sincronizadas (antes se repartían las fotos
      // al azar desde un único reloj, así que a veces una página se quedaba quieta
      // mientras la otra encadenaba varias seguidas: se veía a trompicones).
      let finished = 0;
      [0, 1].forEach(side => {
        const tick = () => {
          const photo = queue.shift();
          if (!photo) {
            finished += 1;
            if (finished === 2) timers.push(setTimeout(() => book.classList.add('terminado'), 500));
            return;
          }
          show(pages[side], photo);
          timers.push(setTimeout(tick, 500 + Math.random() * 600));
        };
        timers.push(setTimeout(tick, 300 + Math.random() * 300));
      });
    }

    for (const card of cards) {
      card.addEventListener('click', event => {
        event.stopPropagation();
        if (card.getAttribute('aria-pressed') === 'true') {
          closeCard();
          return;
        }
        closeCard();
        card.style.transform = 'none';
        const from = card.getBoundingClientRect();
        card.style.transform = '';
        const box = book.getBoundingClientRect();
        card.style.setProperty('--dx', `${box.left + box.width / 2 - (from.left + from.width / 2)}px`);
        card.style.setProperty('--dy', `${box.top + box.height / 2 - (from.top + from.height / 2)}px`);
        card.setAttribute('aria-pressed', 'true');
        book.classList.add('leyendo');
      });
    }

    closeStory?.addEventListener('click', event => {
      event.stopPropagation();
      closeCard();
    });

    book.addEventListener('click', event => {
      if (event.target.closest('.final-carta, .cerrar-x')) return;
      if (book.classList.contains('leyendo')) closeCard();
      else if (book.classList.contains('terminado')) play();
    });

    for (const opener of document.querySelectorAll('[data-abrir="historias"]')) {
      opener.addEventListener('click', () => requestAnimationFrame(play));
    }
    panel.addEventListener('close', reset);
    reset();
  }
}

// Flor de datos «Antes»: al pulsar la primera flor se abre un lienzo con la flor de puntos
// de Lucía. Primero llegan los puntos rojos (mensajes de su madre) y después los negros
// (los suyos). Ya formada, la flor se mece un poco y el ratón aparta los puntos.
for (const sheet of document.querySelectorAll('.carta-flores')) {
  const stage = sheet.querySelector('.flor-lienzo');
  if (stage) {
    const canvas = stage.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    // Rosa de las tres flores de mamá y verde oliva oscuro de los nombres.
    const colors = { 1: [214, 80, 132], 0: [84, 88, 48] };
    const ink = [38, 34, 36];
    const cache = new Map();
    let dots = [];
    let frame = 0;
    let start = 0;
    let mouse = { x: -1e4, y: -1e4 };
    // Palabras de una conversación normal con mamá: aparecen donde pasa el ratón.
    const love = ['te quiero', 'te quiero mucho', 'un beso', 'un abrazo', 'mi niña', 'cariño', 'te echo de menos',
      'estoy contigo', 'qué orgullosa estoy', 'te quiero, mamá', 'besitos', 'mi vida', 'aquí estoy', 'te quiero muchísimo'];
    const phrases = ['te quiero', '¿dónde nos vemos?', '¿cuánto te queda?', 'para comer', 'sopa', 'comprar',
      '¿has comido?', 'ya voy', 'llámame', '¿cómo estás?', 'un beso', '¿qué cenamos?', 'avísame al llegar',
      'abrígate', 'te recojo', 'pan', 'fruta', '¿a qué hora?', 'buenas noches', 'descansa', 'voy de camino',
      'vale', 'mañana', 'médico', 'cuídate', '¿necesitas algo?', 'estoy aquí', 'leche', 'ya he llegado',
      'buenos días', 'mamá', 'la compra', '¿vienes?', 'a las dos', 'tortilla', 'un abrazo'];
    let words = [];
    // Durante el Kleine-Levin: casi todo lo escribe mamá; Lucía contesta muy poco.
    const duringMom = ['ya llego', '¿cómo estás?', 'no te preocupes', 'poco a poco', 'te quiero', 'se está haciendo más largo',
      'estoy aquí', 'descansa', 'ya queda menos', 'te quiero mucho', 'tranquila', 'voy para allá', '¿has dormido?', 'un beso', 'aquí estoy'];
    const duringMe = ['ok', 'vale', 'lo siento'];
    // Después: vuelve la conversación. Lo rosa es de mamá; lo verde, de Lucía.
    const afterMom = ['Lucía, menos mal que has vuelto', 'ahora vamos a hacer planes', 'te quiero', 'qué alegría oírte',
      'te he echado de menos', '¿salimos a comer?', 'te quiero mucho'];
    const afterMe = ['por fin ya estoy mejor', 'mamá, cuánto echaba de menos estar bien', 'ya estoy aquí', 'te quiero, mamá',
      'tengo ganas de hacer planes'];
    // Palabras de cada persona (además de mamá). «otro» = sus mensajes; «yo» = los míos.
    const people = {
      'postal-flor-azul-c': {
        antes: {
          otro: ['¿cómo has dormido?', 'bien', 'te quiero mucho', 'hoy nos vemos', '¿cómo va el trabajo?', 'buenos días', 'un beso', '¿qué haces?'],
          yo: ['bien', '¿cómo has dormido?', 'te quiero mucho', 'hoy nos vemos', '¿cómo va el trabajo?', 'buenos días', 'ya he salido']
        },
        durante: {
          otro: ['¿cómo estás?', 'estoy aquí', 'te quiero', 'ya queda menos', 'descansa', 'te echo de menos', '¿necesitas algo?', 'pienso en ti'],
          yo: ['te quiero', 'se me hace eterno', 'no me veo bien', 'estoy odiando esto', 'te echo de menos']
        },
        despues: {
          otro: ['te amo', 'qué bien que ya estás a tope', 'hoy nos vemos', 'te he echado de menos'],
          yo: ['te amo', 'por fin estoy bien', 'hoy nos vemos', 'qué ganas de verte']
        }
      },
      'postal-flor-naranja-c': {
        antes: {
          otro: ['hoy juega el Barça', 'avísame si vienes', 'preparo la cena', 'te quiero', 'tu hermana te quiere', '¿qué tal el día?', '¿vienes a cenar?'],
          yo: ['vale', 'te quiero', 'hoy voy', '¿cenamos juntos?', '¿qué tal la Dani?', 'ok', 'ahora salgo']
        },
        durante: {
          otro: ['Luchi, ¿cómo estás?', 'queda poco', 'qué largo se está haciendo', 'ánimo', 'un beso', 'aquí estoy'],
          yo: ['ok', 'ciao', 'no vengas', 'vale', 'gracias']
        },
        despues: {
          otro: ['hoy juega el Barça', 'avísame si vienes', 'preparo la cena', 'qué bien que ya estés mejor', 'te quiero'],
          yo: ['vale', 'te quiero', 'hoy voy', '¿cenamos juntos?', 'ya estoy mejor']
        }
      },
      'postal-flor-verde-c': {
        antes: {
          otro: ['¿a qué hora llegas?', 've bajando', 'te recojo ahora', '¿hoy vamos?', 'ya estoy abajo', '¿vienes?'],
          yo: ['ya bajo', 'vale', 'sí, vamos', 'ahora salgo', 'dos minutos']
        },
        durante: {
          otro: ['Lucía, no te preocupes', 'aquí estoy, llegando', 'te echo de menos', '¿quieres que vaya a verte?', 'estoy aquí'],
          yo: ['no, gracias', 'ok', 'vale', 'quiero volver']
        },
        despues: {
          otro: ['por fin has vuelto', 'tenía ganas de verte', 'qué largo se ha hecho', 'qué alegría'],
          yo: ['yo también tenía ganas de verte', 'ya estoy mejor', 'qué largo se ha hecho', 'vamos a vernos pronto']
        }
      }
    };
    const own = people[sheet.closest('dialog')?.id];
    let mode = 'antes';
    let axis = 0;
    let bounds = null;
    let photo = null;
    let settle = 4200;
    let grid = 4;
    let lastWord = { x: -1e4, y: -1e4, t: 0 };

    const load = src => {
      if (!cache.has(src)) {
        const get = (tries = 3) => fetch(src).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
          .catch(error => tries > 1 ? new Promise(res => setTimeout(res, 700)).then(() => get(tries - 1)) : Promise.reject(error));
        const promise = get();
        promise.catch(() => cache.delete(src));
        cache.set(src, promise);
      }
      return cache.get(src);
    };

    let palette = null;
    let silent = false;
    let fast = false;
    function layout(data, width, height) {
      palette = data.palette || null;
      // La flor es más grande, pero deja un margen mínimo a los cuatro lados; el título,
      // el subtítulo (abajo a la izquierda) y la leyenda (abajo a la derecha) ya llevan
      // su propio fondo, así que se leen igual aunque la flor pase detrás.
      const top = height * .08;
      const bottomMargin = height * .015;
      const sideMargin = width * .015;
      const scale = Math.min((width - sideMargin * 2) / data.w, (height - top - bottomMargin) / data.h);
      const left = (width - data.w * scale) / 2;
      // Si la flor es más ancha que alta no llena todo el hueco vertical: la centramos
      // en ese hueco en vez de pegarla siempre abajo, para que no quede toda la parte
      // de arriba vacía.
      const freeSpace = (height - top - bottomMargin) - data.h * scale;
      const base = top + freeSpace / 2;
      // Eje de giro: el centro de la flor. Rejilla: el paso entre puntos del dibujo.
      axis = left + data.w * .5 * scale;
      bounds = { left, top: base, width: data.w * scale, height: data.h * scale };
      grid = Math.max(3, data.p[0][3] * scale * 3.1);
      return data.p.map(([x, y, red, size, dark]) => {
        // La flor crece de abajo arriba, como una ola con ruido; los rosas (mamá) van un poco
        // por delante de los verdes (Lucía), pero se solapan para que no haya corte.
        const grow = (1 - y / data.h) * 1900;
        const order = grow + Math.random() * 900 + (red ? 0 : 550 + Math.random() * 500);
        const tx = left + x * scale;
        const ty = base + y * scale;
        const angle = Math.random() * Math.PI * 2;
        const far = Math.max(width, height) * (.5 + Math.random() * .4);
        return {
          tx, ty,
          x: tx + Math.cos(angle) * far,
          y: ty + Math.sin(angle) * far,
          r: Math.max(.6, size * scale),
          ci: red,
          color: palette ? palette[red] : colors[red],
          alpha: Math.min(1, .35 + dark * 1.1),
          delay: order,
          phase: Math.random() * Math.PI * 2,
          sway: Math.max(0, 1 - y / data.h),
          grow: 1 - y / data.h
        };
      });
    }

    function draw(now) {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const t = now - start;
      ctx.clearRect(0, 0, width, height);
      // Transformación: primero la foto de la flor; encima van apareciendo los puntos (en negro)
      // mientras la foto se desvanece; después los puntos se pintan de rosa y verde.
      if (photo && bounds) {
        const fade = fast ? (t < 700 ? Math.min(1, t / 400) : Math.max(0, 1 - (t - 700) / 1800)) : (t < 1400 ? Math.min(1, t / 600) : Math.max(0, 1 - (t - 1400) / 3600));
        if (fade > 0) {
          ctx.save();
          ctx.globalAlpha = fade;
          ctx.drawImage(photo, bounds.left, bounds.top, bounds.width, bounds.height);
          ctx.restore();
        }
      }
      for (const p of dots) {
        let k, ease, x, y, color = p.color;
        if (photo) {
          k = t >= p.appear ? 1 : 0;
          if (!k) continue;
          ease = Math.min(1, (t - p.appear) / 500);
          x = p.tx;
          y = p.ty;
          const paint = Math.min(1, Math.max(0, (t - p.paint) / 600));
          color = [0, 1, 2].map(i => Math.round(ink[i] + (p.color[i] - ink[i]) * paint));
        } else {
          k = Math.min(1, Math.max(0, (t - p.delay) / 1300));
          if (k <= 0) continue;
          ease = 1 - Math.pow(1 - k, 3);
          x = p.x + (p.tx - p.x) * ease;
          y = p.y + (p.ty - p.y) * ease;
        }
        if (k >= 1 && t > settle - 300) {
          // Ya formada, la flor gira despacio sobre sí misma, como en el vídeo de referencia:
          // la forma se mueve pero los puntos saltan de casilla en una rejilla fija.
          const life = t - settle;
          const turn = Math.sin(life / 1800) * .85 * Math.min(1, life / 1500);
          const lean = Math.sin(life / 2300 + 1) * .12 * Math.min(1, life / 1500);
          const lift = 1 - p.sway;
          x = axis + (x - axis) * Math.cos(turn * (.35 + .65 * p.sway)) + lean * (lift - 1) * -height * .25 * p.sway;
          y += Math.sin(turn) * (x - axis) * .08 * p.sway;
          // Además, una ola de viento que sube por el tallo y mueve más los pétalos.
          x += Math.sin(life / 850 + p.ty / 70) * 10 * p.sway * p.sway;
          y += Math.cos(life / 1100 + p.tx / 90) * 4 * p.sway;
          x = Math.round(x / grid) * grid;
          y = Math.round(y / grid) * grid;
          const dx = x - mouse.x, dy = y - mouse.y, d2 = dx * dx + dy * dy;
          if (d2 < 3600) {
            const d = Math.sqrt(d2) || 1;
            const push = (1 - d2 / 3600) * 16;
            x += dx / d * push;
            y += dy / d * push;
          }
        }
        ctx.fillStyle = `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${p.alpha * ease})`;
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      words = words.filter(word => now - word.born < word.life);
      for (const word of words) {
        const age = now - word.born;
        const fade = Math.min(1, age / (word.quick ? 180 : 450), (word.life - age) / 600);
        ctx.font = word.font;
        ctx.fillStyle = `rgba(${word.color[0]}, ${word.color[1]}, ${word.color[2]}, ${.9 * fade})`;
        ctx.fillText(word.text, word.x, word.y);
      }
      ctx.restore();
      frame = requestAnimationFrame(draw);
    }

    async function open(src, photoSrc) {
      cancelAnimationFrame(frame);
      stage.hidden = false;
      let data;
      try { data = await load(src); } catch { stage.hidden = true; return; }
      photo = null;
      if (photoSrc && !reducedMotion.matches) {
        photo = await new Promise(resolve => {
          const image = new Image();
          image.onload = () => resolve(image);
          image.onerror = () => resolve(null);
          image.src = photoSrc;
        });
      }
      const ratio = window.devicePixelRatio || 1;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      dots = layout(data, width, height);
      if (photo) {
        dots.forEach(p => {
          // Los puntos salen poco a poco, ya con su color, encima de la foto.
          p.appear = fast ? 500 + Math.random() * 1500 : 1000 + Math.random() * 3600;
          p.paint = 0;
        });
        settle = fast ? 3300 : 5600;
      } else {
        settle = 4200;
      }
      if (reducedMotion.matches) dots.forEach(p => { p.delay = 0; p.x = p.tx; p.y = p.ty; });
      cancelAnimationFrame(frame);
      start = performance.now() - (reducedMotion.matches ? 9000 : 0);
      frame = requestAnimationFrame(draw);
      stage.querySelector('.flor-lienzo-cerrar').focus({ preventScroll: true });
    }

    function close() {
      cancelAnimationFrame(frame);
      words = [];
      stage.hidden = true;
    }

    // Cada flor (antes, durante…) rellena el título, la fecha y la leyenda con sus datos.
    const label = (selector, text) => stage.querySelectorAll(selector).forEach(node => { node.textContent = text; });
    for (const foto of sheet.querySelectorAll('button.carta-flores-flor[data-foto]')) {
      const warm = new Image();
      warm.src = foto.dataset.foto;
    }
    // Las 3 flores (antes/durante/después) en orden, para poder ir a la anterior o
    // a la siguiente pasando el ratón por el borde del lienzo.
    const buttons = [...sheet.querySelectorAll('button.carta-flores-flor[data-puntos]')];
    let current = 0;
    for (const button of buttons) {
      button.addEventListener('click', event => {
        event.stopPropagation();
        current = buttons.indexOf(button);
        label('.flor-lienzo-titulo', button.dataset.titulo || '');
        label('.flor-lienzo-fecha', button.dataset.fecha || '');
        label('.flor-momento', button.dataset.momento || '');
        mode = { DURANTE: 'durante', 'DESPUÉS': 'despues' }[button.dataset.titulo] || 'antes';
        silent = button.dataset.palabras === 'no';
        fast = button.dataset.rapido === 'si';
        stage.querySelector('.flor-lienzo-fecha').hidden = !button.dataset.fecha;
        open(button.dataset.puntos, button.dataset.foto);
      });
    }
    stage.querySelector('.flor-lienzo-cerrar').addEventListener('click', event => {
      event.stopPropagation();
      close();
    });
    // Borde del lienzo: a la izquierda vuelve a la flor anterior, a la derecha pasa
    // a la siguiente; el cursor (una flor de píxeles) se convierte en flecha ahí.
    const edgeZone = x => {
      if (x < canvas.clientWidth * .15) return 'prev';
      if (x > canvas.clientWidth * .85) return 'next';
      return null;
    };
    canvas.addEventListener('pointermove', event => {
      const box = canvas.getBoundingClientRect();
      const zone = edgeZone(event.clientX - box.left);
      canvas.classList.toggle('flor-lienzo--cursor-prev', zone === 'prev' && current > 0);
      canvas.classList.toggle('flor-lienzo--cursor-next', zone === 'next' && current < buttons.length - 1);
    });
    canvas.addEventListener('pointerleave', () => {
      canvas.classList.remove('flor-lienzo--cursor-prev', 'flor-lienzo--cursor-next');
    });
    canvas.addEventListener('click', event => {
      const box = canvas.getBoundingClientRect();
      const zone = edgeZone(event.clientX - box.left);
      if (zone === 'prev' && current > 0) buttons[current - 1].click();
      else if (zone === 'next' && current < buttons.length - 1) buttons[current + 1].click();
    });
    canvas.addEventListener('pointermove', event => {
      const box = canvas.getBoundingClientRect();
      mouse = { x: event.clientX - box.left, y: event.clientY - box.top };
      const now = performance.now();
      const moved = Math.hypot(mouse.x - lastWord.x, mouse.y - lastWord.y);
      // Una palabra cada medio segundo como mucho y, como máximo, tres a la vez.
      if (silent) return;
      // Igual para todas las flores: salen pronto y seguidas.
      if (moved < 18 || now - lastWord.t < 220 || words.length >= 4 || now - start < 1200) return;
      // Solo sobre la flor: busca el punto más cercano y usa su color.
      let near = null, best = 900;
      for (const p of dots) {
        const d = (p.tx - mouse.x) ** 2 + (p.ty - mouse.y) ** 2;
        if (d < best) { best = d; near = p; }
      }
      if (!near) return;
      lastWord = { x: mouse.x, y: mouse.y, t: now };
      const size = Math.round(Math.max(11, canvas.clientWidth / 48) * (.85 + Math.random() * .4));
      // Las palabras salen a los lados de la flor (no encima), a la altura del ratón.
      const pick = list => list[Math.floor(Math.random() * list.length)];
      const mom = palette ? near.ci === 0 : near.ci === 1;
      const text = own ? pick(own[mode][mom ? 'otro' : 'yo']) : mode === 'durante' ? (mom ? pick(duringMom) : pick(duringMe))
        : mode === 'despues' ? (mom ? pick(afterMom) : pick(afterMe))
        : (Math.random() < .55 ? pick(love) : pick(phrases));
      let minX = Infinity, maxX = -Infinity;
      for (const p of dots) {
        if (Math.abs(p.ty - mouse.y) < 26) { minX = Math.min(minX, p.tx); maxX = Math.max(maxX, p.tx); }
      }
      if (!isFinite(minX)) { minX = near.tx; maxX = near.tx; }
      ctx.font = `400 ${size}px "Bodoni Moda", Didot, serif`;
      const half = ctx.measureText(text).width / 2;
      const gap = 14 + Math.random() * 18;
      const width = canvas.clientWidth;
      // Junto al ratón, hacia el lado por el que pasa (fuera del centro de la flor).
      const outward = mouse.x < (minX + maxX) / 2 ? -1 : 1;
      // Busca el hueco libre (sin puntos ni otras palabras) más cercano al ratón, hacia fuera de la flor.
      const height = canvas.clientHeight;
      const free = (cx, cy) => {
        if (cx - half < 8 || cx + half > width - 8 || cy - size < 8 || cy + size > height - 8) return false;
        for (const p of dots) {
          if (Math.abs(p.tx - cx) < half + 6 && Math.abs(p.ty - cy) < size * .75 + 4) return false;
        }
        for (const w of words) {
          if (Math.abs(w.y - cy) < size * 1.2 && Math.abs(w.x - cx) < half + (w.half || 60) + 8) return false;
        }
        return true;
      };
      let x = outward < 0 ? minX - gap - half : maxX + gap + half;
      let y = mouse.y;
      if (!free(x, y)) {
        let found = false;
        for (let r = 30; r < 420 && !found; r += 24) {
          for (let k = 0; k < 16 && !found; k++) {
            const ang = (outward < 0 ? Math.PI : 0) + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * Math.PI / 8;
            const cx = mouse.x + Math.cos(ang) * (r + half), cy = mouse.y + Math.sin(ang) * r * .8;
            if (free(cx, cy)) { x = cx; y = cy; found = true; }
          }
        }
        if (!found) return;
      }
      words.push({
        text,
        x,
        y,
        half,
        color: near.color,
        font: `${Math.random() < .5 ? 'italic ' : ''}400 ${size}px "Bodoni Moda", Didot, serif`,
        born: now,
        quick: true,
        life: 1500 + Math.random() * 500
      });
      if (words.length > 140) words.shift();
    });
    canvas.addEventListener('pointerleave', () => { mouse = { x: -1e4, y: -1e4 }; });
    sheet.closest('dialog')?.addEventListener('close', close);
    new MutationObserver(() => { if (sheet.hidden) close(); }).observe(sheet, { attributes: true, attributeFilter: ['hidden'] });
  }
}

// Historias · óvalo: dentro de la ventana ovalada las fotos cambian rápido, en orden aleatorio,
// con filtros vintage (algunas en blanco y negro). La flecha de abajo a la derecha pasa la
// página y muestra a las cuatro personas; al pulsar una foto, va al centro y se da la vuelta.
{
  const panel = document.querySelector('#ventana-historias');
  const stamps = [...(panel?.querySelectorAll('.sello-foto') || [])];
  const photo = stamps[0];
  const book = panel?.querySelector('.libreta2');
  const album = panel?.querySelector('.ovalo-libro');
  const backdrop = panel?.querySelector('.ovalo-fondo');
  if (photo && book && album) {
    const all = book.dataset.fotos.split('|').map(item => {
      const [src, style] = item.split('::');
      return { src, style: (style || '').split(' ').filter(word => ['bn', 'sepia', 'desvaida', 'calida'].includes(word)) };
    });
    // Solo se muestran fotos ya descodificadas, para que nunca se vea el hueco vacío.
    const ready = [];
    all.forEach(item => {
      const preload = new Image();
      preload.src = item.src;
      preload.decode().then(() => ready.push(item)).catch(() => {});
    });
    let timers = [];
    let queue = [];
    let last = '';

    // Altura donde están las caras en cada foto, para que el recorte del sello no corte a nadie.
    const focus = { 'papa-1': 55, 'ana-2': 40, 'mama-3': 35, 'mama-5': 35, 'madre-1': 40, 'gonzalo-2': 60,
      'ana-4': 35, 'gonzalo-1': 35, 'gonzalo-4': 35, 'ana-1': 40, 'gonzalo-6': 38, 'pareja-1': 72, 'mama-4': 50,
      'gonzalo-3': 65, 'ana-3': 35, 'mama-2': 40, 'amiga-1': 68 };
    const focusOf = src => focus[src.split('/').pop().replace(/\.\w+$/, '')] ?? 45;
    // Cada vez cambia uno de los dos sellos, con una foto al azar.
    const next = target => {
      if (!ready.length) return;
      if (!queue.length) queue = [...ready].sort(() => Math.random() - .5);
      let item = queue.shift();
      if (stamps.some(img => img.getAttribute('src') === item.src) && queue.length) { queue.push(item); item = queue.shift(); }
      last = item.src;
      target.style.objectPosition = `center ${focusOf(item.src)}%`;
      target.src = item.src;
    };
    // Cada sello cambia de foto a su propio ritmo, irregular entre .5 y 1.1 s, en vez de los
    // dos a la vez a un compás fijo: así no van sincronizados y se ve más natural.
    const loop = target => {
      next(target);
      timers.push(setTimeout(() => loop(target), 500 + Math.random() * 600));
    };
    const resume = () => {
      timers.forEach(clearTimeout);
      timers = [];
      if (reducedMotion.matches) return;
      stamps.forEach((img, i) => {
        timers.push(setTimeout(() => loop(img), 150 + i * 220 + Math.random() * 250));
      });
    };
    const start = () => {
      timers.forEach(clearTimeout);
      timers = [];
      album.classList.remove('pasada');
      closeCards();
      stamps.forEach(img => next(img));
      resume();
    };
    const stop = () => { timers.forEach(clearTimeout); timers = []; };

    const cards = [...album.querySelectorAll('.ovalo-carta')];
    function closeCards() {
      cards.forEach(card => card.setAttribute('aria-pressed', 'false'));
    }
    for (const card of cards) {
      card.addEventListener('click', event => {
        event.stopPropagation();
        if (card.getAttribute('aria-pressed') === 'true') return closeCards();
        closeCards();
        card.style.transform = 'none';
        const from = card.getBoundingClientRect();
        card.style.transform = '';
        const page = album.getBoundingClientRect();
        card.style.setProperty('--dx', `${page.left + page.width / 2 - (from.left + from.width / 2)}px`);
        card.style.setProperty('--dy', `${page.top + page.height / 2 - (from.top + from.height / 2)}px`);
        card.setAttribute('aria-pressed', 'true');
      });
    }
    album.querySelector('.ovalo-pagina2').addEventListener('click', event => {
      if (!event.target.closest('.final-carta, .ovalo-flecha, .cerrar-x')) closeCards();
    });

    // Voltear el libro: gira hasta ponerse de canto, cambia de cara y termina de girar.
    const flip = toBack => {
      const swap = () => {
        album.classList.toggle('pasada', toBack);
        if (toBack) stop();
        else resume();
      };
      if (reducedMotion.matches) return swap();
      const half = { duration: 380, easing: 'cubic-bezier(.45, 0, .75, .4)' };
      album.animate([{ transform: 'rotateY(0deg)' }, { transform: `rotateY(${toBack ? 90 : -90}deg)` }], half).onfinish = () => {
        swap();
        album.animate([{ transform: `rotateY(${toBack ? -90 : 90}deg)` }, { transform: 'rotateY(0deg)' }], { duration: 380, easing: 'cubic-bezier(.25, .6, .55, 1)' });
      };
    };
    album.querySelector('.ovalo-flecha--siguiente').addEventListener('click', () => flip(true));
    album.querySelector('.ovalo-flecha--anterior').addEventListener('click', () => { closeCards(); flip(false); });

    for (const opener of document.querySelectorAll('[data-abrir="historias"]')) {
      opener.addEventListener('click', () => requestAnimationFrame(start));
    }
    panel.addEventListener('close', stop);
  }
}

// Cartas abiertas: el texto se ajusta al tamaño de la pantalla para que la foto siempre quepa debajo.
{
  const fit = sheet => {
    const text = sheet.querySelector('.carta-doblada-texto--todo');
    if (!text || !sheet.clientHeight || !text.textContent.trim()) return;
    const limit = sheet.clientHeight * .56;
    let size = 24;
    text.style.setProperty('--carta-letra', size + 'px');
    while (size > 10 && text.offsetHeight > limit) {
      size -= .5;
      text.style.setProperty('--carta-letra', size + 'px');
    }
  };
  const watch = new ResizeObserver(entries => entries.forEach(entry => fit(entry.target)));
  document.querySelectorAll('.carta-doblada:not(.carta-flores)').forEach(sheet => watch.observe(sheet));
  document.fonts?.ready.then(() => document.querySelectorAll('.carta-doblada:not(.carta-flores)').forEach(fit));
}
