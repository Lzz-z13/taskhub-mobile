import {
  View,
  Text,
  Button,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { useState, useEffect } from "react";
import axios from "axios";

export default function UsuariosScreen({ navigation }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users").then((res) => {
      setUsers(res.data.slice(0, 20));
      setLoading(false);
    });
  }, []);

  if (loading)
    return (
      <ActivityIndicator style={{ flex: 1 }} size="large" color="#4f46e5" />
    );

  return (
    <>
    <Button title="Home" onPress={() => navigation.navigate("Home")} />
      <FlatList
        data={users}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View>
            <Text
              style={{
                width: "100%",
                flexDirection: "row",
                backgroundColor: "red",
              }}
            >
              Nome: {item.name}
            </Text>

            <Text
              style={{
                width: "100%",
                backgroundColor: "yellow",
              }}
            >
              E-mail: {item.email}
            </Text>

            <Text
              style={{
                width: "100%",
                backgroundColor: "green",
              }}
            >
              Cidade: {item.address.city}
            </Text>
          </View>
        )}
      />
    </>
  );
}

const styles = StyleSheet.create({
  users: { padding: 16, borderBottomWidth: 1, borderBottomColor: "#eee" },
});
