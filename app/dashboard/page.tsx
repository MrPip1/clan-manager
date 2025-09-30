"use client"

import type React from "react"
import { useState, useCallback, useMemo } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Gamepad2, Plus, Users, Search, Filter, TrendingUp, Star, Crown, Trophy, Zap, Lock } from "lucide-react"
import Link from "next/link"
import { createClanSchema, type CreateClanForm } from "@/lib/validations"
import { logger } from "@/lib/error-handler"
import { LoadingButton, ClanCardSkeleton } from "@/components/ui/loading"
import type { Clan } from "@/types"

// Mock data for demonstration - updated for dredark.io
const featuredClans: Clan[] = [
  {
    id: "1",
    name: "Shadow Reapers",
    description: "Elite dredark.io clan specializing in deep dungeon raids and PvP combat",
    members: 48,
    maxMembers: 50,
    game: "dredark.io",
    isPublic: true,
    isInviteOnly: false,
    allowJoinRequests: true,
    requireApproval: false,
    level: "Competitive",
    tags: ["PvP", "Raids", "Hardcore"],
    createdAt: "2024-01-15",
    isFeatured: true,
    rating: 4.8,
    achievements: ["Dungeon Masters", "PvP Champions"],
  },
  {
    id: "2",
    name: "Void Hunters",
    description: "Dedicated dredark.io explorers conquering the darkest depths",
    members: 31,
    maxMembers: 50,
    game: "dredark.io",
    isPublic: true,
    isInviteOnly: false,
    allowJoinRequests: true,
    requireApproval: false,
    level: "Hardcore",
    tags: ["Exploration", "Boss Fights", "Team"],
    createdAt: "2024-01-20",
    isFeatured: true,
    rating: 4.6,
    achievements: ["Deep Explorers", "Boss Slayers"],
  },
]

const trendingClans: Clan[] = [
  {
    id: "3",
    name: "Dark Legion",
    description: "Rising dredark.io clan focused on strategic gameplay",
    members: 18,
    maxMembers: 50,
    game: "dredark.io",
    isPublic: true,
    isInviteOnly: false,
    allowJoinRequests: true,
    requireApproval: false,
    level: "Casual",
    tags: ["Strategy", "Teamwork", "Learning"],
    createdAt: "2024-02-01",
    growth: "+12 members this week",
  },
  {
    id: "4",
    name: "Crimson Order",
    description: "Elite invite-only clan for experienced dredark.io veterans",
    members: 25,
    maxMembers: 50,
    game: "dredark.io",
    isPublic: false,
    isInviteOnly: true,
    allowJoinRequests: false,
    requireApproval: true,
    level: "Competitive",
    tags: ["Elite", "Invite-Only", "Veterans"],
    createdAt: "2024-01-25",
    growth: "+8 members this week",
  },
  {
    id: "5",
    name: "Nightmare Guild",
    description: "Hardcore dredark.io players tackling the toughest challenges",
    members: 15,
    maxMembers: 50,
    game: "dredark.io",
    isPublic: true,
    isInviteOnly: false,
    allowJoinRequests: true,
    requireApproval: false,
    level: "Hardcore",
    tags: ["Hardcore", "Challenges", "Elite"],
    createdAt: "2024-02-10",
    growth: "+6 members this week",
  },
]

const allClans = [...featuredClans, ...trendingClans]

