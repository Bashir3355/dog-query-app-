import { useState } from 'react'
import BreedList from './BreedList'
import BreedDetails from './BreedDetails'
import DogFacts from './DogFacts'
import DogGroups from './DogGroups'

export default function App() {
  const [selectedBreedId, setSelectedBreedId] = useState('')

  return (
    <main className="container">
      <h1>Dog Query App</h1>
      <DogFacts />
      <BreedList onSelectBreed={setSelectedBreedId} />
      <BreedDetails breedId={selectedBreedId} />
      <DogGroups />
    </main>
  )
}