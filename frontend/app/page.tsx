"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { petApi, type PetFilters } from "@/lib/api/pet.api";
import { PetCard } from "@/components/pet-card";
import { PetPagination } from "@/components/pet-pagination";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, PawPrint, Loader2, AlertCircle } from "lucide-react";

const SPECIES_OPTIONS = ["All", "Dog", "Cat", "Bird", "Rabbit", "Other"];

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [species, setSpecies] = useState("");
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");

  const filters: PetFilters = {
    search: search || undefined,
    species: species || undefined,
    page,
    limit: 6,
  };

  const {
    data,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["pets", filters],
    queryFn: () => petApi.getAll(filters),
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearch(searchInput);
    setPage(1);
  };

  const handleSpeciesFilter = (s: string) => {
    setSpecies(s === "All" ? "" : s.toLowerCase());
    setPage(1);
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-primary/5 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center">
          <div className="mx-auto max-w-2xl">
            <div className="mb-4 flex items-center justify-center gap-2">
              <PawPrint className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Find Your New Best Friend
            </h1>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">
              Browse our available pets, apply to adopt, and give a loving animal a forever home.
            </p>

            {/* Search */}
            <form
              onSubmit={handleSearch}
              className="mx-auto mt-8 flex max-w-lg gap-2"
            >
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by name or breed..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button type="submit">Search</Button>
            </form>
          </div>
        </div>
      </section>

      {/* Filters + Grid */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        {/* Species filter */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm font-medium text-foreground">Filter:</span>
          {SPECIES_OPTIONS.map((s) => {
            const active =
              (s === "All" && !species) || s.toLowerCase() === species;
            return (
              <Button
                key={s}
                variant={active ? "default" : "outline"}
                size="sm"
                onClick={() => handleSpeciesFilter(s)}
              >
                {s}
              </Button>
            );
          })}
          {search && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearch("");
                setSearchInput("");
                setPage(1);
              }}
              className="text-muted-foreground"
            >
              Clear search
            </Button>
          )}
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="flex min-h-[40vh] items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : isError ? (
          <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3 text-center">
            <AlertCircle className="h-12 w-12 text-destructive" />
            <h2 className="text-lg font-semibold text-foreground">
              Unable to load pets
            </h2>
            <p className="text-sm text-muted-foreground">
              Make sure the backend server is running at the configured API URL.
            </p>
          </div>
        ) : data?.pets?.length === 0 ? (
          <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3 text-center">
            <PawPrint className="h-12 w-12 text-muted-foreground/40" />
            <h2 className="text-lg font-semibold text-foreground">
              No pets found
            </h2>
            <p className="text-sm text-muted-foreground">
              Try adjusting your search or filters.
            </p>
          </div>
        ) : (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data?.pets.map((pet) => (
                <PetCard key={pet._id} pet={pet} />
              ))}
            </div>
            {data && (
              <div className="mt-10">
                <PetPagination
                  currentPage={data.currentPage}
                  totalPages={data.totalPages}
                  onPageChange={setPage}
                />
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
