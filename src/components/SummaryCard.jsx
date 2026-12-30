
import { Copy, Check, Sparkles } from "lucide-react";
import { useState } from "react";

import { copyText} from "../utils/copyText";
 function Summarycard({ summary}) {

    const [copied , setcopied] = useState(false);

    const handleCopy = async () => {
        try {
            await copyText(summary)
            setcopied(true)

            setTimeout(() => {
                setcopied(false)
            }, 2000)

        } catch {
            alert("unable  to copy text")
        }
 }

 return (

    <div className="summaery-card">
        <div className="summary-heading">

            <div>

                <Sparkles size={21} />
                <h3>Ai Genrated Summary</h3>
            </div>

            <button onClick={handleCopy} className="copy-btn">
                {copied ? <Check size={17} /> : <Copy size={17} />}

                {copied ? "Copied" : "Copy"}
            </button>
        </div>
        <div className="summary-content">
            {summary}
        </div>
    </div>

 )

}

export default Summarycard

 


