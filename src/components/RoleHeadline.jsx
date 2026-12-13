import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

const roles = [
    { lines: ['Native iOS', 'Developer'], hold: 4500 },
    { lines: ['A Problem', 'Solver'], hold: 2400 },
    { lines: ['An Engineer'], hold: 2400 },
]

function randomGlyph(letter) {
    const glyphs = 'ilI'.includes(letter) ? '|!i:/' : 'abcdefknrsxyz01<>/#{}'
    return glyphs[Math.floor(Math.random() * glyphs.length)]
}

export default function RoleHeadline() {
    const heading = useRef(null)
    const visible = useInView(heading)
    const reducedMotion = useReducedMotion()
    const [frame, setFrame] = useState({ role: 0, glyphs: [] })

    useEffect(() => {
        if (!visible || reducedMotion) return

        let role = 0
        let timer
        function advance() {
            role = (role + 1) % roles.length
            const letters = roles[role].lines.join('').split('')
            // Shuffle briefly, then reveal the new title from left to right.
            let revealed = -3
            function tick() {
                const glyphs = letters.map((letter, i) =>
                    i < revealed || letter === ' ' ? undefined : randomGlyph(letter)
                )
                setFrame({ role, glyphs })
                timer = revealed++ < letters.length
                    ? setTimeout(tick, 42)
                    : setTimeout(advance, roles[role].hold)
            }
            tick()
        }

        setFrame({ role: 0, glyphs: [] })
        timer = setTimeout(advance, roles[0].hold)
        return () => clearTimeout(timer)
    }, [visible, reducedMotion])

    const lines = roles[reducedMotion ? 0 : frame.role].lines
    let offset = 0
    return (
        <h1 ref={heading} className="role" aria-label="Native iOS Developer">
            {lines.map((line, row) => (
                <span className="role-line" key={row} aria-hidden="true">
                    {line.split('').map((letter, i) => (
                        <span key={i} data-glyph={reducedMotion ? undefined : frame.glyphs[offset++]}>{letter}</span>
                    ))}
                    {row === lines.length - 1 && <span className="role-end">.</span>}
                </span>
            ))}
        </h1>
    )
}
