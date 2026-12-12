import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
    ['projects', 'Work'], ['about', 'About'], ['skills', 'Expertise'],
    ['experience', 'Experience'], ['education', 'Education'],
]

export default function Navbar() {
    const [open, setOpen] = useState(false)
    const [active, setActive] = useState('home')
    const toggle = useRef(null)
    const header = useRef(null)

    useEffect(() => {
        const sections = [...document.querySelectorAll('main section[id]')]
        const update = () => {
            const visible = sections.filter(el => el.getBoundingClientRect().top <= 150)
            const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
            setActive(atEnd ? 'contact' : visible.at(-1)?.id || 'home')
        }
        const onKey = event => {
            if (event.key === 'Escape' && open) {
                setOpen(false)
                toggle.current.focus()
            }
        }
        const onOutside = event => {
            if (!header.current.contains(event.target)) setOpen(false)
        }
        update()
        window.addEventListener('scroll', update, { passive: true })
        window.addEventListener('keydown', onKey)
        document.addEventListener('pointerdown', onOutside)
        return () => {
            window.removeEventListener('scroll', update)
            window.removeEventListener('keydown', onKey)
            document.removeEventListener('pointerdown', onOutside)
        }
    }, [open])

    return (
        <header ref={header} className={'masthead ' + (open ? 'expanded' : '')}
            onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}>
            <a href="#home" className="monogram" aria-label="Kaushik Shee, home" onClick={() => setOpen(false)}>KS<span>.</span></a>
            <button ref={toggle} aria-expanded={open} aria-controls="nav" aria-label={open ? 'Close menu' : 'Open menu'}
                className="menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
            <nav aria-label="Main" id="nav">
                {links.map(([id, name]) =>
                    <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}
                        onClick={() => setOpen(false)}>{name}</a>
                )}
            </nav>
            <a href="#contact" className="button primary connect" onClick={() => setOpen(false)}>Let’s talk</a>
        </header>
    )
}
