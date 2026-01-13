import React, { useState } from 'react';

export type Reply = {
  id: number;
  content: string;
  userId: number;
  createdAt?: string;
};

export type Post = {
  id: number;
  content: string;
  userId: number;
  likes: number;
  replies: Reply[];
  createdAt?: string;
};

export type User = {
  id: number;
  username: string;
  email?: string;
};

type PostType = {
  id: number;
  content: string;
  likes: number;
  replies?: Reply[];
};

type PostProps = {
  post: PostType;
  onLike?: (id: number) => void;
  onReply?: (id: number, content: string) => void;
};

const Post: React.FC<PostProps> = ({ post, onLike, onReply }) => {
  const [replyContent, setReplyContent] = useState('');
  const handleReply = () => {
    if (replyContent.trim()) {
      onReply?.(post.id, replyContent.trim());
      setReplyContent('');
    }
  };

  return (
    <div className="post">
      <p>{post.content}</p>
      <button onClick={() => onLike?.(post.id)}>Like ({post.likes})</button>

      <div className="replies">
        {post.replies?.map(r => (
          <div key={r.id} className="reply">
            <p>{r.content}</p>
          </div>
        ))}
      </div>

      <div className="reply-input">
        <input value={replyContent} onChange={(e) => setReplyContent(e.target.value)} placeholder="Reply..." />
        <button onClick={handleReply}>Reply</button>
      </div>
    </div>
  );
};

export default Post;