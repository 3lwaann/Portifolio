import {
  Handle,
  Position,
  ReactFlow,
  useNodesState,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Pause, Play } from "lucide-react";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
} from "react";
import { skillDomains, type SkillDomain } from "../../content/skills";
import { useMediaQuery } from "../../hooks/useReducedMotion";
import { edgeTypes, type FlowEdgeType } from "../flow/FlowEdge";
import flow from "../flow/flow.module.css";
import styles from "./SkillMap.module.css";

type CoreNode = Node<Record<string, never>, "core">;
type DomainNode = Node<{ domain: SkillDomain; active: boolean }, "domain">;

/** What the core node (rendered by React Flow) needs: the lit area's colour,
 *  how many times the light has moved (one quarter turn each), and a way to
 *  move it on. */
const CoreContext = createContext<{
  color: string;
  turn: number;
  advance: () => void;
}>({
  color: "#1f5fd0",
  turn: 0,
  advance: () => {},
});

const RX = 470;
const RY = 215;
const angleOf = (i: number) =>
  -Math.PI / 2 + (i * 2 * Math.PI) / skillDomains.length;

/** Which side of the core a link leaves from, and which side of the card it enters. */
function sides(i: number) {
  const a = angleOf(i);
  const cx = Math.cos(a);
  const cy = Math.sin(a);
  if (Math.abs(cx) > 0.55)
    return cx > 0 ? { s: "sr", t: "tl" } : { s: "sl", t: "tr" };
  return cy < 0 ? { s: "st", t: "tb" } : { s: "sb", t: "tt" };
}

/**
 * The hub is the map's own mark: the diamond that opens every area card,
 * drawn large as a cut gem. It wears the colour of the lit area, turns a
 * quarter turn each time the light moves, and sends one diamond echo out.
 */
/* Crown facets clockwise from the top left. */
const FACETS = [
  "50,4 50,30 30,50 4,50",
  "50,4 96,50 70,50 50,30",
  "96,50 50,96 50,70 70,50",
  "50,96 4,50 30,50 50,70",
];

function CoreNodeView() {
  const { color, turn, advance } = useContext(CoreContext);
  return (
    <div
      className={styles.core}
      style={{ "--c": color, "--turn": turn } as CSSProperties}
    >
      <Handle id="st" type="source" position={Position.Top} />
      <Handle id="sr" type="source" position={Position.Right} />
      <Handle id="sb" type="source" position={Position.Bottom} />
      <Handle id="sl" type="source" position={Position.Left} />
      {/* A mouse nicety: the diagram is hidden from assistive tech, which
          gets the same skills as a list, so the hub stays out of the tab order. */}
      <button
        type="button"
        className={`${styles.coreBtn} nodrag`}
        onClick={advance}
        tabIndex={-1}
        aria-hidden="true"
      >
        <span key={turn} className={styles.echo} />
        <svg viewBox="0 0 100 100" className={styles.gem}>
          {/* Each facet takes the shade of where it lands, so the light stays
              on the top left while the gem turns under it. */}
          {FACETS.map((points, k) => (
            <polygon
              key={points}
              className={styles[`shade${(k + turn) % 4}`]}
              points={points}
            />
          ))}
          <polygon className={styles.table} points="50,30 70,50 50,70 30,50" />
        </svg>
        <svg key={`g${turn}`} viewBox="0 0 100 100" className={styles.glint}>
          <polyline points="11,45 45,11" />
        </svg>
      </button>
    </div>
  );
}

