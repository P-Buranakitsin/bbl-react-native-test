import {
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useHeaderHeight } from "@react-navigation/elements";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import TodoItem from "@/components/TodoItem";

export type TodoType = {
  id: string;
  title: string;
  completed: boolean;
};

export default function Index() {
  const headerHeight = useHeaderHeight();

  const todosData: TodoType[] = [
    { id: "1", title: "Learn React Native", completed: false },
    { id: "2", title: "Build a Todo App", completed: false },
    { id: "3", title: "Test the App", completed: false },
  ];

  const [todos, setTodos] = useState<TodoType[]>([]);
  const [oldTodos, setOldTodos] = useState<TodoType[]>([]);
  const [todoText, setTodoText] = useState<string>("");
  const [searchText, setSearchText] = useState<string>("");
  const [showClearAsyncStorage, setShowClearAsyncStorage] =
    useState<boolean>(false);

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      const todosString = await AsyncStorage.getItem("todos");
      if (todosString) {
        const todos = JSON.parse(todosString);
        setTodos(todos);
        setOldTodos(todos);
      } else {
        setTodos(todosData);
        setOldTodos(todosData);
      }
    } catch (error) {
      console.error("Failed to load todos:", error);
    }
  };

  const addTodo = async (text: string) => {
    try {
      const newTodo: TodoType = {
        id: Math.random().toString(),
        title: text,
        completed: false,
      };
      const updatedTodos = [newTodo, ...todos];
      setTodos(updatedTodos);
      setOldTodos(updatedTodos);
      await AsyncStorage.setItem("todos", JSON.stringify(updatedTodos));
      setTodoText("");
      Keyboard.dismiss();
    } catch (error) {
      console.error("Failed to add todo:", error);
    }
  };

  const deleteTodo = async (id: string) => {
    try {
      const updatedTodos = todos.filter((todo) => todo.id !== id);
      setTodos(updatedTodos);
      setOldTodos(updatedTodos);
      await AsyncStorage.setItem("todos", JSON.stringify(updatedTodos));
    } catch (error) {
      console.error("Failed to delete todo:", error);
    }
  };

  const handleDone = async (id: string) => {
    try {
      const updatedTodos = todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      );
      setTodos(updatedTodos);
      setOldTodos(updatedTodos);
      await AsyncStorage.setItem("todos", JSON.stringify(updatedTodos));
    } catch (error) {
      console.error("Failed to update todo:", error);
    }
  };

  const onSearch = (text: string) => {
    if (text === "") {
      setTodos(oldTodos);
      setSearchText("");
    } else {
      const filteredTodos = oldTodos.filter((todo) =>
        todo.title.toLowerCase().includes(text.toLowerCase())
      );
      setTodos(filteredTodos);
      setSearchText(text);
    }
  };

  const clearAsyncStorage = async () => {
    try {
      await AsyncStorage.clear();
      loadTodos();
    } catch (error) {
      console.error("Failed to clear async storage:", error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color="gray" />
        <TextInput
          placeholder="Search todos..."
          placeholderTextColor="gray"
          style={{ flex: 1 }}
          onChangeText={onSearch}
          autoCorrect={false}
          value={searchText}
        />
      </View>

      {showClearAsyncStorage && (
        <View>
          <TouchableOpacity
            onPress={() => {
              clearAsyncStorage();
            }}
          >
            <Text
              style={{ color: "red", textAlign: "center", marginBottom: 10 }}
            >
              Clear Async Storage
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {todos.length === 0 ? (
        <Text style={{ textAlign: "center", marginTop: 20, flex: 1 }}>
          No todos found
        </Text>
      ) : (
        <FlatList
          data={todos}
          keyExtractor={(item) => item.id}
          ItemSeparatorComponent={() => (
            <View style={{ height: 1, backgroundColor: "#e0e0e0" }} />
          )}
          renderItem={({ item }) => {
            return (
              <TodoItem item={item} onDelete={deleteTodo} onDone={handleDone} />
            );
          }}
        />
      )}

      <KeyboardAvoidingView
        style={styles.footer}
        behavior="padding"
        keyboardVerticalOffset={headerHeight + 10}
      >
        <View style={styles.footerContent}>
          <TextInput
            placeholder="Add a new todo..."
            placeholderTextColor="gray"
            autoCorrect={false}
            onChangeText={setTodoText}
            value={todoText}
            style={{ flex: 1 }}
          />
          <TouchableOpacity onPress={() => addTodo(todoText)}>
            <Ionicons name="add" size={24} color="black" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: "#f0f0f0",
  },
  searchBar: {
    backgroundColor: "#fff",
    paddingHorizontal: 10,
    borderRadius: 8,
    marginTop: 10,
    marginBottom: 30,
    fontSize: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  footer: {
    paddingVertical: 10,
  },
  footerContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 0,
    backgroundColor: "#fff",
    paddingHorizontal: 10,
    borderRadius: 8,
    marginBottom: 20,
  },
});
