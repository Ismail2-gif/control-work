import { create } from "zustand";
import axios from "axios";

export const usePostStore = create((set) => ({
  posts: [],

  fetchPosts: async () => {
    const res = await axios.get("/posts");
    set({ posts: res.data });
  },

  createPost: async (post) => {
    await axios.post("/posts", post);
  },
}));