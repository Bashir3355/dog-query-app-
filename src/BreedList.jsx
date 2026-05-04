import { useQuery } from '@tanstack/react-query'

async function fetchBreeds() {
  const res = await fetch('https://dogapi.dog/api/v2/breeds?page[size]=1000')
  if (!res.ok) throw new Error('Failed to fetch breeds')
  return res.json()
}

export default function BreedList({ onSelectBreed }) {
  const { data, isPending, isError, error, isSuccess } = useQuery({
    queryKey: ['breeds'],
    queryFn: fetchBreeds,
  })

  if (isPending) return <p>Loading breeds...</p>
  if (isError) return <p>Error loading breeds: {error.message}</p>

  return (
    <section>
      <h2>Dog Breeds</h2>
      {isSuccess && (
        <ul>
          {data.data.map((breed) => (
            <li key={breed.id}>
              <button onClick={() => onSelectBreed(breed.id)}>
                {breed.attributes.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}