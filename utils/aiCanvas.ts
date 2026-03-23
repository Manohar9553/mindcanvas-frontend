import { nanoid } from "nanoid";

// Base element properties
const BASE = {
  angle: 0,
  strokeColor: "#1e1e2e",
  backgroundColor: "transparent",
  fillStyle: "solid",
  strokeWidth: 2,
  strokeStyle: "solid",
  roughness: 0,
  opacity: 100,
  groupIds: [],
  frameId: null,
  roundness: { type: 3 },
  seed: Math.floor(Math.random() * 100000),
  version: 1,
  versionNonce: Math.floor(Math.random() * 100000),
  isDeleted: false,
  boundElements: null,
  updated: Date.now(),
  link: null,
  locked: false,
};

function makeRect(x: number, y: number, width: number, height: number, bg: string, label?: string) {
  const rect: any = {
    ...BASE,
    id: nanoid(),
    type: "rectangle",
    x,
    y,
    width,
    height,
    backgroundColor: bg,
    fillStyle: "solid",
    roundness: { type: 3 },
  };
  return rect;
}

function makeText(x: number, y: number, text: string, fontSize = 16, color = "#1e1e2e") {
  return {
    ...BASE,
    id: nanoid(),
    type: "text",
    x,
    y,
    width: text.length * (fontSize * 0.6),
    height: fontSize + 8,
    text,
    fontSize,
    fontFamily: 1,
    textAlign: "center",
    verticalAlign: "middle",
    baseline: fontSize,
    strokeColor: color,
    backgroundColor: "transparent",
    fillStyle: "solid",
    roundness: null,
  };
}

function makeArrow(x1: number, y1: number, x2: number, y2: number) {
  return {
    ...BASE,
    id: nanoid(),
    type: "arrow",
    x: x1,
    y: y1,
    width: x2 - x1,
    height: y2 - y1,
    points: [
      [0, 0],
      [x2 - x1, y2 - y1],
    ],
    startBinding: null,
    endBinding: null,
    lastCommittedPoint: null,
    startArrowhead: null,
    endArrowhead: "arrow",
    roundness: { type: 2 },
    backgroundColor: "transparent",
  };
}

// ──────────────────────────────────────────────
// Categories Layout
// ──────────────────────────────────────────────
export function buildCategoryElements(categories: { label: string; notes: string[] }[]) {
  const elements: any[] = [];
  const CARD_W = 200;
  const CARD_H = 40;
  const GROUP_GAP = 60;
  const ITEM_GAP = 10;
  const bgColors = ["#dbeafe", "#dcfce7", "#fef9c3", "#fce7f3", "#ede9fe"];

  let startX = 80;

  categories.forEach((cat, ci) => {
    const bg = bgColors[ci % bgColors.length];
    const totalH = CARD_H + cat.notes.length * (CARD_H + ITEM_GAP) + ITEM_GAP * 2;

    // Group header rectangle
    elements.push(makeRect(startX, 80, CARD_W, totalH, bg));
    elements.push(makeText(startX + CARD_W / 2 - (cat.label.length * 9) / 2, 90, cat.label, 16, "#1e1e2e"));

    // Item rows
    cat.notes.forEach((note, ni) => {
      const y = 80 + CARD_H + ITEM_GAP + ni * (CARD_H + ITEM_GAP);
      elements.push(makeRect(startX + 8, y, CARD_W - 16, CARD_H, "#ffffff"));
      elements.push(makeText(startX + 16, y + 12, note, 12, "#374151"));
    });

    startX += CARD_W + GROUP_GAP;
  });

  return elements;
}

// ──────────────────────────────────────────────
// Mind Map Layout
// ──────────────────────────────────────────────
export function buildMindMapElements(root: string, branches: { label: string; children: string[] }[]) {
  const elements: any[] = [];

  const ROOT_X = 400;
  const ROOT_Y = 300;
  const ROOT_W = 180;
  const ROOT_H = 50;

  // Root node
  elements.push(makeRect(ROOT_X, ROOT_Y, ROOT_W, ROOT_H, "#6366f1"));
  elements.push(makeText(ROOT_X + 10, ROOT_Y + 15, root, 16, "#ffffff"));

  const BRANCH_SPACING_Y = 160;
  const totalH = (branches.length - 1) * BRANCH_SPACING_Y;
  let branchStartY = ROOT_Y - totalH / 2;

  branches.forEach((branch, bi) => {
    const BRANCH_X = ROOT_X + 320;
    const BRANCH_Y = branchStartY + bi * BRANCH_SPACING_Y;
    const BRANCH_W = 160;
    const BRANCH_H = 40;

    // Branch node
    elements.push(makeRect(BRANCH_X, BRANCH_Y, BRANCH_W, BRANCH_H, "#818cf8"));
    elements.push(makeText(BRANCH_X + 10, BRANCH_Y + 12, branch.label, 14, "#ffffff"));

    // Arrow from root to branch
    elements.push(makeArrow(ROOT_X + ROOT_W, ROOT_Y + ROOT_H / 2, BRANCH_X, BRANCH_Y + BRANCH_H / 2));

    // Child nodes
    const CHILD_X = BRANCH_X + 240;
    const CHILD_SPACING_Y = 50;
    const childTotalH = (branch.children.length - 1) * CHILD_SPACING_Y;
    let childStartY = BRANCH_Y + BRANCH_H / 2 - childTotalH / 2;

    branch.children.forEach((child, ci) => {
      const CHILD_Y = childStartY + ci * CHILD_SPACING_Y;
      const CHILD_W = 140;
      const CHILD_H = 32;

      elements.push(makeRect(CHILD_X, CHILD_Y, CHILD_W, CHILD_H, "#e0e7ff"));
      elements.push(makeText(CHILD_X + 8, CHILD_Y + 9, child, 12, "#1e1e2e"));

      // Arrow from branch to child
      elements.push(makeArrow(BRANCH_X + BRANCH_W, BRANCH_Y + BRANCH_H / 2, CHILD_X, CHILD_Y + CHILD_H / 2));
    });
  });

  return elements;
}
