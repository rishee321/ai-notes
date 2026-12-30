import { LoaderCircle } from "lucide-react";

function Loading() {

    return (
        <div className="loading-container">
        
        <LoaderCircle className="spin" size ={30} />

        <p>Ai is genreting summary</p>
        
        
        </div>
    
)

}

export default LoaderCircle