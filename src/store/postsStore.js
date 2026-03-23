import { create } from "zustand";

export const usePostsStore = create((set) => ({
  posts: [],

  fetchPosts: async () => {
    const res = await fetch("https://67a1f6e7409de5ed5257b3c2.mockapi.io/posts");
    const data = await res.json();
    set({ posts: data });
  },

  createPost: async (post) => {
    const res = await fetch("https://67a1f6e7409de5ed5257b3c2.mockapi.io/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(post),
    });

    const data = await res.json();
    set((state) => ({ posts: [...state.posts, data] }));
  },
}));