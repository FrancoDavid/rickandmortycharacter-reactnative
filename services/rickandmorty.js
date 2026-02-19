export async function getCharacters() {
  try {
    const response = await fetch("https://rickandmortyapi.com/api/character");
    const data = response.json();

    return data;
  } catch (error) {
    console.error("Error fetching character data:", error);
    return null;
  }
}

export async function getCharacter({ id }) {
  try {
    const response = await fetch(
      "https://rickandmortyapi.com/api/character/" + id,
    );
    const data = response.json();

    return data;
  } catch (error) {
    console.error("Error fetching character data:", error);
    return null;
  }
}
