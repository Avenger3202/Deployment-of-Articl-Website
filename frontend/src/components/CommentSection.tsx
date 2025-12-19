import { useState } from "react"
import { MessageCircle, Heart, Reply } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface Comment {
  id: string
  author: string
  avatar?: string
  content: string
  createdAt: string
  likes: number
  replies?: Comment[]
}

interface CommentSectionProps {
  articleId: string
}

// Mock comments data - replace with real API calls
const mockComments: Comment[] = [
  {
    id: "1",
    author: "Alex Johnson",
    avatar: "/placeholder.svg",
    content: "Great article! Really helped me understand the concept better.",
    createdAt: "2 hours ago",
    likes: 12,
    replies: [
      {
        id: "1-1",
        author: "Sarah Chen",
        content: "I agree! The examples were particularly helpful.",
        createdAt: "1 hour ago",
        likes: 3,
      }
    ]
  },
  {
    id: "2",
    author: "Mike Davis",
    content: "Thanks for sharing this. Would love to see more content like this!",
    createdAt: "4 hours ago",
    likes: 8,
  },
]

const CommentSection = ({ articleId }: CommentSectionProps) => {
  const [comments] = useState<Comment[]>(mockComments)
  const [newComment, setNewComment] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim()) return

    setIsSubmitting(true)
    // TODO: Replace with actual API call
    console.log("Submitting comment for article:", articleId, newComment)
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setNewComment("")
    setIsSubmitting(false)
  }

  const CommentItem = ({ comment, isReply = false }: { comment: Comment; isReply?: boolean }) => (
    <div className={`flex space-x-3 ${isReply ? 'ml-12 border-l border-border pl-4' : ''}`}>
      <Avatar className="h-8 w-8">
        <AvatarImage src={comment.avatar} alt={comment.author} />
        <AvatarFallback>{comment.author.split(' ').map(n => n[0]).join('')}</AvatarFallback>
      </Avatar>
      
      <div className="flex-1 space-y-2">
        <div className="glass rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-medium text-sm">{comment.author}</h4>
            <span className="text-xs text-muted-foreground">{comment.createdAt}</span>
          </div>
          <p className="text-sm text-foreground">{comment.content}</p>
        </div>
        
        <div className="flex items-center space-x-4 text-xs">
          <button className="flex items-center space-x-1 text-muted-foreground hover:text-primary transition-smooth">
            <Heart className="h-3 w-3" />
            <span>{comment.likes}</span>
          </button>
          {!isReply && (
            <button className="flex items-center space-x-1 text-muted-foreground hover:text-primary transition-smooth">
              <Reply className="h-3 w-3" />
              <span>Reply</span>
            </button>
          )}
        </div>
        
        {/* Render replies */}
        {comment.replies && comment.replies.length > 0 && (
          <div className="mt-4 space-y-4">
            {comment.replies.map((reply) => (
              <CommentItem key={reply.id} comment={reply} isReply />
            ))}
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <MessageCircle className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">Comments ({comments.length})</h3>
      </div>

      {/* Comment Form */}
      <form onSubmit={handleSubmitComment} className="space-y-4">
        <Textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Share your thoughts..."
          className="min-h-[100px] glass"
          disabled={isSubmitting}
        />
        <div className="flex justify-between items-center">
          <p className="text-xs text-muted-foreground">
            {/* Placeholder for authentication */}
            Sign in to post a comment
          </p>
          <Button 
            type="submit" 
            disabled={!newComment.trim() || isSubmitting}
            variant="default"
          >
            {isSubmitting ? "Posting..." : "Post Comment"}
          </Button>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-6">
        {comments.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No comments yet. Be the first to share your thoughts!</p>
          </div>
        ) : (
          comments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} />
          ))
        )}
      </div>

      {/* Backend integration placeholder */}
      {/* 
        TODO: Integrate with backend
        - User authentication check
        - Real comment submission API
        - Comment loading from database
        - Reply functionality
        - Like/unlike comments
        - Comment moderation
      */}
    </div>
  )
}

export default CommentSection