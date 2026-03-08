"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Network,
  Search,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Filter,
  Info,
  Github,
  Globe,
  FileText,
  Database,
  X,
} from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

// Node types and their visual properties
const nodeTypes = {
  github: { color: "#22c55e", icon: Github, label: "GitHub" },
  website: { color: "#0ea5e9", icon: Globe, label: "Website" },
  research: { color: "#a855f7", icon: FileText, label: "Research" },
  dataset: { color: "#f59e0b", icon: Database, label: "Dataset" },
}

// Sample graph data
const graphData = {
  nodes: [
    { id: "1", label: "React Documentation", type: "github", x: 400, y: 200, connections: 5 },
    { id: "2", label: "Attention Paper", type: "research", x: 250, y: 350, connections: 8 },
    { id: "3", label: "TensorFlow Docs", type: "github", x: 550, y: 350, connections: 6 },
    { id: "4", label: "MDN Web Docs", type: "website", x: 200, y: 180, connections: 4 },
    { id: "5", label: "ImageNet Dataset", type: "dataset", x: 450, y: 450, connections: 7 },
    { id: "6", label: "PyTorch Tutorials", type: "github", x: 350, y: 500, connections: 5 },
    { id: "7", label: "GPT-3 Paper", type: "research", x: 150, y: 450, connections: 9 },
    { id: "8", label: "BERT Paper", type: "research", x: 600, y: 200, connections: 6 },
    { id: "9", label: "Next.js Docs", type: "website", x: 500, y: 100, connections: 3 },
    { id: "10", label: "COCO Dataset", type: "dataset", x: 650, y: 450, connections: 4 },
  ],
  edges: [
    { from: "1", to: "4" },
    { from: "1", to: "9" },
    { from: "2", to: "7" },
    { from: "2", to: "8" },
    { from: "3", to: "5" },
    { from: "3", to: "6" },
    { from: "5", to: "10" },
    { from: "6", to: "5" },
    { from: "7", to: "2" },
    { from: "8", to: "2" },
    { from: "8", to: "3" },
    { from: "4", to: "1" },
    { from: "9", to: "1" },
    { from: "10", to: "5" },
  ],
}

interface Node {
  id: string
  label: string
  type: keyof typeof nodeTypes
  x: number
  y: number
  connections: number
}

export default function KnowledgeGraphPage() {
  const [selectedNode, setSelectedNode] = useState<Node | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [filter, setFilter] = useState("all")
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const svgRef = useRef<SVGSVGElement>(null)

  const handleZoomIn = () => setZoom((z) => Math.min(z + 0.2, 2))
  const handleZoomOut = () => setZoom((z) => Math.max(z - 0.2, 0.5))
  const handleReset = () => {
    setZoom(1)
    setPan({ x: 0, y: 0 })
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.target === svgRef.current || (e.target as Element).tagName === "rect") {
      setIsDragging(true)
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y })
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y })
    }
  }

  const handleMouseUp = () => setIsDragging(false)

  const filteredNodes = graphData.nodes.filter((node) => {
    const matchesSearch = node.label.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filter === "all" || node.type === filter
    return matchesSearch && matchesFilter
  })

  const filteredNodeIds = new Set(filteredNodes.map((n) => n.id))
  const filteredEdges = graphData.edges.filter(
    (edge) => filteredNodeIds.has(edge.from) && filteredNodeIds.has(edge.to)
  )

  return (
    <AppShell>
      <div className="space-y-6 h-[calc(100vh-8rem)]">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <Network className="h-8 w-8 text-primary" />
              Knowledge Graph
            </h1>
            <p className="text-muted-foreground mt-1">
              Visualize asset dependencies and relationships
            </p>
          </div>
          <div className="flex items-center gap-2">
            {Object.entries(nodeTypes).map(([key, value]) => (
              <Badge
                key={key}
                variant="outline"
                className="gap-1"
                style={{ borderColor: value.color, color: value.color }}
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: value.color }}
                />
                {value.label}
              </Badge>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search nodes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-secondary border-border"
            />
          </div>
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-full sm:w-48 bg-secondary border-border">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="github">GitHub</SelectItem>
              <SelectItem value="website">Website</SelectItem>
              <SelectItem value="research">Research</SelectItem>
              <SelectItem value="dataset">Dataset</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={handleZoomOut}>
              <ZoomOut className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={handleZoomIn}>
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={handleReset}>
              <Maximize2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Graph Container */}
        <div className="glass-card rounded-xl overflow-hidden flex-1 relative" style={{ height: "500px" }}>
          <svg
            ref={svgRef}
            className="w-full h-full cursor-grab active:cursor-grabbing"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            <rect width="100%" height="100%" fill="transparent" />
            <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
              {/* Edges */}
              {filteredEdges.map((edge, i) => {
                const fromNode = graphData.nodes.find((n) => n.id === edge.from)
                const toNode = graphData.nodes.find((n) => n.id === edge.to)
                if (!fromNode || !toNode) return null
                return (
                  <line
                    key={i}
                    x1={fromNode.x}
                    y1={fromNode.y}
                    x2={toNode.x}
                    y2={toNode.y}
                    stroke="oklch(0.4 0.02 260)"
                    strokeWidth={1.5}
                    strokeOpacity={0.6}
                  />
                )
              })}

              {/* Nodes */}
              {filteredNodes.map((node) => {
                const nodeType = nodeTypes[node.type]
                const isSelected = selectedNode?.id === node.id
                return (
                  <g
                    key={node.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedNode(isSelected ? null : node)}
                  >
                    {/* Glow effect */}
                    {isSelected && (
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={35}
                        fill={nodeType.color}
                        opacity={0.2}
                      />
                    )}
                    {/* Node circle */}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? 28 : 24}
                      fill="oklch(0.16 0.01 260)"
                      stroke={nodeType.color}
                      strokeWidth={isSelected ? 3 : 2}
                      className="transition-all duration-200"
                    />
                    {/* Node icon placeholder */}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={8}
                      fill={nodeType.color}
                    />
                    {/* Label */}
                    <text
                      x={node.x}
                      y={node.y + 42}
                      textAnchor="middle"
                      fill="oklch(0.85 0 0)"
                      fontSize={11}
                      fontWeight={500}
                    >
                      {node.label.length > 18
                        ? node.label.slice(0, 18) + "..."
                        : node.label}
                    </text>
                  </g>
                )
              })}
            </g>
          </svg>

          {/* Zoom indicator */}
          <div className="absolute bottom-4 left-4 bg-secondary/80 backdrop-blur-sm rounded px-2 py-1 text-xs text-muted-foreground">
            {Math.round(zoom * 100)}%
          </div>
        </div>

        {/* Selected Node Info Panel */}
        {selectedNode && (
          <div className="glass-card rounded-xl p-5">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${nodeTypes[selectedNode.type].color}20` }}
                >
                  {(() => {
                    const Icon = nodeTypes[selectedNode.type].icon
                    return <Icon className="h-6 w-6" style={{ color: nodeTypes[selectedNode.type].color }} />
                  })()}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{selectedNode.label}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge
                      variant="outline"
                      style={{
                        borderColor: nodeTypes[selectedNode.type].color,
                        color: nodeTypes[selectedNode.type].color,
                      }}
                    >
                      {nodeTypes[selectedNode.type].label}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {selectedNode.connections} connections
                    </span>
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setSelectedNode(null)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex gap-3 mt-4">
              <Button variant="secondary" size="sm" asChild>
                <a href={`/asset/${selectedNode.id}`}>View Details</a>
              </Button>
              <Button variant="outline" size="sm">
                Explore Connections
              </Button>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  )
}
