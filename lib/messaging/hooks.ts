"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"

interface Message {
  id: string
  sender_id: string
  recipient_id: string
  content: string
  read_at: string | null
  created_at: string
}

export function useMessages(recipientId?: string, applicationId?: string) {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadMessages()

    // Subscribe to real-time updates
    const supabase = createClient()
    const channel = supabase
      .channel(`messages:${recipientId}:${applicationId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
        },
        (payload) => {
          const newMessage = payload.new as Message
          if (!recipientId || newMessage.sender_id === recipientId || newMessage.recipient_id === recipientId) {
            if (!applicationId || newMessage.application_id === applicationId) {
              setMessages((prev) => [...prev, newMessage])
            }
          }
        },
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [recipientId, applicationId])

  const loadMessages = async () => {
    try {
      const params = new URLSearchParams()
      if (recipientId) params.append("recipient_id", recipientId)
      if (applicationId) params.append("application_id", applicationId)

      const response = await fetch(`/api/messages?${params}`)
      if (!response.ok) throw new Error("Failed to load messages")

      const data = await response.json()
      setMessages(data)
    } catch (error) {
      console.error("Error loading messages:", error)
    } finally {
      setLoading(false)
    }
  }

  return { messages, loading }
}

export function useConversations() {
  const [conversations, setConversations] = useState<
    Array<{
      user_id: string
      name: string
      email: string
      last_message: string
      last_message_time: string
      unread_count: number
    }>
  >([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadConversations()
  }, [])

  const loadConversations = async () => {
    try {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) return

      // Get all unique users we've messaged with
      const { data: messages, error } = await supabase
        .from("messages")
        .select("*")
        .or(`sender_id.eq.${user.id},recipient_id.eq.${user.id}`)
        .order("created_at", { ascending: false })

      if (error) throw error

      // Group by user and get latest message
      const conversationMap = new Map<
        string,
        {
          user_id: string
          last_message: string
          last_message_time: string
          unread_count: number
        }
      >()

      messages.forEach((msg: any) => {
        const otherId = msg.sender_id === user.id ? msg.recipient_id : msg.sender_id
        if (!conversationMap.has(otherId)) {
          conversationMap.set(otherId, {
            user_id: otherId,
            last_message: msg.content,
            last_message_time: msg.created_at,
            unread_count: 0,
          })
        }

        if (msg.recipient_id === user.id && !msg.read_at) {
          const conv = conversationMap.get(otherId)!
          conv.unread_count++
        }
      })

      // Fetch user details for each conversation
      const convoArray = Array.from(conversationMap.entries())
      const userIds = convoArray.map(([id]) => id)

      const query = supabase.from("students").select("id, first_name, last_name, email").in("id", userIds)
      const { data: studentData } = await query

      if (!studentData || studentData.length === 0) {
        const { data: companyData } = await supabase
          .from("companies")
          .select("id, company_name, email")
          .in("id", userIds)
        const fullConversations = convoArray.map(([id, conv]) => {
          const company = companyData?.find((c: any) => c.id === id)
          return {
            ...conv,
            name: company?.company_name || "Unknown",
            email: company?.email || "",
          }
        })
        setConversations(fullConversations)
      } else {
        const fullConversations = convoArray.map(([id, conv]) => {
          const student = studentData?.find((s: any) => s.id === id)
          return {
            ...conv,
            name: student ? `${student.first_name} ${student.last_name}` : "Unknown",
            email: student?.email || "",
          }
        })
        setConversations(fullConversations)
      }
    } catch (error) {
      console.error("Error loading conversations:", error)
    } finally {
      setLoading(false)
    }
  }

  return { conversations, loading }
}
