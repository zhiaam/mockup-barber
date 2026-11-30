"use client";

import { supabase } from "./supabase.js";

const SESSION_KEY = "barber_auth_session";

export const getStoredUser = () => {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.error("Failed to read user session", e);
    return null;
  }
};

export const setStoredUser = (user) => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } catch (e) {
    console.error("Failed to save user session", e);
  }
};

export const clearStoredUser = () => {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch (e) {
    console.error("Failed to clear user session", e);
  }
};

export const authenticateStaff = async (email, password) => {
  const cleanEmail = (email || "").trim().toLowerCase();
  const cleanPass = (password || "").trim();

  // 1. Appointed primary admin account
  if (cleanEmail === "admin@gmail.com" && cleanPass === "12345678") {
    const adminUser = {
      id: "admin-primary-001",
      name: "Shop Administrator",
      email: "admin@gmail.com",
      role: "admin",
      phone: "+62 812-0000-0001",
    };
    setStoredUser(adminUser);
    return { success: true, user: adminUser };
  }

  // 2. Query Supabase employees table
  try {
    const { data, error } = await supabase
      .from("employees")
      .select("*")
      .ilike("email", cleanEmail)
      .eq("password", cleanPass)
      .maybeSingle();

    if (data) {
      const staffUser = {
        id: data.id,
        name: data.name,
        email: data.email,
        role: data.role || "employee",
        phone: data.phone,
      };
      setStoredUser(staffUser);
      return { success: true, user: staffUser };
    }

    if (error && error.code !== "PGRST116") {
      console.warn("Employees table lookup error:", error.message);
    }
  } catch (err) {
    console.warn("Could not query employees from Supabase:", err);
  }

  // 2.5 Check Local Storage employees (for dual persistence)
  if (typeof window !== "undefined") {
    try {
      const saved = localStorage.getItem("barber_custom_employees");
      if (saved) {
        const empList = JSON.parse(saved);
        const match = empList.find(
          (emp) =>
            (emp.email || "").toLowerCase() === cleanEmail &&
            emp.password === cleanPass
        );
        if (match) {
          const staffUser = {
            id: match.id,
            name: match.name,
            email: match.email,
            role: match.role || "employee",
            phone: match.phone,
          };
          setStoredUser(staffUser);
          return { success: true, user: staffUser };
        }
      }
    } catch (e) {
      console.warn("Local storage auth check error:", e);
    }
  }

  // 3. Fallback to Supabase Auth if created there
  try {
    const { data: authData, error: authErr } =
      await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password: cleanPass,
      });

    if (authData?.user && !authErr) {
      const authUser = {
        id: authData.user.id,
        name: authData.user.user_metadata?.name || "Staff Member",
        email: authData.user.email,
        role: cleanEmail.includes("admin") ? "admin" : "employee",
      };
      setStoredUser(authUser);
      return { success: true, user: authUser };
    }
  } catch (authErr) {
    console.warn("Supabase Auth fallback error:", authErr);
  }

  return {
    success: false,
    message: "Invalid email or password. Please verify your credentials.",
  };
};

export const logoutStaff = async () => {
  clearStoredUser();
  try {
    await supabase.auth.signOut();
  } catch (e) {
    // Ignore
  }
};
