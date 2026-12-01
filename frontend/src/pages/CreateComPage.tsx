import type { SubmitEvent } from "react";

export default function CreateComPage() {
  const hSubmit = (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();
    const formData = new FormData(evt.target);
    const data = Object.fromEntries(formData);

    fetch("http://localhost:5174/luffyevolution", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  };

  return (
    <>
      <h1>Créer un nouveau commentaire</h1>
      <form onSubmit={hSubmit}>
        <label>
          Pseudo
          <input type="text" name="Pseudo" />
        </label>
        <label>
          Commentaire
          <textarea name="description"></textarea>
        </label>
        <button type="submit">Enregistrer</button>
      </form>
    </>
  );
}
