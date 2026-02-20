"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { petApi } from "@/lib/api/pet.api";
import { adoptionApi } from "@/lib/api/adoption.api";
import { ProtectedRoute } from "@/components/protected-route";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  PawPrint,
  ClipboardList,
  CheckCircle,
  Clock,
  ArrowRight,
  Loader2,
} from "lucide-react";

export default function AdminDashboardPage() {
  return (
    <ProtectedRoute adminOnly>
      <AdminContent />
    </ProtectedRoute>
  );
}

function AdminContent() {
  const { data: petsData, isLoading: petsLoading } = useQuery({
    queryKey: ["pets", { limit: 1 }],
    queryFn: () => petApi.getAll({ limit: 1 }),
  });

  const { data: adoptions, isLoading: adoptionsLoading } = useQuery({
    queryKey: ["all-adoptions"],
    queryFn: () => adoptionApi.getAll(),
  });

  const totalPets = petsData?.total || 0;
  const totalAdoptions = adoptions?.length || 0;
  const pendingCount = adoptions?.filter((a) => a.status === "pending").length || 0;
  const approvedCount = adoptions?.filter((a) => a.status === "approved").length || 0;

  const isLoading = petsLoading || adoptionsLoading;

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="mt-1 text-muted-foreground">
          Overview of your pet adoption system
        </p>
      </div>

      {/* Stats */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <PawPrint className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-card-foreground">{totalPets}</p>
              <p className="text-xs text-muted-foreground">Total Pets</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
              <ClipboardList className="h-5 w-5 text-secondary-foreground" />
            </div>
            <div>
              <p className="text-2xl font-bold text-card-foreground">{totalAdoptions}</p>
              <p className="text-xs text-muted-foreground">Applications</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/15">
              <Clock className="h-5 w-5 text-warning-foreground" />
            </div>
            <div>
              <p className="text-2xl font-bold text-card-foreground">{pendingCount}</p>
              <p className="text-xs text-muted-foreground">Pending</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/15">
              <CheckCircle className="h-5 w-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold text-card-foreground">{approvedCount}</p>
              <p className="text-xs text-muted-foreground">Approved</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="group hover:shadow-md transition-shadow">
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <h3 className="font-semibold text-card-foreground">Manage Pets</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Create, edit, and delete pet listings
              </p>
            </div>
            <Button asChild size="sm" variant="outline">
              <Link href="/admin/pets" className="gap-1">
                Go <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="group hover:shadow-md transition-shadow">
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <h3 className="font-semibold text-card-foreground">
                Manage Adoptions
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Review and manage adoption applications
              </p>
            </div>
            <Button asChild size="sm" variant="outline">
              <Link href="/admin/adoptions" className="gap-1">
                Go <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
