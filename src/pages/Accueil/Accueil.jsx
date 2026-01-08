import styles from './Accueil.module.css';


export default function Accueil() {
    return (
        <main className={styles.main}>
            <h2>Accueil</h2>
            <p>Votre vision, vos formations!</p>
            <img src="form-your-futur/src/assets/images/form-your-futur.jpg" alt="Bienvenue sur Form Your Futur" />
        </main>
    );


}