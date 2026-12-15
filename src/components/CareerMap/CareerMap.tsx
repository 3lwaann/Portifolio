import {
  Background,
  BackgroundVariant,
  Handle,
  Position,
  ReactFlow,
  useNodesState,
  type Node,
  type NodeProps,
  type ReactFlowInstance,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Pause, Play, RotateCcw } from "lucide-react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { mapLinks, mapResults, mapSkills } from "../../content/careerMap";
import {
  experienceRoles,
  formatDates,
  type Role,
} from "../../content/experience";
import { usePrefersReducedMotion } from "../../hooks/useReducedMotion";
import { edgeTypes, type FlowEdgeType } from "../flow/FlowEdge";
import flow from "../flow/flow.module.css";
import styles from "./CareerMap.module.css";

type Lit = { lit: boolean; dim: boolean };
type RoleNode = Node<{ role: Role } & Lit, "role">;
type SkillNode = Node<{ label: string; color: string } & Lit, "skill">;
type ResultNode = Node<{ value?: string; label: string } & Lit, "result">;
type HeadNode = Node<{ label: string; note?: string }, "head">;
type SpineNode = Node<{ count: number; gap: number; on: readonly number[] }, "spine">;
type MapNode = RoleNode | SkillNode | ResultNode | HeadNode | SpineNode;

const COL = { role: 0, skill: 430, result: 660 };
const ROLE_GAP = 84;
const SKILL_GAP = 112;
const RESULT_GAP = 63;

const centred = (i: number, n: number, gap: number) => (i - (n - 1) / 2) * gap;
const colour = (skillId: string) =>
  mapSkills.find((s) => s.id === skillId)?.color ?? "#ff6b1a";

/** "Nov 2026"/"Present" to a compact year span: "2026", "2024–26", "2026–now". */
function years(role: Role): string {
  const y = (d: string) => d.match(/\d{4}/)?.[0] ?? "";
  const a = y(role.start);
  if (/present/i.test(role.end)) return `${a}–now`;
  const b = y(role.end);
  return !b || a === b ? a : `${a}–${b.slice(2)}`;
}

/** Where a timeline spine sits, left of the role cards. */
const SPINE_X = -26;

function RoleView({ data }: NodeProps<RoleNode>) {
  const { role, lit, dim } = data;
  return (
    <div
      className={styles.role}
      data-lit={lit || undefined}
      data-dim={dim || undefined}
    >
      <span className={styles.logo} data-dark={role.logo?.dark || undefined}>
        {role.logo ? (
          <img
            src={role.logo.src}
            alt=""
            width={role.logo.width}
            height={role.logo.height}
            draggable={false}
          />
        ) : (
          role.monogram
        )}
      </span>
      <span className={styles.roleText}>
        <span className={styles.roleTitle}>{role.title}</span>
        <span className={styles.roleOrg}>
          {role.short}
          <span className={`${styles.roleYears} tnum`}>{years(role)}</span>
        </span>
      </span>
      <Handle id="r" type="source" position={Position.Right} />
      <Handle id="b" type="source" position={Position.Bottom} />
    </div>
  );
}

