"use client"

import type React from "react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Gamepad2, Shield, Users, Zap } from "lucide-react"
import { useRouter } from "next/navigation"
import { loginSchema, signupSchema, type LoginForm, type SignupForm } from "@/lib/validations"
import { logger } from "@/lib/error-handler"
import { LoadingButton } from "@/components/ui/loading"

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const loginForm = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      gamertag: "",
      password: "",
    },
  })

  const signupForm = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      gamertag: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  })

  const handleLogin = async (data: LoginForm) => {
    setIsLoading(true)
    try {
      logger.info("Login attempt", { gamertag: data.gamertag })
      // TODO: Implement actual authentication
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      router.push("/dashboard")
    } catch (error) {
      logger.error("Login failed", error)
      // TODO: Show error toast
    } finally {
      setIsLoading(false)
    }
  }

  const handleSignup = async (data: SignupForm) => {
    setIsLoading(true)
    try {
      logger.info("Signup attempt", { gamertag: data.gamertag, email: data.email })
      // TODO: Implement actual registration
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      router.push("/dashboard")
    } catch (error) {
      logger.error("Signup failed", error)
      // TODO: Show error toast
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (isLogin) {
      loginForm.handleSubmit(handleLogin)()
    } else {
      signupForm.handleSubmit(handleSignup)()
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Left side - Branding */}
        <div className="space-y-8 text-center lg:text-left">
          <div className="space-y-4">
            <div className="flex items-center justify-center lg:justify-start gap-3">
              <div className="p-3 bg-primary/20 rounded-xl">
                <Gamepad2 className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                ClanForge
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-md mx-auto lg:mx-0">
              Unite your squad. Dominate the battlefield. Forge legendary clans.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0">
            <div className="flex flex-col items-center gap-2 p-4 bg-card/50 rounded-lg border">
              <Shield className="h-6 w-6 text-primary" />
              <span className="text-sm font-medium">Secure</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-4 bg-card/50 rounded-lg border">
              <Users className="h-6 w-6 text-accent" />
              <span className="text-sm font-medium">Social</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-4 bg-card/50 rounded-lg border">
              <Zap className="h-6 w-6 text-primary" />
              <span className="text-sm font-medium">Fast</span>
            </div>
          </div>
        </div>

        {/* Right side - Login Form */}
        <Card className="w-full max-w-md mx-auto">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold text-center">
              {isLogin ? "Welcome Back" : "Join the Battle"}
            </CardTitle>
            <CardDescription className="text-center">
              {isLogin
                ? "Enter your credentials to access your clans"
                : "Create your account to start building your clan"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="gamertag">Gamertag</Label>
                <Input
                  id="gamertag"
                  type="text"
                  placeholder="Enter your gamertag"
                  className="bg-input border-border"
                  {...(isLogin ? loginForm.register("gamertag") : signupForm.register("gamertag"))}
                />
                {isLogin ? (
                  loginForm.formState.errors.gamertag && (
                    <p className="text-sm text-destructive">
                      {loginForm.formState.errors.gamertag.message}
                    </p>
                  )
                ) : (
                  signupForm.formState.errors.gamertag && (
                    <p className="text-sm text-destructive">
                      {signupForm.formState.errors.gamertag.message}
                    </p>
                  )
                )}
              </div>
              
              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    className="bg-input border-border"
                    {...signupForm.register("email")}
                  />
                  {signupForm.formState.errors.email && (
                    <p className="text-sm text-destructive">
                      {signupForm.formState.errors.email.message}
                    </p>
                  )}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  className="bg-input border-border"
                  {...(isLogin ? loginForm.register("password") : signupForm.register("password"))}
                />
                {isLogin ? (
                  loginForm.formState.errors.password && (
                    <p className="text-sm text-destructive">
                      {loginForm.formState.errors.password.message}
                    </p>
                  )
                ) : (
                  signupForm.formState.errors.password && (
                    <p className="text-sm text-destructive">
                      {signupForm.formState.errors.password.message}
                    </p>
                  )
                )}
              </div>

              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    className="bg-input border-border"
                    {...signupForm.register("confirmPassword")}
                  />
                  {signupForm.formState.errors.confirmPassword && (
                    <p className="text-sm text-destructive">
                      {signupForm.formState.errors.confirmPassword.message}
                    </p>
                  )}
                </div>
              )}

              <LoadingButton isLoading={isLoading}>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLogin ? "Sign In" : "Create Account"}
                </Button>
              </LoadingButton>
            </form>

            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
