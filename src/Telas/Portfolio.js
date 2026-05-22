import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function Portfolio() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Meu Portfólio</Text>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Acadêmico</Text>
          <Text style={styles.item}>• Curso: Análise e Desenvolvimento de Sistemas</Text>
          <Text style={styles.item}>• Universidade: [Nome da Universidade]</Text>
          <Text style={styles.item}>• Período: [Ano/Período]</Text>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Engenharia Eletrônica</Text>
          <Text style={styles.item}>• [Projeto 1]</Text>
          <Text style={styles.item}>• [Projeto 2]</Text>
          <Text style={styles.item}>• [Projeto 3]</Text>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Administração de TI</Text>
          <Text style={styles.item}>• TCC: [Título do TCC]</Text>
          <Text style={styles.item}>• Ano: [Ano]</Text>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Principais Tecnologias</Text>
          <Text style={styles.item}>• React Native</Text>
          <Text style={styles.item}>• JavaScript / TypeScript</Text>
          <Text style={styles.item}>• Node.js</Text>
          <Text style={styles.item}>• Python</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'darkblue',
    marginBottom: 20,
    textAlign: 'center',
  },
  section: {
    marginBottom: 25,
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: 'green',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  item: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5,
  },
});