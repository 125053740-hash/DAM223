import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  FlatList,
  ActivityIndicator,
  ImageBackground,
  Alert,
  Platform,
} from 'react-native';

const mostrarAlerta = (titulo, mensaje) => {
  if (Platform.OS === 'web') {
    window.alert(`${titulo}\n\n${mensaje}`);
  } else {
    Alert.alert(titulo, mensaje);
  }
};

export default function Repaso2Screen() {
  const [showSplash, setShowSplash] = useState(true);

  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [genero, setGenero] = useState('');

  const [libros, setLibros] = useState([]);
  const [cargando, setCargando] = useState(false);

  const bgMain = {
    uri: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80',
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const agregarLibro = () => {
    if (!titulo.trim() || !autor.trim() || !genero.trim()) {
      mostrarAlerta('Alert', 'Todos los campos son obligatorios.');
      return;
    }

    setCargando(true);

    setTimeout(() => {
      const nuevoLibro = {
        id: String(Date.now()),
        titulo: titulo.trim(),
        autor: autor.trim(),
        genero: genero.trim(),
      };

      setLibros((anteriores) => [nuevoLibro, ...anteriores]);

      setTitulo('');
      setAutor('');
      setGenero('');

      setCargando(false);

      mostrarAlerta('Alert', 'Libro guardado correctamente.');
    }, 4000);
  };

  if (showSplash) {
    return (
      <View style={styles.splashBackground}>
        <View style={styles.transparentCard}>
          <Text style={styles.splashTitle}>Catálogo de Libros</Text>
          <Text style={styles.splashSubtitle}>Cargando...</Text>
        </View>
      </View>
    );
  }

  return (
    <ImageBackground source={bgMain} style={styles.mainContainer} resizeMode="cover">
      <View style={styles.overlay}>
        <Text style={styles.headerTitle}>Catálogo de Libros</Text>

        <TextInput
          style={styles.input}
          placeholder="Título del libro"
          placeholderTextColor="#777"
          value={titulo}
          onChangeText={setTitulo}
          editable={!cargando}
        />

        <TextInput
          style={styles.input}
          placeholder="Autor"
          placeholderTextColor="#777"
          value={autor}
          onChangeText={setAutor}
          editable={!cargando}
        />

        <TextInput
          style={styles.input}
          placeholder="Género"
          placeholderTextColor="#777"
          value={genero}
          onChangeText={setGenero}
          editable={!cargando}
        />

        {cargando ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#ffffff" />
            <Text style={styles.loadingText}>Guardando libro...</Text>
          </View>
        ) : (
          <Pressable style={styles.botonAgregar} onPress={agregarLibro}>
            <Text style={styles.textoBoton}>Agregar Libro</Text>
          </Pressable>
        )}

        <Text style={styles.totalText}>Total de libros: {libros.length}</Text>

        <FlatList
          data={libros}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.cardLibro}>
              <Text style={styles.libroTitulo}>{item.titulo}</Text>
              <Text style={styles.libroDetalle}>Autor: {item.autor}</Text>
              <Text style={styles.libroDetalle}>Género: {item.genero}</Text>
            </View>
          )}
          style={styles.list}
          contentContainerStyle={{ paddingBottom: 20 }}
          ListEmptyComponent={
            <Text style={styles.vacioText}>No hay libros registrados aún.</Text>
          }
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  splashBackground: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'center',
    alignItems: 'center',
  },
  transparentCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
    padding: 30,
    borderRadius: 15,
    alignItems: 'center',
  },
  splashTitle: {
    color: '#FFF',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  splashSubtitle: {
    color: '#CCC',
    fontSize: 16,
  },
  mainContainer: {
    flex: 1,
    width: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 15,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    fontSize: 16,
  },
  botonAgregar: {
    backgroundColor: '#1d4ed8',   
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 10,
  },
  textoBoton:  {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  loadingContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 10,
  },
  loadingText: {
    color: '#FFF',
    marginTop: 6,
    fontSize: 14,
  },
  totalText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
    marginVertical: 8,
  },
  list: {
    flex: 1,
    marginTop: 5,
  },
  cardLibro: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
  },
  libroTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 4,
  },
  libroDetalle: {
    fontSize: 14,
    color: '#444',
  },
  vacioText: {
    color: '#EEE',
    textAlign: 'center',
    marginTop: 20,
    fontStyle: 'italic',
  },
});
