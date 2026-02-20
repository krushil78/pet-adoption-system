import apiClient from "./axios";

export interface Adoption {
  _id: string;
  user: {
    _id: string;
    name: string;
    email: string;
  };
  pet: {
    _id: string;
    name: string;
    species: string;
    imageUrl: string;
  };
  
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

export const adoptionApi = {
  apply: async (petId: string): Promise<Adoption> => {
    const res = await apiClient.post(`/adoptions/${petId}`);
    return res.data.applications;
  },

  getMyApplications: async (): Promise<Adoption[]> => {
    const res = await apiClient.get("/adoptions/me");
    return res.data.applications;
  },

  getAll: async (): Promise<Adoption[]> => {
    const res = await apiClient.get("/adoptions");
    return res.data.applications;
  },

  updateStatus: async (
    id: string,
    status: "approved" | "rejected"
  ): Promise<Adoption> => {
    const res = await apiClient.put(`/adoptions/${id}`, { status });
    return res.data.applications;
  },
};
