import Reveal from './Reveal'

export default function Experience() {
    return (
        <section id="experience">
            <Reveal className="history-row">
                <h2>Experience<span>.</span></h2>
                <div>
                    <p className="meta">2024 – Present</p>
                    <h3>iOS Developer</h3>
                    <a href="https://www.codilar.com/" target="_blank" rel="noopener noreferrer" className="employer">
                        <img src="/codilar.png" alt="Codilar Technologies Pvt Ltd" loading="lazy" />
                    </a>
                    <p>I work with designers, backend engineers and QA teams on mobile commerce apps. My native iOS work includes Firebase login, push notifications, subscriptions and loyalty programs.</p>
                    <p>From July to November 2026, I worked on Bateel’s iOS and Android app in React Native, building the gift builder, delivery address forms and order tracking.</p>
                    <a href="/kaushik.pdf" download="Kaushik_Shee_Resume.pdf" className="text-link">Download resume</a>
                </div>
            </Reveal>
        </section>
    )
}
