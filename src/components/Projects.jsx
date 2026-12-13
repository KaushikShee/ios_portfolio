import { useEffect, useRef, useState } from 'react'
import { Plus, X } from 'lucide-react'
import Reveal from './Reveal'

const projects = [
    {
        id: 'veppy',
        name: 'Veppy',
        platform: 'iOS',
        image: '/veppy-shopping.jpg',
        featured: true,
        tagline: 'A web storefront with native iOS sign-in',
        role: 'iOS Developer · Codilar',
        summary: 'Veppy is a UAE marketplace for fashion, beauty, electronics and home goods. I helped build its iOS app, combining the existing web storefront with native sign-in.',
        contributions: [
            'Used WKWebView to embed Veppy’s existing web app in a native iOS wrapper.',
            'Added native sign-in so shoppers could use their Google, Facebook or Apple account.',
            'Helped integrate analytics into the iOS app.',
        ],
        tech: 'WebKit (WKWebView), Google Sign-In, Facebook Login and Sign in with Apple',
        website: 'https://veppy.com/',
        store: 'https://apps.apple.com/ae/app/veppy/id1628509579',
    },
    {
        id: 'bateel-case-study',
        name: 'Bateel',
        platform: 'iOS & Android',
        image: '/gifting.jpg',
        tagline: 'Custom gifting and gourmet shopping',
        role: 'React Native Developer · Codilar · Jul–Nov 2026',
        summary: 'For Bateel International, I built a three-step gift builder that lets shoppers choose a box, size and fillings. The app checks the store’s catalog as they go, so shoppers only see combinations they can order.',
        highlights: [
            ['Custom gifting', 'I used Magento product settings to drive each step. Shoppers can follow a running summary, review fillings in the cart and open the builder directly from a shared link.'],
            ['Product discovery', 'I built the “What’s Inside” carousel, item details, review form and full-screen gallery. I also fixed flicker and stale images when shoppers switched product variants.'],
            ['Delivery addresses', 'I rendered each store’s address fields from its Magento settings. I added map search, postcode suggestions and delivery instructions, and kept the map pin in sync with address edits.'],
            ['Cart, checkout and orders', 'I added stock limits, free gifts and a progress bar for free delivery. After checkout, customers can track shipments, view invoices and store credit, and reorder.'],
            ['English and Arabic', 'I fixed right-to-left layouts for filters, search and forms, and added country-specific language and currency handling. Product links prompt shoppers before switching stores.'],
            ['Testing and UI quality', 'I translated Figma designs into reusable UI components, wrote Jest unit and component tests, and verified fixes in the iOS Simulator and Android Emulator.'],
        ],
        tech: 'React Native, Expo, TypeScript, Zustand, MMKV, Apollo GraphQL, Magento 2 (Adobe Commerce), FlashList, Reanimated, i18next, Sentry and Jest',
    },
    {
        id: 'marina-home',
        name: 'Marina Home',
        platform: 'iOS',
        image: '/interiors.jpg',
        tagline: 'Multilingual furniture shopping',
        role: 'iOS Developer · Codilar',
        summary: 'I worked on the native iOS shopping experience for Marina Home, helping customers browse furniture and home décor in their preferred language.',
        contributions: ['Built product detail screens in UIKit and connected them to the catalog through REST APIs.', 'Added multilingual support and integrated push notifications with Firebase.'],
        tech: 'Swift, UIKit, Firebase and REST APIs',
        store: 'https://apps.apple.com/us/app/marina-home/id6447933191',
    },
    {
        id: 'binsina-pharmacy',
        name: 'BinSina Pharmacy',
        platform: 'iOS',
        image: '/pharmacy.jpg',
        tagline: 'Pharmacy subscriptions and loyalty rewards',
        role: 'iOS Developer · Codilar',
        summary: 'I worked on subscriptions and loyalty membership in BinSina’s iOS pharmacy app, connecting account benefits to the shopping experience.',
        contributions: ['Developed membership enrollment and subscription features.', 'Built interfaces for member prices, a rewards wallet and loyalty points.'],
        tech: 'Swift, UIKit, Firebase and REST APIs',
        store: 'https://apps.apple.com/us/app/binsina/id1633403246',
    },
    {
        id: 'oddo-erp',
        name: 'ODDO ERP',
        platform: 'Internal iOS app',
        image: '/conference.jpg',
        tagline: 'Event management for internal teams',
        role: 'iOS Developer · Codilar',
        summary: 'As the sole SwiftUI developer on this internal app, I built tools for teams to capture information while managing events.',
        contributions: ['Built the event management interface in SwiftUI.', 'Integrated text recognition and audio recording so teams could capture both written and spoken information.'],
        tech: 'Swift, SwiftUI, Core ML and AVFoundation',
    },
]

function ProjectDetails({ project, onDismiss }) {
    const dialog = useRef(null)
    useEffect(() => {
        const element = dialog.current
        element.showModal()
        return () => element.close()
    }, [])

    return (
        <dialog ref={dialog} aria-labelledby="project-title"
            onCancel={onDismiss} onClick={event => { if (event.target === dialog.current) onDismiss() }}>
            <article>
                <header className="project-header">
                    <p className="meta">{project.role}</p>
                    <button type="button" className="close" aria-label="Close project" onClick={onDismiss}><X /></button>
                </header>
                <h2 id="project-title">{project.name}<span>.</span></h2>
                <p className="summary">{project.summary}</p>
                <h3>My contributions</h3>
                {project.highlights ? project.highlights.map(([title, copy], index) =>
                    <details key={title} open={index === 0} name="bateel">
                        <summary>{title}<Plus aria-hidden="true" size={20} /></summary>
                        <p>{copy}</p>
                    </details>
                ) : (
                    <ul>{project.contributions.map(item => <li key={item}>{item}</li>)}</ul>
                )}
                <h3>Technology</h3>
                <p>{project.tech}</p>
                {project.store && (
                    <div className="project-links">
                        <a href={project.store} className="button dark" target="_blank" rel="noopener noreferrer">View on the App Store</a>
                        {project.website && <a href={project.website} className="text-link" target="_blank" rel="noopener noreferrer">Visit {project.name}</a>}
                    </div>
                )}
            </article>
        </dialog>
    )
}

const fromHash = () => projects.find(project => '#' + project.id === window.location.hash)

export default function Projects() {
    const [selected, setSelected] = useState(fromHash)
    useEffect(() => {
        const sync = () => setSelected(fromHash())
        window.addEventListener('hashchange', sync)
        return () => window.removeEventListener('hashchange', sync)
    }, [])

    const dismiss = () => {
        window.history.replaceState(null, '', '#projects')
        setSelected(null)
        if (window.scrollY < 100) document.getElementById('projects').scrollIntoView()
    }

    return (
        <section id="projects" className="wrap work">
            <Reveal><h2>Selected work<span>.</span></h2></Reveal>
            <div className="cards">
                {projects.map((project, i) =>
                    <Reveal key={project.id} className={project.featured ? 'featured-project' : undefined}
                        delay={!project.featured && i % 2 === 0 ? 0.06 : 0}>
                        <a className="project" href={'#' + project.id} aria-haspopup="dialog">
                            <img src={project.image} loading="lazy" alt="" />
                            <span className="platform">{project.platform}</span>
                            <div>
                                <h3>{project.name}</h3>
                                <p>{project.tagline}</p>
                            </div>
                            <span className="plus"><Plus aria-hidden="true" /></span>
                        </a>
                    </Reveal>
                )}
            </div>
            {selected && <ProjectDetails project={selected} onDismiss={dismiss} />}
        </section>
    )
}
