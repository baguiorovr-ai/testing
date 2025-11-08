import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Avatar, AvatarFallback } from './ui/avatar';
import { MessageCircle, Heart } from 'lucide-react';

interface Comment {
  id: number;
  author: string;
  content: string;
  timestamp: string;
  likes: number;
}

const initialComments: Record<number, Comment[]> = {
  1: [
    { id: 1, author: "Sarah M.", content: "These flowers turned out so beautiful! Perfect for my wedding decorations. Thank you Grace!", timestamp: "2 days ago", likes: 12 },
    { id: 2, author: "Emily R.", content: "Great tutorial! I made these with my kids and they loved it. We used tissue paper and the results were amazing.", timestamp: "1 week ago", likes: 8 }
  ],
  2: [
    { id: 3, author: "Jessica L.", content: "First time trying macramé and this was so helpful. My wall hanging looks professional!", timestamp: "3 days ago", likes: 15 }
  ],
  3: [
    { id: 4, author: "Michelle K.", content: "Made this as a gift and everyone loved it! Used stencils for a cleaner look.", timestamp: "5 days ago", likes: 6 }
  ],
  4: [],
  5: [
    { id: 5, author: "Amanda T.", content: "My herbs are thriving! Such a cute addition to my kitchen windowsill.", timestamp: "1 week ago", likes: 10 }
  ],
  6: []
};

interface CommentSectionProps {
  tutorialId: number;
}

export function CommentSection({ tutorialId }: CommentSectionProps) {
  const [comments, setComments] = useState<Record<number, Comment[]>>(initialComments);
  const [newComment, setNewComment] = useState('');
  const [likedComments, setLikedComments] = useState<Set<number>>(new Set());

  const tutorialComments = comments[tutorialId] || [];

  const handleSubmitComment = () => {
    if (newComment.trim()) {
      const comment: Comment = {
        id: Date.now(),
        author: "You",
        content: newComment,
        timestamp: "Just now",
        likes: 0
      };

      setComments(prev => ({
        ...prev,
        [tutorialId]: [comment, ...(prev[tutorialId] || [])]
      }));

      setNewComment('');
    }
  };

  const handleLike = (commentId: number) => {
    if (!likedComments.has(commentId)) {
      setComments(prev => ({
        ...prev,
        [tutorialId]: prev[tutorialId]?.map(comment =>
          comment.id === commentId
            ? { ...comment, likes: comment.likes + 1 }
            : comment
        ) || []
      }));
      setLikedComments(prev => new Set(prev).add(commentId));
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <MessageCircle className="w-5 h-5 text-pink-500" />
          <span>Community Comments ({tutorialComments.length})</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Add Comment */}
        <div className="space-y-2">
          <Textarea
            placeholder="Share your experience or ask a question..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="resize-none"
            rows={3}
          />
          <Button 
            onClick={handleSubmitComment}
            disabled={!newComment.trim()}
            className="bg-pink-500 hover:bg-pink-600"
          >
            Post Comment
          </Button>
        </div>

        {/* Comments List */}
        <div className="space-y-4 mt-6">
          {tutorialComments.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No comments yet. Be the first to share your thoughts!</p>
          ) : (
            tutorialComments.map((comment) => (
              <div key={comment.id} className="flex space-x-3 p-3 rounded-lg bg-gray-50">
                <Avatar>
                  <AvatarFallback className="bg-pink-200 text-pink-700">
                    {comment.author.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-gray-900">{comment.author}</span>
                    <span className="text-gray-500 text-sm">{comment.timestamp}</span>
                  </div>
                  <p className="text-gray-700 mb-2">{comment.content}</p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleLike(comment.id)}
                    className={`text-sm ${likedComments.has(comment.id) ? 'text-pink-500' : 'text-gray-500'}`}
                  >
                    <Heart className={`w-4 h-4 mr-1 ${likedComments.has(comment.id) ? 'fill-pink-500' : ''}`} />
                    {comment.likes}
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
