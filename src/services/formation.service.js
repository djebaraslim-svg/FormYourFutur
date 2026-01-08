import axios from 'axios';

const API_URL = "https://localhost:7159/api/Training"; //Lien webAPI -> DB

// Récupérer toutes les formations
export async function getAllFormations() {
    const { data } = await axios.get(API_URL);
    return data; // data = formations
}

// Récupérer une formation par ID
export async function getformationById(id) {
    const { data } = await axios.get(`${API_URL}/${id}`);
    return data;                                           // data = objet destination
}

export async function getParticipantsSessionById(id) {
    const { data } = await axios.get(`${API_URL}/${id}/participant`);
    return data;                                           // data = objet destination
}

export async function addParticipant(trainingSessionId, participantData) {
    // participantData = { email: "exemple@test.com", newsletterAuthorized: true }
    const { data } = await axios.post(
        `${API_URL}/${trainingSessionId}/participant`,participantData);
    return data; // Retourne l'objet créé par la Web API
}


