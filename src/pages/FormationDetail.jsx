import { useEffect, useState } from "react"; //Utilisation de ces hooks pour stocker les données et contrôler le re-render
import { addParticipant, getformationById } from "../services/formation.service";
import { useParams } from "react-router";
import { toast } from "sonner";

export default function FormationDetail() {

    const { id } = useParams(); // récupère l'id depuis l'URL donc lit l'ID présent dans l'URL
    const [formation, setFormation] = useState(id);
    const [message, setMessage] = useState(""); // message de retour après envoi

    useEffect(() => {
        async function fetchFormation() {
            const data = await getformationById(id);

            setFormation(data);
        }
        fetchFormation();
    }, [id]);
    

    const handleSubmit = async (e) => {
        e.preventDefault(); // empêche le rechargement de la page
        const formData = new FormData(e.target); // récupère les données du formulaire
        const registerData = {
            email: formData.get("email"),
            newsletterAuthorized: formData.get("conditions") === "on"
        };

        try {
            await addParticipant(id, registerData); // envoie via Axios
            setMessage("Inscription envoyé !"); // message de confirmation
            e.target.reset(); // vide le formulaire après envoi
        } catch (error) {
            console.error(error);
            setMessage("Erreur lors de l'envoi de l'inscription");
        }

        toast("Inscription envoyée avec succès !");
    };
       if (!formation) {
        return <p>Chargement...</p>;
    }

    return (
        <main>
            <h2>{formation?.formation }</h2>
            <p>{formation?.description }</p>
            <img
                src={formation.imageUrl}
                alt={formation.formation}
                style={{ maxWidth: "400px" }}
            />

            <h3>Formulaire d'inscription</h3>
            <form onSubmit={handleSubmit}>
                <label> Email :</label>
                <input type="email" name="email" required />
                <br />

                <input type="checkbox" name="conditions" />
                <label> J'accepte la newsletter </label>
                <br />

                <button type="submit">Envoyer</button>
            </form>

            {message && <p>{message}</p>}


        </main>
    )

}