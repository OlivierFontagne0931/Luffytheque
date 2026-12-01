import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import type { luffytheque } from "../types/luffytheque";
import { toast } from "react-toastify";
import "./evolutionPage.css";

export default function EvolutionPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [luffytheque, setluffytheque] = useState<luffytheque | null>(null);

  useEffect(() => {
    async function fetchData() {
      const rawData = await fetch(`http://localhost:5174/luffyevolution/${id}`);
      const cleanData = (await rawData.json()) as luffytheque;
      setluffytheque(cleanData);
    }
    fetchData();
  }, [id]);

  const DeleteLuffytheque = async () => {
    if (confirm("Etes vous sur de vouloir supprimer cet article ?")) {
      await fetch(`http://localhost:5174/luffyevolution/${id}`, {
        method: "DELETE",
      });
      navigate("/");
      toast("Article supprimé avec succès !");
    }
    // sinon
    //   🤷
  };

  if (luffytheque === null) {
    return <p>Waiting for Luffythèque n°{id}...</p>;
  }

  return (
    <article className="evolution">
      <h2>
        {luffytheque.nom} (n°{id})<button onClick={DeleteLuffytheque}>X</button>
      </h2>
      <img src={luffytheque.image} alt={luffytheque.nom} />
      <p>{luffytheque.description}</p>
    </article>
  );
}
