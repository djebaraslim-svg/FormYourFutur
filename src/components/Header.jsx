import{Link} from 'react-router';
import styles from './Header.module.css'; 

export default function Header() {

    return (
        <header classeName={styles.header}>
            <h1 classeName={styles.title}>Bienvenue sur Form Your Futur</h1>
            <p classeName={styles.subtitle}> Envolez-vous vers de nouvelles horizons grâce à nos formation ! </p>


            <nav>
                <Link to="/" className={styles.navLink}>Accueil</Link>
                <Link to="/formation" className={styles.navLink}>Formations</Link>
                <Link to="/about" className={styles.navLink}>About</Link>
            </nav>

        </header>
    )






}