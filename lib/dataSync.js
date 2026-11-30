"use client";

import { supabase } from "./supabase.js";

// =========================================================================
// UNIVERSAL UUID GENERATOR (PostgreSQL UUID compatible)
// =========================================================================
export function generateUUID() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

// =========================================================================
// SEED & FALLBACK DATA WITH OFFICIAL SUPABASE UUIDs
// =========================================================================
export const fallbackProducts = [
  {
    id: "a9029496-226c-4c55-a42b-488933e18218",
    name: "Matte Clay Pomade",
    category: "Pomade",
    price: 24.0,
    image_url: "/assets/img/products/product1.jpg",
    featured: true,
    stock: 60,
    description: "Medium-to-high hold with a completely natural, reworkable matte finish.",
  },
  {
    id: "aa1112c2-83e3-4586-b1dd-adb864073d28",
    name: "Premium Hair Wax",
    category: "Pomade",
    price: 20.0,
    image_url: "/assets/img/products/product2.jpg",
    featured: false,
    stock: 45,
    description: "Versatile medium shine styling wax designed for structured or messy looks.",
  },
  {
    id: "373169c6-6cae-42a7-9f1a-129f3b0e49fd",
    name: "Beard Oil Classic",
    category: "Beard Care",
    price: 18.0,
    image_url: "/assets/img/products/product3.jpg",
    featured: true,
    stock: 80,
    description: "Nourishing botanical blend with cedarwood, argan oil, and vitamin E.",
  },
  {
    id: "59b5f4ea-63a0-413d-9cf2-6721615b0ad1",
    name: "Hair Shampoo",
    category: "Hair Care",
    price: 16.0,
    image_url: "/assets/img/products/product4.jpg",
    featured: false,
    stock: 50,
    description: "Daily invigorating scalp shampoo with tea tree oil and peppermint.",
  },
  {
    id: "9f8c31fc-f4a2-46cf-99bf-44fda4fcf0d8",
    name: "Professional Trimmer",
    category: "Tools",
    price: 75.0,
    image_url: "/assets/img/products/product5.jpg",
    featured: true,
    stock: 25,
    description: "Cordless ultra-precise zero-gap trimmer for surgical lines and fading.",
  },
  {
    id: "54b61f09-a0e8-4674-b12f-f7631cbed1f9",
    name: "Styling Comb Kit",
    category: "Tools",
    price: 14.0,
    image_url: "/assets/img/products/product6.jpg",
    featured: false,
    stock: 100,
    description: "Anti-static carbon fiber professional barber comb collection.",
  },
];

export const defaultServices = [
  {
    id: "0bc8dfab-653f-4e1f-a061-4e4351e0233f",
    name: "Classic Haircut",
    duration: "45 Min",
    price: 25.0,
    category: "Haircut",
    description: "Traditional precision cut tailored to your facial structure and hair type.",
  },
  {
    id: "3ad0c48d-17fa-4819-8b45-4be96dd33f4a",
    name: "Skin Fade",
    duration: "60 Min",
    price: 30.0,
    category: "Haircut",
    description: "Seamless taper fade with hot lather neck shave and finishing razor line.",
  },
  {
    id: "33496101-064b-4a19-a19b-eb36afcb6060",
    name: "Beard Trim",
    duration: "30 Min",
    price: 18.0,
    category: "Beard",
    description: "Sculpting, trimming, edging, and organic beard oil treatment.",
  },
  {
    id: "c94b02c7-ad4d-4195-ada7-eedf0b181cab",
    name: "Hair Wash & Styling",
    duration: "40 Min",
    price: 20.0,
    category: "Haircut",
    description: "Deep scalp cleanse, conditioning massage, blow-dry, and signature styling.",
  },
  {
    id: "3ede6e7f-ad53-441a-b8e5-d83ac1743b8b",
    name: "Hot Towel Shave",
    duration: "50 Min",
    price: 28.0,
    category: "Shave",
    description: "Traditional straight-razor shave with warm steam towels and soothing balms.",
  },
  {
    id: "64909972-13eb-45f5-a231-4c90212fed79",
    name: "Full Grooming Package",
    duration: "90 Min",
    price: 55.0,
    category: "Package",
    description: "Haircut, beard sculpt, hot towel facial massage, and wash & style.",
  },
];

