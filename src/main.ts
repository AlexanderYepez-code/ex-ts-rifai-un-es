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
// Funzione che ha typeguard cosi da valòidare cosa arriva durante la chiamata api 
function isRecipe(data: unknown): data is Recipe {
    if(data &&
        typeof data === "object" &&
        data !== null &&
        "id" in data &&
        typeof data.id === "number" &&
        "name" in data && 
        typeof data.name === "string" &&
        "userId" in data &&
        typeof data.userId === "number"

    ){
        return true
    }
    return false


}

async function getChefBirthday(id: number): Promise<string | null> {
  try {
    // Recupera la ricetta
    const recipeResponse = await fetch(`https://dummyjson.com/recipes/${id}`);
    // qui controlla se la chiamata è andata ok se no lancia un errore dentro try per far in modo che in catch venga preso e letto
    if (!recipeResponse.ok) {
      throw new Error("Errore nel recupero della ricetta");
    }
    // qui diamo il type unknown a data cosi typescript non ci da type any che toglie tutti i controlli di typescript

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