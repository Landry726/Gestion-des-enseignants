import { View, Text, TouchableOpacity } from "react-native";
import { Enseignant } from "@/types";
import { Feather } from "@expo/vector-icons";

type Props = {
  item: Enseignant;
  onModifier: () => void;
  onSupprimer: () => void;
};

export default function EnseignantItem({
  item,
  onModifier,
  onSupprimer,
}: Props) {
  const salaire = item.nbheures * item.tauxhoraire;

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        borderBottomWidth: 0.5,
        borderBottomColor: "#f3f4f6",
        paddingHorizontal: 12,
        paddingVertical: 10,
        backgroundColor: "white",
      }}
    >
      <View style={{ width: 55, alignItems: "center" }}>
        <Text
          style={{
            fontSize: 10,
            fontWeight: "700",
            color: "#1d4ed8",
            backgroundColor: "#eff6ff",
            borderRadius: 99,
            paddingHorizontal: 6,
            paddingVertical: 2,
            overflow: "hidden",
          }}
        >
          {item.numens}
        </Text>
      </View>

      <View style={{ flex: 1, paddingHorizontal: 4 }}>
        <Text
          style={{
            fontSize: 12,
            fontWeight: "500",
            color: "#374151",
          }}
          numberOfLines={1}
        >
          {item.nom}
        </Text>
      </View>

      <View style={{ width: 35, alignItems: "flex-start" }}>
        <Text
          style={{
            fontSize: 10,
            color: "#9ca3af",
          }}
        >
          {item.nbheures}h
        </Text>
      </View>

      <View style={{ width: 70, alignItems: "flex-end" }}>
        <Text
          style={{
            fontSize: 11,
            fontWeight: "700",
            color: "#15803d",
          }}
        >
          {salaire.toLocaleString()} Ar
        </Text>
      </View>

      <View
        style={{
          width: 60,
          flexDirection: "row",
          justifyContent: "space-evenly",
          alignItems: "center",
        }}
      >
        <TouchableOpacity
          onPress={onModifier}
          hitSlop={8}
          style={{
            width: 28,
            height: 28,

            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Feather name="edit-3" size={15} color="#d97706" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onSupprimer}
          hitSlop={8}
          style={{
            width: 28,
            height: 28,

            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Feather name="trash-2" size={15} color="#ef4444" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
