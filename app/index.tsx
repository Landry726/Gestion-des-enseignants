import EnseignantForm from "@/components/EnseignantForm";
import EnseignantItem from "@/components/EnseignantItem";
import StateChart from "@/components/StateChart";
import { useEnseignants } from "@/hooks/useEnseignants";
import { Enseignant } from "@/types";
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import "../global.css";
import Toast from "react-native-toast-message";

export default function App() {
  const {
    liste,
    chargement,
    erreur,
    ajouterEnseignant,
    modifierEnseignant,
    supprimerEnseignant,
    stats,
    chargerEnseignant,
  } = useEnseignants();

  const [showForm, setShowForm] = useState(false);
  const [selection, setSelection] = useState<Enseignant | null>(null);

  const handleSupprimer = (id: string, nom: string) => {
    Alert.alert(
      "Confirmer la suppression",
      `Voulez-vous vraiment supprimer ${nom} ?`,
      [
        { text: "Annuler", style: "cancel" },
        {
          text: "Supprimer",
          style: "destructive",
          onPress: () => supprimerEnseignant(id),
        },
      ],
    );
  };

  return (
    <>
      <StatusBar style="light" backgroundColor="#1d4ed8" />

      <ScrollView
        className="flex-1 bg-gray-50"
        contentContainerStyle={{ paddingBottom: 40 }}
        refreshControl={
          <RefreshControl
            refreshing={chargement}
            onRefresh={chargerEnseignant}
          />
        }
      >
        <View className="bg-blue-500 px-5 pt-14 pb-4 mb-5">
          <Text className="text-2xl font-bold text-white mb-2">
            Gestion Enseignants
          </Text>
          <View className="self-start bg-white/20 px-4 py-1 rounded-full">
            <Text className="text-white text-sm font-semibold">
              {liste.length} enseignant{liste.length > 1 ? "s" : ""} enregistré
              {liste.length > 1 ? "s" : ""}
            </Text>
          </View>
        </View>

        <View className="px-4">
          {erreur ? (
            <View className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4">
              <Text className="text-red-600 text-sm">{erreur}</Text>
            </View>
          ) : null}

          {!showForm && !selection ? (
            <TouchableOpacity
              className="bg-blue-600 rounded-2xl py-4 items-center mb-5"
              onPress={() => setShowForm(true)}
            >
              <Text className="text-white font-bold text-base">
                + Ajouter un enseignant
              </Text>
            </TouchableOpacity>
          ) : null}

          {showForm ? (
            <EnseignantForm
              onSubmit={async (data) => {
                await ajouterEnseignant(data);
                setShowForm(false);
              }}
              onCancel={() => setShowForm(false)}
            />
          ) : null}

          {selection ? (
            <EnseignantForm
              initial={selection}
              onSubmit={async (data) => {
                await modifierEnseignant(selection.id, data);
                setSelection(null);
              }}
              onCancel={() => setSelection(null)}
            />
          ) : null}

          {chargement && liste.length === 0 ? (
            <ActivityIndicator
              size="large"
              color="#3b82f6"
              style={{ marginTop: 40 }}
            />
          ) : (
            <View className="bg-white rounded-2xl border border-gray-200 overflow-hidden mb-5">
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                  backgroundColor: "#f9fafb",
                  borderBottomWidth: 0.5,
                  borderBottomColor: "#e5e7eb",
                }}
              >
                <Text
                  style={{
                    width: 55,
                    fontSize: 10,
                    fontWeight: "700",
                    color: "#9ca3af",
                    textAlign: "center",
                  }}
                >
                  N° Ens
                </Text>

                <Text
                  style={{
                    flex: 1,
                    fontSize: 10,
                    fontWeight: "700",
                    color: "#9ca3af",
                    paddingHorizontal: 4,
                  }}
                >
                  Nom
                </Text>

                <Text
                  style={{
                    width: 35,
                    fontSize: 10,
                    fontWeight: "700",
                    color: "#9ca3af",
                    textAlign: "left",
                  }}
                >
                  Hres
                </Text>

                <Text
                  style={{
                    width: 70,
                    fontSize: 10,
                    fontWeight: "700",
                    color: "#9ca3af",
                    textAlign: "right",
                  }}
                >
                  Salaire
                </Text>

                <Text
                  style={{
                    width: 60,
                    fontSize: 10,
                    fontWeight: "700",
                    color: "#9ca3af",
                    textAlign: "center",
                  }}
                >
                  Actions
                </Text>
              </View>

              <FlatList
                data={liste}
                keyExtractor={(e) => e.id.toString()}
                scrollEnabled={false}
                renderItem={({ item }) => (
                  <EnseignantItem
                    item={item}
                    onModifier={() => {
                      setShowForm(false);
                      setSelection(item);
                    }}
                    onSupprimer={() => handleSupprimer(item.id, item.nom)}
                  />
                )}
                ListEmptyComponent={
                  <View className="py-12 items-center">
                    <Text className="text-gray-800 text-base font-bold mb-1">
                      Aucun enseignant
                    </Text>
                    <Text className="text-gray-400 text-sm">
                      + Ajouter pour commencer
                    </Text>
                  </View>
                }
              />
            </View>
          )}

          {liste.length > 0 ? (
            <StateChart total={stats.total} min={stats.min} max={stats.max} />
          ) : null}
        </View>
      </ScrollView>

      <Toast />
    </>
  );
}
