//note Context API  se no l'alternativa sarebbe passare le props a App e poie poi recuperarle nelle altre pagine
//!new

import { createContext, useState, useContext } from "react";
import initialTrips from "../data/trips";

const TripContext = createContext();

// Provider --> per  distribuire i dati
export const TripProvider = ({ children }) => {
  const [trips, setTrips] = useState(initialTrips);

  /** Funzione che aggiunge un viaggio all'array
   * ....
   *
   * @param {object} newTrip
   */
  const addTrip = (newTripData) => {
    const maxId =
      trips.length > 0 ? Math.max(...trips.map((trip) => trip.id)) : 0;

    // oggetto finale con l'ID incrementato
    const finalTrip = {
      ...newTripData,
      id: maxId + 1,
      participants: [], // un viaggio appena inserito sarà sempre vuoto
    };
    setTrips([...trips, newTrip]);
  };

  return (
    <TripContext.Provider value={{ trips, addTrip }}>
      {children}
    </TripContext.Provider>
  );
};

//^ Custom hook
export const useTrips = () => useContext(TripContext);
