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
import { Move, Pause, Play, RotateCcw } from "lucide-react";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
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

/** What the core node needs: which area is lit, a count of moves (each
 *  replays the hub's pulse), and a way to move the light on. */
const CoreContext = createContext<{ active: number; turn: number; advance: () => void }>({
  active: 0,
  turn: 0,
  advance: () => {},
});

/* The hub's hexagons (pointy top) and the circuit pins around it. */
const HEX_OUTER = "66.0,18.0 107.6,42.0 107.6,90.0 66.0,114.0 24.4,90.0 24.4,42.0";
const HEX_FACE = "66.0,25.0 101.5,45.5 101.5,86.5 66.0,107.0 30.5,86.5 30.5,45.5";
const HEX_INNER = "66.0,42.0 86.8,54.0 86.8,78.0 66.0,90.0 45.2,78.0 45.2,54.0";
const HEX_CORE = "66.0,59.0 72.1,62.5 72.1,69.5 66.0,73.0 59.9,69.5 59.9,62.5";
const PINS: readonly (readonly [number, number, number, number])[] = [
  [78.9, 17.7, 82.0, 6.1], [101.4, 30.6, 109.8, 22.2], [114.3, 53.1, 125.9, 50.0], [114.3, 78.9, 125.9, 82.0], [101.4, 101.4, 109.8, 109.8], [78.9, 114.3, 82.0, 125.9], [53.1, 114.3, 50.0, 125.9], [30.6, 101.4, 22.2, 109.8], [17.7, 78.9, 6.1, 82.0], [17.7, 53.1, 6.1, 50.0], [30.6, 30.6, 22.2, 22.2], [53.1, 17.7, 50.0, 6.1],
];

const RX = 470;
const RY = 215;
const angleOf = (i: number) =>
  -Math.PI / 2 + (i * 2 * Math.PI) / skillDomains.length;

/**
 * Which side of the core a link leaves from, and which side of the card it
 * enters, worked out from where the card is now, so a link re-routes as a
 * card is dragged around. Offsets are scaled by the layout's radii, so the
 * starting layout routes exactly as designed.
 */
function sides(dx: number, dy: number) {
  const cx = dx / RX;
  const cy = dy / RY;
  const len = Math.hypot(cx, cy) || 1;
  if (Math.abs(cx / len) > 0.55)
    return cx > 0 ? { s: "sr", t: "tl" } : { s: "sl", t: "tr" };
  return cy < 0 ? { s: "st", t: "tb" } : { s: "sb", t: "tt" };
}

/* Cards can be dragged anywhere inside this box (centre positions). */
const EXTENT: [[number, number], [number, number]] = [
  [-RX - 120, -RY - 90],
  [RX + 120, RY + 90],
];

/**
 * The hub is a glowing hexagon on the circuit board, with pins running out
 * of it. It glows in the lit area's colour and sends one hexagon pulse out
 * each time the light moves.
 */
