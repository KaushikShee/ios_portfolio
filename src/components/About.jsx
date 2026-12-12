import Reveal from './Reveal'

export default function About() {
    return (
        <section className="bio" id="about">
            <Reveal className="wrap profile">
                <img src="/picc.png" alt="Kaushik Shee" loading="lazy" width="800" height="800" />
                <div>
                    <h2>About me<span>.</span></h2>
                    <p>I’m Kaushik, a mobile developer based in Howrah, India. I build native iOS apps in Swift and use React Native to bring the same features to Android.</p>
                    <p>I like working on the small details that make shopping easier. On Bateel, that meant keeping a gift selection visible through checkout and making sure the layout worked just as well in Arabic as it did in English.</p>
                    <dl className="facts">
                        <div><dt>Apps deployed</dt><dd>5+</dd></div>
                        <div><dt>Technologies</dt><dd>10+</dd></div>
                        <div><dt>Years learning</dt><dd>3+</dd></div>
                    </dl>
                </div>
            </Reveal>
        </section>
    )
}
