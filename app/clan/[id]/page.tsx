"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Gamepad2,
  Send,
  Users,
  Settings,
  Crown,
  Shield,
  MoreVertical,
  Calendar,
  Target,
  MessageSquare,
  UserPlus,
  ArrowLeft,
  Handshake,
  Hash,
} from "lucide-react"
import Link from "next/link"

// Mock data for demonstration - updated for dredark.io
const clanData = {
  id: 1,
  name: "Shadow Reapers",
  description: "Elite dredark.io clan specializing in deep dungeon raids and PvP combat",
  members: 24,
  game: "dredark.io",
  level: "Competitive",
  tags: ["PvP", "Raids", "Hardcore"],
  createdAt: "2024-01-15",
  achievements: ["Dungeon Masters", "PvP Champions"],
}

const members = [
  {
    id: 1,
    gamertag: "ShadowLeader",
    role: "Owner",
    joinDate: "2024-01-15",
    lastActive: "Online",
    avatar: "/gamer-avatar.png",
  },
  {
    id: 2,
    gamertag: "TacticalAce",
    role: "Admin",
    joinDate: "2024-01-20",
    lastActive: "2 hours ago",
    avatar: "/tactical-gamer.jpg",
  },
  {
    id: 3,
    gamertag: "SniperElite",
    role: "Member",
    joinDate: "2024-02-01",
    lastActive: "Online",
    avatar: "/sniper-gamer.jpg",
  },
  {
    id: 4,
    gamertag: "RushMaster",
    role: "Member",
    joinDate: "2024-02-10",
    lastActive: "1 day ago",
    avatar: "/rush-gamer.jpg",
  },
]

const chatMessages = [
  {
    id: 1,
    user: "ShadowLeader",
    message: "Great match today everyone! We're really improving as a team.",
    timestamp: "2:30 PM",
    role: "Owner",
  },
  {
    id: 2,
    user: "TacticalAce",
    message: "Agreed! That last round was perfect coordination.",
    timestamp: "2:32 PM",
    role: "Admin",
  },
  {
    id: 3,
    user: "SniperElite",
    message: "Thanks for the callouts, made all the difference",
    timestamp: "2:35 PM",
    role: "Member",
  },
  {
    id: 4,
    user: "RushMaster",
    message: "When's our next tournament match?",
    timestamp: "2:40 PM",
    role: "Member",
  },
]

const events = [
  {
    id: 1,
    title: "Tournament Practice",
    date: "2024-03-15",
    time: "8:00 PM",
    type: "Practice",
  },
  {
    id: 2,
    title: "Ranked Session",
    date: "2024-03-16",
    time: "7:00 PM",
    type: "Ranked",
  },
  {
    id: 3,
    title: "Championship Match",
    date: "2024-03-20",
    time: "6:00 PM",
    type: "Tournament",
  },
]

const channels = [
  { id: "general", name: "general", description: "General clan discussion" },
  { id: "strategy", name: "strategy", description: "Game strategy and tactics" },
  { id: "raids", name: "raids", description: "Raid coordination and planning" },
  { id: "announcements", name: "announcements", description: "Important clan announcements" },
]

