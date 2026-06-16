import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "./src/screens/LoginScreen";
import CadastroScreen from "./src/screens/CadastroScreen";
import HomeScreen from "./src/screens/HomeScreen";
import TarefasScreen from "./src/screens/TarefasScreen";
// import TarefaDetalheScreen from "./src/screens/TarefaDetalheScreen";
import UsuariosScreen from "./src/screens/UsuariosScreen";
// import PostsScreen from "./src/screens/PostsScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Usuarios">
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ title: "Login" }}
        />
        <Stack.Screen
          name="Cadastro"
          component={CadastroScreen}
          options={{ title: "Cadastro" }}
        />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Painel" }}
        />
        <Stack.Screen
          name="Tarefas"
          component={TarefasScreen}
          options={{ title: "Tarefas" }}
        />
        {/* <Stack.Screen
          name="TarefaDetalhe"
          component={TarefaDetalheScreen}
          options={{ title: "Detalhes da Tarefa" }}
        /> */}
        <Stack.Screen
          name="Usuarios"
          component={UsuariosScreen}
          options={{ title: "Usuarios" }}
        />
        {/* <Stack.Screen
          name="Posts"
          component={PostsScreen}
          options={{ title: "Posts" }}
        /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
