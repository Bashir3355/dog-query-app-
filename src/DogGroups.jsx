import { useQuery } from '@tanstack/react-query'

async function fetchGroups() {
  const res = await fetch('https://dogapi.dog/api/v2/groups')
  if (!res.ok) throw new Error('Failed to fetch groups')
  return res.json()
}

export default function DogGroups() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['groups'],
    queryFn: fetchGroups,
  })

  return (
    <section>
      <h2>Dog Groups</h2>
      {isPending && <p>Loading groups...</p>}
      {isError && <p>Error loading groups: {error.message}</p>}
      {data && (
        <ul>
          {data.data.map((group) => (
            <li key={group.id}>
              {group.attributes.name} ({group.relationships.breeds.data.length} breeds)
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}