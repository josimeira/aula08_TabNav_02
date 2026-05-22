import React from 'react';
import { View, Text, StyleSheet, Linking, TouchableOpacity } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

export default function Contato() {
  const handleEmail = () => {
    Linking.openURL('mailto:seuemail@exemplo.com');
  };
  
  const handlePhone = () => {
    Linking.openURL('tel:+5511999999999');
  };
  
  const handleWhatsApp = () => {
    Linking.openURL('https://wa.me/5511999999999');
  };
  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Entre em Contato</Text>
      
      <View style={styles.infoSection}>
        <Text style={styles.sectionTitle}>Informações de Contato</Text>
        
        <View style={styles.infoItem}>
          <MaterialIcons name="phone" size={24} color="green" />
          <Text style={styles.infoText}>Celular: +55 (11) 99999-9999</Text>
        </View>
        
        <View style={styles.infoItem}>
          <MaterialIcons name="email" size={24} color="green" />
          <Text style={styles.infoText}>Email: seuemail@exemplo.com</Text>
        </View>
        
        <View style={styles.infoItem}>
          <MaterialIcons name="location-on" size={24} color="green" />
          <Text style={styles.infoText}>LinkedIn: linkedin.com/in/seuperfil</Text>
        </View>
        
        <View style={styles.infoItem}>
          <MaterialIcons name="code" size={24} color="green" />
          <Text style={styles.infoText}>GitHub: github.com/seuperfil</Text>
        </View>
        
        <View style={styles.infoItem}>
          <MaterialIcons name="public" size={24} color="green" />
          <Text style={styles.infoText}>Website: www.seusite.com</Text>
        </View>
        
        <View style={styles.infoItem}>
          <MaterialIcons name="place" size={24} color="green" />
          <Text style={styles.infoText}>Cidade: São Paulo - SP</Text>
        </View>
      </View>
      
      <View style={styles.buttonSection}>
        <Text style={styles.sectionTitle}>Enviar Mensagem</Text>
        
        <TouchableOpacity style={styles.button} onPress={handleEmail}>
          <MaterialIcons name="email" size={24} color="#fff" />
          <Text style={styles.buttonText}>Enviar E-mail</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.button} onPress={handlePhone}>
          <MaterialIcons name="phone" size={24} color="#fff" />
          <Text style={styles.buttonText}>Ligar</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.button} onPress={handleWhatsApp}>
          <MaterialIcons name="chat" size={24} color="#fff" />
          <Text style={styles.buttonText}>WhatsApp</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'darkblue',
    marginBottom: 20,
    textAlign: 'center',
  },
  infoSection: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 16,
    color: '#666',
    marginLeft: 10,
  },
  buttonSection: {
    marginTop: 10,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'green',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});