export const defaultEmployees = [
  {
    id: "8c12a76b-3129-4d62-817d-9477b5d19a01",
    name: "Shop Administrator",
    email: "admin@gmail.com",
    role: "admin",
    phone: "+62 812-0000-0001",
    password: "••••••••",
    created_at: new Date().toISOString(),
  },
  {
    id: "9e34b87c-4230-4e73-928e-0588c6e20b02",
    name: "Michael (Master Barber)",
    email: "michael@barber.com",
    role: "employee",
    phone: "+62 812-0000-0002",
    password: "••••••••",
    created_at: new Date().toISOString(),
  },
  {
    id: "af45c98d-5341-4f84-a39f-1699d7f31c03",
    name: "Andrew (Senior Stylist)",
    email: "andrew@barber.com",
    role: "employee",
    phone: "+62 812-0000-0003",
    password: "••••••••",
    created_at: new Date().toISOString(),
  },
];

export const defaultAppointments = [
  {
    id: "apt-1",
    service_name: "Skin Fade",
    service_price: 30.0,
    barber_name: "Michael (Master Barber)",
    appointment_date: "2026-11-20",
    appointment_time: "10:00 AM",
    customer_name: "David Beckham",
    customer_email: "david@example.com",
    customer_phone: "+62 812-3456-7890",
    special_request: "Extra sharp edges, please.",
    status: "confirmed",
    created_at: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
  },
  {
    id: "apt-2",
    service_name: "Full Grooming Package",
    service_price: 55.0,
    barber_name: "Andrew (Senior Stylist)",
    appointment_date: "2026-11-21",
    appointment_time: "02:00 PM",
    customer_name: "Robert Downey",
    customer_email: "robert@example.com",
    customer_phone: "+62 813-9876-5432",
    special_request: "Hot towel beard treatment included.",
    status: "pending",
    created_at: new Date(Date.now() - 2 * 24 * 3600 * 1000).toISOString(),
  },
  {
    id: "apt-3",
    service_name: "Classic Haircut",
    service_price: 25.0,
    barber_name: "Michael (Master Barber)",
    appointment_date: "2026-11-18",
    appointment_time: "11:30 AM",
    customer_name: "Chris Evans",
    customer_email: "chris@example.com",
    customer_phone: "+62 811-2233-4455",
    special_request: "Gentleman comb over styling.",
    status: "completed",
    created_at: new Date(Date.now() - 3 * 24 * 3600 * 1000).toISOString(),
  },
];

export const defaultOrders = [
  {
    id: "ORD-928104",
    customer_name: "David Beckham",
    customer_email: "david@example.com",
    customer_phone: "+62 812-3456-7890",
    shipping_address: "Sudirman Central Business District Tower 2, Jakarta",
    payment_method: "Credit Card (Mock Payment)",
    subtotal: 48.0,
    shipping_fee: 5.0,
    total_amount: 53.0,
    status: "completed",
    notes: "Please leave at front desk reception.",
    items: [
      { id: "a9029496-226c-4c55-a42b-488933e18218", name: "Matte Clay Pomade", price: 24.0, quantity: 2 },
    ],
    created_at: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
  },
  {
    id: "ORD-719302",
    customer_name: "Alexander Pierce",
    customer_email: "alex@example.com",
    customer_phone: "+62 818-7788-9900",
    shipping_address: "Senopati No. 42, Kebayoran Baru, Jakarta Selatan",
    payment_method: "Bank Transfer (Mock Payment)",
    subtotal: 75.0,
    shipping_fee: 5.0,
    total_amount: 80.0,
    status: "processing",
    notes: "Urgent delivery needed.",
    items: [
      { id: "9f8c31fc-f4a2-46cf-99bf-44fda4fcf0d8", name: "Professional Trimmer", price: 75.0, quantity: 1 },
    ],
    created_at: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
  },
];

// Network timeout helper (4000ms for reliable cloud sync)
const DB_TIMEOUT_MS = 4000;

function withTimeout(promise, ms = DB_TIMEOUT_MS) {
  let timer;
  const timeoutPromise = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error("Database timeout")), ms);
  });
  return Promise.race([promise, timeoutPromise]).finally(() => clearTimeout(timer));
}

// Helper to check Supabase health
export async function checkSupabaseHealth() {
  try {
    const query = supabase.from("products").select("id").limit(1);
    const { error } = await withTimeout(query, 2500);
    return !error;
  } catch (e) {
    return false;
  }
}

