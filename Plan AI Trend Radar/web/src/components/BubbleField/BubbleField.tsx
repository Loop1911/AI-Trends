import {
  forceCollide,
  forceSimulation,
  forceX,
  forceY,
  type Simulation,
  type SimulationNodeDatum,
} from "d3-force";
import { memo, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { usePersonalisation } from "../../hooks/usePersonalisation";
import type { Stage, TrendSummary } from "../../types/trends";
import styles from "./BubbleField.module.css";

type BubbleNode = SimulationNodeDatum &
  TrendSummary & {
    radius: number;
  };

const stages: Stage[] = ["Just appearing", "Gaining momentum", "Everyday standard"];

function radiusFor(buzz: number) {
  return 35 + Math.sqrt(buzz / 100) * 35;
}

function BubbleFieldComponent({ topics }: { topics: TrendSummary[] }) {
  const navigate = useNavigate();
  const isMobile = useMediaQuery("(max-width: 719px)");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const { isUnderstood } = usePersonalisation();
  const fieldRef = useRef<HTMLDivElement>(null);
  const simulationRef = useRef<Simulation<BubbleNode, undefined> | null>(null);
  const nodesRef = useRef<BubbleNode[]>([]);
  const startRef = useRef({ x: 0, y: 0 });
  const didDragRef = useRef(false);
  const [size, setSize] = useState({ width: 1000, height: 500 });
  const [nodes, setNodes] = useState<BubbleNode[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (!fieldRef.current) return;
    const observer = new ResizeObserver(([entry]) => {
      setSize({ width: entry.contentRect.width, height: 500 });
    });
    observer.observe(fieldRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isMobile || size.width < 1) return;

    const zoneWidth = size.width / 3;
    const nextNodes: BubbleNode[] = topics.map((topic, index) => ({
      ...topic,
      radius: radiusFor(topic.buzz),
      x: (stages.indexOf(topic.stage) + 0.5) * zoneWidth + ((index % 3) - 1) * 22,
      y: 135 + ((index * 71) % 270),
    }));
    nodesRef.current = nextNodes;

    const simulation = forceSimulation(nextNodes)
      .force(
        "x",
        forceX<BubbleNode>((node) => (stages.indexOf(node.stage) + 0.5) * zoneWidth).strength(0.12),
      )
      .force("y", forceY<BubbleNode>(270).strength(0.055))
      .force("collide", forceCollide<BubbleNode>((node) => node.radius + 5).iterations(2))
      .alphaDecay(reduceMotion ? 0.2 : 0.045)
      .on("tick", () => setNodes([...nextNodes]))
      .on("end", () => simulation.stop());

    simulationRef.current = simulation;
    return () => {
      simulation.stop();
    };
  }, [isMobile, reduceMotion, size.width, topics]);

  const lanes = useMemo(
    () =>
      stages.map((stage) => ({
        stage,
        topics: topics.filter((topic) => topic.stage === stage),
      })),
    [topics],
  );

  if (isMobile) {
    return (
      <div className={styles.mobileField}>
        {lanes.map((lane) => (
          <section className={styles.lane} key={lane.stage}>
            <h3>{lane.stage}</h3>
            <div className={styles.laneScroll}>
              {lane.topics.map((topic) => (
                <button
                  className={`${styles.chip} ${isUnderstood(topic.id) ? styles.understood : ""}`}
                  type="button"
                  key={topic.id}
                  onClick={() => navigate(`/topic/${topic.id}`)}
                  aria-label={`${topic.name}. ${topic.plainSummary}`}
                >
                  {topic.isNewThisWeek && (
                    <span className={styles.newDot} aria-label="New this week" />
                  )}
                  <strong>{topic.name}</strong>
                  <span>{topic.plainSummary}</span>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
    );
  }

  return (
    <div className={styles.desktopWrap}>
      <div className={styles.zoneLabels} aria-hidden="true">
        {stages.map((stage) => (
          <span key={stage}>{stage}</span>
        ))}
      </div>
      <div className={styles.field} ref={fieldRef}>
        <div className={styles.zoneLines} aria-hidden="true">
          <span />
          <span />
        </div>
        {nodes.map((node) => {
          const active = activeId === node.id;
          const understood = isUnderstood(node.id);
          return (
            <div
              className={styles.bubbleWrap}
              key={node.id}
              style={{
                width: node.radius * 2,
                height: node.radius * 2,
                transform: `translate(${Math.max(0, Math.min(size.width - node.radius * 2, (node.x ?? 0) - node.radius))}px, ${Math.max(0, Math.min(size.height - node.radius * 2, (node.y ?? 0) - node.radius))}px)`,
              }}
            >
              <button
                type="button"
                className={`${styles.bubble} ${
                  node.isNewThisWeek ? styles.newBubble : ""
                } ${understood ? styles.understood : ""}`}
                aria-label={`${node.name}. ${node.plainSummary}`}
                aria-describedby={active ? `tooltip-${node.id}` : undefined}
                onFocus={() => setActiveId(node.id)}
                onBlur={() => setActiveId(null)}
                onPointerEnter={() => setActiveId(node.id)}
                onPointerLeave={() => setActiveId(null)}
                onPointerDown={(event) => {
                  event.currentTarget.setPointerCapture(event.pointerId);
                  startRef.current = { x: event.clientX, y: event.clientY };
                  didDragRef.current = false;
                  node.fx = node.x;
                  node.fy = node.y;
                  simulationRef.current?.alphaTarget(0.25).restart();
                }}
                onPointerMove={(event) => {
                  if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
                  const dx = event.clientX - startRef.current.x;
                  const dy = event.clientY - startRef.current.y;
                  if (Math.abs(dx) + Math.abs(dy) > 5) didDragRef.current = true;
                  const rect = fieldRef.current?.getBoundingClientRect();
                  if (!rect) return;
                  node.fx = event.clientX - rect.left;
                  node.fy = event.clientY - rect.top;
                  node.x = node.fx;
                  node.y = node.fy;
                  setNodes([...nodesRef.current]);
                }}
                onPointerUp={() => {
                  node.fx = null;
                  node.fy = null;
                  simulationRef.current?.alphaTarget(0).alpha(0.5).restart();
                }}
                onClick={() => {
                  if (didDragRef.current) {
                    didDragRef.current = false;
                    return;
                  }
                  navigate(`/topic/${node.id}`);
                }}
              >
                <span>{node.name}</span>
              </button>
              {active && (
                <div className={styles.tooltip} id={`tooltip-${node.id}`} role="tooltip">
                  <strong>{node.name}</strong>
                  <span>{node.plainSummary}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export const BubbleField = memo(BubbleFieldComponent);
