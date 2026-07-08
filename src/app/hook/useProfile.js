"use client";

import { useEffect, useState } from "react";

const defaultUser = {
  id: "demo-user",
  nama: "Admin MEJIKU",
  umur: "8",
  kelas: "3 SD",
  fokus_belajar: "Literasi, Numerasi",
  jenis_kelamin: "Laki-laki",
  avatar_url: "",
  no_hp: "08123456789",
  email: "admin@mejiku.com",
  interests: [],
};

export function useProfile() {
  const [user, setUserState] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("mejiku_user");

    if (savedUser) {
      setUserState(JSON.parse(savedUser));
    } else {
      setUserState(defaultUser);
      localStorage.setItem("mejiku_user", JSON.stringify(defaultUser));
    }

    setLoading(false);
  }, []);

  const setUser = async (form) => {
    const updatedUser = {
      ...user,
      ...form,
      umur: form.umur || "",
      nama: form.nama || "",
      kelas: form.kelas || "",
      fokus_belajar: form.fokus_belajar || "",
      jenis_kelamin: form.jenis_kelamin || "",
      avatar_url: form.avatar_url || "",
      no_hp: form.no_hp || "",
      email: form.email || "",
      interests: form.interests || [],
    };

    setUserState(updatedUser);
    localStorage.setItem("mejiku_user", JSON.stringify(updatedUser));
  };

  return { user, setUser, loading };
}