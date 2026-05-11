import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {

  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");
  const [mostrarResultado, setMostrarResultado] = useState(false);

  const edadNumerica = parseInt(edad) || 0;
  const esMayor = edadNumerica >= 18;

  const generarSaludo = (nombre: string) => {
    return `¡Hola ${nombre}! Bienvenido a React Native`;
  };

  const verResultados = () => {
    if (nombre.trim() === "" || edad === "") {
      alert("Por favor completa nombre y edad");
      return;
    }
    setMostrarResultado(true);
  };

  const volver = () => {
    setMostrarResultado(false);
  };

  // Pantalla 1: Ingreso de datos
  if (!mostrarResultado) {
    return (
      <ScrollView style={styles.container}>
        <Text style={styles.titulo}>Ejercicios Fundamentos</Text>

        <View style={styles.card}>
          <Text style={styles.subtitulo}>Ingresa tus datos</Text>

          <Text style={styles.label}>Nombre:</Text>
          <TextInput
            style={styles.input}
            value={nombre}
            onChangeText={setNombre}
            placeholder="Escribe tu nombre"
          />

          <Text style={styles.label}>Edad:</Text>
          <TextInput
            style={styles.input}
            value={edad}
            onChangeText={setEdad}
            placeholder="Escribe tu edad"
            keyboardType="numeric"
          />

          <TouchableOpacity style={styles.boton} onPress={verResultados}>
            <Text style={styles.textoBoton}>Ver Resultados</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  // Pantalla 2: Resultados
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Resultados</Text>

      <View style={styles.card}>
        <Text style={styles.subtitulo}>Sus Datos</Text>
        <Text style={styles.texto}>{generarSaludo(nombre)}</Text>
        <Text style={styles.texto}>
          Nombre: <Text style={styles.bold}>{nombre}</Text>
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.subtitulo}></Text>
        <Text style={styles.texto}>Edad: {edadNumerica} años</Text>
        <Text style={[styles.resultado, esMayor ? styles.mayor : styles.menor]}>
          {esMayor ? "Mayor de edad" : "Menor de edad"}
        </Text>
      </View>

      <TouchableOpacity style={styles.botonVolver} onPress={volver}>
        <Text style={styles.textoBoton}>Volver a ingresar datos</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
    padding: 20,
    paddingTop: 60,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#1e3a8a',
  },
  card: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  subtitulo: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    marginTop: 10,
    marginBottom: 5,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 14,
    fontSize: 17,
    backgroundColor: '#f9f9f9',
    marginBottom: 20,
  },
  boton: {
    backgroundColor: '#1e40af',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  botonVolver: {
    backgroundColor: '#64748b',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  textoBoton: {
    color: 'white',
    fontSize: 17,
    fontWeight: 'bold',
  },
  texto: {
    fontSize: 17,
    marginVertical: 8,
    color: '#333',
  },
  bold: {
    fontWeight: 'bold',
  },
  resultado: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
  },
  mayor: {
    color: 'green',
  },
  menor: {
    color: 'orange',
  },
});