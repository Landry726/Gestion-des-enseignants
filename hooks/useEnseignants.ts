import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { Enseignant } from "@/types";
import Toast from "react-native-toast-message";

export function useEnseignants() {
  const [liste, setListe] = useState<Enseignant[]>([]);
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState<String | null>(null);

  //SELECT DATA
  const chargerEnseignant = useCallback(async () => {
    setChargement(true);
    setErreur(null);
    const { data, error } = await supabase
      .from("enseignants")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setErreur(error.message);

      Toast.show({
        type: "error",
        text1: "Erreur de chargement",
        text2: error.message,
        position: "top",
      });
    } else {
      setListe(data ?? []);
    }
    setChargement(false);
  }, []);

  useEffect(() => {
    chargerEnseignant();
  }, [chargerEnseignant]);

  // ADD DATA
  const ajouterEnseignant = async (e: Omit<Enseignant, "id">) => {
    const { error } = await supabase.from("enseignants").insert(e);

    if (error) {
      Toast.show({
        type: "error",
        text1: "Erreur d'ajout",
        text2: error.message,
        position: "top",
      });
      throw new Error(error.message);
    }

    Toast.show({
      type: "success",
      text1: "Enseignant ajouté",
      text2: `${e.nom} a été ajouté avec succès`,
      position: "top",
    });

    await chargerEnseignant();
  };

  //UPDATE DATA
  const modifierEnseignant = async (id: string, e: Omit<Enseignant, "id">) => {
    const { error } = await supabase.from("enseignants").update(e).eq("id", id);

    if (error) {
      Toast.show({
        type: "error",
        text1: "Erreur de modification",
        text2: error.message,
        position: "top",
      });
      throw new Error(error.message);
    }

    Toast.show({
      type: "success",
      text1: "Enseignant modifié",
      text2: `${e.nom} a été modifié avec succès`,
      position: "top",
    });

    await chargerEnseignant();
  };
  //DELETE DATA
  const supprimerEnseignant = async (id: string) => {
    const nomEnseignant = liste.find((e) => e.id === id)?.nom ?? "Enseignant";

    const { error } = await supabase.from("enseignants").delete().eq("id", id);

    if (error) {
      Toast.show({
        type: "error",
        text1: "Erreur de suppression",
        text2: error.message,
        position: "top",
      });
      throw new Error(error.message);
    }

    Toast.show({
      type: "success",
      text1: "Enseignant supprimé",
      text2: `${nomEnseignant} a été supprimé`,
      position: "top",
    });

    await chargerEnseignant();
  };

  //STATISTIC DATA
  const salaire = liste.map((listes) => listes.nbheures * listes.tauxhoraire);
  const stats = {
    total: salaire.reduce((acc, val) => acc + val, 0),
    min: salaire.length ? Math.min(...salaire) : 0,
    max: salaire.length ? Math.max(...salaire) : 0,
  };

  return {
    liste,
    chargement,
    erreur,
    ajouterEnseignant,
    modifierEnseignant,
    supprimerEnseignant,
    stats,
    chargerEnseignant,
  };
}
