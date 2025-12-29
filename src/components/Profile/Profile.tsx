import styles from './Profile.module.css';

export const Profile = () => {
    return <section className={styles.container}>
        <img className={styles.pfp} src = {'/assets/pfp/pfp.png'} alt='profile picture'/>
        <div className= {styles.content}>
        <h1 className={styles.title}>
            Caleb Hsu
        </h1>
        <span className={styles.iconLinks}>
                <a href="mailto:iamcalebhsu@gmail.com">
                    <img src="/assets/contact/emailIcon.png" alt="Email icon" />
                </a>
                <a href="https://www.linkedin.com/in/caleb-hsu-0b6768214">
                    <img src="/assets/contact/linkedinIcon.png" alt="LinkedIn icon" />
                </a>
                <a href="https://github.com/Hashu-CH">
                    <img src="/assets/contact/githubIcon.png" alt="GitHub icon" />
                </a>
            </span>
        <a
        href="/assets/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.resume}
        >
            View Resume
        </a>
        </div>
    </section>
}