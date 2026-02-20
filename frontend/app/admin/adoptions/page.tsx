"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adoptionApi, type Adoption } from "@/lib/api/adoption.api";
import { ProtectedRoute } from "@/components/protected-route";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import {
  Loader2,
  ClipboardList,
  CheckCircle,
  XCircle,
  Clock,
  Check,
  X,
} from "lucide-react";

export default function ManageAdoptionsPage() {
  return (
    <ProtectedRoute adminOnly>
      <ManageAdoptionsContent />
    </ProtectedRoute>
  );
}

function ManageAdoptionsContent() {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<string>("all");

  const { data: adoptions, isLoading } = useQuery({
    queryKey: ["all-adoptions"],
    queryFn: () => adoptionApi.getAll(),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: "approved" | "rejected" }) =>
      adoptionApi.updateStatus(id, status),
    onSuccess: (_, variables) => {
      toast.success(
        `Application ${variables.status === "approved" ? "approved" : "rejected"}`
      );
      queryClient.invalidateQueries({ queryKey: ["all-adoptions"] });
      queryClient.invalidateQueries({ queryKey: ["pets"] });
    },
    onError: () => toast.error("Failed to update application"),
  });

  const pending = adoptions?.filter((a) => a.status === "pending").length || 0;
  const approved = adoptions?.filter((a) => a.status === "approved").length || 0;
  const rejected = adoptions?.filter((a) => a.status === "rejected").length || 0;

  const filtered =
    filter === "all"
      ? adoptions
      : adoptions?.filter((a) => a.status === filter);

  const statCards = [
    {
      label: "All",
      value: adoptions?.length || 0,
      filter: "all",
      icon: ClipboardList,
      iconClass: "text-secondary-foreground",
      bgClass: "bg-secondary",
    },
    {
      label: "Pending",
      value: pending,
      filter: "pending",
      icon: Clock,
      iconClass: "text-warning-foreground",
      bgClass: "bg-warning/15",
    },
    {
      label: "Approved",
      value: approved,
      filter: "approved",
      icon: CheckCircle,
      iconClass: "text-success",
      bgClass: "bg-success/15",
    },
    {
      label: "Rejected",
      value: rejected,
      filter: "rejected",
      icon: XCircle,
      iconClass: "text-destructive",
      bgClass: "bg-destructive/15",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Manage Adoptions</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Review and manage adoption applications
        </p>
      </div>

      {/* Stat filter cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => (
          <button
            key={stat.filter}
            onClick={() => setFilter(stat.filter)}
            className="text-left"
          >
            <Card
              className={`transition-shadow hover:shadow-md ${
                filter === stat.filter ? "ring-2 ring-primary" : ""
              }`}
            >
              <CardContent className="flex items-center gap-4 p-5">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${stat.bgClass}`}
                >
                  <stat.icon className={`h-5 w-5 ${stat.iconClass}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-card-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          </button>
        ))}
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <ClipboardList className="h-5 w-5 text-primary" />
            Applications
            {filter !== "all" && (
              <span className="text-sm font-normal text-muted-foreground capitalize">
                - {filter}
              </span>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : !filtered?.length ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <ClipboardList className="mb-3 h-10 w-10 text-muted-foreground/40" />
              <p className="text-sm text-muted-foreground">
                No {filter === "all" ? "" : filter} applications found.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Pet</TableHead>
                    <TableHead>Applicant</TableHead>
                    <TableHead>Applied On</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((app: Adoption) => (
                    <TableRow key={app._id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          {app.pet?.imageUrl && (
                            <img
                              src={app.pet.imageUrl}
                              alt={app.pet.name}
                              className="h-8 w-8 rounded-md object-cover"
                            />
                          )}
                          <span className="font-medium text-foreground">
                            {app.pet?.name || "Unknown"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            {app.user?.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {app.user?.email}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(app.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={app.status} />
                      </TableCell>
                      <TableCell className="text-right">
                        {app.status === "pending" ? (
                          <div className="flex items-center justify-end gap-1">
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-8 gap-1 border-success/30 text-success hover:bg-success/10 hover:text-success"
                              onClick={() =>
                                updateMutation.mutate({
                                  id: app._id,
                                  status: "approved",
                                })
                              }
                              disabled={updateMutation.isPending}
                            >
                              <Check className="h-3.5 w-3.5" />
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-8 gap-1 border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive"
                              onClick={() =>
                                updateMutation.mutate({
                                  id: app._id,
                                  status: "rejected",
                                })
                              }
                              disabled={updateMutation.isPending}
                            >
                              <X className="h-3.5 w-3.5" />
                              Reject
                            </Button>
                          </div>
                        ) : (
                          <span className="text-xs text-muted-foreground">--</span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