// =========================================================================
// DELETION TRACKER (Prevents deleted items from resurrecting on refresh)
// =========================================================================
function getDeletedIds(collectionKey) {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(`barber_deleted_${collectionKey}`);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function addDeletedId(collectionKey, id) {
  if (typeof window === "undefined" || !id) return;
  try {
    const current = getDeletedIds(collectionKey);
    if (!current.includes(id)) {
      current.push(id);
      localStorage.setItem(`barber_deleted_${collectionKey}`, JSON.stringify(current));
    }
  } catch (e) {}
}

function removeDeletedId(collectionKey, id) {
  if (typeof window === "undefined" || !id) return;
  try {
    const current = getDeletedIds(collectionKey);
    const updated = current.filter((x) => x !== id);
    localStorage.setItem(`barber_deleted_${collectionKey}`, JSON.stringify(updated));
  } catch (e) {}
}

// =========================================================================
// BULLETPROOF SMART MERGE
// Guarantees local edits & additions are NEVER wiped out by stale cloud data!
// =========================================================================
function smartMerge(localList, remoteList, collectionKey) {
  const deletedIds = getDeletedIds(collectionKey);
  const result = [];
  const processedIds = new Set();

  // 1. Process local items first (local edits and additions take precedence)
  for (const localItem of localList) {
    if (!localItem || !localItem.id) continue;
    if (deletedIds.includes(localItem.id)) continue;

    // Match remote by ID or Name
    const remoteMatch = remoteList.find(
      (r) =>
        r &&
        (r.id === localItem.id ||
          (r.name && localItem.name && r.name.toLowerCase() === localItem.name.toLowerCase()))
    );

    if (localItem._locally_modified || localItem._locally_added) {
      // Local edit or addition: KEEP IT SAFE!
      if (remoteMatch && remoteMatch.id && remoteMatch.id !== localItem.id) {
        processedIds.add(remoteMatch.id);
      }
      result.push(localItem);
      processedIds.add(localItem.id);
    } else if (remoteMatch) {
      // Clean sync: merge properties with remote taking precedence for untouched fields
      result.push({ ...localItem, ...remoteMatch });
      processedIds.add(remoteMatch.id);
      processedIds.add(localItem.id);
    } else {
      // Local item not in remote, but not deleted
      result.push(localItem);
      processedIds.add(localItem.id);
    }
  }

  // 2. Add remote items not yet in local list and not deleted
  for (const remoteItem of remoteList) {
    if (!remoteItem || !remoteItem.id) continue;
    if (deletedIds.includes(remoteItem.id)) continue;
    if (!processedIds.has(remoteItem.id)) {
      result.push(remoteItem);
      processedIds.add(remoteItem.id);
    }
  }

  return result;
}

// =========================================================================
// SYNCHRONOUS INSTANT READS (0ms latency, guaranteed to never flicker or wipe)
// =========================================================================

export function getLocalProducts() {
  if (typeof window === "undefined") return fallbackProducts;
  try {
    const saved = localStorage.getItem("barber_custom_products");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
    localStorage.setItem("barber_custom_products", JSON.stringify(fallbackProducts));
  } catch (e) {}
  return fallbackProducts;
}

export function getLocalServices() {
  if (typeof window === "undefined") return defaultServices;
  try {
    const saved = localStorage.getItem("barber_custom_services");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
    localStorage.setItem("barber_custom_services", JSON.stringify(defaultServices));
  } catch (e) {}
  return defaultServices;
}

export function getLocalEmployees() {
  if (typeof window === "undefined") return defaultEmployees;
  try {
    const saved = localStorage.getItem("barber_custom_employees");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
    localStorage.setItem("barber_custom_employees", JSON.stringify(defaultEmployees));
  } catch (e) {}
  return defaultEmployees;
}

export function getLocalBookings() {
  if (typeof window === "undefined") return defaultAppointments;
  try {
    const saved = localStorage.getItem("barber_custom_appointments");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
    localStorage.setItem("barber_custom_appointments", JSON.stringify(defaultAppointments));
  } catch (e) {}
  return defaultAppointments;
}

export function getLocalOrders() {
  if (typeof window === "undefined") return defaultOrders;
  try {
    const saved = localStorage.getItem("barber_custom_orders");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
    localStorage.setItem("barber_custom_orders", JSON.stringify(defaultOrders));
  } catch (e) {}
  return defaultOrders;
}

// =========================================================================
// PRODUCTS CRUD (LOCAL-FIRST + SMART MERGE + SUPABASE SYNC)
// =========================================================================

export async function getProducts() {
  const localList = getLocalProducts();
  let products = localList;
  let supabaseConnected = false;

  try {
    const query = supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    const { data, error } = await withTimeout(query);

    if (!error && Array.isArray(data) && data.length > 0) {
      supabaseConnected = true;
      // Smart Merge preserves local edits and additions!
      const merged = smartMerge(localList, data, "products");
      products = merged;
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("barber_custom_products", JSON.stringify(merged));
        } catch (e) {}
      }
    }
  } catch (e) {
    supabaseConnected = false;
  }

  return { products, supabaseConnected };
}

