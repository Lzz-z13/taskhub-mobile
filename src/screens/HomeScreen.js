import { Button, View, Text } from "react-native";
import {useEffect, useState} from "react";
import * as SecureStore from "expo-secure-store";

export default function HomeScreen({ navigation }) {
  const [nome, setNome] = useState("");

  useEffect(() => {
     getSecureData();
  }, [])
  
  const getSecureData = async ( ) => {
    const value = await SecureStore.getItemAsync("nome")
    setNome(value);
  }

  async function handleLogout() {
    await SecureStore.deleteItemAsync("token");
    navigation.reset({
        index: 0,
        routes: [{name: "Login"}],
    })
  }

  return (
    <View>
      <Text>Bem-vindo ao TaskHub!</Text>

      <Button
        title="Tarefas"
        onPress={() => navigation.navigate("Tarefas")}
      />
      <Button
        title="Usuários"
        onPress={() => navigation.navigate("Usuarios")}
      />
      <Button
        title="Posts"
        onPress={() => navigation.navigate("CadastroIngresso")}
      />
      <Button
        title="Sobre"
        onPress={() => navigation.navigate("CadastroIngresso")}
      />

      <Button
        title="Deslogar"
        onPress={handleLogout}
      />
      
    </View>
  );
}
