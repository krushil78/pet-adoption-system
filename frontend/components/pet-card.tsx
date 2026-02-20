"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Pet } from "@/lib/api/pet.api";
import { Calendar, PawPrint } from "lucide-react";

interface PetCardProps {
  pet: Pet;
}

export function PetCard({ pet }: PetCardProps) {
  return (
    <Link href={`/pets/${pet._id}`}>
      <Card className="group overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          {pet.imageUrl ? (
            <img
              src={pet.imageUrl}
              alt={pet.name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <PawPrint className="h-16 w-16 text-muted-foreground/30" />
            </div>
          )}
          <Badge
            className={`absolute top-3 right-3 ${
              pet.status === "adopted"
                ? "bg-muted text-muted-foreground"
                : "bg-success text-success-foreground"
            }`}
          >
            {pet.status === "adopted" ? "Adopted" : "Available"}
          </Badge>
        </div>
        <CardContent className="p-4">
          <h3 className="text-lg font-semibold text-card-foreground">{pet.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {pet.breed} &middot; {pet.species}
          </p>
          <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {pet.age} {pet.age === 1 ? "year" : "years"} old
            </span>
            <span className="capitalize">{pet.gender}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
