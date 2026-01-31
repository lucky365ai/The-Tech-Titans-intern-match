"use client"

import { Button } from "@/components/ui/button"
import { signOutAction } from "@/app/actions/auth"

export function StudentLayoutClient() {
  return (
    <form action={signOutAction}>
      <Button variant="destructive" size="sm" type="submit">
        Logout
      </Button>
    </form>
  )
}
