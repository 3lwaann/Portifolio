import {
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
type HeadNode = Node<{ label: string }, "head">;
type MapNode = RoleNode | SkillNode | ResultNode | HeadNode;

const COL = { role: 0, skill: 290, result: 560 };
const ROLE_GAP = 78;
const SKILL_GAP = 96;
const RESULT_GAP = 58;

const centred = (i: number, n: number, gap: number) => (i - (n - 1) / 2) * gap;
const colour = (skillId: string) =>
  mapSkills.find((s) => s.id === skillId)?.color ?? "#ff6b1a";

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
        <span className={styles.roleOrg}>{role.short}</span>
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
  return <p className={styles.head}>{data.label}</p>;
}

const nodeTypes = {
  role: RoleView,
  skill: SkillView,
  result: ResultView,
  head: HeadView,
};

const off: Lit = { lit: false, dim: false };

function layout(): MapNode[] {
  const top = centred(0, experienceRoles.length, ROLE_GAP) - 72;
  const heads: HeadNode[] = [
    ["Roles", COL.role],
    ["Skills", COL.skill],
    ["Results", COL.result],
  ].map(([label, x]) => ({
    id: `head-${label}`,
    type: "head",
    position: { x: x as number, y: top },
    data: { label: label as string },
    draggable: false,
    selectable: false,
  }));
  return [
    ...heads,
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

function describe(id: string): { title: string; meta: string } | null {
  const role = experienceRoles.find((r) => r.id === id);
  if (role)
    return {
      title: `${role.title}, ${role.org}`,
      meta: `${formatDates(role)}. ${role.bullets[0] ?? ""}`,
    };
  const result = mapResults.find((r) => `r-${r.id}` === id);
  if (result)
    return {
      title: [result.value, result.label].filter(Boolean).join(" "),
      meta: result.detail,
    };
  const skill = mapSkills.find((s) => `s-${s.id}` === id);
  if (skill) {
    const roles = [...new Set(linesFor(id).map((i) => mapLinks[i]?.[0]))]
      .map((r) => experienceRoles.find((x) => x.id === r)?.short)
      .filter(Boolean);
    return { title: skill.label, meta: `Used at ${roles.join(", ")}.` };
  }
  return null;
}

const FIT = {
  padding: { top: "28px", bottom: "104px", left: "28px", right: "28px" },
} as const;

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
    const ro = new ResizeObserver(() => void instance.current?.fitView(FIT));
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
          onNodeMouseEnter={(_, n) => n.type !== "head" && setHovered(n.id)}
          onNodeMouseLeave={() => setHovered(null)}
          onNodeClick={(_, n) =>
            n.type !== "head" && setPicked((p) => (p === n.id ? null : n.id))
          }
          onPaneClick={() => setPicked(null)}
          onInit={(rf) => {
            instance.current = rf;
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
        />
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
              <p className={styles.infoTitle}>{info.title}</p>
              <p className={styles.infoMeta}>{info.meta}</p>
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
                    void instance.current?.fitView({ ...FIT, duration: 400 }),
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
      </div>
    </div>
  );
}

/* ---------------- Phone ---------------- */

type PhoneNode = RoleNode | SkillNode | ResultNode;

/** One role's path, laid out as a small tree: the role on top, its skills
 *  down the left, what they produced on the right. */
function phoneLayout(roleId: string): {
  nodes: PhoneNode[];
  edges: FlowEdgeType[];
} {
  const role = experienceRoles.find((r) => r.id === roleId);
  const lines = mapLinks.filter(([r]) => r === roleId);
  const skills = [...new Set(lines.map(([, s]) => s))];
  const results = [...new Set(lines.map(([, , r]) => r))];
  const rows = Math.max(skills.length, results.length);
  const top = 96;
  const skillGap =
    rows > 1 ? ((rows - 1) * 62) / Math.max(skills.length - 1, 1) : 0;
  const resultGap =
    rows > 1 ? ((rows - 1) * 62) / Math.max(results.length - 1, 1) : 0;
  const on: Lit = { lit: true, dim: false };
  const nodes: PhoneNode[] = [];
  if (role)
    nodes.push({
      id: role.id,
      type: "role",
      position: { x: 0, y: 0 },
      data: { role, ...on },
      draggable: false,
    });
  skills.forEach((id, i) => {
    const s = mapSkills.find((x) => x.id === id);
    if (s)
      nodes.push({
        id: `s-${id}`,
        type: "skill",
        position: {
          x: 34,
          y: top + (skills.length === 1 ? ((rows - 1) * 62) / 2 : i * skillGap),
        },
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
        position: {
          x: 196,
          y:
            top +
            (results.length === 1 ? ((rows - 1) * 62) / 2 : i * resultGap),
        },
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
          speed: 2.2 + (i % 3) * 0.4,
        },
      });
    }
  });
  return { nodes, edges };
}

/**
 * The career map on phones: the six roles as chips, and a small live
 * board for the chosen one (role, the skills it used, what came of it).
 * The light moves role to role on its own; tapping a chip picks one and
 * stops it. The board takes no touches, so the page always scrolls.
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
      3600,
    );
    return () => window.clearInterval(t);
  }, [still]);

  const index = picked ?? spot;
  const role = experienceRoles[index];
  const { nodes, edges } = useMemo(
    () => phoneLayout(role?.id ?? ""),
    [role?.id],
  );

  // Keep the chosen chip in view inside the chip row.
  const chips = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = chips.current;
    const chip = row?.children[index] as HTMLElement | undefined;
    if (!row || !chip) return;
    row.scrollTo({
      left: chip.offsetLeft - row.clientWidth / 2 + chip.clientWidth / 2,
      behavior: "smooth",
    });
  }, [index]);

  return (
    <div
      className={`${styles.phone} ${flow.canvas} ${flow.dark}`}
      data-paused={paused || undefined}
    >
      <div className={styles.phoneTop}>
        <p className={styles.phoneHead}>Career map</p>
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
      <div ref={chips} className={styles.chips} role="group" aria-label="Roles">
        {experienceRoles.map((r, i) => (
          <button
            key={r.id}
            type="button"
            className={styles.chip}
            aria-pressed={i === index}
            onClick={() => setPicked(i)}
          >
            {r.short}
          </button>
        ))}
      </div>
      <div key={role?.id} className={styles.phoneFlow} aria-hidden="true">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          nodeOrigin={[0, 0.5]}
          fitView
          fitViewOptions={{ padding: "16px", maxZoom: 1 }}
          minZoom={0.5}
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
