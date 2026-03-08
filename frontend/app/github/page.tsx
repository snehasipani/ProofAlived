"use client"

import { useState } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

import {
Github,
Star,
GitFork,
Eye,
Search,
Loader2,
Archive,
CheckCircle,
Calendar,
Code,
Users,
} from "lucide-react"

import { githubApi } from "@/lib/api"

interface RepoMetadata {
name: string
fullName: string
description: string
stars: number
forks: number
watchers: number
language: string
lastUpdated: string
openIssues: number
contributors: number
size: string
}

export default function GitHubArchivePage() {

const [repoUrl,setRepoUrl] = useState("")
const [isLoading,setIsLoading] = useState(false)
const [isArchiving,setIsArchiving] = useState(false)
const [isArchived,setIsArchived] = useState(false)

const [metadata,setMetadata] = useState<RepoMetadata | null>(null)

/* ------------------------------ */
/* Fetch Repo Metadata */
/* ------------------------------ */

const fetchMetadata = async () => {

if(!repoUrl) return

setIsLoading(true)

try{

const res = await githubApi.archiveRepo(repoUrl)

/* SAFE DEFAULTS */

const formatted: RepoMetadata = {
name: res?.name ?? "Unknown",
fullName: res?.fullName ?? "",
description: res?.description ?? "No description",
stars: res?.stars ?? 0,
forks: res?.forks ?? 0,
watchers: res?.watchers ?? 0,
language: res?.language ?? "Unknown",
lastUpdated: res?.lastUpdated ?? "",
openIssues: res?.openIssues ?? 0,
contributors: res?.contributors ?? 0,
size: res?.size ?? "0 MB"
}

setMetadata(formatted)

}catch(err){

console.error("GitHub fetch error",err)

}

setIsLoading(false)

}

/* ------------------------------ */
/* Archive Repo */
/* ------------------------------ */

const handleArchive = async () => {

if(!repoUrl) return

setIsArchiving(true)

try{

const res = await githubApi.archiveRepo(repoUrl)

console.log("Archived:",res)

setIsArchived(true)

}catch(err){

console.error("Archive error",err)

}

setIsArchiving(false)

}

/* ------------------------------ */
/* UI */
/* ------------------------------ */

return (

<AppShell>

<div className="max-w-3xl mx-auto space-y-6">

<div>

<h1 className="text-3xl font-bold text-foreground flex items-center gap-3">

<Github className="h-8 w-8"/>

GitHub Archive

</h1>

<p className="text-muted-foreground mt-1">

Preserve GitHub repositories permanently on IPFS

</p>

</div>

{/* Repo Search */}

<div className="glass-card rounded-xl p-6">

<div className="flex gap-3">

<div className="relative flex-1">

<Github className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>

<Input
placeholder="https://github.com/owner/repository"
value={repoUrl}
onChange={(e)=>setRepoUrl(e.target.value)}
className="pl-10 bg-secondary border-border"
/>

</div>

<Button
onClick={fetchMetadata}
disabled={isLoading || !repoUrl}
>

{isLoading ?

<Loader2 className="h-4 w-4 animate-spin"/>

:

<Search className="h-4 w-4"/>

}

<span className="ml-2">Fetch</span>

</Button>

</div>

</div>

{/* Metadata */}

{metadata && (

<div className="glass-card rounded-xl p-6 space-y-6">

<div className="flex items-start justify-between">

<div>

<h2 className="text-2xl font-bold text-foreground">

{metadata.name}

</h2>

<p className="text-muted-foreground">

{metadata.fullName}

</p>

</div>

<Badge variant="outline">

{metadata.language}

</Badge>

</div>

<p className="text-foreground/80">

{metadata.description}

</p>

{/* Stats */}

<div className="grid grid-cols-2 md:grid-cols-4 gap-4">

<div className="bg-secondary rounded-lg p-4">

<p className="text-sm text-muted-foreground flex gap-2 items-center">

<Star className="h-4 w-4"/>

Stars

</p>

<p className="text-xl font-bold">

{metadata.stars?.toLocaleString() || 0}

</p>

</div>

<div className="bg-secondary rounded-lg p-4">

<p className="text-sm text-muted-foreground flex gap-2 items-center">

<GitFork className="h-4 w-4"/>

Forks

</p>

<p className="text-xl font-bold">

{metadata.forks?.toLocaleString() || 0}

</p>

</div>

<div className="bg-secondary rounded-lg p-4">

<p className="text-sm text-muted-foreground flex gap-2 items-center">

<Users className="h-4 w-4"/>

Contributors

</p>

<p className="text-xl font-bold">

{metadata.contributors?.toLocaleString() || 0}

</p>

</div>

<div className="bg-secondary rounded-lg p-4">

<p className="text-sm text-muted-foreground flex gap-2 items-center">

<Code className="h-4 w-4"/>

Size

</p>

<p className="text-xl font-bold">

{metadata.size}

</p>

</div>

</div>

<div className="flex items-center gap-6 text-sm text-muted-foreground">

<span className="flex items-center gap-1">

<Eye className="h-4 w-4"/>

{metadata.watchers?.toLocaleString() || 0} watchers

</span>

<span className="flex items-center gap-1">

<Calendar className="h-4 w-4"/>

Updated {metadata.lastUpdated}

</span>

</div>

<Button
onClick={handleArchive}
disabled={isArchiving || isArchived}
className="w-full"
size="lg"
>

{isArchiving ?

<>

<Loader2 className="mr-2 h-5 w-5 animate-spin"/>

Archiving to IPFS...

</>

:

isArchived ?

<>

<CheckCircle className="mr-2 h-5 w-5"/>

Successfully Archived

</>

:

<>

<Archive className="mr-2 h-5 w-5"/>

Archive Repository

</>

}

</Button>

</div>

)}

</div>

</AppShell>

)

}