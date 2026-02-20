"use client";

import { use } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { petApi } from "@/lib/api/pet.api";
import { adoptionApi } from "@/lib/api/adoption.api";
import { useAuth } from "@/context/auth-context";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import {
  ArrowLeft,
  Loader2,
  AlertCircle,
  PawPrint,
  Calendar,
  Heart,
  Info,
} from "lucide-react";

export default function PetDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const queryClient = useQueryClient();
  const { isAuthenticated, isAdmin } = useAuth();

  const { data: pet, isLoading, isError } = useQuery({
    queryKey: ["pet", id],
    queryFn: () => petApi.getById(id),
  });

  const { data: myApps } = useQuery({
    queryKey: ["my-adoptions"],
    queryFn: () => adoptionApi.getMyApplications(),
    enabled: isAuthenticated && !isAdmin,
  });

  const adoptMutation = useMutation({
    mutationFn: () => adoptionApi.apply(id),
    onSuccess: () => {
      toast.success("Application submitted successfully!");
      queryClient.invalidateQueries({ queryKey: ["my-adoptions"] });
    },
    onError: (err: { response?: { data?: { message?: string } } }) => {
      toast.error(err?.response?.data?.message || "Failed to submit application");
    },
  });

  const alreadyApplied = myApps?.some(
    (a) => a.pet?._id === id || (a.pet as unknown as string) === id
  );

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isError || !pet) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
        <AlertCircle className="h-12 w-12 text-destructive" />
        <h2 className="text-lg font-semibold text-foreground">Pet not found</h2>
        <Button variant="outline" onClick={() => router.push("/")}>
          Back to Home
        </Button>
      </div>
    );
  }

  const isAdopted = pet.status === "adopted";

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => router.back()}
        className="mb-6 gap-2 text-muted-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Image */}
        <div className="relative overflow-hidden rounded-xl bg-muted aspect-square">
          {pet.imageUrl ? (
            <img
              src={pet.imageUrl}
              alt={pet.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <PawPrint className="h-24 w-24 text-muted-foreground/30" />
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">{pet.name}</h1>
              <p className="mt-1 text-lg text-muted-foreground">
                {pet.breed} &middot; {pet.species}
              </p>
            </div>
            <Badge
              className={
                isAdopted
                  ? "bg-muted text-muted-foreground"
                  : "bg-success text-success-foreground"
              }
            >
              {isAdopted ? "Adopted" : "Available"}
            </Badge>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="flex items-center gap-3 p-4">
                <Calendar className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Age</p>
                  <p className="text-sm font-medium text-card-foreground">
                    {pet.age} {pet.age === 1 ? "year" : "years"}
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center gap-3 p-4">
                <Info className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Gender</p>
                  <p className="text-sm font-medium capitalize text-card-foreground">
                    {pet.gender}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {pet.description && (
            <div className="mt-6">
              <h2 className="text-sm font-semibold text-foreground">About</h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {pet.description}
              </p>
            </div>
          )}

          {/* Adoption action */}
          <div className="mt-8">
            {!isAuthenticated ? (
              <div className="rounded-lg border border-border bg-secondary/50 p-4">
                <p className="text-sm text-muted-foreground">
                  Please{" "}
                  <button
                    onClick={() => router.push("/login")}
                    className="font-medium text-primary underline-offset-4 hover:underline"
                  >
                    sign in
                  </button>{" "}
                  to apply for adoption.
                </p>
              </div>
            ) : isAdmin ? null : alreadyApplied ? (
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
                <p className="text-sm font-medium text-primary">
                  You have already applied to adopt {pet.name}.
                </p>
              </div>
            ) : (
              <Button
                size="lg"
                disabled={isAdopted || adoptMutation.isPending}
                onClick={() => adoptMutation.mutate()}
                className="w-full gap-2"
              >
                {adoptMutation.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Heart className="h-4 w-4" />
                )}
                {isAdopted ? "Not Available" : "Apply to Adopt"}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
