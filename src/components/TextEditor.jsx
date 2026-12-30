import { FileText, Trash2 } from "lucide-react";

function TextEditor({ notes, setNotes, onClear }) {

    return (
        <div className="editor-card"
        >

            <div className="section-heading">
                <FileText size={20} />
                <h3>your notes</h3>
            </div>

            <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="place your study notes here....."
                rows={12}
            />

            <div className="editor-footer">
                <span>{notes.length} characters</span>

                <button className="clear-btn" onClick={onClear}>
                    <Trash2 size={16} /> Clear
                </button>
            </div>
        </div>

    )


}

export default TextEditor;
