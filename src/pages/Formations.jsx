
import { useEffect, useState } from "react"; //Utilisation de ces hooks pour stocker les données et contrôler le re-render
import { getAllFormations } from "../services/formation.service"; //Lien avec axios, on utiliser le getAllDestinations
import { Link } from "react-router"; //Attention ne pas oublier de construire la route dynamique pour accéder à une destination via l'id!


export default function Formations() {

    const [formation, setFormation] = useState([]);

    useEffect(() => {
        async function fetchFormations() {
            const data = await getAllFormations();

            setFormation(data);
        }
        fetchFormations();
    }, []);

    return (
        <main>
            <h2>Formations</h2>
            <ul>
                {formation.map(f => (
                    <li key={f.id}>
                        <Link to={`/formation/${f.id}`}>
                            <h3>{f.formation}</h3>
                            <p>{f.shortDesc}</p>
                        </Link>
                    </li>))}
            </ul>

        </main>
    )
}

