/**
 * Mapa Mental Interactivo - Motor SVG sin Navbar
 * El mapa ocupa toda la pantalla. Botón PDF flotante.
 */
document.addEventListener("DOMContentLoaded", () => {
  const svg = document.getElementById("mindmap-svg");
  const gContainer = document.getElementById("viewport-group");
  const drawer = document.getElementById("detail-drawer");
  const downloadPdfBtn = document.getElementById("btn-download-pdf");

  // Escala inicial para mostrar todo el mapa centrado
  let transform = {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
    scale: 0.68,
  };

  let isDragging = false;
  let startCoords = { x: 0, y: 0 };
  let selectedNodeId = null;
  let collapsedNodes = new Set();

  /* ── Colores y nombres de categoría ─────────────────────── */
  // Claves deben coincidir EXACTAMENTE con los valores de 'category' en data.js
  const CAT_COLORS = {
    root:         "#6366f1",
    fundamentos:  "#3b82f6",
    principios:   "#10b981",
    calidad:      "#8b5cf6",
    uml:          "#06b6d4",
    persistencia: "#f59e0b",
    resiliencia:  "#f43f5e",
    seguridad:    "#ef4444",
    arquitectura: "#a855f7",
    diseno:       "#ec4899",
    frameworks:   "#f97316",
    integracion:  "#14b8a6",
  };

  const CAT_NAMES = {
    root:         "Raíz",
    fundamentos:  "Fundamentos",
    principios:   "Principios",
    calidad:      "Calidad",
    uml:          "UML",
    persistencia: "Persistencia",
    resiliencia:  "Resiliencia",
    seguridad:    "Seguridad",
    arquitectura: "Arquitectura",
    diseno:       "Diseño OO",
    frameworks:   "Frameworks",
    integracion:  "Integración",
  };

  /* ── Dimensiones de nodos ───────────────────────────────── */
  const DIM = {
    root: { w: 250, h: 60 },
    branch: { w: 220, h: 52 },
    leaf: { w: 240, h: 130 },
  };

  /* ── Espaciado entre niveles ────────────────────────────── */
  const BRANCH_X = 340; // distancia del root a las ramas principales
  const LEAF_X = 320; // distancia de la rama a las hojas
  const LEAF_VGAP = 155; // gap vertical entre hojas
  const BRANCH_GAP = 50; // gap extra entre ramas del mismo lado

  /* ════════════════════════════════════════════════════════════
     CÁLCULO DE POSICIONES
     ════════════════════════════════════════════════════════════ */
  function calcLayout(data) {
    const nodes = [];
    const links = [];

    const root = {
      ...data,
      x: 0,
      y: 0,
      width: DIM.root.w,
      height: DIM.root.h,
      side: "center",
    };
    nodes.push(root);

    if (collapsedNodes.has(root.id) || !data.children) return { nodes, links };

    const children = data.children;
    const left = children.slice(0, Math.ceil(children.length / 2));
    const right = children.slice(Math.ceil(children.length / 2));

    function layoutSide(list, side) {
      const sign = side === "left" ? -1 : 1;
      const branchX = sign * BRANCH_X;

      // Altura que ocupa cada rama (# hojas visibles * gap)
      const heights = list.map((ch) => {
        const collapsed = collapsedNodes.has(ch.id);
        const n = !collapsed && ch.children ? ch.children.length : 0;
        return Math.max(1, n) * LEAF_VGAP;
      });

      const totalH =
        heights.reduce((a, b) => a + b, 0) + (list.length - 1) * BRANCH_GAP;
      let y = -totalH / 2;

      list.forEach((ch, i) => {
        const bH = heights[i];
        const branchY = y + bH / 2;

        const branchNode = {
          ...ch,
          x: branchX,
          y: branchY,
          width: DIM.branch.w,
          height: DIM.branch.h,
          side,
        };
        nodes.push(branchNode);
        links.push({
          source: root,
          target: branchNode,
          color: CAT_COLORS[ch.category] || "#64748b",
        });

        // Hojas
        if (!collapsedNodes.has(ch.id) && ch.children) {
          const leafX = branchX + sign * LEAF_X;
          const startY = branchY - ((ch.children.length - 1) * LEAF_VGAP) / 2;

          ch.children.forEach((sub, j) => {
            const leafNode = {
              ...sub,
              x: leafX,
              y: startY + j * LEAF_VGAP,
              width: DIM.leaf.w,
              height: DIM.leaf.h,
              side,
            };
            nodes.push(leafNode);
            links.push({
              source: branchNode,
              target: leafNode,
              color: CAT_COLORS[ch.category] || "#64748b",
            });
          });
        }

        y += bH + BRANCH_GAP;
      });
    }

    layoutSide(left, "left");
    layoutSide(right, "right");

    return { nodes, links };
  }

  /* ════════════════════════════════════════════════════════════
     RENDERIZADO SVG
     ════════════════════════════════════════════════════════════ */
  function render() {
    gContainer.setAttribute(
      "transform",
      `translate(${transform.x},${transform.y}) scale(${transform.scale})`,
    );

    const { nodes, links } = calcLayout(mindMapData);

    // 1. Conectores
    const lg = document.getElementById("links-group");
    lg.innerHTML = "";
    links.forEach((lnk) => {
      const path = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "path",
      );

      // Puntos de conexión en los bordes correctos
      const srcSide = lnk.source.side;
      const tgtSide = lnk.target.side;

      const sx =
        srcSide === "center"
          ? tgtSide === "left"
            ? lnk.source.x - lnk.source.width / 2
            : lnk.source.x + lnk.source.width / 2
          : srcSide === "left"
            ? lnk.source.x + lnk.source.width / 2
            : lnk.source.x - lnk.source.width / 2;
      const tx =
        tgtSide === "left"
          ? lnk.target.x + lnk.target.width / 2
          : lnk.target.x - lnk.target.width / 2;
      const sy = lnk.source.y;
      const ty = lnk.target.y;

      const cd = Math.abs(tx - sx) * 0.48;
      const cx1 = tgtSide === "left" ? sx - cd : sx + cd;
      const cx2 = tgtSide === "left" ? tx + cd : tx - cd;

      path.setAttribute(
        "d",
        `M${sx},${sy} C${cx1},${sy} ${cx2},${ty} ${tx},${ty}`,
      );
      path.setAttribute("class", "mindmap-connector");
      path.setAttribute("stroke", lnk.color);
      lg.appendChild(path);
    });

    // 2. Nodos con tarjetas HTML
    const ng = document.getElementById("nodes-group");
    ng.innerHTML = "";

    nodes.forEach((node) => {
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.setAttribute(
        "class",
        `mindmap-node${selectedNodeId === node.id ? " selected" : ""}`,
      );
      g.setAttribute("transform", `translate(${node.x},${node.y})`);

      const catColor = CAT_COLORS[node.category] || CAT_COLORS.root;
      const isLeaf = !node.children || node.children.length === 0;

      // ForeignObject
      const fo = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "foreignObject",
      );
      fo.setAttribute("x", -node.width / 2);
      fo.setAttribute("y", -node.height / 2);
      fo.setAttribute("width", node.width);
      fo.setAttribute("height", node.height);

      const card = document.createElement("div");
      const isRoot = node.category === "root";
      const isBranch = !isLeaf && !isRoot;

      if (isRoot || isBranch) {
        card.className = "node-card compact";
        card.style.setProperty("--node-color", catColor);
        card.innerHTML = `
          <span class="node-badge">${CAT_NAMES[node.category] || ""}</span>
          <div class="node-title">${node.label}</div>
        `;
      } else {
        // Hoja con info completa
        card.className = "node-card";
        card.style.setProperty("--node-color", catColor);
        card.innerHTML = `
          <span class="node-badge">${CAT_NAMES[node.category] || ""}</span>
          <div class="node-title">${node.label}</div>
          ${
            node.deQueTrata
              ? `
            <div class="node-trata">${node.deQueTrata}</div>
          `
              : ""
          }
          ${
            node.paraQueSirve
              ? `
            <div class="node-sirve">${node.paraQueSirve}</div>
          `
              : ""
          }
        `;
      }

      fo.appendChild(card);
      g.appendChild(fo);

      // Botón colapsar/expandir
      if (node.children && node.children.length > 0) {
        const collapsed = collapsedNodes.has(node.id);
        const tx =
          node.side === "left" ? -node.width / 2 - 14 : node.width / 2 + 14;

        const tg = document.createElementNS("http://www.w3.org/2000/svg", "g");
        const circ = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "circle",
        );
        circ.setAttribute("class", "toggle-circle");
        circ.setAttribute("cx", tx);
        circ.setAttribute("cy", 0);
        circ.setAttribute("r", 11);
        circ.setAttribute("stroke", catColor);

        const icon = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "text",
        );
        icon.setAttribute("class", "toggle-icon");
        icon.setAttribute("x", tx);
        icon.setAttribute("y", 0);
        icon.textContent = collapsed ? "+" : "−";

        tg.appendChild(circ);
        tg.appendChild(icon);
        tg.addEventListener("click", (e) => {
          e.stopPropagation();
          collapsed
            ? collapsedNodes.delete(node.id)
            : collapsedNodes.add(node.id);
          render();
        });
        g.appendChild(tg);
      }

      // Click → abrir drawer
      g.addEventListener("click", () => {
        selectedNodeId = node.id;
        openDrawer(node);
        render();
      });

      ng.appendChild(g);
    });
  }

  /* ════════════════════════════════════════════════════════════
     DRAWER
     ════════════════════════════════════════════════════════════ */
  function openDrawer(data) {
    const catColor = CAT_COLORS[data.category] || CAT_COLORS.root;

    const catTag = document.getElementById("drawer-category");
    catTag.textContent = CAT_NAMES[data.category] || "General";
    catTag.style.background = catColor + "28";
    catTag.style.color = catColor;
    catTag.style.border = `1px solid ${catColor}55`;

    document.getElementById("drawer-title").textContent = data.label;
    document.getElementById("drawer-deque-trata").textContent =
      data.deQueTrata || data.summary || "";
    document.getElementById("drawer-paraque-sirve").textContent =
      data.paraQueSirve || "";

    const descEl = document.getElementById("drawer-description");
    const descSec = document.getElementById("desc-section");
    if (data.description) {
      descEl.textContent = data.description;
      descSec.style.display = "flex";
    } else {
      descSec.style.display = "none";
    }

    const kpEl = document.getElementById("drawer-keypoints");
    kpEl.innerHTML = "";
    (data.keyPoints || []).forEach((p) => {
      const li = document.createElement("li");
      li.textContent = p;
      kpEl.appendChild(li);
    });

    const exEl = document.getElementById("drawer-example");
    const exSec = document.getElementById("example-section");
    if (data.example) {
      exEl.textContent = data.example;
      exSec.style.display = "flex";
    } else {
      exSec.style.display = "none";
    }

    drawer.classList.add("open");
  }

  document.getElementById("close-drawer").addEventListener("click", () => {
    drawer.classList.remove("open");
    selectedNodeId = null;
    render();
  });

  /* ════════════════════════════════════════════════════════════
   PDF — MAPA MENTAL EN 2 PÁGINAS (A3 apaisado)
   Pág. 1: mapa radial con categorías principales
   Pág. 2: mini mapas radiales con sub-temas por categoría
   ════════════════════════════════════════════════════════════ */

  const PRINT_PAGE = { w: 1587, h: 1123 };

  function createSvgEl(tag, attrs = {}) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
    return el;
  }

  function addSvgWrappedText(
    parent,
    text,
    x,
    y,
    maxWidth,
    lineHeight,
    className,
    maxLines = 2,
    charWidth = 9,
    anchor = "middle",
  ) {
    const words = String(text || "").split(/\s+/);
    const lines = [];
    let currentLine = "";

    words.forEach((word) => {
      const testLine =
        currentLine.length === 0 ? word : `${currentLine} ${word}`;
      if (
        testLine.length * charWidth > maxWidth &&
        currentLine.length > 0
      ) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    });

    if (currentLine) lines.push(currentLine);

    const finalLines = lines.slice(0, maxLines);
    if (lines.length > maxLines) {
      finalLines[maxLines - 1] =
        finalLines[maxLines - 1].slice(0, Math.max(0, finalLines[maxLines - 1].length - 3)) +
        "...";
    }

    const textEl = createSvgEl("text", {
      x,
      y,
      class: className,
      "text-anchor": anchor,
    });

    finalLines.forEach((line, index) => {
      const tspan = createSvgEl("tspan", {
        x,
        dy: index === 0 ? "0" : String(lineHeight),
      });
      tspan.textContent = line;
      textEl.appendChild(tspan);
    });

    parent.appendChild(textEl);
    return { el: textEl, lines: finalLines.length };
  }

  function createSvgNodeCard(
    parent,
    x,
    y,
    width,
    height,
    color,
    title,
    type = "branch",
    options = {},
  ) {
    const { showBadge = false, badge = "" } = options;
    const group = createSvgEl("g");
    const rx = type === "root" ? 20 : type === "mini-hub" ? 10 : 12;
    const strokeW = type === "root" ? 4 : type === "leaf" ? 2 : 2.5;
    const topBar = type === "root" ? 7 : type === "leaf" ? 4 : 5;

    group.appendChild(
      createSvgEl("rect", {
        x: x - width / 2,
        y: y - height / 2,
        width,
        height,
        rx,
        fill: "#ffffff",
        stroke: color,
        "stroke-width": strokeW,
      }),
    );

    group.appendChild(
      createSvgEl("rect", {
        x: x - width / 2,
        y: y - height / 2,
        width,
        height: topBar,
        rx,
        fill: color,
      }),
    );

    let titleY = y;
    if (showBadge && badge) {
      const badgeEl = createSvgEl("text", {
        x,
        y: y - height / 2 + 18,
        "text-anchor": "middle",
        class: "print-node-category",
        fill: color,
      });
      badgeEl.textContent = badge.toUpperCase();
      group.appendChild(badgeEl);
      titleY = y + 8;
    }

    const titleClass =
      type === "root"
        ? "print-root-title"
        : type === "leaf"
          ? "print-leaf-title"
          : type === "mini-hub"
            ? "print-mini-hub-title"
            : "print-branch-title";

    const charW =
      type === "root" ? 9 : type === "leaf" ? 5.2 : type === "mini-hub" ? 5.5 : 7;
    const lineH =
      type === "root" ? 20 : type === "leaf" ? 11 : type === "mini-hub" ? 12 : 16;
    const maxLines = type === "leaf" ? 3 : 2;

    addSvgWrappedText(
      group,
      title,
      x,
      titleY,
      width - 16,
      lineH,
      titleClass,
      maxLines,
      charW,
    );

    parent.appendChild(group);
    return group;
  }

  function createSvgRadialConnector(
    parent,
    x1,
    y1,
    x2,
    y2,
    color,
    strokeWidth = 3,
  ) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy) || 1;
    const curve = Math.min(dist * 0.35, 80);
    const nx = -dy / dist;
    const ny = dx / dist;
    const cx1 = x1 + dx * 0.35 + nx * curve * 0.25;
    const cy1 = y1 + dy * 0.35 + ny * curve * 0.25;
    const cx2 = x1 + dx * 0.65 + nx * curve * 0.15;
    const cy2 = y1 + dy * 0.65 + ny * curve * 0.15;

    parent.appendChild(
      createSvgEl("path", {
        d: `M ${x1} ${y1} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x2} ${y2}`,
        fill: "none",
        stroke: color,
        "stroke-width": strokeWidth,
        "stroke-linecap": "round",
        opacity: "0.75",
      }),
    );
  }

  function createPrintSheetSvg(viewBox, footerText) {
    const sheet = document.createElement("div");
    sheet.className = "print-sheet";

    const svg = createSvgEl("svg", {
      class: "print-mindmap-svg",
      viewBox: `0 0 ${viewBox.w} ${viewBox.h}`,
      width: "100%",
      height: "100%",
      preserveAspectRatio: "xMidYMid meet",
    });

    svg.appendChild(
      createSvgEl("rect", {
        x: 0,
        y: 0,
        width: viewBox.w,
        height: viewBox.h,
        fill: "#f8fafc",
      }),
    );

    const linksGroup = createSvgEl("g");
    const nodesGroup = createSvgEl("g");
    svg.appendChild(linksGroup);
    svg.appendChild(nodesGroup);

    const footer = createSvgEl("text", {
      x: viewBox.w / 2,
      y: viewBox.h - 22,
      "text-anchor": "middle",
      class: "print-map-footer",
    });
    footer.textContent = footerText;
    svg.appendChild(footer);

    sheet.appendChild(svg);
    return { sheet, svg, linksGroup, nodesGroup };
  }

  function buildOverviewRadialPage(categories) {
    const { w, h } = PRINT_PAGE;
    const { sheet, svg, linksGroup, nodesGroup } = createPrintSheetSvg(
      { w, h },
      "Página 1 de 2 — Mapa mental: categorías principales",
    );

    const header = createSvgEl("text", {
      x: w / 2,
      y: 44,
      "text-anchor": "middle",
      class: "print-map-title",
    });
    header.textContent = "Diseño y Arquitectura de Software";
    svg.insertBefore(header, linksGroup);

    const sub = createSvgEl("text", {
      x: w / 2,
      y: 72,
      "text-anchor": "middle",
      class: "print-map-subtitle",
    });
    sub.textContent = "Mapa Mental — Vista general";
    svg.insertBefore(sub, linksGroup);

    const cx = w / 2;
    const cy = h / 2 + 18;
    const rootW = 300;
    const rootH = 72;
    const branchW = 210;
    const branchH = 46;
    const radiusX = 520;
    const radiusY = 430;
    const count = categories.length;
    const startAngle = -Math.PI / 2;

    categories.forEach((category, index) => {
      const angle = startAngle + (index / count) * Math.PI * 2;
      const bx = cx + Math.cos(angle) * radiusX;
      const by = cy + Math.sin(angle) * radiusY;
      const color = CAT_COLORS[category.category] || "#64748b";

      const edgeX = cx + Math.cos(angle) * (rootW / 2 + 4);
      const edgeY = cy + Math.sin(angle) * (rootH / 2 + 4);
      const branchEdgeX = bx - Math.cos(angle) * (branchW / 2 + 2);
      const branchEdgeY = by - Math.sin(angle) * (branchH / 2 + 2);

      createSvgRadialConnector(
        linksGroup,
        edgeX,
        edgeY,
        branchEdgeX,
        branchEdgeY,
        color,
        4,
      );

      createSvgNodeCard(
        nodesGroup,
        bx,
        by,
        branchW,
        branchH,
        color,
        category.label,
        "branch",
      );
    });

    createSvgNodeCard(
      nodesGroup,
      cx,
      cy,
      rootW,
      rootH,
      CAT_COLORS.root,
      mindMapData.label || "Diseño y Arquitectura de Software",
      "root",
      { showBadge: true, badge: "Raíz" },
    );

    return sheet;
  }

  function buildDetailRadialPage(categories) {
    const { w, h } = PRINT_PAGE;
    const { sheet, svg, linksGroup, nodesGroup } = createPrintSheetSvg(
      { w, h },
      "Página 2 de 2 — Mapa mental: sub-temas por categoría",
    );

    const header = createSvgEl("text", {
      x: w / 2,
      y: 40,
      "text-anchor": "middle",
      class: "print-map-title",
    });
    header.textContent = "Diseño y Arquitectura de Software";
    svg.insertBefore(header, linksGroup);

    const sub = createSvgEl("text", {
      x: w / 2,
      y: 66,
      "text-anchor": "middle",
      class: "print-map-subtitle",
    });
    sub.textContent = "Mapa Mental — Detalle de sub-temas";
    svg.insertBefore(sub, linksGroup);

    const cols = 4;
    const rows = Math.ceil(categories.length / cols);
    const marginX = 36;
    const marginTop = 88;
    const marginBottom = 48;
    const cellW = (w - marginX * 2) / cols;
    const cellH = (h - marginTop - marginBottom) / rows;

    categories.forEach((category, index) => {
      const col = index % cols;
      const row = Math.floor(index / cols);
      const cellCx = marginX + col * cellW + cellW / 2;
      const cellCy = marginTop + row * cellH + cellH / 2;
      const color = CAT_COLORS[category.category] || "#64748b";
      const leaves = category.children || [];

      const hubW = Math.min(148, cellW * 0.52);
      const hubH = 34;
      const leafCount = leaves.length || 1;
      const leafW = Math.min(leafCount > 5 ? 102 : 118, cellW * 0.42);
      const leafH = leafCount > 5 ? 26 : 30;
      const leafRadius = Math.min(cellW, cellH) * (leafCount > 5 ? 0.44 : 0.36);

      leaves.forEach((leaf, leafIndex) => {
        const angle = -Math.PI / 2 + (leafIndex / leafCount) * Math.PI * 2;
        const lx = cellCx + Math.cos(angle) * leafRadius;
        const ly = cellCy + Math.sin(angle) * leafRadius;

        const hubEdgeX = cellCx + Math.cos(angle) * (hubW / 2 + 2);
        const hubEdgeY = cellCy + Math.sin(angle) * (hubH / 2 + 2);
        const leafEdgeX = lx - Math.cos(angle) * (leafW / 2 + 1);
        const leafEdgeY = ly - Math.sin(angle) * (leafH / 2 + 1);

        createSvgRadialConnector(
          linksGroup,
          hubEdgeX,
          hubEdgeY,
          leafEdgeX,
          leafEdgeY,
          color,
          2,
        );

        createSvgNodeCard(
          nodesGroup,
          lx,
          ly,
          leafW,
          leafH,
          color,
          leaf.label,
          "leaf",
        );
      });

      createSvgNodeCard(
        nodesGroup,
        cellCx,
        cellCy,
        hubW,
        hubH,
        color,
        category.label,
        "mini-hub",
      );
    });

    return sheet;
  }

  function buildPrintView() {
    const pv = document.getElementById("print-view");
    pv.innerHTML = "";

    const categories = mindMapData.children || [];
    pv.appendChild(buildOverviewRadialPage(categories));
    pv.appendChild(buildDetailRadialPage(categories));
  }

  if (downloadPdfBtn) {
    downloadPdfBtn.addEventListener("click", () => {
      buildPrintView();
      setTimeout(() => window.print(), 400);
    });
  }

  /* ════════════════════════════════════════════════════════════
     PAN & ZOOM
     ════════════════════════════════════════════════════════════ */
  svg.addEventListener("mousedown", (e) => {
    if (e.target.closest(".mindmap-node") || e.target.closest(".toggle-circle"))
      return;
    isDragging = true;
    startCoords = { x: e.clientX - transform.x, y: e.clientY - transform.y };
  });
  window.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    transform.x = e.clientX - startCoords.x;
    transform.y = e.clientY - startCoords.y;
    render();
  });
  window.addEventListener("mouseup", () => (isDragging = false));

  svg.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.1 : 0.9;
      const newScale = Math.min(2.5, Math.max(0.1, transform.scale * factor));
      transform.x =
        e.clientX - (e.clientX - transform.x) * (newScale / transform.scale);
      transform.y =
        e.clientY - (e.clientY - transform.y) * (newScale / transform.scale);
      transform.scale = newScale;
      render();
    },
    { passive: false },
  );

  document.getElementById("zoom-in").addEventListener("click", () => {
    transform.scale = Math.min(2.5, transform.scale * 1.2);
    render();
  });
  document.getElementById("zoom-out").addEventListener("click", () => {
    transform.scale = Math.max(0.1, transform.scale * 0.8);
    render();
  });
  document.getElementById("zoom-reset").addEventListener("click", () => {
    transform = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      scale: 0.68,
    };
    render();
  });

  window.addEventListener("resize", render);

  // Render inicial
  render();
});
