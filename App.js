import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  Button,
  StyleSheet,
} from "react-native";

import { db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";

export default function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [nome, setNome] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsuarios(data))
      .catch((error) => console.log(error));
  }, []);

  async function salvarContato() {
    if (!nome.trim()) {
      alert("Digite um nome");
      return;
    }

    try {
      await addDoc(collection(db, "contatos"), {
        nome: nome,
        criadoEm: new Date(),
      });

      alert("Contato salvo no Firebase!");
      setNome("");
    } catch (error) {
      console.log(error);
      alert("Erro ao salvar contato");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Contatos</Text>

      <FlatList
        data={usuarios}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nome}>{item.name}</Text>
            <Text>{item.email}</Text>
          </View>
        )}
      />

      <TextInput
        style={styles.input}
        placeholder="Digite um novo contato"
        value={nome}
        onChangeText={setNome}
      />

      <Button
        title="Salvar no Firebase"
        onPress={salvarContato}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    padding: 10,
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 10,
  },
  nome: {
    fontWeight: "bold",
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginVertical: 10,
  },
});