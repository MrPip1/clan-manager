"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Handshake, Users, Sword, Heart, ArrowLeft, Plus, MessageSquare, X, Check } from "lucide-react"
import Link from "next/link"

// Mock data for clan relations
const currentRelations = [
  {
    id: 1,
    clanName: "Void Hunters",
    relationType: "Alliance",
    status: "Active",
    establishedDate: "2024-02-15",
    description: "Strategic alliance for dungeon raids and resource sharing",
    members: 31,
    contactPerson: "VoidLeader",
  },
  {
    id: 2,
    clanName: "Dark Legion",
    relationType: "Friendly",
    status: "Active",
    establishedDate: "2024-03-01",
    description: "Friendly relations for joint training sessions",
    members: 18,
    contactPerson: "DarkCommander",
  },
  {
    id: 3,
    clanName: "Blood Ravens",
    relationType: "Rivalry",
    status: "Active",
    establishedDate: "2024-01-20",
    description: "Competitive rivalry in PvP tournaments",
    members: 42,
    contactPerson: "RavenMaster",
  },
]

const pendingRequests = [
  {
    id: 1,
    clanName: "Iron Wolves",
    relationType: "Alliance",
    requestType: "Incoming",
    requestDate: "2024-03-10",
    message: "We'd like to form an alliance for upcoming tournaments",
    members: 28,
    contactPerson: "IronAlpha",
  },
  {
    id: 2,
    clanName: "Storm Riders",
    relationType: "Friendly",
    requestType: "Outgoing",
    requestDate: "2024-03-08",
    message: "Interested in friendly relations and joint events",
    members: 22,
    contactPerson: "StormCaptain",
  },
]

export default function ClanRelationsPage() {
  const [activeTab, setActiveTab] = useState("current")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [newRelation, setNewRelation] = useState({
    clanName: "",
    relationType: "friendly",
    message: "",
  })

  const handleCreateRelation = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Creating relation request:", newRelation)
    // TODO: Implement API call
    alert(`Relation request sent to ${newRelation.clanName}!`)
    setIsCreateDialogOpen(false)
    setNewRelation({
      clanName: "",
      relationType: "friendly",
      message: "",
    })
  }

  const handleRelationAction = (relationId: number, action: string) => {
    console.log(`${action} relation:`, relationId)
    // TODO: Implement API call
  }

  const handleRequestResponse = (requestId: number, response: "accept" | "decline") => {
    console.log(`${response} request:`, requestId)
    // TODO: Implement API call
  }

  const getRelationIcon = (type: string) => {
    switch (type) {
      case "Alliance":
        return <Handshake className="h-4 w-4 text-green-500" />
      case "Friendly":
        return <Heart className="h-4 w-4 text-blue-500" />
      case "Rivalry":
        return <Sword className="h-4 w-4 text-red-500" />
      default:
        return <Users className="h-4 w-4" />
    }
  }

  const getRelationBadgeVariant = (type: string) => {
    switch (type) {
      case "Alliance":
        return "default"
      case "Friendly":
        return "secondary"
      case "Rivalry":
        return "destructive"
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
              <Link href="/clan/1">
                <Button variant="ghost" size="sm" className="gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Back to Clan
                </Button>
              </Link>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/20 rounded-lg">
                  <Handshake className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h1 className="text-xl font-bold">Clan Relations</h1>
                  <p className="text-sm text-muted-foreground">Manage alliances and rivalries</p>
                </div>
              </div>
            </div>
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  New Relation
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Create Clan Relation</DialogTitle>
                  <DialogDescription>Send a relation request to another clan</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCreateRelation} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="clan-name">Clan Name</Label>
                    <Input
                      id="clan-name"
                      placeholder="Enter clan name"
                      value={newRelation.clanName}
                      onChange={(e) => setNewRelation({ ...newRelation, clanName: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="relation-type">Relation Type</Label>
                    <Select
                      value={newRelation.relationType}
                      onValueChange={(value) => setNewRelation({ ...newRelation, relationType: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="alliance">Alliance</SelectItem>
                        <SelectItem value="friendly">Friendly</SelectItem>
                        <SelectItem value="rivalry">Rivalry</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Explain the purpose of this relation"
                      value={newRelation.message}
                      onChange={(e) => setNewRelation({ ...newRelation, message: e.target.value })}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    Send Request
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="current">Current Relations</TabsTrigger>
            <TabsTrigger value="requests">Pending Requests</TabsTrigger>
          </TabsList>

          <TabsContent value="current">
            <Card>
              <CardHeader>
                <CardTitle>Active Relations ({currentRelations.length})</CardTitle>
                <CardDescription>Your clan's current alliances, friendships, and rivalries</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {currentRelations.map((relation) => (
                    <div key={relation.id} className="p-4 bg-muted/50 rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="space-y-3 flex-1">
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarImage src="/placeholder.svg" />
                              <AvatarFallback>{relation.clanName[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="font-semibold">{relation.clanName}</h3>
                                {getRelationIcon(relation.relationType)}
                              </div>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span>{relation.members} members</span>
                                <span>Contact: {relation.contactPerson}</span>
                              </div>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">{relation.description}</p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span>Established: {relation.establishedDate}</span>
                            <Badge variant="outline" className="text-xs">
                              {relation.status}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={getRelationBadgeVariant(relation.relationType)}>
                            {relation.relationType}
                          </Badge>
                          <Button variant="outline" size="sm">
                            <MessageSquare className="h-4 w-4" />
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-destructive hover:text-destructive bg-transparent"
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>End Relation</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to end the {relation.relationType.toLowerCase()} with{" "}
                                  {relation.clanName}?
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleRelationAction(relation.id, "end")}
                                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                >
                                  End Relation
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="requests">
            <Card>
              <CardHeader>
                <CardTitle>Pending Requests ({pendingRequests.length})</CardTitle>
                <CardDescription>Incoming and outgoing relation requests</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingRequests.map((request) => (
                    <div key={request.id} className="p-4 bg-muted/50 rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="space-y-3 flex-1">
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarImage src="/placeholder.svg" />
                              <AvatarFallback>{request.clanName[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="font-semibold">{request.clanName}</h3>
                                <Badge variant="outline" className="text-xs">
                                  {request.requestType}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span>{request.members} members</span>
                                <span>Contact: {request.contactPerson}</span>
                              </div>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">{request.message}</p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span>Requested: {request.requestDate}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={getRelationBadgeVariant(request.relationType)}>{request.relationType}</Badge>
                          {request.requestType === "Incoming" ? (
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                onClick={() => handleRequestResponse(request.id, "accept")}
                                className="bg-green-600 hover:bg-green-700"
                              >
                                <Check className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleRequestResponse(request.id, "decline")}
                                className="text-destructive hover:text-destructive"
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                          ) : (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleRelationAction(request.id, "cancel")}
                              className="text-destructive hover:text-destructive"
                            >
                              Cancel
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