export default function ClanViewPage() {
  const [newMessage, setNewMessage] = useState("")
  const [activeTab, setActiveTab] = useState("chat")
  const [activeChannel, setActiveChannel] = useState("general")
  const [userRole] = useState("Owner") // This would come from auth context

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (newMessage.trim()) {
      console.log("Sending message:", newMessage)
      setNewMessage("")
    }
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "Owner":
        return <Crown className="h-4 w-4 text-yellow-500" />
      case "Admin":
        return <Shield className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case "Owner":
        return "default"
      case "Admin":
        return "secondary"
      default:
        return "outline"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="gap-2" asChild>
                <Link href="/dashboard">
                  <ArrowLeft className="h-4 w-4" />
                  Dashboard
                </Link>
              </Button>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/20 rounded-lg">
                  <Gamepad2 className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h1 className="text-xl font-bold">{clanData.name}</h1>
                  <p className="text-sm text-muted-foreground">{clanData.game}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={getRoleBadgeVariant(userRole)} className="gap-1">
                {getRoleIcon(userRole)}
                {userRole}
              </Badge>
              {userRole === "Owner" && (
                <>
                  <Link href={`/clan/${clanData.id}/manage`}>
                    <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                      <Settings className="h-4 w-4" />
                      Manage
                    </Button>
                  </Link>
                  <Link href={`/clan/${clanData.id}/relations`}>
                    <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                      <Handshake className="h-4 w-4" />
                      Relations
                    </Button>
                  </Link>
                  <Link href={`/clan/${clanData.id}/customize`}>
                    <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                      <Settings className="h-4 w-4" />
                      Customize
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Clan Info */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Clan Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Description</p>
                  <p className="text-sm">{clanData.description}</p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Members</span>
                  <span className="text-sm font-medium">{clanData.members}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Level</span>
                  <Badge variant="outline">{clanData.level}</Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Tags</p>
                  <div className="flex flex-wrap gap-1">
                    {clanData.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Achievements</p>
                  <div className="space-y-1">
                    {clanData.achievements.map((achievement) => (
                      <Badge key={achievement} variant="secondary" className="text-xs w-full justify-center">
                        {achievement}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Upcoming Events
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {events.map((event) => (
                    <div key={event.id} className="p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-sm font-medium">{event.title}</h4>
                        <Badge variant="outline" className="text-xs">
                          {event.type}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {event.date} at {event.time}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="chat" className="gap-2">
                  <MessageSquare className="h-4 w-4" />
                  Chat
                </TabsTrigger>
                <TabsTrigger value="members" className="gap-2">
                  <Users className="h-4 w-4" />
                  Members
                </TabsTrigger>
                <TabsTrigger value="objectives" className="gap-2">
                  <Target className="h-4 w-4" />
                  Objectives
                </TabsTrigger>
              </TabsList>

              <TabsContent value="chat">
                <Card className="h-[600px] flex flex-col">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">Clan Chat</CardTitle>
                        <CardDescription>Coordinate with your team members</CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Select value={activeChannel} onValueChange={setActiveChannel}>
                          <SelectTrigger className="w-40">
                            <Hash className="h-4 w-4 mr-2" />
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {channels.map((channel) => (
                              <SelectItem key={channel.id} value={channel.id}>
                                #{channel.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <ScrollArea className="flex-1 pr-4">
                      <div className="space-y-4">
                        {chatMessages.map((msg) => (
                          <div key={msg.id} className="flex gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src="/gamer-setup.png" />
                              <AvatarFallback>{msg.user[0]}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-sm font-medium">{msg.user}</span>
                                {getRoleIcon(msg.role)}
                                <span className="text-xs text-muted-foreground">{msg.timestamp}</span>
                              </div>
                              <p className="text-sm text-muted-foreground">{msg.message}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                    <form onSubmit={handleSendMessage} className="flex gap-2 mt-4">
                      <Input
                        placeholder={`Message #${channels.find((c) => c.id === activeChannel)?.name || "general"}...`}
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        className="flex-1"
                      />
                      <Button type="submit" size="sm" className="gap-2">
                        <Send className="h-4 w-4" />
                        Send
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="members">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">Clan Members</CardTitle>
                      <CardDescription>
                        {members.length} of {clanData.members} members
                      </CardDescription>
                    </div>
                    {userRole === "Owner" && (
                      <Button size="sm" className="gap-2">
                        <UserPlus className="h-4 w-4" />
                        Invite
                      </Button>
                    )}
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {members.map((member) => (
                        <div key={member.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarImage src={member.avatar || "/placeholder.svg"} />
                              <AvatarFallback>{member.gamertag[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-medium">{member.gamertag}</span>
                                {getRoleIcon(member.role)}
                              </div>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span>Joined {member.joinDate}</span>
                                <span
                                  className={
                                    member.lastActive === "Online" ? "text-green-500" : "text-muted-foreground"
                                  }
                                >
                                  {member.lastActive}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant={getRoleBadgeVariant(member.role)}>{member.role}</Badge>
                            {userRole === "Owner" && member.role !== "Owner" && (
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="sm">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>Promote</DropdownMenuItem>
                                  <DropdownMenuItem>Message</DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem className="text-destructive">Remove</DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="objectives">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Clan Objectives</CardTitle>
                    <CardDescription>Current goals and projects</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-muted/50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-medium">Reach Diamond Rank</h3>
                          <Badge variant="outline">In Progress</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                          Team goal to reach Diamond rank in competitive play
                        </p>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div className="bg-primary h-2 rounded-full" style={{ width: "75%" }}></div>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">75% complete</p>
                      </div>

                      <div className="p-4 bg-muted/50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-medium">Tournament Preparation</h3>
                          <Badge variant="secondary">Active</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                          Prepare strategies and practice for upcoming championship
                        </p>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div className="bg-accent h-2 rounded-full" style={{ width: "60%" }}></div>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">60% complete</p>
                      </div>

                      <div className="p-4 bg-muted/50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-medium">Recruit New Members</h3>
                          <Badge variant="outline">Ongoing</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                          Expand clan to 40 active members with good skill level
                        </p>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div className="bg-primary h-2 rounded-full" style={{ width: "48%" }}></div>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">24/50 members</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  )
}
