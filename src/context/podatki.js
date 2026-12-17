import { createContext, useContext } from 'react'

export const PodatkiContext = createContext(null)

// Dostop do prijavljenega uporabnika in receptov iz katerekoli komponente.
export const usePodatki = () => useContext(PodatkiContext)