export async function persistProduct(productPayload, isEditing, currentId) {
  const productId = isEditing ? currentId : generateUUID();
  const finalProduct = {
    id: productId,
    ...productPayload,
    _locally_modified: true,
    _locally_added: !isEditing,
    created_at: productPayload.created_at || new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  // Remove from deleted tracking if re-added
  removeDeletedId("products", productId);

  // 1. WRITE TO LOCAL STORAGE IMMEDIATELY
  if (typeof window !== "undefined") {
    try {
      const current = getLocalProducts();
      let updated;
      if (isEditing) {
        updated = current.map((p) => (p.id === currentId ? finalProduct : p));
      } else {
        updated = [finalProduct, ...current];
      }
      localStorage.setItem("barber_custom_products", JSON.stringify(updated));
    } catch (e) {
      console.warn("Local storage write notice:", e);
    }
  }

  // 2. Sync to Supabase in the background
  let syncedToSupabase = false;
  let supabaseError = null;

  // Clean payload for Supabase (remove internal flags)
  const cleanPayload = {
    name: productPayload.name,
    category: productPayload.category,
    price: Number(productPayload.price),
    image_url: productPayload.image_url,
    featured: !!productPayload.featured,
    stock: Number(productPayload.stock) || 0,
    description: productPayload.description || "",
  };

  try {
    if (isEditing) {
      const query = supabase
        .from("products")
        .update(cleanPayload)
        .eq("id", currentId)
        .select()
        .single();
      const { data, error } = await withTimeout(query);
      if (!error && data) {
        syncedToSupabase = true;
      } else if (error) {
        supabaseError = error.message;
      }
    } else {
      // Include id when inserting so local and remote IDs stay in sync
      const query = supabase
        .from("products")
        .insert([{ id: productId, ...cleanPayload }])
        .select()
        .single();
      const { data, error } = await withTimeout(query);
      if (!error && data) {
        syncedToSupabase = true;
      } else if (error) {
        supabaseError = error.message;
      }
    }
  } catch (err) {
    supabaseError = err.message;
  }

  return { finalProduct, syncedToSupabase, supabaseError };
}

export async function removeProduct(productId) {
  // 1. Track in deleted IDs so background fetch doesn't resurrect it
  addDeletedId("products", productId);

  // 2. DELETE FROM LOCAL STORAGE IMMEDIATELY
  if (typeof window !== "undefined") {
    try {
      const current = getLocalProducts();
      const updated = current.filter((p) => p.id !== productId);
      localStorage.setItem("barber_custom_products", JSON.stringify(updated));
    } catch (e) {}
  }

  // 3. Delete from Supabase
  let syncedToSupabase = false;
  try {
    const query = supabase.from("products").delete().eq("id", productId);
    const { error } = await withTimeout(query);
    if (!error) syncedToSupabase = true;
  } catch (e) {}

  return { syncedToSupabase };
}

// =========================================================================
// SERVICES CRUD (LOCAL-FIRST + SMART MERGE + SUPABASE SYNC)
// =========================================================================

export async function getServices() {
  const localList = getLocalServices();
  let services = localList;
  let supabaseConnected = false;

  try {
    const query = supabase
      .from("services")
      .select("*")
      .order("created_at", { ascending: true });

    const { data, error } = await withTimeout(query);

    if (!error && Array.isArray(data) && data.length > 0) {
      supabaseConnected = true;
      // Smart Merge preserves local edits and additions!
      const merged = smartMerge(localList, data, "services");
      services = merged;
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("barber_custom_services", JSON.stringify(merged));
        } catch (e) {}
      }
    }
  } catch (e) {
    supabaseConnected = false;
  }

  return { services, supabaseConnected };
}

