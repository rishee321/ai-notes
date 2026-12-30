export async function saveNote(supabase, note) {
  const { data, error } = await supabase
    .from("notes")
    .insert({
      title: note.title,
      content: note.content,
      summary: note.summary,
      language: note.language,
      summary_length: note.length,
    })
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function getNotes(supabase) {
  const { data, error } = await supabase
    .from("notes")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}

export async function deleteNote(supabase, id) {
  const { error } = await supabase
    .from("notes")
    .delete()
    .eq("id", id);

  if (error) throw error;
}