export default function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedLevel, setSelectedLevel] = useState("all")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("discover")
  const [userClan, setUserClan] = useState<Clan | null>(null)
  const [isCreatingClan, setIsCreatingClan] = useState(false)
  const [isLoadingClans, setIsLoadingClans] = useState(false)

  const form = useForm<CreateClanForm>({
    resolver: zodResolver(createClanSchema),
    defaultValues: {
      name: "",
      description: "",
      level: "Casual",
      isPublic: true,
      isInviteOnly: false,
    },
  })

  const filteredClans = useMemo(() => {
    return allClans.filter((clan) => {
      const matchesSearch =
        clan.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        clan.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesLevel = selectedLevel === "all" || clan.level.toLowerCase() === selectedLevel
      return matchesSearch && matchesLevel
    })
  }, [searchTerm, selectedLevel])

  const handleCreateClan = useCallback(async (data: CreateClanForm) => {
    setIsCreatingClan(true)
    try {
      logger.info("Creating clan", { name: data.name, level: data.level })
      
      const uniqueId = `clan-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      const createdClan: Clan = {
        id: uniqueId,
        ...data,
        members: 1,
        maxMembers: 50,
        game: "dredark.io",
        tags: ["New Clan"],
        createdAt: new Date().toISOString().split('T')[0],
        allowJoinRequests: !data.isInviteOnly,
        requireApproval: false,
        owner: "CurrentUser", // This would come from auth
      }

      setUserClan(createdClan)
      setIsCreateDialogOpen(false)
      form.reset()

      // Navigate to the new clan
      window.location.href = `/clan/${createdClan.id}`
    } catch (error) {
      logger.error("Failed to create clan", error)
      // TODO: Show error toast
    } finally {
      setIsCreatingClan(false)
    }
  }, [form])

  const handleJoinClan = useCallback((clan: Clan) => {
    if (clan.isInviteOnly) {
      logger.warn("Cannot join invite-only clan", { clanId: clan.id })
      return
    }

    logger.info("Joining clan", { clanId: clan.id, clanName: clan.name })
    setUserClan(clan)
    window.location.href = `/clan/${clan.id}`
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/20 rounded-lg">
                <Gamepad2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold">DredarkForge</h1>
                <p className="text-sm text-muted-foreground">dredark.io Clan Management</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {userClan && (
                <Button variant="outline" className="gap-2 bg-transparent" asChild>
                  <Link href={`/clan/${userClan.id}`}>
                    <Users className="h-4 w-4" />
                    My Clan: {userClan.name}
                  </Link>
                </Button>
              )}
              <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Create Clan
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Create New Clan</DialogTitle>
                    <DialogDescription>Set up your dredark.io clan and start recruiting members</DialogDescription>
                  </DialogHeader>
                  <form onSubmit={form.handleSubmit(handleCreateClan)} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="clan-name">Clan Name *</Label>
                      <Input
                        id="clan-name"
                        placeholder="Enter clan name"
                        {...form.register("name")}
                        aria-invalid={!!form.formState.errors.name}
                      />
                      {form.formState.errors.name && (
                        <p className="text-sm text-destructive">
                          {form.formState.errors.name.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="clan-description">Description *</Label>
                      <Textarea
                        id="clan-description"
                        placeholder="Describe your clan's focus and goals"
                        {...form.register("description")}
                        aria-invalid={!!form.formState.errors.description}
                      />
                      {form.formState.errors.description && (
                        <p className="text-sm text-destructive">
                          {form.formState.errors.description.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="clan-level">Skill Level</Label>
                      <Select 
                        value={form.watch("level")} 
                        onValueChange={(value) => form.setValue("level", value as "Casual" | "Competitive" | "Hardcore")}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Casual">Casual</SelectItem>
                          <SelectItem value="Competitive">Competitive</SelectItem>
                          <SelectItem value="Hardcore">Hardcore</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Invite Only</Label>
                        <p className="text-sm text-muted-foreground">Require invitations to join</p>
                      </div>
                      <Switch
                        checked={form.watch("isInviteOnly")}
                        onCheckedChange={(checked) => form.setValue("isInviteOnly", checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Public Visibility</Label>
                        <p className="text-sm text-muted-foreground">Show in public clan list</p>
                      </div>
                      <Switch
                        checked={form.watch("isPublic")}
                        onCheckedChange={(checked) => form.setValue("isPublic", checked)}
                      />
                    </div>
                    <LoadingButton isLoading={isCreatingClan}>
                      <Button type="submit" className="w-full" disabled={isCreatingClan}>
                        Create Clan
                      </Button>
                    </LoadingButton>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {userClan && (
          <div className="mb-8">
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/20 rounded-lg">
                      <Crown className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold">Your Clan: {userClan.name}</h2>
                      <p className="text-sm text-muted-foreground">
                        {userClan.members} members • {userClan.level} • dredark.io
                      </p>
                    </div>
                  </div>
                  <Button asChild>
                    <Link href={`/clan/${userClan.id}`}>Enter Clan</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="discover">Discover</TabsTrigger>
            <TabsTrigger value="trending">Trending</TabsTrigger>
            <TabsTrigger value="all">All Clans</TabsTrigger>
          </TabsList>

          <TabsContent value="discover" className="space-y-8">
            <section>
              <div className="flex items-center gap-2 mb-6">
                <Crown className="h-5 w-5 text-primary" />
                <h2 className="text-2xl font-bold">Featured Clans</h2>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {isLoadingClans ? (
                  <>
                    <ClanCardSkeleton />
                    <ClanCardSkeleton />
                  </>
                ) : (
                  featuredClans.map((clan) => (
                  <Card
                    key={clan.id}
                    className="relative overflow-hidden group hover:shadow-xl transition-all duration-300"
                  >
                    <div className="absolute top-4 right-4 z-10 flex gap-2">
                      <Badge className="bg-primary/90 text-primary-foreground">
                        <Star className="h-3 w-3 mr-1" />
                        Featured
                      </Badge>
                      {clan.isInviteOnly && (
                        <Badge variant="secondary">
                          <Lock className="h-3 w-3 mr-1" />
                          Invite Only
                        </Badge>
                      )}
                    </div>
                    <CardHeader className="pb-3">
                      <div className="space-y-2">
                        <CardTitle className="text-xl group-hover:text-primary transition-colors">
                          {clan.name}
                        </CardTitle>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>dredark.io</span>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-current text-yellow-500" />
                            <span>{clan.rating}</span>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground">{clan.description}</p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Users className="h-4 w-4" />
                          <span>{clan.members} members</span>
                        </div>
                        <Badge
                          variant={
                            clan.level === "Hardcore"
                              ? "destructive"
                              : clan.level === "Competitive"
                                ? "default"
                                : "secondary"
                          }
                        >
                          {clan.level}
                        </Badge>
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {clan.achievements?.map((achievement) => (
                          <Badge key={achievement} variant="outline" className="text-xs">
                            <Trophy className="h-3 w-3 mr-1" />
                            {achievement}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {clan.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <Button
                        className="w-full"
                        size="sm"
                        onClick={() => handleJoinClan(clan)}
                        disabled={clan.isInviteOnly}
                      >
                        {clan.isInviteOnly ? "Invite Only" : "Join Clan"}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </TabsContent>

          <TabsContent value="trending" className="space-y-8">
            <section>
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="h-5 w-5 text-accent" />
                <h2 className="text-2xl font-bold">Trending Clans</h2>
                <Badge variant="outline" className="ml-2">
                  <Zap className="h-3 w-3 mr-1" />
                  Hot
                </Badge>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {trendingClans.map((clan) => (
                  <Card key={clan.id} className="hover:shadow-lg transition-shadow cursor-pointer group">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <CardTitle className="text-lg group-hover:text-primary transition-colors">
                              {clan.name}
                            </CardTitle>
                            {clan.isInviteOnly && <Lock className="h-4 w-4 text-muted-foreground" />}
                          </div>
                          <CardDescription className="text-sm">dredark.io</CardDescription>
                        </div>
                        <Badge variant="outline" className="text-xs text-accent border-accent">
                          {clan.growth}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground line-clamp-2">{clan.description}</p>

                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Users className="h-4 w-4" />
                          <span>{clan.members} members</span>
                        </div>
                        <Badge
                          variant={
                            clan.level === "Hardcore"
                              ? "destructive"
                              : clan.level === "Competitive"
                                ? "default"
                                : "secondary"
                          }
                        >
                          {clan.level}
                        </Badge>
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {clan.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <Button
                        className="w-full"
                        size="sm"
                        onClick={() => handleJoinClan(clan)}
                        disabled={clan.isInviteOnly}
                      >
                        {clan.isInviteOnly ? "Invite Only" : "Join Clan"}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </TabsContent>

          <TabsContent value="all" className="space-y-8">
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search clans..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-2">
                  <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                    <SelectTrigger className="w-40">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Levels</SelectItem>
                      <SelectItem value="casual">Casual</SelectItem>
                      <SelectItem value="competitive">Competitive</SelectItem>
                      <SelectItem value="hardcore">Hardcore</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredClans.map((clan) => (
                <Card key={clan.id} className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <CardTitle className="text-lg group-hover:text-primary transition-colors">
                            {clan.name}
                          </CardTitle>
                          {clan.isInviteOnly && <Lock className="h-4 w-4 text-muted-foreground" />}
                        </div>
                        <CardDescription className="text-sm">dredark.io</CardDescription>
                      </div>
                      <Badge
                        variant={
                          clan.level === "Hardcore"
                            ? "destructive"
                            : clan.level === "Competitive"
                              ? "default"
                              : "secondary"
                        }
                      >
                        {clan.level}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground line-clamp-2">{clan.description}</p>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Users className="h-4 w-4" />
                        <span>{clan.members} members</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {clan.isPublic ? (
                          <Badge variant="outline" className="text-xs">
                            Public
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="text-xs">
                            Private
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {clan.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <Button
                      className="w-full"
                      size="sm"
                      onClick={() => handleJoinClan(clan)}
                      disabled={clan.isInviteOnly}
                    >
                      {clan.isInviteOnly ? "Invite Only" : "Join Clan"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredClans.length === 0 && (
              <div className="text-center py-12">
                <div className="p-4 bg-muted/50 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Search className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">No clans found</h3>
                <p className="text-muted-foreground">Try adjusting your search or filters</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