export async function persistService(servicePayload, isEditing, currentId) {
  const serviceId = isEditing ? currentId : generateUUID();
  const finalService = {
    id: serviceId,
    ...servicePayload,
    _locally_modified: true,
    _locally_added: !isEditing,
    created_at: servicePayload.created_at || new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  // Remove from deleted tracking if re-added
  removeDeletedId("services", serviceId);

  // 1. Immediate Local Storage Write
  if (typeof window !== "undefined") {
    try {
      const current = getLocalServices();
      let updated;
      if (isEditing) {
        updated = current.map((s) => (s.id === currentId ? finalService : s));
      } else {
        updated = [...current, finalService];
      }
      localStorage.setItem("barber_custom_services", JSON.stringify(updated));
    } catch (e) {
      console.warn("Local storage write notice:", e);
    }
  }

  // 2. Clean payload for Supabase
  const cleanPayload = {
    name: servicePayload.name,
    duration: servicePayload.duration,
    price: Number(servicePayload.price),
    category: servicePayload.category || "Haircut",
    description: servicePayload.description || "",
  };

  let syncedToSupabase = false;
  let supabaseError = null;

  try {
    if (isEditing) {
      const query = supabase
        .from("services")
        .update(cleanPayload)
        .eq("id", currentId)
        .select()
        .single();
      const { data, error } = await withTimeout(query);
      if (!error && data) {
        syncedToSupabase = true;
      } else if (error) {
        supabaseError = error.message;
      }
    } else {
      const query = supabase
        .from("services")
        .insert([{ id: serviceId, ...cleanPayload }])
        .select()
        .single();
      const { data, error } = await withTimeout(query);
      if (!error && data) {
        syncedToSupabase = true;
      } else if (error) {
        supabaseError = error.message;
      }
    }
  } catch (err) {
    supabaseError = err.message;
  }

  return { finalService, syncedToSupabase, supabaseError };
}

export async function removeService(serviceId) {
  addDeletedId("services", serviceId);

  if (typeof window !== "undefined") {
    try {
      const current = getLocalServices();
      const updated = current.filter((s) => s.id !== serviceId);
      localStorage.setItem("barber_custom_services", JSON.stringify(updated));
    } catch (e) {}
  }

  let syncedToSupabase = false;
  try {
    const query = supabase.from("services").delete().eq("id", serviceId);
    const { error } = await withTimeout(query);
    if (!error) syncedToSupabase = true;
  } catch (e) {}

  return { syncedToSupabase };
}

// =========================================================================
// EMPLOYEES CRUD (LOCAL-FIRST + SMART MERGE + SUPABASE SYNC)
// =========================================================================

export async function getEmployees() {
  const localList = getLocalEmployees();
  let employees = localList;
  let supabaseConnected = false;

  try {
    const query = supabase
      .from("employees")
      .select("*")
      .order("created_at", { ascending: true });

    const { data, error } = await withTimeout(query);

    if (!error && Array.isArray(data) && data.length > 0) {
      supabaseConnected = true;
      const merged = smartMerge(localList, data, "employees");
      employees = merged;
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("barber_custom_employees", JSON.stringify(merged));
        } catch (e) {}
      }
    }
  } catch (e) {
    supabaseConnected = false;
  }

  return { employees, supabaseConnected };
}

export async function persistEmployee(empPayload, isEditing, currentId) {
  const empId = isEditing ? currentId : generateUUID();
  const finalEmployee = {
    id: empId,
    ...empPayload,
    _locally_modified: true,
    _locally_added: !isEditing,
    created_at: empPayload.created_at || new Date().toISOString(),
  };

  removeDeletedId("employees", empId);

  // 1. Immediate Local Storage Write
  if (typeof window !== "undefined") {
    try {
      const current = getLocalEmployees();
      let updated;
      if (isEditing) {
        updated = current.map((e) => (e.id === currentId ? finalEmployee : e));
      } else {
        updated = [...current, finalEmployee];
      }
      localStorage.setItem("barber_custom_employees", JSON.stringify(updated));
    } catch (e) {
      console.warn("Local storage write notice:", e);
    }
  }

  // 2. Clean payload for Supabase
  const cleanPayload = {
    name: empPayload.name,
    email: empPayload.email,
    role: empPayload.role || "employee",
    phone: empPayload.phone || "-",
  };
  if (empPayload.password && empPayload.password !== "••••••••") {
    cleanPayload.password = empPayload.password;
  }

  let syncedToSupabase = false;
  let supabaseError = null;

  try {
    if (isEditing) {
      const query = supabase
        .from("employees")
        .update(cleanPayload)
        .eq("id", currentId)
        .select()
        .single();
      const { data, error } = await withTimeout(query);
      if (!error && data) syncedToSupabase = true;
      else if (error) supabaseError = error.message;
    } else {
      const query = supabase
        .from("employees")
        .insert([{ id: empId, ...cleanPayload }])
        .select()
        .single();
      const { data, error } = await withTimeout(query);
      if (!error && data) syncedToSupabase = true;
      else if (error) supabaseError = error.message;
    }
  } catch (err) {
    supabaseError = err.message;
  }

  return { finalEmployee, syncedToSupabase, supabaseError };
}

