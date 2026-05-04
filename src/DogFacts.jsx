import { useQuery } from '@tanstack/react-query'

async function fetchFacts() {
  const res = await fetch('https://dogapi.dog/api/v2/facts?limit=3')
  if (!res.ok) throw new Error('Failed to fetch dog facts')
  return res.json()
}

export default function DogFacts() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['facts'],
    queryFn: fetchFacts,
  })

  return (
    <section>
      <h2>Dog Facts</h2>
      {isPending && <p>Loading facts...</p>}
      {isError && <p>Error loading facts: {error.message}</p>}
      {data && (
        <ul>
          {data.data.map((fact) => (
            <li key={fact.id}>{fact.attributes.body}</li>
          ))}
        </ul>
      )}
    </section>
  )
}