"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ExplorePage() {
  const [search, setSearch] = useState("");
  const router = useRouter();

  function handleSearch() {
    if (search !== "") {
      router.push("/profile/" + search);
    }
  }

  return (
    <main>
      <h1>Explore</h1>
      <Link href={"/"}>Home</Link>
      <input
        value={search}
        placeholder="Search for a user"
        onChange={(e) => setSearch(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
    </main>
  );
}