export async function removeEmployee(empId) {
  addDeletedId("employees", empId);

  if (typeof window !== "undefined") {
    try {
      const current = getLocalEmployees();
      const updated = current.filter((e) => e.id !== empId);
      localStorage.setItem("barber_custom_employees", JSON.stringify(updated));
    } catch (e) {}
  }

  let syncedToSupabase = false;
  try {
    const query = supabase.from("employees").delete().eq("id", empId);
    const { error } = await withTimeout(query);
    if (!error) syncedToSupabase = true;
  } catch (e) {}

  return { syncedToSupabase };
}

// =========================================================================
// BOOKINGS / APPOINTMENTS (LOCAL-FIRST + SMART MERGE + SUPABASE SYNC)
// =========================================================================

export async function getBookings() {
  const localList = getLocalBookings();
  let bookings = localList;
  let supabaseConnected = false;

  try {
    const query = supabase
      .from("appointments")
      .select("*")
      .order("created_at", { ascending: false });

    const { data, error } = await withTimeout(query);

    if (!error && Array.isArray(data) && data.length > 0) {
      supabaseConnected = true;
      const merged = smartMerge(localList, data, "appointments");
      bookings = merged;
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("barber_custom_appointments", JSON.stringify(merged));
        } catch (e) {}
      }
    }
  } catch (e) {
    supabaseConnected = false;
  }

  return { bookings, supabaseConnected };
}

export async function persistBooking(bookingPayload) {
  const bookingId = generateUUID();
  const finalBooking = {
    id: bookingId,
    ...bookingPayload,
    _locally_added: true,
    created_at: new Date().toISOString(),
  };

  removeDeletedId("appointments", bookingId);

  if (typeof window !== "undefined") {
    try {
      const current = getLocalBookings();
      const updated = [finalBooking, ...current];
      localStorage.setItem("barber_custom_appointments", JSON.stringify(updated));
    } catch (e) {}
  }

  const cleanPayload = {
    service_name: bookingPayload.service_name,
    service_price: Number(bookingPayload.service_price),
    barber_name: bookingPayload.barber_name,
    appointment_date: bookingPayload.appointment_date,
    appointment_time: bookingPayload.appointment_time,
    customer_name: bookingPayload.customer_name,
    customer_email: bookingPayload.customer_email,
    customer_phone: bookingPayload.customer_phone,
    special_request: bookingPayload.special_request || "",
    status: bookingPayload.status || "pending",
  };

  let syncedToSupabase = false;
  try {
    const query = supabase
      .from("appointments")
      .insert([{ id: bookingId, ...cleanPayload }])
      .select()
      .single();
    const { data, error } = await withTimeout(query);
    if (!error && data) syncedToSupabase = true;
  } catch (e) {}

  return { finalBooking, syncedToSupabase };
}

export async function updateBookingStatus(bookingId, newStatus) {
  if (typeof window !== "undefined") {
    try {
      const current = getLocalBookings();
      const updated = current.map((b) =>
        b.id === bookingId ? { ...b, status: newStatus, _locally_modified: true } : b
      );
      localStorage.setItem("barber_custom_appointments", JSON.stringify(updated));
    } catch (e) {}
  }

  let syncedToSupabase = false;
  try {
    const query = supabase
      .from("appointments")
      .update({ status: newStatus })
      .eq("id", bookingId);
    const { error } = await withTimeout(query);
    if (!error) syncedToSupabase = true;
  } catch (e) {}

  return { syncedToSupabase };
}

