# Dog Data with TanStack Query

This project is a React app built with Vite that uses TanStack Query to fetch and display dog data from the Dog API. It shows a list of dog breeds, details for a selected breed, random dog facts, and dog groups. The app also handles loading, error, and success states using TanStack Query hooks. [web:1][web:58][web:9]

## Features

- Fetch all dog breeds from the Dog API. [web:9]
- Fetch details for one selected breed by ID. [web:9]
- Display dog facts from the facts endpoint. [web:58]
- Display dog groups from the groups endpoint. [web:58]
- Handle `isPending`, `isError`, and successful data rendering with TanStack Query. [web:1]

## How to Run

1. Open the project folder in the terminal. [web:21]
2. Install dependencies:

```bash
npm install
```

3. Install TanStack Query:

```bash
npm install @tanstack/react-query
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local Vite URL shown in the terminal, usually `http://localhost:5173`. [web:21]

## Tools Used

- React
- Vite [web:21]
- TanStack Query [web:1]
- Dog API [web:58]