function DomainNodeView({ data }: NodeProps<DomainNode>) {
  const { domain, active } = data;
  return (
    <div
      className={styles.node}
      data-active={active || undefined}
      style={{ "--c": domain.color } as CSSProperties}
    >
      <Handle id="tt" type="target" position={Position.Top} />
      <Handle id="tr" type="target" position={Position.Right} />
      <Handle id="tb" type="target" position={Position.Bottom} />
      <Handle id="tl" type="target" position={Position.Left} />
      <p className={styles.nodeTitle}>
        <span className={styles.diamond} aria-hidden="true" />
        {domain.label}
      </p>
      <ul className={styles.nodeChips}>
        {domain.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

const nodeTypes = { core: CoreNodeView, domain: DomainNodeView };

function layout(): (CoreNode | DomainNode)[] {
  const core: CoreNode = {
    id: "core",
    type: "core",
    position: { x: 0, y: 0 },
    data: {},
    draggable: false,
  };
  const domains: DomainNode[] = skillDomains.map((domain, i) => ({
    id: domain.id,
    type: "domain",
    position: { x: Math.cos(angleOf(i)) * RX, y: Math.sin(angleOf(i)) * RY },
    data: { domain, active: false },
  }));
  return [core, ...domains];
}

const NODES = layout();

/**
 * Skill map network: a diamond hub in the middle (click it to move the
 * spotlight), seven colour-coded areas around it, and curved links. The
 * spotlight also moves on its own; hovering takes over, and the pause button
 * stops all of it. The layout is fixed: no dragging, panning or zooming.
 */
export default function SkillNetwork() {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [nodes, , onNodesChange] = useNodesState(NODES);
  const [hovered, setHovered] = useState<string | null>(null);
  const [spot, setSpot] = useState(0);
  const [pulse, setPulse] = useState(0);
  const [paused, setPaused] = useState(false);
  const still = paused || reduceMotion;

  // The spotlight wanders on its own unless someone is hovering an area.
  useEffect(() => {
    if (hovered || still) return;
    const t = window.setInterval(
      () => setSpot((s) => (s + 1) % skillDomains.length),
      2600,
    );
    return () => window.clearInterval(t);
  }, [hovered, pulse, still]);

  const activeId = hovered ?? skillDomains[spot]?.id ?? null;
  const activeColor =
    skillDomains.find((d) => d.id === activeId)?.color ?? "#1f5fd0";

  // Count each move of the light, so the hub turns a quarter turn per move.
  const [turn, setTurn] = useState({ id: activeId, n: 0 });
  if (turn.id !== activeId) setTurn({ id: activeId, n: turn.n + 1 });

  const viewNodes = useMemo(
    () =>
      nodes.map((n) =>
        n.type === "domain"
          ? { ...n, data: { ...n.data, active: n.id === activeId } }
          : n,
      ) as (CoreNode | DomainNode)[],
    [nodes, activeId],
  );

  const edges: FlowEdgeType[] = useMemo(
    () =>
      skillDomains.map((d, i) => {
        const { s, t } = sides(i);
        return {
          id: `s-${d.id}`,
          type: "flow",
          source: "core",
          target: d.id,
          sourceHandle: s,
          targetHandle: t,
          data: {
            color: d.color,
            shape: "curve",
            active: d.id === activeId,
            dimmed: Boolean(hovered) && hovered !== d.id,
            speed: 2.2 + (i % 3) * 0.5,
          },
        };
      }),
    [activeId, hovered],
  );

  const core = useMemo(
    () => ({
      color: activeColor,
      turn: turn.n,
      advance: () => {
        setHovered(null);
        setSpot((s) => (s + 1) % skillDomains.length);
        setPulse((p) => p + 1);
      },
    }),
    [activeColor, turn.n],
  );

  return (
    <CoreContext.Provider value={core}>
      <div
        className={`${styles.flow} ${flow.canvas}`}
        data-paused={paused || undefined}
      >
        <div className={styles.flow} aria-hidden="true">
          <ReactFlow
            nodes={viewNodes}
            edges={edges}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            onNodesChange={onNodesChange as never}
            onNodeMouseEnter={(_, n) => n.type === "domain" && setHovered(n.id)}
            onNodeMouseLeave={() => setHovered(null)}
            nodeOrigin={[0.5, 0.5]}
            fitView
            fitViewOptions={{ padding: "36px" }}
            minZoom={0.5}
            maxZoom={1.5}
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

        {/* The same content for screen readers. */}
        <ul className="visually-hidden">
          {skillDomains.map((d) => (
            <li key={d.id}>
              {d.label}: {d.items.join(", ")}
            </li>
          ))}
        </ul>

        {!reduceMotion && (
          <button
            type="button"
            className={flow.control}
            aria-pressed={paused}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? (
              <Play className="icon" aria-hidden="true" />
            ) : (
              <Pause className="icon" aria-hidden="true" />
            )}
            {paused ? "Play motion" : "Pause motion"}
          </button>
        )}
      </div>
    </CoreContext.Provider>
  );
}
