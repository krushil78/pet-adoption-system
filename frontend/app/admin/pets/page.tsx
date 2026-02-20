"use client";

import { useState } from "react";
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { petApi, type Pet } from "@/lib/api/pet.api";
import { ProtectedRoute } from "@/components/protected-route";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, Loader2, PawPrint } from "lucide-react";

export default function ManagePetsPage() {
  return (
    <ProtectedRoute adminOnly>
      <ManagePetsContent />
    </ProtectedRoute>
  );
}

interface PetFormData {
  name: string;
  species: string;
  breed: string;
  age: string;
  gender: string;
  description: string;
  image: File | null;
}

const emptyForm: PetFormData = {
  name: "",
  species: "",
  breed: "",
  age: "",
  gender: "",
  description: "",
  image: null,
};

function ManagePetsContent() {
  const queryClient = useQueryClient();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPet, setEditingPet] = useState<Pet | null>(null);
  const [deletingPet, setDeletingPet] = useState<Pet | null>(null);
  const [form, setForm] = useState<PetFormData>(emptyForm);
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-pets", page],
    queryFn: () => petApi.getAll({ page, limit: 10 }),
  });

  const createMutation = useMutation({
    mutationFn: (formData: FormData) => petApi.create(formData),
    onSuccess: () => {
      toast.success("Pet created successfully");
      queryClient.invalidateQueries({ queryKey: ["admin-pets"] });
      queryClient.invalidateQueries({ queryKey: ["pets"] });
      closeDialog();
    },
    onError: () => toast.error("Failed to create pet"),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Pet> }) =>
      petApi.update(id, data),
    onSuccess: () => {
      toast.success("Pet updated successfully");
      queryClient.invalidateQueries({ queryKey: ["admin-pets"] });
      queryClient.invalidateQueries({ queryKey: ["pets"] });
      closeDialog();
    },
    onError: () => toast.error("Failed to update pet"),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => petApi.delete(id),
    onSuccess: () => {
      toast.success("Pet deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["admin-pets"] });
      queryClient.invalidateQueries({ queryKey: ["pets"] });
      setDeletingPet(null);
    },
    onError: () => toast.error("Failed to delete pet"),
  });

  const closeDialog = () => {
    setDialogOpen(false);
    setEditingPet(null);
    setForm(emptyForm);
  };

  const openCreate = () => {
    setEditingPet(null);
    setForm(emptyForm);
    setDialogOpen(true);
  };

  const openEdit = (pet: Pet) => {
    setEditingPet(pet);
    setForm({
      name: pet.name,
      species: pet.species,
      breed: pet.breed,
      age: String(pet.age),
      gender: pet.gender,
      description: pet.description || "",
      image: null,
    });
    setDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.species || !form.breed || !form.age || !form.gender) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (editingPet) {
      updateMutation.mutate({
        id: editingPet._id,
        data: {
          name: form.name,
          species: form.species,
          breed: form.breed,
          age: Number(form.age),
          gender: form.gender,
          description: form.description,
        },
      });
    } else {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("species", form.species);
      formData.append("breed", form.breed);
      formData.append("age", form.age);
      formData.append("gender", form.gender);
      formData.append("description", form.description);
      if (form.image) {
        formData.append("image", form.image);
      }
      createMutation.mutate(formData);
    }
  };

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Manage Pets</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {data?.total || 0} total pets
          </p>
        </div>
        <Button onClick={openCreate} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Pet
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <PawPrint className="h-5 w-5 text-primary" />
            Pet Listings
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : !data?.pets?.length ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <PawPrint className="mb-3 h-10 w-10 text-muted-foreground/40" />
              <p className="text-sm text-muted-foreground">No pets yet. Add your first pet above.</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Pet</TableHead>
                      <TableHead>Species</TableHead>
                      <TableHead>Breed</TableHead>
                      <TableHead>Age</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.pets.map((pet) => (
                      <TableRow key={pet._id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            {pet.imageUrl ? (
                              <img
                                src={pet.imageUrl}
                                alt={pet.name}
                                className="h-9 w-9 rounded-md object-cover"
                              />
                            ) : (
                              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-muted">
                                <PawPrint className="h-4 w-4 text-muted-foreground" />
                              </div>
                            )}
                            <span className="font-medium text-foreground">{pet.name}</span>
                          </div>
                        </TableCell>
                        <TableCell className="capitalize text-muted-foreground">{pet.species}</TableCell>
                        <TableCell className="text-muted-foreground">{pet.breed}</TableCell>
                        <TableCell className="text-muted-foreground">{pet.age}y</TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={
                              pet.status === "adopted"
                                ? "border-muted-foreground/30 text-muted-foreground"
                                : "border-success/30 text-success"
                            }
                          >
                            {pet.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => openEdit(pet)}
                              aria-label={`Edit ${pet.name}`}
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive hover:text-destructive"
                              onClick={() => setDeletingPet(pet)}
                              aria-label={`Delete ${pet.name}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              {data.totalPages > 1 && (
                <div className="mt-4 flex items-center justify-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page === 1}
                    onClick={() => setPage((p) => p - 1)}
                  >
                    Previous
                  </Button>
                  <span className="text-sm text-muted-foreground">
                    Page {page} of {data.totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page === data.totalPages}
                    onClick={() => setPage((p) => p + 1)}
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={(open) => !open && closeDialog()}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingPet ? `Edit ${editingPet.name}` : "Add New Pet"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="pet-name">Name *</Label>
              <Input
                id="pet-name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="pet-species">Species *</Label>
                <Select
                  value={form.species}
                  onValueChange={(val) => setForm({ ...form, species: val })}
                >
                  <SelectTrigger id="pet-species">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {["dog", "cat", "bird", "rabbit", "other"].map((s) => (
                      <SelectItem key={s} value={s} className="capitalize">
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="pet-breed">Breed *</Label>
                <Input
                  id="pet-breed"
                  value={form.breed}
                  onChange={(e) => setForm({ ...form, breed: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="pet-age">Age (years) *</Label>
                <Input
                  id="pet-age"
                  type="number"
                  min="0"
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="pet-gender">Gender *</Label>
                <Select
                  value={form.gender}
                  onValueChange={(val) => setForm({ ...form, gender: val })}
                >
                  <SelectTrigger id="pet-gender">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="pet-description">Description</Label>
              <Textarea
                id="pet-description"
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>

            {!editingPet && (
              <div className="flex flex-col gap-2">
                <Label htmlFor="pet-image">Image</Label>
                <Input
                  id="pet-image"
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setForm({ ...form, image: e.target.files?.[0] || null })
                  }
                />
              </div>
            )}

            <Button type="submit" disabled={isSubmitting} className="mt-2">
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {editingPet ? "Update Pet" : "Create Pet"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog
        open={!!deletingPet}
        onOpenChange={(open) => !open && setDeletingPet(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {deletingPet?.name}?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently remove the pet
              listing.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => deletingPet && deleteMutation.mutate(deletingPet._id)}
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
