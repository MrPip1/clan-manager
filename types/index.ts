// Core types for the ClanForge application

export interface User {
  id: string
  gamertag: string
  email?: string
  avatar?: string
  role: 'Owner' | 'Admin' | 'Member'
  joinDate: string
  lastActive: string
  permissions: string[]
}

export interface Clan {
  id: string
  name: string
  description: string
  members: number
  maxMembers: number
  game: string
  level: 'Casual' | 'Competitive' | 'Hardcore'
  tags: string[]
  isPublic: boolean
  isInviteOnly: boolean
  allowJoinRequests: boolean
  requireApproval: boolean
  createdAt: string
  achievements?: string[]
  rating?: number
  growth?: string
  owner?: string
  isFeatured?: boolean
}

export interface ChatMessage {
  id: string
  user: string
  message: string
  timestamp: string
  role: 'Owner' | 'Admin' | 'Member'
  channelId: string
}

export interface Channel {
  id: string
  name: string
  description: string
  isPrivate: boolean
  permissions: string[]
}

export interface CustomRole {
  id: string
  name: string
  color: string
  permissions: {
    canInvite: boolean
    canKick: boolean
    canManageChannels: boolean
    canManageRoles: boolean
    canViewPrivateChannels: boolean
    canDeleteMessages: boolean
    canMentionEveryone: boolean
  }
}

export interface ClanEvent {
  id: string
  title: string
  date: string
  time: string
  type: 'Practice' | 'Ranked' | 'Tournament' | 'Social'
  description?: string
}

export interface ClanObjective {
  id: string
  title: string
  description: string
  progress: number
  status: 'In Progress' | 'Active' | 'Ongoing' | 'Completed'
  deadline?: string
}

export interface JoinRequest {
  id: string
  gamertag: string
  requestDate: string
  message: string
  level: string
  status: 'Pending' | 'Approved' | 'Rejected'
}

export interface ClanRelation {
  id: string
  clanName: string
  relationType: 'Alliance' | 'Friendly' | 'Rivalry'
  status: 'Active' | 'Pending' | 'Ended'
  establishedDate: string
  description: string
  members: number
  contactPerson: string
  requestType?: 'Incoming' | 'Outgoing'
  requestDate?: string
}

export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
  error?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// Form types
export interface CreateClanForm {
  name: string
  description: string
  level: 'Casual' | 'Competitive' | 'Hardcore'
  isPublic: boolean
  isInviteOnly: boolean
}

export interface CreateChannelForm {
  name: string
  description: string
  isPrivate: boolean
  permissions: string[]
}

export interface CreateRoleForm {
  name: string
  color: string
  permissions: CustomRole['permissions']
}

export interface CreateRelationForm {
  clanName: string
  relationType: 'alliance' | 'friendly' | 'rivalry'
  message: string
}

// Auth types
export interface AuthUser {
  id: string
  gamertag: string
  email: string
  avatar?: string
  isAuthenticated: boolean
}

export interface LoginForm {
  gamertag: string
  password: string
}

export interface SignupForm extends LoginForm {
  email: string
  confirmPassword: string
}
