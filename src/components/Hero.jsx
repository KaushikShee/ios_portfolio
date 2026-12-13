import { Download } from 'lucide-react'
import RoleHeadline from './RoleHeadline'
import HeroColorTrail from './HeroColorTrail'

export default function Hero() {
    return (
        <>
            <section className="hero" id="home">
                <HeroColorTrail />
                <div className="wrap">
                    <div className="hero-copy">
                        <div className="intro">
                            <img src="/picc.png" alt="" width="44" height="44" />
                            Hi, I’m Kaushik Shee
                        </div>
                        <RoleHeadline />
                        <p>At Codilar, I use Swift, SwiftUI, and UIKit to build shopping apps for iPhone.</p>
                        <div className="actions">
                            <a href="#projects" className="button primary">Explore work</a>
                            <a href="/kaushik.pdf" download="Kaushik_Shee_Resume.pdf" className="button outline">
                                <Download size={18} aria-hidden="true" /> Download resume
                            </a>
                        </div>
                    </div>
                    <img className="studio" src="/developer-studio.jpg" width="1402" height="1122"
                        fetchPriority="high" alt="3D illustration of Kaushik coding with a mobile app preview on his monitor" />
                </div>
            </section>
            <div className="brands wrap">
                <p>Brands I’ve built apps for</p>
                <img className="veppy-logo" src="/veppy-codilar.png" alt="Veppy" />
                <img className="bateel-logo" src="/bateel.png" alt="Bateel" />
                <img className="marina-logo" src="/MHLOGO3.avif" alt="Marina Home" />
                <img className="binsina-logo" src="/BinSina_300x300-02.webp" alt="BinSina Pharmacy" />
            </div>
        </>
    )
}
