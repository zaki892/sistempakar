"use client"

export interface User {
  id: string
  username: string
  role: "admin" | "user"
  name: string
}

const ADMIN_CREDENTIALS = {
  username: "admin",
  password: "admin123",
}

export function login(username: string, password: string): User | null {
  if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
    const user: User = {
      id: "1",
      username: "admin",
      role: "admin",
      name: "Administrator",
    }
    localStorage.setItem("user", JSON.stringify(user))
    return user
  }
  return null
}

export function logout() {
  localStorage.removeItem("user")
}

export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null
  const userStr = localStorage.getItem("user")
  if (!userStr) return null
  try {
    return JSON.parse(userStr)
  } catch {
    return null
  }
}

export function isAdmin(): boolean {
  const user = getCurrentUser()
  return user?.role === "admin"
}
