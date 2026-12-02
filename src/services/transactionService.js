
import { supabase } from "./supabase";

// Get logged-in user's transactions
export async function getTransactions() {
  const { data, error } = await supabase
    .from("transactions")
    .select("*")
    .order("transaction_date", { ascending: false });

  if (error) throw error;

  return data || [];
}

// Add a transaction
export async function addTransaction(transaction) {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) throw userError;
  if (!user) throw new Error("Please log in first.");

  const { data, error } = await supabase
    .from("transactions")
    .insert({
      user_id: user.id,
      title: transaction.title,
      amount: Number(transaction.amount),
      type: transaction.type,
      category: transaction.category || "Other",
      transaction_date:
        transaction.transaction_date ||
        new Date().toISOString().slice(0, 10),
      notes: transaction.notes || "",
    })
    .select()
    .single();

  if (error) throw error;

  return data;
}

// Update a transaction
export async function updateTransaction(id, updates) {
  const { data, error } = await supabase
    .from("transactions")
    .update({
      title: updates.title,
      amount: Number(updates.amount),
      type: updates.type,
      category: updates.category,
      transaction_date: updates.transaction_date,
      notes: updates.notes || "",
    })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data;
}

// Delete a transaction
export async function deleteTransaction(id) {
  const { error } = await supabase
    .from("transactions")
    .delete()
    .eq("id", id);

  if (error) throw error;

  return true;
}

// Calculate income, expenses and balance
export function calculateSummary(transactions) {
  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + Number(item.amount), 0);

  const expenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + Number(item.amount), 0);

  return {
    income,
    expenses,
    balance: income - expenses,
  };
}
