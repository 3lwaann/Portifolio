import { getBezierPath, getSmoothStepPath, type Edge, type EdgeProps } from "@xyflow/react";
import styles from "./flow.module.css";

export type FlowEdgeData = {
  color: string;
  /** "curve" (bezier) or "step" (rounded right angles). */
  shape?: "curve" | "step";
  active?: boolean;
  dimmed?: boolean;
  /** Corner radius for "step" links (default 18). */
  radius?: number;
  /** Draw a small dot where the link meets each end, like a circuit pad. */
  terminals?: boolean;
  /** Seconds for the travelling dot to run the length of the link. */
  speed?: number;
  /** Circuit style: a dark channel round the line and light packets running
   *  out along every link (faster and doubled on the active one). */
  packets?: boolean;
  /** Seconds to offset this link's packets, so links don't pulse in step. */
  delay?: number;
  /** Crisp style: solid hairlines, no soft underlay (the career map). */
  crisp?: boolean;
};

export type FlowEdgeType = Edge<FlowEdgeData, "flow">;

/**
 * A link drawn in its own colour: a soft wide underlay and a dotted line.
 * Only an active link moves (its dashes flow towards the target and a dot
 * travels along it), so motion always points at what you're looking at.
 * Motion stops when paused or under reduced motion (see flow.module.css).
 */
export function FlowEdge({ id, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, data }: EdgeProps<FlowEdgeType>) {
  const color = data?.color ?? "#ff6b1a";
  const [path] =
    data?.shape === "step"
      ? getSmoothStepPath({ sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, borderRadius: data?.radius ?? 18 })
      : getBezierPath({ sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, curvature: 0.35 });

  return (
    <g className={styles.edge} data-active={data?.active || undefined} data-dimmed={data?.dimmed || undefined} data-crisp={data?.crisp || undefined} style={{ color }}>
      <path d={path} className={styles.edgeGlow} fill="none" />
      {data?.packets && <path d={path} className={styles.edgeCase} fill="none" />}
      <path id={`p-${id}`} d={path} className={styles.edgeLine} fill="none" />
      {data?.packets && (
        <path
          d={path}
          pathLength={100}
          className={styles.edgePacket}
          fill="none"
          style={{ animationDelay: `${-(data.delay ?? 0)}s` }}
        />
      )}
      {data?.terminals && (
        <>
          <circle cx={sourceX} cy={sourceY} r={2.5} className={styles.edgePin} />
          <circle cx={targetX} cy={targetY} r={3.5} className={styles.edgeVia} />
        </>
      )}
      {data?.active && !data.packets && (
        <circle r={3.5} className={styles.edgeDot}>
          <animateMotion dur={`${data?.speed ?? 3}s`} repeatCount="indefinite" path={path} />
        </circle>
      )}
    </g>
  );
}

export const edgeTypes = { flow: FlowEdge };
