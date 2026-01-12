import { supabase } from "./supabaseClient";

export const fetchTable = async (tableName) => {
  const { data, error } = await supabase
    .from(tableName)
    .select("*")
    
    console.log("API Call - fetchTable:", { tableName, data, error });
  if (error) {
    console.error(`Error fetching ${tableName}:`, error);
    return [];
  }
  console.log(`Fetched ${tableName}:`, data);

  return data;
};