function SkillView({ data }: NodeProps<SkillNode>) {
  return (
    <div
      className={styles.skill}
      data-lit={data.lit || undefined}
      data-dim={data.dim || undefined}
      style={{ "--c": data.color } as CSSProperties}
    >
      <Handle type="target" position={Position.Left} />
      <span className={styles.dot} aria-hidden="true" />
      {data.label}
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

function ResultView({ data }: NodeProps<ResultNode>) {
  return (
    <div
      className={styles.result}
      data-lit={data.lit || undefined}
      data-dim={data.dim || undefined}
    >
      <Handle type="target" position={Position.Left} />
      {data.value && (
        <span className={`${styles.value} tnum`}>{data.value}</span>
      )}
      <span className={styles.resultLabel}>{data.label}</span>
    </div>
  );
}

function HeadView({ data }: NodeProps<HeadNode>) {
  return (
    <p className={styles.head}>
      {data.label}
      {data.note && <span className={styles.headNote}> {data.note}</span>}
    </p>
  );
}

/** The career's timeline: a hairline down the roles with a stop at each,
 *  the lit ones filled in tangelo. */
function SpineView({ data }: NodeProps<SpineNode>) {
  const h = (data.count - 1) * data.gap;
  return (
    <div className={styles.spine} style={{ height: h }}>
      {Array.from({ length: data.count }, (_, i) => (
        <span
          key={i}
          className={styles.stop}
          data-on={data.on.includes(i) || undefined}
          style={{ top: i * data.gap }}
        />
      ))}
    </div>
  );
}

const nodeTypes = {
  role: RoleView,
  skill: SkillView,
  result: ResultView,
  head: HeadView,
  spine: SpineView,
};

const off: Lit = { lit: false, dim: false };

function layout(): MapNode[] {
  const top = centred(0, experienceRoles.length, ROLE_GAP) - 64;
  const heads: HeadNode[] = (
    [
      ["Roles", COL.role, "latest first"],
      ["Skills", COL.skill, undefined],
      ["Results", COL.result, undefined],
    ] as const
  ).map(([label, x, note]) => ({
    id: `head-${label}`,
    type: "head",
    position: { x, y: top },
    data: { label, note },
    draggable: false,
    selectable: false,
  }));
  const spine: SpineNode = {
    id: "spine",
    type: "spine",
    position: { x: SPINE_X, y: 0 },
    data: { count: experienceRoles.length, gap: ROLE_GAP, on: [] },
    draggable: false,
    selectable: false,
  };
  return [
    ...heads,
    spine,
    ...experienceRoles.map((role, i): RoleNode => ({
      id: role.id,
      type: "role",
      position: {
        x: COL.role,
        y: centred(i, experienceRoles.length, ROLE_GAP),
      },
      data: { role, ...off },
    })),
    ...mapSkills.map((s, i): SkillNode => ({
      id: `s-${s.id}`,
      type: "skill",
      position: { x: COL.skill, y: centred(i, mapSkills.length, SKILL_GAP) },
      data: { label: s.label, color: s.color, ...off },
    })),
    ...mapResults.map((r, i): ResultNode => ({
      id: `r-${r.id}`,
      type: "result",
      position: { x: COL.result, y: centred(i, mapResults.length, RESULT_GAP) },
      data: { value: r.value, label: r.label, ...off },
    })),
  ];
}

const NODES = layout();

/** Every link on the board, each tagged with the CV lines it carries. */
const LINKS = (() => {
  const map = new Map<
    string,
    { source: string; target: string; color: string; lines: number[] }
  >();
  mapLinks.forEach(([role, skill, result], i) => {
    for (const [source, target] of [
      [role, `s-${skill}`],
      [`s-${skill}`, `r-${result}`],
    ] as const) {
      const id = `${source}>${target}`;
      const link = map.get(id) ?? {
        source,
        target,
        color: colour(skill),
        lines: [],
      };
      link.lines.push(i);
      map.set(id, link);
    }
  });
  return [...map.entries()].map(([id, l]) => ({ id, ...l }));
})();

/** The CV lines that touch a node. */
function linesFor(id: string): number[] {
  return mapLinks.flatMap(([role, skill, result], i) =>
    id === role || id === `s-${skill}` || id === `r-${result}` ? [i] : [],
  );
}

type Tag = { label: string; color?: string; value?: string };
type Info = { kind: string; title: string; meta: string; tags: Tag[] };

const uniq = <T,>(xs: (T | undefined)[]) =>
  [...new Set(xs)].filter((x): x is T => x !== undefined);

/** What the HUD says about a card, with the cards it links to as tags. */
function describe(id: string): Info | null {
  const ls = linesFor(id).map((i) => mapLinks[i]).filter((l) => l !== undefined);
  const skillTags = uniq(ls.map((l) => l[1])).map((sid): Tag => {
    const s = mapSkills.find((x) => x.id === sid);
    return { label: s?.label ?? sid, color: s?.color };
  });
  const resultTags = uniq(ls.map((l) => l[2])).map((rid): Tag => {
    const r = mapResults.find((x) => x.id === rid);
    return { label: r?.label ?? rid, value: r?.value };
  });
  const roleTags = uniq(ls.map((l) => l[0])).map((rid): Tag => ({
    label: experienceRoles.find((x) => x.id === rid)?.short ?? rid,
  }));

  const role = experienceRoles.find((r) => r.id === id);
  if (role)
    return {
      kind: "Role",
      title: `${role.title}, ${role.org}`,
      meta: `${formatDates(role)}. ${role.bullets[0] ?? ""}`,
      tags: [...skillTags, ...resultTags],
    };
  const result = mapResults.find((r) => `r-${r.id}` === id);
  if (result)
    return {
      kind: "Result",
      title: [result.value, result.label].filter(Boolean).join(" "),
      meta: result.detail,
      tags: [...roleTags, ...skillTags],
    };
  const skill = mapSkills.find((s) => `s-${s.id}` === id);
  if (skill)
    return {
      kind: "Skill",
      title: skill.label,
      meta: `Used in ${roleTags.length} ${roleTags.length === 1 ? "role" : "roles"}, leading to ${resultTags.length} ${resultTags.length === 1 ? "result" : "results"}.`,
      tags: [...roleTags, ...resultTags],
    };
  return null;
}

const FIT = {
  padding: { top: "28px", bottom: "128px", left: "28px", right: "28px" },
} as const;

/** Fit the map, then centre it in the space above the info strip. */
async function fitBoard(
  rf: ReactFlowInstance<MapNode, FlowEdgeType> | null,
  el: HTMLElement | null,
  duration = 0,
) {
  if (!rf || !el) return;
  await rf.fitView(FIT);
  const { x, y, zoom } = rf.getViewport();
  const b = rf.getNodesBounds(rf.getNodes());
  const top = b.y * zoom + y;
  const bottom = (b.y + b.height) * zoom + y;
  const want = (28 + (el.clientHeight - 128)) / 2;
  await rf.setViewport(
    { x, y: y + want - (top + bottom) / 2, zoom },
    duration ? { duration } : undefined,
  );
}

/**
 * Career map: six roles, the skills each used and what came of it, as a
 * live React Flow board. The light moves from role to role on its own;
 * hovering or clicking any card takes over and the strip at the bottom
 * says what it is. Cards can be dragged (links follow) and put back.
 * The board never pans or zooms, so the page always scrolls.
 */
export default function CareerMap() {
  const reduceMotion = usePrefersReducedMotion();
  const [nodes, setNodes, onNodesChange] = useNodesState<MapNode>(NODES);
  const [spot, setSpot] = useState(0);
  const [hovered, setHovered] = useState<string | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const still = paused || reduceMotion || Boolean(picked);
  // A picked card locks the map, so the button shows it as paused too.
  const stopped = paused || Boolean(picked);

  useEffect(() => {
    if (hovered || still) return;
    const t = window.setInterval(
      () => setSpot((s) => (s + 1) % experienceRoles.length),
      3200,
    );
    return () => window.clearInterval(t);
  }, [hovered, still]);

  const activeId = hovered ?? picked ?? experienceRoles[spot]?.id ?? null;
  const lines = useMemo(
    () => new Set(activeId ? linesFor(activeId) : []),
    [activeId],
  );
  const litIds = useMemo(() => {
    const ids = new Set<string>();
    lines.forEach((i) => {
      const l = mapLinks[i];
      if (!l) return;
      ids.add(l[0]);
      ids.add(`s-${l[1]}`);
      ids.add(`r-${l[2]}`);
    });
    return ids;
  }, [lines]);

  const viewNodes = useMemo(
    () =>
      nodes.map((n) =>
        n.type === "head"
          ? n
          : n.type === "spine"
            ? {
                ...n,
                data: {
                  ...n.data,
                  on: experienceRoles.flatMap((r, i) =>
                    litIds.has(r.id) ? [i] : [],
                  ),
                },
              }
            : {
              ...n,
              data: {
                ...n.data,
                lit: litIds.has(n.id),
                dim: !litIds.has(n.id),
              },
            },
      ) as MapNode[],
    [nodes, litIds],
  );

  const edges: FlowEdgeType[] = useMemo(
    () =>
      LINKS.map((l, i) => {
        const lit = l.lines.some((x) => lines.has(x));
        return {
          id: l.id,
          type: "flow",
          source: l.source,
          sourceHandle: l.source.startsWith("s-") ? undefined : "r",
          target: l.target,
          zIndex: lit ? 1 : 0,
          data: {
            color: l.color,
            shape: "curve",
            active: lit,
            dimmed: !lit,
            speed: 2.4 + (i % 3) * 0.4,
            crisp: true,
          },
        };
      }),
    [lines],
  );

  const moved = nodes.some((n, i) => {
    const o = NODES[i];
    return !o || n.position.x !== o.position.x || n.position.y !== o.position.y;
  });

  const board = useRef<HTMLDivElement>(null);
  const instance = useRef<ReactFlowInstance<MapNode, FlowEdgeType> | null>(
    null,
  );
  useEffect(() => {
    const el = board.current;
    if (!el || !("ResizeObserver" in window)) return;
    const ro = new ResizeObserver(() => void fitBoard(instance.current, el));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const info = activeId ? describe(activeId) : null;

  return (
    <div
      className={`${styles.board} ${flow.canvas} ${flow.dark}`}
      data-paused={paused || undefined}
    >
      <div ref={board} className={styles.flow} aria-hidden="true">
        <ReactFlow
          nodes={viewNodes}
          edges={edges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          onNodesChange={onNodesChange}
          onNodeMouseEnter={(_, n) =>
            n.type !== "head" && n.type !== "spine" && setHovered(n.id)
          }
          onNodeMouseLeave={() => setHovered(null)}
          onNodeClick={(_, n) =>
            n.type !== "head" &&
            n.type !== "spine" &&
            setPicked((p) => (p === n.id ? null : n.id))
          }
          onPaneClick={() => setPicked(null)}
          onInit={(rf) => {
            instance.current = rf;
            void fitBoard(rf, board.current);
          }}
          nodeOrigin={[0, 0.5]}
          fitView
          fitViewOptions={FIT}
          minZoom={0.4}
          maxZoom={1.25}
          nodesDraggable
          nodesConnectable={false}
          nodesFocusable={false}
          edgesFocusable={false}
          elementsSelectable={false}
          panOnDrag={false}
          zoomOnScroll={false}
          zoomOnPinch={false}
          panOnScroll={false}
          preventScrolling={false}
          zoomOnDoubleClick={false}
          proOptions={{ hideAttribution: true }}
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={24}
            size={1.2}
            color="rgba(241, 243, 247, 0.13)"
          />
        </ReactFlow>
      </div>

      {/* The same map for screen readers, as a list of CV lines. */}
      <ul className="visually-hidden">
        {mapLinks.map(([role, skill, result]) => (
          <li key={`${role}-${skill}-${result}`}>
            {experienceRoles.find((r) => r.id === role)?.title}:{" "}
            {mapSkills.find((s) => s.id === skill)?.label} led to{" "}
            {mapResults.find((r) => r.id === result)?.label}
          </li>
        ))}
      </ul>

      <div className={styles.strip}>
        <div key={activeId} className={styles.info} aria-hidden="true">
          {info && (
            <>
              <p className={styles.infoTitle}>
                <span className={styles.infoKind}>{info.kind}</span>
                {info.title}
              </p>
              <p className={styles.infoMeta}>{info.meta}</p>
              <ul className={styles.tags}>
                {info.tags.map((t) => (
                  <li
                    key={t.label}
                    className={styles.tag}
                    style={t.color ? ({ "--c": t.color } as CSSProperties) : undefined}
                    data-skill={t.color ? true : undefined}
                  >
                    {t.value && <span className={`${styles.tagValue} tnum`}>{t.value}</span>}
                    {t.label}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
        <div className={styles.controls}>
          {moved && (
            <button
              type="button"
              className={styles.control}
              onClick={() => {
                setNodes(NODES);
                window.requestAnimationFrame(
                  () =>
                    void fitBoard(instance.current, board.current, 400),
                );
              }}
            >
              <RotateCcw className="icon" aria-hidden="true" />
              Reset
            </button>
          )}
          {!reduceMotion && (
            <button
              type="button"
              className={styles.control}
              aria-pressed={stopped}
              aria-label={stopped ? "Play the map" : "Pause the map"}
              onClick={() => {
                if (stopped) {
                  setPicked(null);
                  setPaused(false);
                } else setPaused(true);
              }}
            >
              {stopped ? (
                <Play className="icon" aria-hidden="true" />
              ) : (
                <Pause className="icon" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Phone ---------------- */

type PhoneNode = RoleNode | SkillNode | ResultNode;

const TRUNK = 30; // where skills start, right of the role's trunk line
/** Centre-to-centre distance between rows; narrow boards wrap more. */
const rowFor = (w: number) => (w < 280 ? 118 : 90);
const TOP_WIDE = 112; // centre of the first row

/**
 * One role's path, laid out edge to edge for a board `w` px wide: the role
 * card across the top, its skills down the left joined to it by a trunk
 * line, and what they produced as figure cards on the right.
 */
function phoneLayout(
  roleId: string,
  w: number,
): { nodes: PhoneNode[]; edges: FlowEdgeType[]; height: number } {
  const role = experienceRoles.find((r) => r.id === roleId);
  const lines = mapLinks.filter(([r]) => r === roleId);
  const skills = [...new Set(lines.map(([, s]) => s))];
  const results = [...new Set(lines.map(([, , r]) => r))];
  const rows = Math.max(skills.length, results.length, 1);
  const ROW = rowFor(w);
  // Narrow boards wrap the role card onto more lines, so rows start lower.
  const TOP = w < 280 ? 142 : TOP_WIDE;
  const skillW = Math.round(Math.min(150, Math.max(112, (w - TRUNK) * 0.46)));
  const resultX = TRUNK + skillW + 18;
  const resultW = w - resultX;
  // A column with fewer cards than rows is spread over the same height.
  const yFor = (i: number, n: number) =>
    TOP + (n === 1 ? ((rows - 1) * ROW) / 2 : (i * (rows - 1) * ROW) / (n - 1));
  const on: Lit = { lit: true, dim: false };
  const nodes: PhoneNode[] = [];
  if (role)
    nodes.push({
      id: role.id,
      type: "role",
      position: { x: 0, y: 34 },
      style: { width: w },
      data: { role, ...on },
      draggable: false,
    });
  skills.forEach((id, i) => {
    const s = mapSkills.find((x) => x.id === id);
    if (s)
      nodes.push({
        id: `s-${id}`,
        type: "skill",
        position: { x: TRUNK, y: yFor(i, skills.length) },
        style: { width: skillW },
        data: { label: s.label, color: s.color, ...on },
        draggable: false,
      });
  });
  results.forEach((id, i) => {
    const r = mapResults.find((x) => x.id === id);
    if (r)
      nodes.push({
        id: `r-${id}`,
        type: "result",
        position: { x: resultX, y: yFor(i, results.length) },
        style: { width: resultW },
        data: { value: r.value, label: r.label, ...on },
        draggable: false,
      });
  });
  const seen = new Set<string>();
  const edges: FlowEdgeType[] = [];
  lines.forEach(([r, sk, res], i) => {
    for (const [source, target, handle] of [
      [r, `s-${sk}`, "b"],
      [`s-${sk}`, `r-${res}`, undefined],
    ] as const) {
      const id = `${source}>${target}`;
      if (seen.has(id)) continue;
      seen.add(id);
      edges.push({
        id,
        type: "flow",
        source,
        sourceHandle: handle,
        target,
        data: {
          color: colour(sk),
          shape: handle ? "step" : "curve",
          radius: 10,
          active: true,
          crisp: true,
          speed: 2.2 + (i % 3) * 0.4,
        },
      });
    }
  });
  return { nodes, edges, height: TOP + (rows - 1) * ROW + (w < 280 ? 56 : 40) };
}

/**
 * The career map on phones. A row of the six company logos picks the
 * role (the light moves along them on its own until one is tapped); the
 * board below is laid out to the phone's full width: the role, the skills
 * it used and the figures that came of it. The board takes no touches,
 * so swipes always scroll the page.
 */
export function CareerMapPhone() {
  const reduceMotion = usePrefersReducedMotion();
  const [spot, setSpot] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const still = paused || reduceMotion || picked !== null;

  useEffect(() => {
    if (still) return;
    const t = window.setInterval(
      () => setSpot((s) => (s + 1) % experienceRoles.length),
      4000,
    );
    return () => window.clearInterval(t);
  }, [still]);

  // The board is laid out to its real width.
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(300);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setW(Math.floor(el.clientWidth));
    measure();
    if (!("ResizeObserver" in window)) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const index = picked ?? spot;
  const role = experienceRoles[index];
  const { nodes, edges, height } = useMemo(
    () => phoneLayout(role?.id ?? "", w),
    [role?.id, w],
  );

  return (
    <div
      className={`${styles.phone} ${flow.canvas} ${flow.dark}`}
      data-paused={paused || undefined}
    >
      <div className={styles.phoneTop}>
        <p className={styles.phoneHead}>
          Career map
          <span className="tnum">
            {" "}
            {index + 1} of {experienceRoles.length}
          </span>
        </p>
        {!reduceMotion && (
          <button
            type="button"
            className={styles.control}
            aria-pressed={paused}
            aria-label={paused ? "Play the map" : "Pause the map"}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? (
              <Play className="icon" aria-hidden="true" />
            ) : (
              <Pause className="icon" aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      <div className={styles.picker} role="group" aria-label="Roles">
        {experienceRoles.map((r, i) => (
          <button
            key={r.id}
            type="button"
            className={styles.pick}
            aria-pressed={i === index}
            aria-label={`${r.title}, ${r.short}`}
            onClick={() => setPicked(i)}
          >
            <span className={styles.pickLogo} data-dark={r.logo?.dark || undefined}>
              {r.logo ? (
                <img src={r.logo.src} alt="" width={r.logo.width} height={r.logo.height} />
              ) : (
                r.monogram
              )}
            </span>
          </button>
        ))}
      </div>

      <div ref={box} className={styles.phoneFlow} style={{ height }} aria-hidden="true">
        <ReactFlow
          key={`${role?.id}-${w}`}
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          nodeOrigin={[0, 0.5]}
          defaultViewport={{ x: 0, y: 0, zoom: 1 }}
          minZoom={1}
          maxZoom={1}
          nodesDraggable={false}
          nodesConnectable={false}
          nodesFocusable={false}
          edgesFocusable={false}
          elementsSelectable={false}
          panOnDrag={false}
          zoomOnScroll={false}
          zoomOnPinch={false}
          panOnScroll={false}
          preventScrolling={false}
          zoomOnDoubleClick={false}
          proOptions={{ hideAttribution: true }}
        />
      </div>

      {role && (
        <p className={styles.phoneInfo}>
          <span className="tnum">{formatDates(role)}.</span> {role.bullets[0]}
        </p>
      )}
      <ul className="visually-hidden">
        {mapLinks
          .filter(([r]) => r === role?.id)
          .map(([r, sk, res]) => (
            <li key={`${r}-${sk}-${res}`}>
              {mapSkills.find((s) => s.id === sk)?.label} led to{" "}
              {mapResults.find((x) => x.id === res)?.label}
            </li>
          ))}
      </ul>
    </div>
  );
}
