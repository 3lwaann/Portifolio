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
  useId,
  useMemo,
  useState,
} from "react";
import { skillDomains, type SkillDomain } from "../../content/skills";
import { useMediaQuery } from "../../hooks/useReducedMotion";
import { edgeTypes, type FlowEdgeType } from "../flow/FlowEdge";
import flow from "../flow/flow.module.css";
import styles from "./SkillMap.module.css";

type CoreNode = Node<Record<string, never>, "core">;
type DomainNode = Node<{ domain: SkillDomain; active: boolean }, "domain">;

/** Colour means state here: the lit area and its link are blue, the rest neutral. */
const LIT = "#1f5fd0";
const UNLIT = "#a3afc0";

/** What the core node (rendered by React Flow) needs: how many times the
 *  light has moved (each move replays the chip's sheen), and a way to move it on. */
const CoreContext = createContext<{ turn: number; advance: () => void }>({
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

/* The contact pads of a card chip: three columns, the outer two split into
   three pads each, the middle one holding the centre pad. */
const CHIP_LINES = "M40 2V90M80 2V90M2 32H40M2 60H40M80 32H118M80 60H118M60 2V24M60 68V90";

/**
 * The hub is a payment card's chip in brushed champagne gold, the one warm
 * object on the map. Each time the light moves, a sheen crosses the chip
 * and one blue outline pulses out from it, as if it had just been read.
 */
function CoreNodeView() {
  const { turn, advance } = useContext(CoreContext);
  const uid = useId().replace(/:/g, "");
  const metal = `chip-metal-${uid}`;
  const shine = `chip-shine-${uid}`;
  const clip = `chip-clip-${uid}`;
  return (
    <div className={styles.core}>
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
        <svg viewBox="0 0 120 92" className={styles.chip}>
          <defs>
            <linearGradient id={metal} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f7ead0" />
              <stop offset="0.35" stopColor="#dcbd84" />
              <stop offset="0.6" stopColor="#f0dcae" />
              <stop offset="1" stopColor="#b8925a" />
            </linearGradient>
            <linearGradient id={shine} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0.75" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <clipPath id={clip}>
              <rect x="2" y="2" width="116" height="88" rx="16" />
            </clipPath>
          </defs>
          <rect className={styles.plate} x="2" y="2" width="116" height="88" rx="16" fill={`url(#${metal})`} />
          <g clipPath={`url(#${clip})`}>
            {/* Each engraved line is a dark cut with a lit edge just under it. */}
            <g className={styles.lineLit} transform="translate(0 1)">
              <path d={CHIP_LINES} />
              <rect x="47" y="24" width="26" height="44" rx="7" />
            </g>
            <g className={styles.lineCut}>
              <path d={CHIP_LINES} />
              <rect x="47" y="24" width="26" height="44" rx="7" />
            </g>
            <rect key={turn} className={styles.sheen} x="-50" y="-10" width="34" height="112" fill={`url(#${shine})`} />
          </g>
        </svg>
      </button>
    </div>
  );
}

function DomainNodeView({ data }: NodeProps<DomainNode>) {
  const { domain, active } = data;
  return (
    <div className={styles.node} data-active={active || undefined}>
      <Handle id="tt" type="target" position={Position.Top} />
      <Handle id="tr" type="target" position={Position.Right} />
      <Handle id="tb" type="target" position={Position.Bottom} />
      <Handle id="tl" type="target" position={Position.Left} />
      <p className={styles.nodeTitle}>
        <span className={styles.pad} aria-hidden="true" />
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
 * Skill map network: a card chip in the middle (click it to move the
 * spotlight), seven areas around it, and curved links; blue marks the lit one. The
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

  // Count each move of the light, so the chip's sheen replays on each one.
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
            color: d.id === activeId ? LIT : UNLIT,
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
      turn: turn.n,
      advance: () => {
        setHovered(null);
        setSpot((s) => (s + 1) % skillDomains.length);
        setPulse((p) => p + 1);
      },
    }),
    [turn.n],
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
