import styles from "./About.module.css";


export const About = () => {
  return (
    <section className={styles.container} id="about">
      <div className={styles.content}>
        <p className={styles.description}>
            Hi everyone! My name is Caleb Hsu. I'm a third year undergraduate studying computer science at the University 
            of Washington. My interests lie in data-based decision-making and its application to human user-interface 
            technologies and autonomous systems. <br></br>
            
            In my free time, I like playing climbing, volleyball, playing guitar, and watching live band performances on Youtube that I'm too lazy to go to.
        </p>
      </div>
    </section>
  );
};