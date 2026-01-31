"use client"

import type React from "react"

import { createClient } from "@/lib/supabase/client"
import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Send } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Message {
  id: string
  sender_id: string
  recipient_id: string
  content: string
  read_at: string | null
  created_at: string
}

interface Conversation {
  user_id: string
  name: string
  email: string
  last_message: string
  last_message_time: string
  unread_count: number
}

export default function CompanyMessagesPage() {
  const router = useRouter()
  const { toast } = useToast()

  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const [sendingMessage, setSendingMessage] = useState(false)
  const [messageContent, setMessageContent] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [currentUserId, setCurrentUserId] = useState<string>("")

  useEffect(() => {
    loadConversations()
  }, [])

  useEffect(() => {
    if (selectedUserId) {
      loadMessages(selectedUserId)
    }
  }, [selectedUserId])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const loadConversations = async () => {
    try {
      console.log("[v0] Loading company conversations")
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        console.log("[v0] No user, redirecting to login")
        router.push("/auth/login")
        return
      }

      setCurrentUserId(user.id)
      console.log("[v0] Current company user ID:", user.id)

      const { data: messageData, error } = await supabase
        .from("messages")
        .select("*")
        .or(`sender_id.eq.${user.id},recipient_id.eq.${user.id}`)
        .order("created_at", { ascending: false })

      if (error) {
        console.error("[v0] Error fetching messages:", error)
        throw error
      }

      console.log("[v0] Fetched messages:", messageData?.length || 0)

      const conversationMap = new Map<
        string,
        {
          user_id: string
          last_message: string
          last_message_time: string
          unread_count: number
        }
      >()

      messageData?.forEach((msg: any) => {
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

      console.log("[v0] Conversation map size:", conversationMap.size)
      const userIds = Array.from(conversationMap.keys())

      if (userIds.length === 0) {
        console.log("[v0] No conversations found")
        setConversations([])
        setLoading(false)
        return
      }

      const { data: students, error: studentsError } = await supabase
        .from("students")
        .select("id, first_name, last_name, email")
        .in("id", userIds)

      if (studentsError) {
        console.error("[v0] Error fetching students:", studentsError)
      }

      console.log("[v0] Fetched students:", students?.length || 0)

      const convoArray = Array.from(conversationMap.entries()).map(([id, conv]) => {
        const student = students?.find((s: any) => s.id === id)
        return {
          ...conv,
          name: student ? `${student.first_name} ${student.last_name}` : "Unknown Student",
          email: student?.email || "",
        }
      })

      console.log("[v0] Final conversations:", convoArray.length)
      setConversations(convoArray)

      if (convoArray.length > 0 && !selectedUserId) {
        setSelectedUserId(convoArray[0].user_id)
      }
    } catch (error) {
      console.error("[v0] Error loading conversations:", error)
    } finally {
      setLoading(false)
    }
  }

  const loadMessages = async (userId: string) => {
    try {
      const params = new URLSearchParams()
      params.append("recipient_id", userId)

      const response = await fetch(`/api/messages?${params}`)
      if (!response.ok) throw new Error("Failed to load messages")

      const data = await response.json()
      setMessages(data)

      data.forEach(async (msg: any) => {
        if (msg.recipient_id === currentUserId && !msg.read_at) {
          await fetch(`/api/messages/${msg.id}/read`, { method: "PATCH" })
        }
      })
    } catch (error) {
      console.error("Error loading messages:", error)
    }
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!messageContent.trim() || !selectedUserId) return

    setSendingMessage(true)
    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipient_id: selectedUserId,
          content: messageContent,
        }),
      })

      if (!response.ok) throw new Error("Failed to send message")

      setMessageContent("")
      loadMessages(selectedUserId)
    } catch (error) {
      console.error("Error sending message:", error)
      toast({
        title: "Error",
        description: "Failed to send message",
        variant: "destructive",
      })
    } finally {
      setSendingMessage(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col">
      <div className="grid grid-cols-3 flex-1 gap-4 overflow-hidden">
        {/* Conversations List */}
        <div className="border-r overflow-y-auto">
          <div className="sticky top-0 bg-background border-b p-4">
            <h2 className="font-bold text-lg">Messages</h2>
          </div>
          {conversations.length > 0 ? (
            <div className="divide-y">
              {conversations.map((conv) => (
                <button
                  key={conv.user_id}
                  onClick={() => setSelectedUserId(conv.user_id)}
                  className={`w-full p-4 text-left hover:bg-secondary transition-colors ${
                    selectedUserId === conv.user_id ? "bg-secondary" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{conv.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{conv.last_message}</p>
                    </div>
                    {conv.unread_count > 0 && <Badge className="flex-shrink-0">{conv.unread_count}</Badge>}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="p-4 text-center text-muted-foreground">
              <p>No conversations yet</p>
            </div>
          )}
        </div>

        {/* Messages View */}
        {selectedUserId ? (
          <div className="col-span-2 flex flex-col overflow-hidden">
            <div className="border-b p-4 sticky top-0 bg-background">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="font-bold text-lg">{conversations.find((c) => c.user_id === selectedUserId)?.name}</h1>
                  <p className="text-sm text-muted-foreground">
                    {conversations.find((c) => c.user_id === selectedUserId)?.email}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length > 0 ? (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender_id === currentUserId ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-xs px-4 py-2 rounded-lg ${
                        msg.sender_id === currentUserId
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-foreground"
                      }`}
                    >
                      <p className="text-sm">{msg.content}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {new Date(msg.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  <p>No messages yet. Start a conversation!</p>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSendMessage} className="border-t p-4 bg-background">
              <div className="flex gap-2">
                <Textarea
                  value={messageContent}
                  onChange={(e) => setMessageContent(e.target.value)}
                  placeholder="Type a message..."
                  className="resize-none"
                  rows={1}
                />
                <Button type="submit" disabled={sendingMessage || !messageContent.trim()} size="icon">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </form>
          </div>
        ) : (
          <div className="col-span-2 flex items-center justify-center text-muted-foreground">
            <p>Select a conversation to start messaging</p>
          </div>
        )}
      </div>
    </div>
  )
}
