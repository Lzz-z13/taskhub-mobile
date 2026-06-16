import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from "react-native";
import { useState } from "react";
import * as SecureStore from "expo-secure-store";
import api from "../services/api";

export default function CadastroScreen({ navigation }) {
  const [user, setUser] = useState({ nome: "", email: "", senha: "" });

  function handleChange(nome, value) {
    setUser({ ...user, [nome]: value });
  }

  async function handleCadastro() {
    try {
      const response = await api.postUser(user);
      await SecureStore.setItemAsync("token", response.data.token);
      console.log(response.data);
      Alert.alert("Sucesso", response.data.message);
      navigation.navigate("Login");
    } catch (error) {
      Alert.alert(error.response.data.error)
      console.log(error.response?.data)
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TaskHub - Cadastro</Text>
      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={user.nome}
        onChangeText={(v) => handleChange("nome", v)}
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="E-mail"
        value={user.email}
        onChangeText={(v) => handleChange("email", v)}
      />
       <TextInput
        style={styles.input}
        placeholder="Senha"
        value={user.senha}
        onChangeText={(v) => handleChange("senha", v)}
        secureTextEntry
      />
      <TouchableOpacity style={styles.button} onPress={handleCadastro}>
        <Text style={styles.buttonText}>Cadastrar</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate("Login")}>
        <Text style={styles.link}>Ja tem uma conta? Logue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 32,
    color: "#1a1a2e",
  },
  input: {
    width: "100%",
    height: 48,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 16,
    backgroundColor: "#fff",
  },
  button: {
    width: "100%",
    height: 48,
    backgroundColor: "#4f46e5",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  link: { color: "#4f46e5", marginTop: 8 },
});