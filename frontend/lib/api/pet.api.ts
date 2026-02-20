import apiClient from "./axios";

export interface Pet {
  _id: string;
  name: string;
  species: string;
  breed: string;
  age: number;
  gender: string;
  description: string;
  imageUrl: string;
  status: "available" | "adopted";
  createdAt: string;
}

export interface PetsResponse {
  pets: Pet[];
  totalPages: number;
  currentPage: number;
  total: number;
}

export interface PetFilters {
  search?: string;
  species?: string;
  page?: number;
  limit?: number;
}

export const petApi = {
  getAll: async (filters: PetFilters = {}): Promise<PetsResponse> => {
    const params = new URLSearchParams();
    if (filters.search) params.append("search", filters.search);
    if (filters.species) params.append("species", filters.species);
    if (filters.page) params.append("page", String(filters.page));
    if (filters.limit) params.append("limit", String(filters.limit));
    const res = await apiClient.get(`/pets?${params.toString()}`);
    return res.data;
  },

  getById: async (id: string): Promise<Pet> => {
    const res = await apiClient.get(`/pets/${id}`);
    return res.data.pet
  },

  create: async (formData: FormData): Promise<Pet> => {
    const res = await apiClient.post("/pets", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },

  update: async (id: string, data: Partial<Pet>): Promise<Pet> => {
    const res = await apiClient.put(`/pets/${id}`, data);
    return res.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/pets/${id}`);
  },
};
