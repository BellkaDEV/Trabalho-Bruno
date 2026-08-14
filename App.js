import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList, SafeAreaView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function App() {
  const [nome, setNome] = useState('');
  const [filmes, setFilmes] = useState([]);

  useEffect(() => {
    carregar();
  }, []);

  async function carregar() {
    try {
      const dados = await AsyncStorage.getItem('@cinelist:filmes');
      if (dados !== null) {
        setFilmes(JSON.parse(dados));
      }
    } catch (e) {
      console.log(e);
    }
  }

  async function adicionar() {
    if (nome.trim() === '') {
      return;
    }
    try {
      const novaLista = [...filmes, nome];
      setFilmes(novaLista);
      await AsyncStorage.setItem('@cinelist:filmes', JSON.stringify(novaLista));
      setNome('');
    } catch (e) {
      console.log(e);
    }
  }

  async function limpar() {
    try {
      await AsyncStorage.removeItem('@cinelist:filmes');
      setFilmes([]);
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <SafeAreaView style={styles.tela}>
      <View style={styles.header}>
        <Ionicons name="film" size={30} color="red" />
        <Text style={styles.titulo}>CineList</Text>
      </View>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Digite o nome do filme..."
          value={nome}
          onChangeText={setNome}
        />
        <TouchableOpacity style={styles.botaoAdd} onPress={adicionar}>
          <Text style={{color: '#fff', fontWeight: 'bold'}}>Adicionar</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filmes}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Ionicons name="videocam" size={20} color="black" style={{marginRight: 10}} />
            <Text style={styles.textoItem}>{item}</Text>
          </View>
        )}
        style={{marginTop: 20}}
      />

      <TouchableOpacity style={styles.botaoLimpar} onPress={limpar}>
        <Ionicons name="trash" size={20} color="white" />
        <Text style={{color: 'white', marginLeft: 10}}>Limpar Lista</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
    marginTop: 30
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginLeft: 10
  },
  form: {
    flexDirection: 'row',
    marginBottom: 10
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    backgroundColor: '#fff'
  },
  botaoAdd: {
    backgroundColor: 'blue',
    padding: 10,
    borderRadius: 5,
    justifyContent: 'center',
    marginLeft: 10
  },
  item: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 5,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    flexDirection: 'row',
    alignItems: 'center'
  },
  textoItem: {
    fontSize: 16
  },
  botaoLimpar: {
    backgroundColor: 'red',
    padding: 15,
    borderRadius: 5,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20
  }
});
