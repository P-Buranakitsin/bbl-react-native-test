import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Drawer } from "expo-router/drawer";
import { Image, TouchableOpacity } from "react-native";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        screenOptions={{
          headerStyle: {
            backgroundColor: "#f0f0f0",
          },
          headerTintColor: "purple",
          drawerActiveTintColor: "purple",
          drawerLabelStyle: { fontSize: 18 },
          headerRight: () => (
            <TouchableOpacity
              onPress={() => alert("This is a button!")}
              style={{ marginRight: 10 }}
            >
              <Image
                source={{
                  uri: "https://randomuser.me/api/portraits/men/1.jpg",
                }}
                style={{ width: 35, height: 35, borderRadius: 17.5 }}
              />
            </TouchableOpacity>
          ),
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            headerShown: true,
            title: "To-Do List",
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}
