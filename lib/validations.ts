import { z } from 'zod'

// Auth validation schemas
export const loginSchema = z.object({
  gamertag: z.string().min(3, 'Gamertag must be at least 3 characters'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export const signupSchema = z.object({
  gamertag: z.string().min(3, 'Gamertag must be at least 3 characters').max(20, 'Gamertag must be less than 20 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

// Clan validation schemas
export const createClanSchema = z.object({
  name: z.string().min(3, 'Clan name must be at least 3 characters').max(30, 'Clan name must be less than 30 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters').max(500, 'Description must be less than 500 characters'),
  level: z.enum(['Casual', 'Competitive', 'Hardcore']),
  isPublic: z.boolean(),
  isInviteOnly: z.boolean(),
})

export const updateClanSchema = createClanSchema.partial()

// Channel validation schemas
export const createChannelSchema = z.object({
  name: z.string().min(2, 'Channel name must be at least 2 characters').max(20, 'Channel name must be less than 20 characters').regex(/^[a-z0-9-_]+$/, 'Channel name can only contain lowercase letters, numbers, hyphens, and underscores'),
  description: z.string().max(200, 'Description must be less than 200 characters').optional(),
  isPrivate: z.boolean(),
  permissions: z.array(z.string()),
})

// Role validation schemas
export const createRoleSchema = z.object({
  name: z.string().min(2, 'Role name must be at least 2 characters').max(20, 'Role name must be less than 20 characters'),
  color: z.string().regex(/^#[0-9A-F]{6}$/i, 'Invalid color format'),
  permissions: z.object({
    canInvite: z.boolean(),
    canKick: z.boolean(),
    canManageChannels: z.boolean(),
    canManageRoles: z.boolean(),
    canViewPrivateChannels: z.boolean(),
    canDeleteMessages: z.boolean(),
    canMentionEveryone: z.boolean(),
  }),
})

// Relation validation schemas
export const createRelationSchema = z.object({
  clanName: z.string().min(3, 'Clan name must be at least 3 characters').max(30, 'Clan name must be less than 30 characters'),
  relationType: z.enum(['alliance', 'friendly', 'rivalry']),
  message: z.string().min(10, 'Message must be at least 10 characters').max(500, 'Message must be less than 500 characters'),
})

// Message validation schemas
export const sendMessageSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty').max(1000, 'Message must be less than 1000 characters'),
  channelId: z.string(),
})

// Join request validation schemas
export const joinRequestSchema = z.object({
  message: z.string().max(300, 'Message must be less than 300 characters').optional(),
})

// Export types derived from schemas
export type LoginForm = z.infer<typeof loginSchema>
export type SignupForm = z.infer<typeof signupSchema>
export type CreateClanForm = z.infer<typeof createClanSchema>
export type UpdateClanForm = z.infer<typeof updateClanSchema>
export type CreateChannelForm = z.infer<typeof createChannelSchema>
export type CreateRoleForm = z.infer<typeof createRoleSchema>
export type CreateRelationForm = z.infer<typeof createRelationSchema>
export type SendMessageForm = z.infer<typeof sendMessageSchema>
export type JoinRequestForm = z.infer<typeof joinRequestSchema>
