"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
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
import {
  Settings,
  Users,
  Shield,
  Crown,
  UserMinus,
  UserPlus,
  Edit,
  Trash2,
  ArrowLeft,
  Save,
  AlertTriangle,
} from "lucide-react"
import Link from "next/link"

// Mock data
const clanData = {
  id: 1,
  name: "Shadow Wolves",
  description: "Elite tactical gaming clan focused on FPS games with tournament victories",
  members: 24,
  maxMembers: 50,
  game: "Call of Duty",
  level: "Competitive",
  tags: ["FPS", "Tactical", "18+"],
  isPublic: true,
  allowJoinRequests: true,
  requireApproval: true,
}

const members = [
  {
    id: 1,
    gamertag: "ShadowLeader",
    role: "Owner",
    joinDate: "2024-01-15",
    lastActive: "Online",
    permissions: ["all"],
  },
  {
    id: 2,
    gamertag: "TacticalAce",
    role: "Admin",
    joinDate: "2024-01-20",
    lastActive: "2 hours ago",
    permissions: ["manage_members", "manage_events", "moderate_chat"],
  },
  {
    id: 3,
    gamertag: "SniperElite",
    role: "Member",
    joinDate: "2024-02-01",
    lastActive: "Online",
    permissions: ["chat", "view_events"],
  },
  {
    id: 4,
    gamertag: "RushMaster",
    role: "Member",
    joinDate: "2024-02-10",
    lastActive: "1 day ago",
    permissions: ["chat", "view_events"],
  },
]

const joinRequests = [
  {
    id: 1,
    gamertag: "NewPlayer123",
    requestDate: "2024-03-10",
    message: "Looking for a competitive clan to improve my skills",
    level: "Gold",
  },
  {
    id: 2,
    gamertag: "ProGamer456",
    requestDate: "2024-03-09",
    message: "Experienced player seeking active team",
    level: "Platinum",
  },
]

