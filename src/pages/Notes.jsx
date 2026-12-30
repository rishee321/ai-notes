import { useState } from "react";

import {
  Sparkles,
  Save,
} from "lucide-react";

import { toast } from "sonner";

import TextEditor from "../components/TextEditor";
import LanguageSelector from "../components/LanguageSelector";
import SummaryCard from "../components/SummaryCard";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

import useSummarizer from "../hooks/useSummarizer";
import useSupabase from "../hooks/useSupabase";

import { saveNote } from "../services/notesService";

function Notes() {
  // Form states
  const [notes, setNotes] = useState("");
  const [title, setTitle] = useState("");
  const [language, setLanguage] = useState("Hinglish");
  const [length, setLength] = useState("Medium");

  // Saving state
  const [saving, setSaving] = useState(false);

  // Supabase client
  const supabase = useSupabase();

  // Gemini custom hook
  const {
    summary,
    loading,
    error,
    summarizeNotes,
    setSummary,
  } = useSummarizer();

  // Generate AI Summary
  const handleSummarize = async () => {
    if (!notes.trim()) {
      toast.warning("Please enter your notes first.");
      return;
    }

    setSummary("");

    await summarizeNotes(notes, language, length);
  };

  // Save Notes to Supabase
  const handleSave = async () => {
    if (!supabase) {
      toast.error("Please login before saving notes.");
      return;
    }

    if (!summary) {
      toast.warning("Generate a summary first.");
      return;
    }

    setSaving(true);

    try {
      await saveNote(supabase, {
        title: title.trim() || "My Notes",
        content: notes,
        summary,
        language,
        length,
      });

      toast.success("Notes saved successfully!");

    } catch (err) {
      console.error("Save Notes Error:", err);

      toast.error("Unable to save notes.");

    } finally {
      setSaving(false);
    }
  };

  // Clear Notes
  const handleClear = () => {
    setNotes("");
    setTitle("");
    setSummary("");

    toast.info("Editor cleared!");
  };

  return (
    <div className="notes-page">

      {/* Page Heading */}

      <div className="page-heading">
        <h1>AI Notes Summarizer</h1>

        <p>
          Paste your notes and let AI create a smart summary.
        </p>
      </div>

      {/* Note Title */}

      <div className="title-input">
        <label>Note Title</label>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Example: React Hooks Notes"
        />
      </div>

      {/* Text Editor */}

      <TextEditor
        notes={notes}
        setNotes={setNotes}
        onClear={handleClear}
      />

      {/* Language Selector */}

      <LanguageSelector
        language={language}
        setLanguage={setLanguage}
        length={length}
        setLength={setLength}
      />

      {/* Generate Button */}

      <button
        className="generate-btn"
        onClick={handleSummarize}
        disabled={loading || !notes.trim()}
      >
        <Sparkles size={19} />

        {loading
          ? "Generating..."
          : "Generate Summary"}
      </button>

      {/* Error Message */}

      <ErrorMessage message={error} />

      {/* Loading */}

      {loading && <Loading />}

      {/* AI Summary */}

      {!loading && summary && (
        <>
          <SummaryCard summary={summary} />

          {/* Save Button */}

          <button
            className="save-btn"
            onClick={handleSave}
            disabled={saving}
          >
            <Save size={18} />

            {saving
              ? "Saving..."
              : "Save Notes"}
          </button>
        </>
      )}

    </div>
  );
}

export default Notes;