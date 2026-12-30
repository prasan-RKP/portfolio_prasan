import { create } from "zustand";
import { toast } from "sonner";
import { axiosInstance } from "../lib/axiosInctance.js";

export const useAuthStore = create((set, get) => ({
  reviewData: null,
  isUploading: true,

  addReview: async (data) => {
  set({ isUploading: true });

  try {
    const res = await axiosInstance.post("/submit-review", data);

    // ✅ Append new review to existing list instead of overwriting it
    set((state) => ({
      reviewData: Array.isArray(state.reviewData)
        ? [...state.reviewData, res.data]
        : [res.data],
    }));

  } catch (error) {
    if (error?.response?.data?.msg) {
      toast.error(error.response.data.msg);
    } else {
      toast.error("Something Went Wrong ☹️");
    }
    throw error;
  } finally {
    set({ isUploading: false });
  }
},

  isFetchingReview: false,
  fetchReview: async () => {
    set({ isFetchingReview: true });
    try {
      const res = await axiosInstance.get("/fetch-review");
      set({ reviewData: res.data });
    } catch (error) {
      if (error?.response?.data?.msg) {
        console.log(error.response.data.msg);
      } else {
        console.log("Failed to fetch reviews.");
      }
    }
    finally{
      set({ isFetchingReview: false });
    }
  },
}));