function CoreNodeView() {
  const { active, turn, advance } = useContext(CoreContext);
  return (
    <div className={styles.core} style={{ "--c": skillDomains[active]?.color } as CSSProperties}>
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
        <svg viewBox="0 0 132 132" className={styles.hex}>
          <defs>
            <linearGradient id="hex-face" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#173158" />
              <stop offset="1" stopColor="#0b1a31" />
            </linearGradient>
          </defs>
          <g className={styles.pins}>
            {PINS.map(([x1, y1, x2, y2]) => (
              <g key={`${x1}-${y1}`}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} />
                <circle cx={x2} cy={y2} r={1.8} />
              </g>
            ))}
          </g>
          <circle className={styles.hexOrbit} cx={66} cy={66} r={58} />
          <polygon key={turn} className={styles.hexEcho} points={HEX_OUTER} />
          <polygon className={styles.hexRim} points={HEX_OUTER} />
          <polygon className={styles.hexFace} points={HEX_FACE} fill="url(#hex-face)" />
          <polygon className={styles.hexInner} points={HEX_INNER} />
          <polygon className={styles.hexCore} points={HEX_CORE} />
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
 * Skill map network, drawn as a circuit board: a glowing hexagon in the
 * middle (click it to move the spotlight), seven areas around it, and
 * right-angled traces in each area's colour. The
 * spotlight also moves on its own; hovering takes over, and the pause button
 * stops all of it. Cards can be dragged (links re-route to follow) and put
 * back with Reset layout; the board itself never pans or zooms.
 */
export default function SkillNetwork() {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [nodes, setNodes, onNodesChange] = useNodesState(NODES);
  const [dragging, setDragging] = useState<string | null>(null);
  const moved = nodes.some((n, i) => {
    const o = NODES[i];
    return !o || n.position.x !== o.position.x || n.position.y !== o.position.y;
  });
  const [hovered, setHovered] = useState<string | null>(null);
  const [spot, setSpot] = useState(0);
  const [pulse, setPulse] = useState(0);
  const [paused, setPaused] = useState(false);
  const still = paused || reduceMotion;

  // Fit the whole map to the board, and again whenever the board changes
  // size (a window resize, or the board settling after it scrolls in), so
  // the map never sits shrunk in the middle of a big empty board.
  const board = useRef<HTMLDivElement>(null);
  const instance = useRef<ReactFlowInstance<CoreNode | DomainNode, FlowEdgeType> | null>(null);
  useEffect(() => {
    const el = board.current;
    if (!el || !("ResizeObserver" in window)) return;
    const ro = new ResizeObserver(() => {
      void instance.current?.fitView({ padding: "36px" });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // The spotlight wanders on its own unless someone is hovering an area.
  useEffect(() => {
    if (hovered || still) return;
    const t = window.setInterval(
      () => setSpot((s) => (s + 1) % skillDomains.length),
      2600,
    );
    return () => window.clearInterval(t);
  }, [hovered, pulse, still]);

  // A card being dragged is the one in the spotlight.
  const activeId = dragging ?? hovered ?? skillDomains[spot]?.id ?? null;

  // Count each move of the light, so the hub's pulse replays on each one.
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
        const at = nodes.find((n) => n.id === d.id)?.position ?? { x: 0, y: 0 };
        const { s, t } = sides(at.x, at.y);
        return {
          id: `s-${d.id}`,
          type: "flow",
          source: "core",
          target: d.id,
          sourceHandle: s,
          targetHandle: t,
          data: {
            color: d.color,
            shape: "step",
            radius: 8,
            terminals: true,
            packets: true,
            active: d.id === activeId,
            dimmed: Boolean(dragging ?? hovered) && (dragging ?? hovered) !== d.id,
            speed: 2.2 + (i % 3) * 0.5,
            delay: i * 0.45,
          },
        };
      }),
    [activeId, hovered, dragging, nodes],
  );

  const core = useMemo(
    () => ({
      active: Math.max(0, skillDomains.findIndex((d) => d.id === activeId)),
      turn: turn.n,
      advance: () => {
        setHovered(null);
        setSpot((s) => (s + 1) % skillDomains.length);
        setPulse((p) => p + 1);
      },
    }),
    [activeId, turn.n],
  );

  return (
    <CoreContext.Provider value={core}>
      <div
        className={`${styles.flow} ${flow.canvas} ${flow.dark}`}
        data-paused={paused || undefined}
      >
        <div ref={board} className={styles.flow} aria-hidden="true">
          <ReactFlow
            nodes={viewNodes}
            edges={edges}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            onNodesChange={onNodesChange as never}
            onNodeMouseEnter={(_, n) => n.type === "domain" && setHovered(n.id)}
            onNodeMouseLeave={() => setHovered(null)}
            onNodeDragStart={(_, n) => n.type === "domain" && setDragging(n.id)}
            onNodeDragStop={() => setDragging(null)}
            onInit={(rf) => {
              instance.current = rf;
            }}
            nodeOrigin={[0.5, 0.5]}
            fitView
            fitViewOptions={{ padding: "36px" }}
            minZoom={0.5}
            maxZoom={1.5}
            nodesDraggable
            nodeExtent={EXTENT}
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

        <div className={styles.controls}>
          {moved ? (
            <button
              type="button"
              className={`${flow.control} ${styles.controlBtn}`}
              onClick={() => {
                setNodes(NODES);
                window.requestAnimationFrame(() => {
                  void instance.current?.fitView({ padding: "36px", duration: 400 });
                });
              }}
            >
              <RotateCcw className="icon" aria-hidden="true" />
              Reset layout
            </button>
          ) : (
            <p className={styles.dragHint} aria-hidden="true">
              <Move className="icon" />
              Drag the cards to move them
            </p>
          )}
          {!reduceMotion && (
            <button
              type="button"
              className={`${flow.control} ${styles.controlBtn}`}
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
      </div>
    </CoreContext.Provider>
  );
}
