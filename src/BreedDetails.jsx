import { useQuery } from '@tanstack/react-query'

async function fetchBreedById(breedId) {
  const res = await fetch(`https://dogapi.dog/api/v2/breeds/${breedId}`)
  if (!res.ok) throw new Error('Failed to fetch breed details')
  return res.json()
}

export default function BreedDetails({ breedId }) {
  const { data, isPending, isError, error, isSuccess } = useQuery({
    queryKey: ['breed', breedId],
    queryFn: () => fetchBreedById(breedId),
    enabled: !!breedId,
  })

  if (!breedId) return <p>Select a breed to view details.</p>
  if (isPending) return <p>Loading breed details...</p>
  if (isError) return <p>Error loading breed details: {error.message}</p>

  const breed = data.data.attributes

  return (
    <section>
      <h2>{breed.name}</h2>
      {isSuccess && (
        <div>
          <p>{breed.description}</p>
          <p><strong>Life span:</strong> {breed.life?.min} - {breed.life?.max} years</p>
          <p><strong>Male weight:</strong> {breed.male_weight?.min} - {breed.male_weight?.max} kg</p>
          <p><strong>Female weight:</strong> {breed.female_weight?.min} - {breed.female_weight?.max} kg</p>
          <p><strong>Hypoallergenic:</strong> {breed.hypoallergenic ? 'Yes' : 'No'}</p>
        </div>
      )}
    </section>
  )
}