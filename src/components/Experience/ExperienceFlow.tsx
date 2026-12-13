import { Handle, Position, ReactFlow, useNodesState, type Node, type NodeProps } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useMemo, useState } from "react";
import { experienceRoles, formatDates, roleColors, roleHighlights, type Role } from "../../content/experience";
import { edgeTypes, type FlowEdgeType } from "../flow/FlowEdge";
import flow from "../flow/flow.module.css";
import { RoleCard } from "./RoleCard";
import styles from "./Experience.module.css";

type RoleNode = Node<{ role: Role; active: boolean; wide: boolean }, "role">;

function RoleNodeView({ data }: NodeProps<RoleNode>) {
  return (
    <div className={data.wide ? styles.nodeWrapWide : styles.nodeWrap}>
      <Handle id="tl" type="target" position={Position.Left} />
      <Handle id="tt" type="target" position={Position.Top} />
      <Handle id="sr" type="source" position={Position.Right} />
      {/* On the wide card the link leaves from above the first column. */}
      <Handle id="sb" type="source" position={Position.Bottom} style={data.wide ? { left: FIRST_COL_CENTRE } : undefined} />
      <RoleCard role={data.role} active={data.active} wide={data.wide} />
    </div>
  );
}

const nodeTypes = { role: RoleNodeView };

/* The current fellowship runs full width across the top, then two rows of
   three that read left to right like text: the link at the end of a row wraps
   down to the start of the next. Card widths are set in Experience.module.css
   (.nodeWrap 392px, .nodeWrapWide 1292px = three columns with 58px gaps),
   so at full size the cards fill the board's width inside its 28px padding.
   Rows sit 36px apart, just room for the links. */
const PER_ROW = 3;
const COL = 450;
const ROW = 168;
const WIDE_ROW = 162;
const FIRST_COL_CENTRE = 196;
const position = (j: number) => ({ x: (j % PER_ROW) * COL, y: WIDE_ROW + Math.floor(j / PER_ROW) * ROW });

const NODES: RoleNode[] = experienceRoles.map((role, i) => ({
  id: role.id,
  type: "role",
  position: i === 0 ? { x: 0, y: 0 } : position(i - 1),
  data: { role, active: false, wide: i === 0 },
}));

/**
 * Experience as a flow, newest first: the current role across the top, then
 * two rows read left to right, joined by links in each role's colour. Hovering a card lights and animates the links around
 * it. The layout is fixed and shown at full size (no drag, pan or zoom).
 */
export default function ExperienceFlow() {
  const [nodes, , onNodesChange] = useNodesState<RoleNode>(NODES);
  const [hovered, setHovered] = useState<string | null>(null);

  const viewNodes = useMemo(
    () => nodes.map((n) => ({ ...n, data: { ...n.data, active: n.id === hovered } })),
    [nodes, hovered],
  );

  const edges: FlowEdgeType[] = useMemo(
    () =>
      experienceRoles.slice(0, -1).map((role, i) => {
        const next = experienceRoles[i + 1]!;
        // The wide card links down; after it, a row's last card wraps down.
        const wrap = i === 0 || i % PER_ROW === 0;
        const touches = hovered === role.id || hovered === next.id;
        return {
          id: `x-${role.id}`,
          type: "flow",
          source: role.id,
          target: next.id,
          sourceHandle: wrap ? "sb" : "sr",
          targetHandle: wrap ? "tt" : "tl",
          data: {
            color: roleColors[next.id] ?? "#1f5fd0",
            shape: "step",
            active: touches,
            dimmed: Boolean(hovered) && !touches,
            speed: 2.4,
          },
        };
      }),
    [hovered],
  );

  return (
    <div className={`${styles.stage} ${flow.canvas}`}>
      <div className={styles.flowLayer} aria-hidden="true">
        <ReactFlow
          nodes={viewNodes}
          edges={edges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          onNodesChange={onNodesChange as never}
          onNodeMouseEnter={(_, n) => setHovered(n.id)}
          onNodeMouseLeave={() => setHovered(null)}
          fitView
          fitViewOptions={{ padding: "28px", maxZoom: 0.9 }}
          minZoom={0.6}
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

      {/* The same content for screen readers. */}
      <ol className="visually-hidden">
        {experienceRoles.map((role) => (
          <li key={role.id}>
            {role.title}, {role.org}, {formatDates(role)}. {roleHighlights[role.id]?.line}
          </li>
        ))}
      </ol>
    </div>
  );
}
