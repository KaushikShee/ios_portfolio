import { useState } from 'react'

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' })
    const [status, setStatus] = useState({ type: '', message: '' })
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsSubmitting(true)
        setStatus({ type: '', message: '' })

        try {
            // Using Web3Forms for email delivery (free service)
            // Get your access key at: https://web3forms.com/
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    access_key: 'a1f06128-4622-4067-b0a6-83c3e1ca0ced', // Replace with your Web3Forms access key
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                    subject: `Portfolio Contact from ${formData.name}`,
                }),
            })

            const result = await response.json()

            if (result.success) {
                setStatus({ type: 'success', message: 'Message sent successfully! I\'ll get back to you soon.' })
                setFormData({ name: '', email: '', message: '' })
            } else {
                throw new Error(result.message || 'Failed to send')
            }
        } catch {
            // Fallback to mailto if Web3Forms fails or not configured
            const { name, email, message } = formData
            const mailtoLink = `mailto:kaushikshee901@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`
            window.location.href = mailtoLink
            setStatus({ type: 'info', message: 'Opening your email client...' })
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
        // Clear status when user starts typing again
        if (status.message) {
            setStatus({ type: '', message: '' })
        }
    }

    return (
        <section id="contact" className="contact">
            <div className="wrap">
                <div>
                    <p className="availability">Available for work</p>
                    <h2>Let’s talk<span>.</span></h2>
                    <a className="email" href="mailto:kaushikshee901@gmail.com">kaushikshee901@gmail.com</a>
                    <div className="socials">
                        <a href="https://linkedin.com/in/kaushikshee" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                        <a href="https://github.com/kaushikshee" target="_blank" rel="noopener noreferrer">GitHub</a>
                    </div>
                </div>
                <form onSubmit={handleSubmit}>
                    <label>Your name<input name="name" autoComplete="name" required value={formData.name} onChange={handleChange} /></label>
                    <label>Email address<input type="email" name="email" autoComplete="email" required value={formData.email} onChange={handleChange} /></label>
                    <label>Message<textarea name="message" rows={4} required value={formData.message} onChange={handleChange} /></label>
                    <button type="submit" className="button primary" disabled={isSubmitting}>
                        {isSubmitting ? 'Sending…' : 'Send message'}
                    </button>
                    <p role="status">{status.message}</p>
                </form>
            </div>
        </section>
    )
}
