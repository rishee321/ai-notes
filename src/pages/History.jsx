import { useEffect, useState } from "react";
import { Trash2, FileText, Clock } from "lucide-react";

import useSupabase from "../hooks/useSupabase";

import {
  getNotes,
  deleteNote,
} from "../services/notesService";

function History() {
  const supabase = useSupabase();

  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!supabase) return;

    async function fetchNotes() {
      try {
        setLoading(true);
        setError("");

        const data = await getNotes(supabase);
        setNotes(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load your notes.");
      } finally {
        setLoading(false);
      }
    }

    fetchNotes();
  }, [supabase]);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (!confirmDelete) return;

    try {
      await deleteNote(supabase, id);

      setNotes((previousNotes) =>
        previousNotes.filter((note) => note.id !== id)
      );
    } catch (err) {
      console.error(err);
      setError("Unable to delete this note.");
    }
  };

  if (loading) {
    return <div className="history-page">Loading your notes...</div>;
  }

  return (
    <div className="history-page">
      <div className="page-heading">
        <h1>My Notes History</h1>
        <p>Access your previously saved AI summaries.</p>
      </div>

      {error && <p className="history-error">{error}</p>}

      {notes.length === 0 ? (
        <div className="empty-history">
          <FileText size={45} />

          <h3>No notes found</h3>

          <p>Your saved notes will appear here.</p>
        </div>
      ) : (
        <div className="history-list">
          {notes.map((note) => (
            <div className="history-card" key={note.id}>
              <div className="history-card-heading">
                <div className="history-title">
                  <FileText size={20} />

                  <h3>{note.title}</h3>
                </div>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(note.id)}
                  aria-label={`Delete ${note.title}`}
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <p className="history-summary">
                {note.summary}
              </p>

              <div className="history-meta">
                <span>{note.language}</span>

                <span>{note.summary_length}</span>

                <span>
                  <Clock size={14} />

                  {new Date(note.created_at).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default History;