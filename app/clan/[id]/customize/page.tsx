"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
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
import { ArrowLeft, Plus, Settings, Trash2, Edit, Crown, Shield, User, Hash, Lock } from "lucide-react"
import Link from "next/link"

// Mock data for current clan channels
const initialChannels = [
  { id: 1, name: "general", description: "General clan discussion", isPrivate: false, permissions: ["all"] },
  { id: 2, name: "strategy", description: "Game strategy and tactics", isPrivate: false, permissions: ["all"] },
  {
    id: 3,
    name: "announcements",
    description: "Important clan announcements",
    isPrivate: false,
    permissions: ["owner", "admin"],
  },
]

// Mock data for current custom roles
const initialRoles = [
  {
    id: 1,
    name: "Raid Leader",
    color: "#ff6b35",
    permissions: {
      canInvite: true,
      canKick: false,
      canManageChannels: false,
      canManageRoles: false,
      canViewPrivateChannels: true,
      canDeleteMessages: true,
      canMentionEveryone: true,
    },
  },
  {
    id: 2,
    name: "Veteran",
    color: "#4ecdc4",
    permissions: {
      canInvite: true,
      canKick: false,
      canManageChannels: false,
      canManageRoles: false,
      canViewPrivateChannels: false,
      canDeleteMessages: false,
      canMentionEveryone: false,
    },
  },
]

