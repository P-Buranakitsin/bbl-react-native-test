import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { TodoType } from "@/app";
import Checkbox from "expo-checkbox";
import { Ionicons } from "@expo/vector-icons";

interface TodoItemProps {
  item: TodoType;
  onDelete: (id: string) => void;
  onDone: (id: string) => void;
}

export default function TodoItem({ item, onDelete, onDone }: TodoItemProps) {
  return (
    <View style={styles.todoContainer}>
      <View style={styles.todoInfoContainer}>
        <Checkbox
          value={item.completed}
          onValueChange={() => {
            onDone(item.id);
          }}
          color={item.completed ? "purple" : undefined}
          style={{ marginRight: 10 }}
        />
        <Text
          style={[
            styles.todoText,
            item.completed && {
              textDecorationLine: "line-through",
              color: "gray",
            },
          ]}
        >
          {item.title}
        </Text>
      </View>
      <TouchableOpacity
        onPress={() => {
          onDelete(item.id);
        }}
      >
        <Ionicons name="trash" size={24} color="red" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  todoContainer: {
    flex: 1,
    padding: 10,
    marginVertical: 5,
    flexDirection: "row",
  },
  todoInfoContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  todoText: {
    fontSize: 16,
  },
});
