import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MessageSquare, Paperclip, Send, Plus } from "lucide-react";
import { useState } from "react";

interface Comment {
  id: string;
  author: string;
  authorInitials: string;
  content: string;
  timestamp: string;
  attachments?: string[];
}

interface Thread {
  id: string;
  title: string;
  category: "patient" | "dataset" | "model";
  categoryId: string;
  comments: Comment[];
  lastActivity: string;
}

interface CollaborationPanelProps {
  threads: Thread[];
  onAddComment?: (threadId: string, content: string) => void;
  onCreateThread?: (title: string, category: string, categoryId: string) => void;
}

export function CollaborationPanel({
  threads,
  onAddComment,
  onCreateThread,
}: CollaborationPanelProps) {
  const [selectedThread, setSelectedThread] = useState<Thread | null>(threads[0] || null);
  const [newComment, setNewComment] = useState("");
  const [activeTab, setActiveTab] = useState("patient");

  const filteredThreads = threads.filter((t) => t.category === activeTab);

  const handleSendComment = () => {
    if (newComment.trim() && selectedThread) {
      onAddComment?.(selectedThread.id, newComment);
      console.log("Adding comment:", newComment);
      setNewComment("");
    }
  };

  const getCategoryBadge = (category: Thread["category"]) => {
    switch (category) {
      case "patient":
        return <Badge variant="secondary" className="text-xs">Patient</Badge>;
      case "dataset":
        return <Badge variant="secondary" className="text-xs bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300">Dataset</Badge>;
      case "model":
        return <Badge variant="secondary" className="text-xs bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">Model</Badge>;
    }
  };

  return (
    <div className="grid grid-cols-[320px_1fr] gap-6" data-testid="collaboration-panel">
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between gap-2">
            <CardTitle className="text-base font-medium">Threads</CardTitle>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => onCreateThread?.("New Thread", activeTab, "new")}
              data-testid="button-new-thread"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <div className="px-4 border-b">
              <TabsList className="h-10 bg-transparent p-0 gap-2 w-full">
                <TabsTrigger
                  value="patient"
                  className="text-xs data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
                >
                  Patients
                </TabsTrigger>
                <TabsTrigger
                  value="dataset"
                  className="text-xs data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
                >
                  Datasets
                </TabsTrigger>
                <TabsTrigger
                  value="model"
                  className="text-xs data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
                >
                  Models
                </TabsTrigger>
              </TabsList>
            </div>
            <ScrollArea className="h-[400px]">
              <div className="p-2 space-y-1">
                {filteredThreads.map((thread) => (
                  <div
                    key={thread.id}
                    className={`p-3 rounded-md cursor-pointer hover-elevate ${
                      selectedThread?.id === thread.id ? "bg-muted" : ""
                    }`}
                    onClick={() => setSelectedThread(thread)}
                    data-testid={`thread-item-${thread.id}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-medium text-sm line-clamp-1">{thread.title}</span>
                      <Badge variant="outline" className="text-xs shrink-0">
                        {thread.comments.length}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      {getCategoryBadge(thread.category)}
                      <span className="text-xs text-muted-foreground">{thread.lastActivity}</span>
                    </div>
                    <div className="flex -space-x-2 mt-2">
                      {Array.from(new Set(thread.comments.map((c) => c.authorInitials)))
                        .slice(0, 4)
                        .map((initials, i) => (
                          <Avatar key={i} className="w-6 h-6 border-2 border-background">
                            <AvatarFallback className="text-xs">{initials}</AvatarFallback>
                          </Avatar>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </Tabs>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3 border-b">
          {selectedThread ? (
            <div>
              <CardTitle className="text-base font-medium">{selectedThread.title}</CardTitle>
              <div className="flex items-center gap-2 mt-1">
                {getCategoryBadge(selectedThread.category)}
                <span className="text-xs text-muted-foreground">
                  {selectedThread.categoryId}
                </span>
              </div>
            </div>
          ) : (
            <CardTitle className="text-base font-medium text-muted-foreground">
              Select a thread to view
            </CardTitle>
          )}
        </CardHeader>
        <CardContent className="p-0 flex flex-col h-[440px]">
          {selectedThread && (
            <>
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {selectedThread.comments.map((comment) => (
                    <div key={comment.id} className="flex gap-3" data-testid={`comment-${comment.id}`}>
                      <Avatar className="w-8 h-8 shrink-0">
                        <AvatarFallback className="text-xs">{comment.authorInitials}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-2">
                          <span className="font-medium text-sm">{comment.author}</span>
                          <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
                        </div>
                        <p className="text-sm mt-1">{comment.content}</p>
                        {comment.attachments && comment.attachments.length > 0 && (
                          <div className="flex items-center gap-2 mt-2">
                            {comment.attachments.map((att, i) => (
                              <Badge key={i} variant="outline" className="text-xs">
                                <Paperclip className="w-3 h-3 mr-1" />
                                {att}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
              <div className="p-4 border-t">
                <div className="flex items-center gap-2">
                  <Input
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Type a message... Use @mention to notify"
                    onKeyDown={(e) => e.key === "Enter" && handleSendComment()}
                    data-testid="input-new-comment"
                  />
                  <Button
                    size="icon"
                    variant="ghost"
                    data-testid="button-attach"
                  >
                    <Paperclip className="w-4 h-4" />
                  </Button>
                  <Button
                    size="icon"
                    onClick={handleSendComment}
                    data-testid="button-send-comment"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
