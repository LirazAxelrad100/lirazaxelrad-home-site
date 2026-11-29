/**
 * Offer panels on a text page.
 *
 * A panel is written in the item's own `.md` file, fenced so that nothing is
 * turned into a panel by accident:
 *
 *   :::panel
 *   **מנטורינג, חניכה וליווי**
 *
 *   אני מציעה ליווי ומנטורינג למנהלי ומנהלות מוצר...
 *
 *   **על מה מדברים**
 *
 *   - אסטרטגיית מוצר, למה ואיך
 *   - ...
 *
 *   **ואיך זה עובד**
 *
 *   - בהתאם לצורך. לרוב פגישה דו שבועית, 8 פגישות
 *   - ...
 *   :::
 *
 * The first bold line is the panel's heading, the paragraph under it is the
 * intro, and every bold line after that starts a column of bullets. Two columns
 * sit side by side; on a phone they stack.
 *
 * Panels are lifted out of the body and rendered under the reading card, so the
 * prose reads straight through and the offer sits at the end where it belongs.
 */

export interface PanelColumn {
  heading: string;
  items: string[];
}

export interface Panel {
  title: string;
  /** Markdown — it may contain links. */
  intro: string[];
  columns: PanelColumn[];
  /** Any paragraph written after the last column, e.g. "לכל אלו ועוד, אני כאן". */
  outro: string[];
}

const FENCE_OPEN = /^:::\s*panel\s*$/;
const FENCE_CLOSE = /^:::\s*$/;
/*
 * A heading line inside a panel. `## כותרת` is the form to write: the marker
 * sits at the start of the line, away from the Hebrew, so editing the text
 * cannot land the cursor between a letter and a closing `**`. The old
 * `**כותרת**` form still parses, for anything not yet converted.
 */
const HEADING_LINE = /^(?:##\s+(.+)|\*\*(.+)\*\*)\s*$/;

function headingText(chunk: string): string | null {
  const m = chunk.match(HEADING_LINE);
  if (!m) return null;
  return (m[1] ?? m[2]).trim();
}

/**
 * Splits a body into paragraphs the way the rest of the site does, except that
 * everything between `:::panel` and `:::` is kept together as one block.
 */
export function splitBlocks(body: string): string[] {
  const lines = body.trim().split("\n");
  const blocks: string[] = [];
  let current: string[] = [];
  let inPanel = false;

  const flush = () => {
    const text = current.join("\n").trim();
    if (text) blocks.push(text);
    current = [];
  };

  for (const line of lines) {
    if (!inPanel && FENCE_OPEN.test(line.trim())) {
      flush();
      inPanel = true;
      current.push(line.trim());
      continue;
    }
    if (inPanel && FENCE_CLOSE.test(line.trim())) {
      current.push(line.trim());
      flush();
      inPanel = false;
      continue;
    }
    if (!inPanel && line.trim() === "") {
      flush();
      continue;
    }
    current.push(line);
  }
  flush();
  return blocks;
}

export function isPanelBlock(block: string): boolean {
  return FENCE_OPEN.test(block.split("\n")[0]?.trim() ?? "");
}

/** Turns one fenced block into a panel. Returns null if it has no heading. */
export function parsePanel(block: string): Panel | null {
  const inner = block
    .split("\n")
    .filter((line) => !FENCE_OPEN.test(line.trim()) && !FENCE_CLOSE.test(line.trim()))
    .join("\n")
    .trim();

  const chunks = inner
    .split(/\n\s*\n/)
    .map((c) => c.trim())
    .filter(Boolean);

  let title = "";
  const intro: string[] = [];
  const outro: string[] = [];
  const columns: PanelColumn[] = [];

  for (const chunk of chunks) {
    const heading = headingText(chunk);
    if (heading) {
      if (!title) title = heading;
      else columns.push({ heading, items: [] });
      continue;
    }

    const bullets = chunk
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.startsWith("- "))
      .map((line) => line.slice(2).trim());

    if (bullets.length > 0) {
      // Bullets before any column heading still belong to a column, so make one.
      if (columns.length === 0) columns.push({ heading: "", items: [] });
      columns[columns.length - 1].items.push(...bullets);
      continue;
    }

    // Before the first column it reads as the intro; after them, as the close.
    if (columns.length === 0) intro.push(chunk);
    else outro.push(chunk);
  }

  if (!title) return null;
  return { title, intro, columns, outro };
}

/** Separates a body's prose blocks from its panels, keeping each in order. */
export function splitBodyAndPanels(body: string): { blocks: string[]; panels: Panel[] } {
  const blocks: string[] = [];
  const panels: Panel[] = [];

  for (const block of splitBlocks(body)) {
    if (!isPanelBlock(block)) {
      blocks.push(block);
      continue;
    }
    const panel = parsePanel(block);
    if (panel) panels.push(panel);
  }

  return { blocks, panels };
}