export default function ClanCustomizePage() {
  const [channels, setChannels] = useState(initialChannels)
  const [roles, setRoles] = useState(initialRoles)
  const [isChannelDialogOpen, setIsChannelDialogOpen] = useState(false)
  const [isRoleDialogOpen, setIsRoleDialogOpen] = useState(false)
  const [editingChannel, setEditingChannel] = useState<any>(null)
  const [editingRole, setEditingRole] = useState<any>(null)
  const [userRole] = useState("Owner") // This would come from auth context

  const [newChannel, setNewChannel] = useState({
    name: "",
    description: "",
    isPrivate: false,
    permissions: ["all"],
  })

  const [newRole, setNewRole] = useState({
    name: "",
    color: "#6366f1",
    permissions: {
      canInvite: false,
      canKick: false,
      canManageChannels: false,
      canManageRoles: false,
      canViewPrivateChannels: false,
      canDeleteMessages: false,
      canMentionEveryone: false,
    },
  })

  const handleCreateChannel = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newChannel.name) return

    const channel = {
      id: Date.now(),
      ...newChannel,
    }

    setChannels([...channels, channel])
    setNewChannel({ name: "", description: "", isPrivate: false, permissions: ["all"] })
    setIsChannelDialogOpen(false)
    alert(`Channel "#${channel.name}" created successfully!`)
  }

  const handleCreateRole = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newRole.name) return

    const role = {
      id: Date.now(),
      ...newRole,
    }

    setRoles([...roles, role])
    setNewRole({
      name: "",
      color: "#6366f1",
      permissions: {
        canInvite: false,
        canKick: false,
        canManageChannels: false,
        canManageRoles: false,
        canViewPrivateChannels: false,
        canDeleteMessages: false,
        canMentionEveryone: false,
      },
    })
    setIsRoleDialogOpen(false)
    alert(`Role "${role.name}" created successfully!`)
  }

  const handleDeleteChannel = (channelId: number) => {
    setChannels(channels.filter((c) => c.id !== channelId))
    alert("Channel deleted successfully!")
  }

  const handleDeleteRole = (roleId: number) => {
    setRoles(roles.filter((r) => r.id !== roleId))
    alert("Role deleted successfully!")
  }

  // Moved the conditional rendering to the end of the component
  if (userRole !== "Owner") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <div className="p-3 bg-destructive/10 rounded-full w-fit mx-auto mb-4">
              <Crown className="h-8 w-8 text-destructive" />
            </div>
            <h2 className="text-xl font-bold text-destructive mb-2">Owner Access Required</h2>
            <p className="text-muted-foreground mb-6">Only the clan owner can customize channels and roles.</p>
            <Link href="/clan/1">
              <Button variant="outline" className="gap-2 bg-transparent">
                <ArrowLeft className="h-4 w-4" />
                Back to Clan
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="gap-2" asChild>
                <Link href="/clan/1">
                  <ArrowLeft className="h-4 w-4" />
                  Back to Clan
                </Link>
              </Button>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/20 rounded-lg">
                  <Settings className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h1 className="text-xl font-bold">Clan Customization</h1>
                  <p className="text-sm text-muted-foreground">Customize channels and roles</p>
                </div>
              </div>
            </div>
            <Badge variant="default" className="gap-1">
              <Crown className="h-4 w-4" />
              Owner Only
            </Badge>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="channels" className="space-y-8">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="channels" className="gap-2">
              <Hash className="h-4 w-4" />
              Chat Channels
            </TabsTrigger>
            <TabsTrigger value="roles" className="gap-2">
              <Shield className="h-4 w-4" />
              Custom Roles
            </TabsTrigger>
          </TabsList>

          <TabsContent value="channels" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Chat Channels</h2>
                <p className="text-muted-foreground">Manage your clan's communication channels</p>
              </div>
              <Dialog open={isChannelDialogOpen} onOpenChange={setIsChannelDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Channel
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create New Channel</DialogTitle>
                    <DialogDescription>Add a new chat channel for your clan members</DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleCreateChannel} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="channel-name">Channel Name *</Label>
                      <Input
                        id="channel-name"
                        placeholder="e.g., raids, pvp, casual"
                        value={newChannel.name}
                        onChange={(e) => setNewChannel({ ...newChannel, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="channel-description">Description</Label>
                      <Textarea
                        id="channel-description"
                        placeholder="What is this channel for?"
                        value={newChannel.description}
                        onChange={(e) => setNewChannel({ ...newChannel, description: e.target.value })}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Private Channel</Label>
                        <p className="text-sm text-muted-foreground">Only specific roles can see this channel</p>
                      </div>
                      <Switch
                        checked={newChannel.isPrivate}
                        onCheckedChange={(checked) => setNewChannel({ ...newChannel, isPrivate: checked })}
                      />
                    </div>
                    <Button type="submit" className="w-full">
                      Create Channel
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-4">
              {channels.map((channel) => (
                <Card key={channel.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-muted rounded-lg">
                          {channel.isPrivate ? (
                            <Lock className="h-4 w-4 text-muted-foreground" />
                          ) : (
                            <Hash className="h-4 w-4 text-muted-foreground" />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold">#{channel.name}</h3>
                            {channel.isPrivate && (
                              <Badge variant="secondary" className="text-xs">
                                Private
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{channel.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Channel</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete #{channel.name}? This action cannot be undone and all
                                messages will be lost.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDeleteChannel(channel.id)}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="roles" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Custom Roles</h2>
                <p className="text-muted-foreground">Create and manage custom roles with specific permissions</p>
              </div>
              <Dialog open={isRoleDialogOpen} onOpenChange={setIsRoleDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Role
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Create Custom Role</DialogTitle>
                    <DialogDescription>Define a new role with specific permissions for your clan</DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleCreateRole} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="role-name">Role Name *</Label>
                        <Input
                          id="role-name"
                          placeholder="e.g., Raid Leader, Veteran"
                          value={newRole.name}
                          onChange={(e) => setNewRole({ ...newRole, name: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="role-color">Role Color</Label>
                        <div className="flex gap-2">
                          <Input
                            id="role-color"
                            type="color"
                            value={newRole.color}
                            onChange={(e) => setNewRole({ ...newRole, color: e.target.value })}
                            className="w-16 h-10 p-1"
                          />
                          <Input
                            value={newRole.color}
                            onChange={(e) => setNewRole({ ...newRole, color: e.target.value })}
                            placeholder="#6366f1"
                            className="flex-1"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <Label className="text-base font-semibold">Permissions</Label>
                      <div className="grid grid-cols-1 gap-4">
                        {Object.entries(newRole.permissions).map(([key, value]) => (
                          <div key={key} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                            <div className="space-y-0.5">
                              <Label className="font-medium">
                                {key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase())}
                              </Label>
                              <p className="text-sm text-muted-foreground">
                                {key === "canInvite" && "Allow this role to invite new members"}
                                {key === "canKick" && "Allow this role to remove members from the clan"}
                                {key === "canManageChannels" && "Allow this role to create and delete channels"}
                                {key === "canManageRoles" && "Allow this role to create and modify other roles"}
                                {key === "canViewPrivateChannels" && "Allow this role to see private channels"}
                                {key === "canDeleteMessages" && "Allow this role to delete messages from others"}
                                {key === "canMentionEveryone" && "Allow this role to mention @everyone"}
                              </p>
                            </div>
                            <Switch
                              checked={value}
                              onCheckedChange={(checked) =>
                                setNewRole({
                                  ...newRole,
                                  permissions: { ...newRole.permissions, [key]: checked },
                                })
                              }
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button type="submit" className="w-full">
                      Create Role
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-4">
              {/* Default Roles */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-muted-foreground">Default Roles</h3>
                <div className="grid gap-4">
                  <Card className="opacity-75">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-yellow-500/20 rounded-lg">
                            <Crown className="h-4 w-4 text-yellow-500" />
                          </div>
                          <div>
                            <h3 className="font-semibold">Owner</h3>
                            <p className="text-sm text-muted-foreground">Full clan management permissions</p>
                          </div>
                        </div>
                        <Badge variant="outline">System Role</Badge>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="opacity-75">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-500/20 rounded-lg">
                            <Shield className="h-4 w-4 text-blue-500" />
                          </div>
                          <div>
                            <h3 className="font-semibold">Admin</h3>
                            <p className="text-sm text-muted-foreground">Moderate and manage clan members</p>
                          </div>
                        </div>
                        <Badge variant="outline">System Role</Badge>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="opacity-75">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-muted rounded-lg">
                            <User className="h-4 w-4 text-muted-foreground" />
                          </div>
                          <div>
                            <h3 className="font-semibold">Member</h3>
                            <p className="text-sm text-muted-foreground">Basic clan member permissions</p>
                          </div>
                        </div>
                        <Badge variant="outline">System Role</Badge>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Custom Roles */}
              {roles.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Custom Roles</h3>
                  <div className="grid gap-4">
                    {roles.map((role) => (
                      <Card key={role.id}>
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="p-2 rounded-lg" style={{ backgroundColor: `${role.color}20` }}>
                                <Shield className="h-4 w-4" style={{ color: role.color }} />
                              </div>
                              <div>
                                <h3 className="font-semibold" style={{ color: role.color }}>
                                  {role.name}
                                </h3>
                                <div className="flex gap-2 mt-1">
                                  {Object.entries(role.permissions)
                                    .filter(([_, value]) => value)
                                    .slice(0, 3)
                                    .map(([key]) => (
                                      <Badge key={key} variant="outline" className="text-xs">
                                        {key
                                          .replace(/([A-Z])/g, " $1")
                                          .replace(/^can/, "")
                                          .trim()}
                                      </Badge>
                                    ))}
                                  {Object.values(role.permissions).filter(Boolean).length > 3 && (
                                    <Badge variant="outline" className="text-xs">
                                      +{Object.values(role.permissions).filter(Boolean).length - 3} more
                                    </Badge>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Delete Role</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      Are you sure you want to delete the "{role.name}" role? Members with this role
                                      will lose their permissions.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction
                                      onClick={() => handleDeleteRole(role.id)}
                                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                    >
                                      Delete
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