export default function ClanManagePage() {
  const [activeTab, setActiveTab] = useState("settings")
  const [clanSettings, setClanSettings] = useState({
    ...clanData,
    game: "dredark.io",
    isInviteOnly: false,
  })
  const [selectedMember, setSelectedMember] = useState<any>(null)
  const [isEditingMember, setIsEditingMember] = useState(false)
  const [userRole] = useState("Owner") // This would come from auth context

  if (userRole !== "Owner") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-destructive">Access Denied</CardTitle>
            <CardDescription>Only the clan owner can access the management panel.</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Link href={`/clan/${clanData.id}`}>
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

  const handleSettingsChange = (field: string, value: any) => {
    setClanSettings((prev) => ({ ...prev, [field]: value }))
  }

  const handleSaveSettings = () => {
    console.log("Saving clan settings:", clanSettings)
    // TODO: Implement API call
  }

  const handleRoleChange = (memberId: number, newRole: string) => {
    console.log("Changing role for member", memberId, "to", newRole)
    // TODO: Implement API call
  }

  const handleRemoveMember = (memberId: number) => {
    console.log("Removing member", memberId)
    // TODO: Implement API call
  }

  const handleJoinRequest = (requestId: number, action: "approve" | "reject") => {
    console.log("Join request", requestId, action)
    // TODO: Implement API call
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
              <Link href={`/clan/${clanData.id}`}>
                <Button variant="ghost" size="sm" className="gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Back to Clan
                </Button>
              </Link>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/20 rounded-lg">
                  <Settings className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h1 className="text-xl font-bold">Manage {clanData.name}</h1>
                  <p className="text-sm text-muted-foreground">dredark.io Clan Administration</p>
                </div>
              </div>
            </div>
            <Button onClick={handleSaveSettings} className="gap-2">
              <Save className="h-4 w-4" />
              Save Changes
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="settings">Settings</TabsTrigger>
            <TabsTrigger value="members">Members</TabsTrigger>
            <TabsTrigger value="requests">Requests</TabsTrigger>
            <TabsTrigger value="permissions">Permissions</TabsTrigger>
          </TabsList>

          <TabsContent value="settings">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Basic Information</CardTitle>
                  <CardDescription>Update your clan's basic details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="clan-name">Clan Name</Label>
                    <Input
                      id="clan-name"
                      value={clanSettings.name}
                      onChange={(e) => handleSettingsChange("name", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="clan-description">Description</Label>
                    <Textarea
                      id="clan-description"
                      value={clanSettings.description}
                      onChange={(e) => handleSettingsChange("description", e.target.value)}
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="clan-level">Skill Level</Label>
                    <Select value={clanSettings.level} onValueChange={(value) => handleSettingsChange("level", value)}>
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
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Privacy & Access</CardTitle>
                  <CardDescription>Control who can join your clan</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Public Clan</Label>
                      <p className="text-sm text-muted-foreground">Allow your clan to be discovered publicly</p>
                    </div>
                    <Switch
                      checked={clanSettings.isPublic}
                      onCheckedChange={(checked) => handleSettingsChange("isPublic", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Invite Only</Label>
                      <p className="text-sm text-muted-foreground">Require invitations to join</p>
                    </div>
                    <Switch
                      checked={clanSettings.isInviteOnly}
                      onCheckedChange={(checked) => handleSettingsChange("isInviteOnly", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Allow Join Requests</Label>
                      <p className="text-sm text-muted-foreground">Let players request to join your clan</p>
                    </div>
                    <Switch
                      checked={clanSettings.allowJoinRequests}
                      onCheckedChange={(checked) => handleSettingsChange("allowJoinRequests", checked)}
                      disabled={clanSettings.isInviteOnly}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Require Approval</Label>
                      <p className="text-sm text-muted-foreground">Manually approve all join requests</p>
                    </div>
                    <Switch
                      checked={clanSettings.requireApproval}
                      onCheckedChange={(checked) => handleSettingsChange("requireApproval", checked)}
                      disabled={clanSettings.isInviteOnly}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="members">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Clan Members ({members.length})</span>
                  <Button size="sm" className="gap-2">
                    <UserPlus className="h-4 w-4" />
                    Invite Member
                  </Button>
                </CardTitle>
                <CardDescription>Manage your clan members and their roles</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {members.map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src="/placeholder.svg" />
                          <AvatarFallback>{member.gamertag[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{member.gamertag}</span>
                            {getRoleIcon(member.role)}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>Joined {member.joinDate}</span>
                            <span className={member.lastActive === "Online" ? "text-green-500" : ""}>
                              {member.lastActive}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={getRoleBadgeVariant(member.role)}>{member.role}</Badge>
                        {member.role !== "Owner" && (
                          <div className="flex gap-1">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button variant="outline" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>Edit Member Role</DialogTitle>
                                  <DialogDescription>Change {member.gamertag}'s role and permissions</DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4">
                                  <div className="space-y-2">
                                    <Label>Role</Label>
                                    <Select
                                      defaultValue={member.role}
                                      onValueChange={(value) => handleRoleChange(member.id, value)}
                                    >
                                      <SelectTrigger>
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="Admin">Admin</SelectItem>
                                        <SelectItem value="Member">Member</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                  <Button className="w-full">Save Changes</Button>
                                </div>
                              </DialogContent>
                            </Dialog>
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="text-destructive hover:text-destructive bg-transparent"
                                >
                                  <UserMinus className="h-4 w-4" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Remove Member</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    Are you sure you want to remove {member.gamertag} from the clan? This action cannot
                                    be undone.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction
                                    onClick={() => handleRemoveMember(member.id)}
                                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                  >
                                    Remove
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        )}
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
                <CardTitle>Join Requests ({joinRequests.length})</CardTitle>
                <CardDescription>Review and manage incoming join requests</CardDescription>
              </CardHeader>
              <CardContent>
                {joinRequests.length > 0 ? (
                  <div className="space-y-4">
                    {joinRequests.map((request) => (
                      <div key={request.id} className="p-4 bg-muted/50 rounded-lg">
                        <div className="flex items-start justify-between">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{request.gamertag}</span>
                              <Badge variant="outline">{request.level}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{request.message}</p>
                            <p className="text-xs text-muted-foreground">Requested on {request.requestDate}</p>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              onClick={() => handleJoinRequest(request.id, "approve")}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleJoinRequest(request.id, "reject")}
                              className="text-destructive hover:text-destructive"
                            >
                              Reject
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No pending requests</h3>
                    <p className="text-muted-foreground">All join requests have been processed</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="permissions">
            <Card>
              <CardHeader>
                <CardTitle>Role Permissions</CardTitle>
                <CardDescription>Configure what each role can do in your clan</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Crown className="h-5 w-5 text-yellow-500" />
                        <h3 className="font-semibold">Owner</h3>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full" />
                          <span>Full clan management</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full" />
                          <span>Manage all members</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full" />
                          <span>Delete clan</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full" />
                          <span>Transfer ownership</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Shield className="h-5 w-5 text-blue-500" />
                        <h3 className="font-semibold">Admin</h3>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full" />
                          <span>Manage members</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full" />
                          <span>Moderate chat</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full" />
                          <span>Manage events</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-red-500 rounded-full" />
                          <span>Clan settings</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Users className="h-5 w-5 text-muted-foreground" />
                        <h3 className="font-semibold">Member</h3>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full" />
                          <span>Participate in chat</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full" />
                          <span>View events</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full" />
                          <span>Leave clan</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-red-500 rounded-full" />
                          <span>Manage others</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t">
                    <div className="flex items-center gap-2 mb-4">
                      <AlertTriangle className="h-5 w-5 text-yellow-500" />
                      <h3 className="font-semibold">Danger Zone</h3>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-destructive">Delete Clan</h4>
                            <p className="text-sm text-muted-foreground">
                              Permanently delete this clan and all its data
                            </p>
                          </div>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="destructive" size="sm">
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Clan</AlertDialogTitle>
                                <AlertDialogDescription>
                                  This action cannot be undone. This will permanently delete the clan and remove all
                                  member data.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                                  Delete Clan
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
