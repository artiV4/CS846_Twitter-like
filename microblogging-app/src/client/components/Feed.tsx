import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Post from './Post';

// Define a local Post type so the component does not depend on a missing ../types module.
type PostType = {
  id: number;
  content: string;
  likes: number;
  [key: string]: any;
};

type FeedProps = {
  posts: PostType[];
  onLike?: (id: number) => void;
  onReply?: (id: number, content: string) => void;
};

const Feed: React.FC<FeedProps> = ({ posts, onLike, onReply }) => (
  <div className="feed">
    {posts.map(p => <Post key={p.id} post={p} onLike={onLike} onReply={onReply} />)}
  </div>
);

export default Feed;