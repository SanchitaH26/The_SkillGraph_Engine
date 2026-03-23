fetch("/graph")
  .then(res => res.json())
  .then(data => {

    const container = document.getElementById("network");

    // Style nodes by type
    const styledNodes = data.nodes.map(node => {
      // Detect type by color set in server
      const isPerson  = node.color === "#3498db";
      const isSkill   = node.color === "#2ecc71";

      if (isPerson) {
        return {
          ...node,
          color: {
            background: "#0e2035",
            border: "#4fc3f7",
            highlight: { background: "#4fc3f7", border: "#9de8ff" }
          },
          font: { color: "#4fc3f7", size: 14, face: "JetBrains Mono" },
          size: 24, shape: "dot",
          shadow: { enabled: true, size: 16, color: "rgba(79,195,247,0.5)" }
        };
      } else if (isSkill) {
        return {
          ...node,
          color: {
            background: "#0d2a1a",
            border: "#39ff85",
            highlight: { background: "#39ff85", border: "#80ffb0" }
          },
          font: { color: "#39ff85", size: 12, face: "JetBrains Mono" },
          size: 16, shape: "dot",
          shadow: { enabled: true, size: 12, color: "rgba(57,255,133,0.4)" }
        };
      } else {
        return {
          ...node,
          color: {
            background: "#2a1a0a",
            border: "#ff9f43",
            highlight: { background: "#ff9f43", border: "#ffcc80" }
          },
          font: { color: "#ff9f43", size: 12, face: "JetBrains Mono" },
          size: 16, shape: "dot",
          shadow: { enabled: true, size: 12, color: "rgba(255,159,67,0.4)" }
        };
      }
    });

    const styledEdges = data.edges.map(edge => ({
      ...edge,
      color: { color: "rgba(255,255,255,0.08)", highlight: "rgba(79,195,247,0.6)" },
      font: { color: "rgba(255,255,255,0.3)", size: 9, face: "JetBrains Mono", align: "middle" },
      width: 1,
      smooth: { type: "continuous" }
    }));

    const options = {
      nodes: { borderWidth: 1.5 },
      edges: { arrows: { to: { enabled: true, scaleFactor: 0.5 } } },
      physics: {
        enabled: true,
        solver: "forceAtlas2Based",
        forceAtlas2Based: {
          gravitationalConstant: -55,
          springLength: 110,
          springConstant: 0.04,
          damping: 0.85
        },
        stabilization: { iterations: 250, fit: true }
      },
      interaction: {
        hover: true,
        tooltipDelay: 100,
        zoomView: true,
        dragView: true
      },
      background: { color: "transparent" }
    };

    new vis.Network(
      container,
      { nodes: new vis.DataSet(styledNodes), edges: new vis.DataSet(styledEdges) },
      options
    );
  })
  .catch(err => {
    document.getElementById("network").innerHTML =
      '<div style="color:#ff4fa3;font-family:JetBrains Mono,monospace;font-size:13px;padding:40px;text-align:center">Failed to load graph data.</div>';
    console.error("Error loading graph:", err);
  });