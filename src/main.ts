type Recipe = {
  id: number;
  name: string;
  userId: number;
};

type User = {
  id: number;
  firstName: string;
  lastName: string;
  birthDate: string;
};
function isRecipe(data: any): data is Recipe {
  return (
    typeof data === "object" &&
    data !== null &&
    typeof data.id === "number" &&
    typeof data.name === "string" &&
    typeof data.userId === "number"
  );
}

async function getChefBirthday(id: number): Promise<string | null> {
  try {
    // Recupera la ricetta
    const recipeResponse = await fetch(`https://dummyjson.com/recipes/${id}`);

    if (!recipeResponse.ok) {
      throw new Error("Errore nel recupero della ricetta");
    }

    const data: unknown = await recipeResponse.json();
    if(!isRecipe(data)){
        throw new Error("la struttura della ricetta non è valida")
    }

    // Estrae userId
    const userId = data.userId;

    // Recupera i dati dello chef
    const userResponse = await fetch(`https://dummyjson.com/users/${userId}`);

    if (!userResponse.ok) {
      throw new Error("Errore nel recupero dello chef");
    }

    const user: User = await userResponse.json();

    // Restituisce la data di nascita
    return user.birthDate;

  } catch (error) {
    console.error("Errore:", error);
    return null;
  }
}

// Esempio di utilizzo
getChefBirthday(1)
  .then(birthday => {
    console.log("Data di nascita dello chef:", birthday);
  });