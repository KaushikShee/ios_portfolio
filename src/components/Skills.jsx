import { Smartphone, Layers, Database, Languages } from 'lucide-react'
import Reveal from './Reveal'

const groups = [
    [Smartphone, 'Native iOS', 'Swift, SwiftUI, UIKit, WKWebView, Xcode, Swift Package Manager and CocoaPods'],
    [Layers, 'Cross-platform apps', 'React Native, Expo, TypeScript, Zustand, MMKV and Reanimated'],
    [Database, 'Commerce and APIs', 'Magento 2, Apollo GraphQL, REST APIs and Firebase'],
    [Languages, 'Testing and localization', 'Jest, Sentry, i18next and Arabic right-to-left layouts'],
]

export default function Skills() {
    return (
        <section id="skills" className="expertise">
            <div className="wrap">
                <Reveal><h2>Technical expertise<span>.</span></h2></Reveal>
                <div className="skill-grid">
                    {groups.map(([Icon, title, skills], i) =>
                        <Reveal key={title} className="skill" delay={i * 0.05}>
                            <Icon aria-hidden="true" size={34} strokeWidth={1.6} />
                            <h3>{title}</h3>
                            <p>{skills}</p>
                        </Reveal>
                    )}
                </div>
            </div>
        </section>
    )
}
