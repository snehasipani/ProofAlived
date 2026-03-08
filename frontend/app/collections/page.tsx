"use client"

import { useState } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Folders,
  Plus,
  Search,
  Archive,
  Users,
  Star,
  MoreVertical,
  Edit,
  Trash2,
  ExternalLink,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link"

const collections = [
  {
    id: "1",
    name: "Machine Learning Essentials",
    description: "Core ML papers, datasets, and frameworks documentation",
    assetCount: 24,
    followers: 156,
    isPublic: true,
    createdBy: "0x742d...Bd21",
    assets: ["TensorFlow Docs", "PyTorch Tutorials", "Attention Paper"],
  },
  {
    id: "2",
    name: "Web Development Resources",
    description: "Modern web frameworks and best practices documentation",
    assetCount: 18,
    followers: 89,
    isPublic: true,
    createdBy: "0x892f...Ae45",
    assets: ["React Documentation", "Next.js Guide", "MDN Web Docs"],
  },
  {
    id: "3",
    name: "Blockchain Research",
    description: "Foundational blockchain papers and protocol documentation",
    assetCount: 12,
    followers: 234,
    isPublic: true,
    createdBy: "0x123a...Cd78",
    assets: ["Bitcoin Whitepaper", "Ethereum Yellowpaper", "IPFS Spec"],
  },
  {
    id: "4",
    name: "My Private Research",
    description: "Personal research collection",
    assetCount: 7,
    followers: 0,
    isPublic: false,
    createdBy: "You",
    assets: ["Custom Dataset", "Research Notes"],
  },
]

export default function CollectionsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [newCollection, setNewCollection] = useState({
    name: "",
    description: "",
    isPublic: true,
  })

  const filteredCollections = collections.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleCreate = () => {
    // Would call API here
    setIsCreateOpen(false)
    setNewCollection({ name: "", description: "", isPublic: true })
  }

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <Folders className="h-8 w-8 text-primary" />
              Collections
            </h1>
            <p className="text-muted-foreground mt-1">
              Curate and organize preserved knowledge assets
            </p>
          </div>
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90">
                <Plus className="h-4 w-4 mr-2" />
                New Collection
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle>Create New Collection</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    placeholder="Collection name"
                    value={newCollection.name}
                    onChange={(e) =>
                      setNewCollection({ ...newCollection, name: e.target.value })
                    }
                    className="bg-secondary border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="What is this collection about?"
                    value={newCollection.description}
                    onChange={(e) =>
                      setNewCollection({ ...newCollection, description: e.target.value })
                    }
                    className="bg-secondary border-border"
                  />
                </div>
                <div className="flex items-center gap-4">
                  <Label>Visibility</Label>
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant={newCollection.isPublic ? "default" : "outline"}
                      size="sm"
                      onClick={() =>
                        setNewCollection({ ...newCollection, isPublic: true })
                      }
                    >
                      Public
                    </Button>
                    <Button
                      type="button"
                      variant={!newCollection.isPublic ? "default" : "outline"}
                      size="sm"
                      onClick={() =>
                        setNewCollection({ ...newCollection, isPublic: false })
                      }
                    >
                      Private
                    </Button>
                  </div>
                </div>
                <Button onClick={handleCreate} className="w-full">
                  Create Collection
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search collections..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-secondary border-border"
          />
        </div>

        {/* Collections Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCollections.map((collection) => (
            <div
              key={collection.id}
              className="glass-card rounded-xl p-5 hover:glow-primary transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                    <Folders className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{collection.name}</h3>
                    <p className="text-xs text-muted-foreground">by {collection.createdBy}</p>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Share
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {collection.description}
              </p>

              {/* Asset Preview */}
              <div className="flex flex-wrap gap-1 mb-4">
                {collection.assets.slice(0, 3).map((asset) => (
                  <Badge key={asset} variant="secondary" className="text-xs">
                    {asset}
                  </Badge>
                ))}
                {collection.assetCount > 3 && (
                  <Badge variant="outline" className="text-xs">
                    +{collection.assetCount - 3} more
                  </Badge>
                )}
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Archive className="h-4 w-4" />
                    {collection.assetCount}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {collection.followers}
                  </span>
                </div>
                <Badge
                  variant="outline"
                  className={
                    collection.isPublic
                      ? "border-success text-success"
                      : "border-muted-foreground text-muted-foreground"
                  }
                >
                  {collection.isPublic ? "Public" : "Private"}
                </Badge>
              </div>
            </div>
          ))}
        </div>

        {filteredCollections.length === 0 && (
          <div className="text-center py-12">
            <Folders className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground">No collections found</h3>
            <p className="text-muted-foreground">
              Create your first collection to start organizing assets
            </p>
          </div>
        )}
      </div>
    </AppShell>
  )
}
