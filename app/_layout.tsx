import { Stack } from "expo-router";
import Toast from "react-native-toast-message";
export default function RootLayout() {
  return (
    <>
    <Stack>
      <Stack.Screen
        name="index"
        options={{ title: "Gestion des Enseignants", headerShown: false }}
      />
    </Stack>
    <Toast />
    </>
  );
}
