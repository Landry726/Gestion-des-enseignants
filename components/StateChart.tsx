import React from "react";
import { Dimensions, View, Text } from "react-native";
import { BarChart } from "react-native-gifted-charts";

type Props = {
  total: number;
  min: number;
  max: number;
};

export default function StateChart({ total, min, max }: Props) {
  const largeur = Dimensions.get("window").width - 64;

  const data = [
    { value: min, label: "Min", frontColor: "#f59e0b" },
    { value: max, label: "Max", frontColor: "#3b82f6" },
    { value: total, label: "Total", frontColor: "#10b981" },
  ];
  return (
    <View className="bg-white rounded-2xl p-4 border border-gray-200 mb-6">
      <Text className="text-base font-bold text-gray-700 mb-1">
        Statistique des salaires
      </Text>
      <Text className="text-xs text-gray-400 mb-4">
        Salaire = Nb heures * Taux horaire
      </Text>

      <BarChart
        data={data}
        width={largeur}
        height={100}
        barWidth={50}
        spacing={30}
        hideRules
        xAxisThickness={1}
        yAxisThickness={0}
        yAxisTextStyle={{ color: "#9ca3af", fontSize: 10 }}
        xAxisLabelTextStyle={{ color: "#6b7280", fontSize: 11 }}
        noOfSections={4}
        barBorderRadius={6}
      />

      <View className="flex-row justify-around mt-4 pt-4 border-t border-gray-100">
        <View className="items-center">
          <Text className="text-xs text-gray-400">Minimum</Text>
          <Text className="text-sm font-bold text-amber-600">
            {min.toLocaleString()} Ar
          </Text>
        </View>
        <View className="items-center">
          <Text className="text-xs text-gray-400">Maximum</Text>
          <Text className="text-sm font-bold text-blue-600">
            {max.toLocaleString()} Ar
          </Text>
        </View>
        <View className="item-center">
          <Text className="text-xs text-gray-400">Total</Text>
          <Text className="text-sm font-bold text-green-600">
            {total.toLocaleString()} Ar
          </Text>
        </View>
      </View>
    </View>
  );
}
