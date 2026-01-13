import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Feed from '../../src/client/components/Feed';
import { MockedProvider } from '@apollo/client/testing';
import { GET_POSTS } from '../../src/client/queries';

const mocks = [
  {
    request: {
      query: GET_POSTS,
    },
    result: {
      data: {
        posts: [
          {
            id: '1',
            content: 'First post',
            user: {
              id: '1',
              username: 'user1',
            },
            likes: 0,
            replies: [],
          },
          {
            id: '2',
            content: 'Second post',
            user: {
              id: '2',
              username: 'user2',
            },
            likes: 1,
            replies: [
              {
                id: '1',
                content: 'Reply to second post',
                user: {
                  id: '1',
                  username: 'user1',
                },
              },
            ],
          },
        ],
      },
    },
  },
];

describe('Feed Component', () => {
  it('renders posts correctly', async () => {
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <Feed />
      </MockedProvider>
    );

    expect(await screen.findByText('First post')).toBeInTheDocument();
    expect(await screen.findByText('Second post')).toBeInTheDocument();
  });

  it('likes a post', async () => {
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <Feed />
      </MockedProvider>
    );

    const likeButton = await screen.findByText('Like');
    fireEvent.click(likeButton);

    expect(await screen.findByText('1 like')).toBeInTheDocument();
  });

  it('replies to a post', async () => {
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <Feed />
      </MockedProvider>
    );

    const replyButton = await screen.findByText('Reply');
    fireEvent.click(replyButton);

    const replyInput = screen.getByPlaceholderText('Write a reply...');
    fireEvent.change(replyInput, { target: { value: 'My reply' } });
    fireEvent.submit(replyInput);

    expect(await screen.findByText('My reply')).toBeInTheDocument();
  });
});