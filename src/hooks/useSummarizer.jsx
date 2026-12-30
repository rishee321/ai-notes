import { useState } from "react";
import { generateSummary } from "../services/gemini";

function useSummarizer() {
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const summarizeNotes = async (notes, language, length) => {
    if (!notes.trim()) {
      setError("Please enter your notes first.");
      return;
    }

    setLoading(true);
    setError("");
    setSummary("");

    try {
      const result = await generateSummary({
        notes,
        language,
        length,
      });

      setSummary(result || "No summary generated.");
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please check your API key and try again.");
    } finally {
      setLoading(false);
    }
  };

  return {
    summary,
    loading,
    error,
    summarizeNotes,
    setSummary,
  };
}

export default useSummarizer;