import { Enseignant } from "@/types";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type Props = {
  initial?: Enseignant;
  onSubmit: (data: Omit<Enseignant, "id">) => Promise<void>;
  onCancel?: () => void;
};

export default function EnseignantForm({ initial, onSubmit, onCancel }: Props) {
  const [numens, setNumens] = useState(initial?.numens ?? "");
  const [nom, setNom] = useState(initial?.nom ?? "");
  const [nbheures, setNbheures] = useState(String(initial?.nbheures ?? ""));
  const [tauxhoraire, setTauxhoraire] = useState(
    String(initial?.tauxhoraire ?? ""),
  );
  const [saving, setSaving] = useState(false);

  const valider = async () => {
    if (!numens.trim() || !nom.trim() || !nbheures || !tauxhoraire) {
      return Alert.alert("Champs manquant", "Tous les champs sont abligatoire");
    }

    const heures = Number(nbheures);
    const taux = Number(tauxhoraire);
    if (isNaN(heures) || isNaN(taux) || heures < 0 || taux < 0) {
      return Alert.alert(
        "Erreur",
        "Heures et taux doivent être nombre positifs",
      );
    }
    setSaving(true);
    try {
      await onSubmit({
        numens: numens.trim(),
        nom: nom.trim(),
        nbheures: heures,
        tauxhoraire: taux,
      });
    } catch (e: any) {
      Alert.alert("Erreur Supabase", e.message);
    }
    setSaving(false);
  };
  return (
    <View className="bg-white rounded-2xl p-5 border border-gray-200">
      {/* <Add name="person" size={24} color="#000" /> */}
      <Text className="text-base font-bold text-gray-700 mb-3">
        {initial ? "Modifier" : " + Ajouter"}
      </Text>

      <Text className="text-md text-gray-500 mb-1">Numéro Enseignant</Text>
      <TextInput
        className="border border-gray-300 rounded-xl px-4 py-3 mb-3  mt-1 text-sm"
        placeholder=" Ex : ENS001"
        value={numens}
        onChangeText={setNumens}
        autoCapitalize="characters"
      />

      <Text className="text-md text-gray-500 mb-1">Nom</Text>
      <TextInput
        className="border border-gray-300 rounded-xl px-4 py-3 mb-3 text-sm"
        placeholder="Ex: Jean Dupont"
        value={nom}
        onChangeText={setNom}
      />

      <View className="flex-row gap-3">
        <View className="flex-1">
          <Text className="text-md text-gray-500 mb-1">
            Nombre d&apos;heure
          </Text>
          <TextInput
            className="border border-gray-300 rounded-xl px-4 py-3 text-sm "
            placeholder="Ex: 40"
            value={nbheures}
            onChangeText={setNbheures}
            keyboardType="numeric"
          />
        </View>
        <View className="flex-1">
          <Text className="text-md text-gray-500 mb-1">Taux Horaire (Ar)</Text>
          <TextInput
            className="border border-gray-300 rounded-xl px-4 py-3 text-sm"
            placeholder="Ex: 5000"
            value={tauxhoraire}
            onChangeText={setTauxhoraire}
            keyboardType="numeric"
          />
        </View>
      </View>

      {nbheures &&
        tauxhoraire &&
        !isNaN(Number(nbheures)) &&
        !isNaN(Number(tauxhoraire)) && (
          <View className="mt-3 bg-green-50 rounded-xl px-4 py-2 border border-green-200">
            <Text className="text-green-700 text-sm text-center">
              Salaire estimé :{" "}
              <Text className="font-bold">
                {(Number(nbheures) * Number(tauxhoraire)).toLocaleString()} Ar
              </Text>
            </Text>
          </View>
        )}

      <TouchableOpacity
        className={`mt-4 rounded-xl py-3 items-center ${saving ? "bg-blue-300" : "bg-blue-600"}`}
        onPress={valider}
        disabled={saving}
      >
        {saving ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="text-white font-bold text-sm">
            {initial ? "Enregistrer les modification" : "Ajouter l'enseignant"}
          </Text>
        )}
      </TouchableOpacity>

      {onCancel && (
        <TouchableOpacity className="mt-2 py-2 items-center" onPress={onCancel}>
          <Text className="text-gray-400 text-sm">Annuler</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
