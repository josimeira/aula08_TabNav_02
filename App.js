import { StatusBar } from 'react-native';
import Home from './src/Telas/Home';
import Portfolio from './src/Telas/Portfolio';
import Contato from './src/Telas/Contato';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

function App() {
  const Tab = createBottomTabNavigator();
  
  return (
    <NavigationContainer>
      <StatusBar 
        barStyle="light-content"
        backgroundColor="darkblue" 
      />
      
      <Tab.Navigator
        screenOptions={{
          // Cores dos ícones e textos
          tabBarActiveTintColor: 'green',
          tabBarInactiveTintColor: 'black',
          
          // Posição do label
          tabBarLabelPosition: 'beside-icon',
          
          // Estilo da barra de navegação
          tabBarStyle: {
            height: 60,
            backgroundColor: '#f0f0f0',
            paddingBottom: 5,
            paddingTop: 5,
          },
          
          // Estilo do texto das abas
          tabBarLabelStyle: {
            fontSize: 16,
            fontWeight: 'bold',
          },
          
          // Estilo do header (cabeçalho)
          headerStyle: {
            backgroundColor: 'darkblue',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 20,
          },
        }}
      >
        {/* Tela Home com ícone */}
        <Tab.Screen 
          name='Home' 
          component={Home}
          options={{
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="home" size={size} color={color} />
            ),
          }}
        />
        
        {/* Tela Portfolio com ícone */}
        <Tab.Screen 
          name='Portfolio' 
          component={Portfolio}
          options={{
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="work" size={size} color={color} />
            ),
          }}
        />
        
        {/* Tela Contato com ícone */}
        <Tab.Screen 
          name='Contato' 
          component={Contato}
          options={{
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="contact-mail" size={size} color={color} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default App;