export async function removeBooking(bookingId) {
  addDeletedId("appointments", bookingId);

  if (typeof window !== "undefined") {
    try {
      const current = getLocalBookings();
      const updated = current.filter((b) => b.id !== bookingId);
      localStorage.setItem("barber_custom_appointments", JSON.stringify(updated));
    } catch (e) {}
  }

  let syncedToSupabase = false;
  try {
    const query = supabase.from("appointments").delete().eq("id", bookingId);
    const { error } = await withTimeout(query);
    if (!error) syncedToSupabase = true;
  } catch (e) {}

  return { syncedToSupabase };
}

// =========================================================================
// ORDERS (LOCAL-FIRST + SMART MERGE + SUPABASE SYNC)
// =========================================================================

export async function getOrders() {
  const localList = getLocalOrders();
  let orders = localList;
  let supabaseConnected = false;

  try {
    const query = supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    const { data, error } = await withTimeout(query);

    if (!error && Array.isArray(data) && data.length > 0) {
      supabaseConnected = true;
      const merged = smartMerge(localList, data, "orders");
      orders = merged;
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("barber_custom_orders", JSON.stringify(merged));
        } catch (e) {}
      }
    }
  } catch (e) {
    supabaseConnected = false;
  }

  return { orders, supabaseConnected };
}

export async function persistOrder(orderPayload, items = []) {
  const orderId = `ORD-${Date.now().toString().slice(-6)}`;
  const finalOrder = {
    id: orderId,
    ...orderPayload,
    items,
    _locally_added: true,
    created_at: new Date().toISOString(),
  };

  removeDeletedId("orders", orderId);

  if (typeof window !== "undefined") {
    try {
      const current = getLocalOrders();
      const updated = [finalOrder, ...current];
      localStorage.setItem("barber_custom_orders", JSON.stringify(updated));
    } catch (e) {}
  }

  let syncedToSupabase = false;
  try {
    const query = supabase
      .from("orders")
      .insert([
        {
          customer_name: orderPayload.customer_name,
          customer_email: orderPayload.customer_email,
          customer_phone: orderPayload.customer_phone,
          shipping_address: orderPayload.shipping_address,
          payment_method: orderPayload.payment_method || "mock_card",
          subtotal: Number(orderPayload.subtotal),
          shipping_fee: Number(orderPayload.shipping_fee) || 10,
          total_amount: Number(orderPayload.total_amount),
          status: orderPayload.status || "pending",
          notes: orderPayload.notes || "",
          items: items,
        },
      ])
      .select()
      .single();
    const { data, error } = await withTimeout(query);
    if (!error && data) {
      syncedToSupabase = true;
      if (items.length > 0) {
        const orderItemsPayload = items.map((item) => ({
          order_id: data.id,
          product_name: item.name,
          price: item.price,
          quantity: item.quantity,
          image_url: item.image,
        }));
        await withTimeout(supabase.from("order_items").insert(orderItemsPayload));
      }
    }
  } catch (e) {}

  return { finalOrder, syncedToSupabase };
}

export async function updateOrderStatus(orderId, newStatus) {
  if (typeof window !== "undefined") {
    try {
      const current = getLocalOrders();
      const updated = current.map((o) =>
        o.id === orderId ? { ...o, status: newStatus, _locally_modified: true } : o
      );
      localStorage.setItem("barber_custom_orders", JSON.stringify(updated));
    } catch (e) {}
  }

  let syncedToSupabase = false;
  try {
    const query = supabase
      .from("orders")
      .update({ status: newStatus })
      .eq("id", orderId);
    const { error } = await withTimeout(query);
    if (!error) syncedToSupabase = true;
  } catch (e) {}

  return { syncedToSupabase };
}

export async function removeOrder(orderId) {
  addDeletedId("orders", orderId);

  if (typeof window !== "undefined") {
    try {
      const current = getLocalOrders();
      const updated = current.filter((o) => o.id !== orderId);
      localStorage.setItem("barber_custom_orders", JSON.stringify(updated));
    } catch (e) {}
  }

  let syncedToSupabase = false;
  try {
    const query = supabase.from("orders").delete().eq("id", orderId);
    const { error } = await withTimeout(query);
    if (!error) syncedToSupabase = true;
  } catch (e) {}

  return { syncedToSupabase };
}
