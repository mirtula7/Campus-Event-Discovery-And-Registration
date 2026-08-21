export default function EventNetwork() {
  const nodes = [
    { x: 70, y: 70, r: 7 },
    { x: 190, y: 35, r: 9 },
    { x: 310, y: 95, r: 6 },
    { x: 125, y: 165, r: 8 },
    { x: 270, y: 205, r: 7 },
    { x: 45, y: 225, r: 6 },
    { x: 350, y: 25, r: 6 },
  ];

  const edges = [
    [0, 1],
    [1, 2],
    [1, 3],
    [3, 4],
    [3, 5],
    [2, 4],
    [1, 6],
  ];

  return (
    <svg
      className="event-network"
      viewBox="0 0 380 260"
      fill="none"
    >
      {edges.map(([from, to], index) => (
        <line
          key={index}
          x1={nodes[from].x}
          y1={nodes[from].y}
          x2={nodes[to].x}
          y2={nodes[to].y}
          className="network-edge"
        />
      ))}

      {nodes.map((node, index) => (
        <circle
          key={index}
          cx={node.x}
          cy={node.y}
          r={node.r}
          className="network-node"
          style={{
            animationDelay: `${index * 0.3}s`,
          }}
        />
      ))}
    </svg>
  );
}