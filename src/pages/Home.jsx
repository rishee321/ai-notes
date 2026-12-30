import { ArrowRight, Sparkles, WandSparkles } from "lucide-react"
import { Link } from "react-router-dom"

function Home() {
    return (
        <main className="home-page">
            <section className="hero-section">
                <div className="hero-copy">
                    <div className="eyebrow">
                        <Sparkles size={15} />
                        AI-powered study companion
                    </div>
                    <h1>
                        Turn long notes into
                        <span> clear ideas.</span>
                    </h1>
                    <p className="hero-description">
                        Summarize lectures, articles, and messy study notes into crisp,
                        memorable points in seconds.
                    </p>
                    <Link className="primary-button" to="/notes">
                        Start summarizing
                        <ArrowRight size={18} />
                    </Link>
                </div>

                <div className="hero-art" aria-hidden="true">
                    <div className="orbit orbit-one"></div>
                    <div className="orbit orbit-two"></div>
                    <div className="floating-card note-card">
                        <div className="card-label">Source notes</div>
                        <div className="text-line line-one"></div>
                        <div className="text-line line-two"></div>
                        <div className="text-line line-three"></div>
                        <div className="text-line line-four"></div>
                    </div>
                    <div className="floating-card summary-card-preview">
                        <div className="spark-icon"><WandSparkles size={19} /></div>
                        <div className="card-label">Key summary</div>
                        <div className="summary-pills">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                    <div className="glow-dot dot-one"></div>
                    <div className="glow-dot dot-two"></div>
                </div>
            </section>
        </main>
    )
}

export default Home