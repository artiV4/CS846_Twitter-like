import request from 'supertest';
import app from '../../server/app';
import { createPost, likePost, replyToPost } from '../../server/controllers/postsController';

describe('Posts API', () => {
  let postId;

  beforeAll(async () => {
    // Create a post to test like and reply functionalities
    const response = await request(app)
      .post('/api/posts')
      .send({ content: 'This is a test post', userId: '1' });
    postId = response.body.id;
  });

  it('should create a post', async () => {
    const response = await request(app)
      .post('/api/posts')
      .send({ content: 'Another test post', userId: '1' });
    
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
    expect(response.body.content).toBe('Another test post');
  });

  it('should like a post', async () => {
    const response = await request(app)
      .post(`/api/posts/${postId}/like`)
      .send({ userId: '1' });
    
    expect(response.status).toBe(200);
    expect(response.body.likes).toContain('1');
  });

  it('should reply to a post', async () => {
    const response = await request(app)
      .post(`/api/posts/${postId}/reply`)
      .send({ content: 'This is a reply', userId: '1' });
    
    expect(response.status).toBe(201);
    expect(response.body.replies).toHaveLength(1);
    expect(response.body.replies[0].content).toBe('This is a reply');
  });

  it('should retrieve a post with replies', async () => {
    const response = await request(app)
      .get(`/api/posts/${postId}`);
    
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('replies');
  });
});