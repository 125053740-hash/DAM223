import React, { useEffect } from 'react';
import { Tabs } from 'expo-router';
import { crearTablaUsuarios } from '../database/database';

export default function TabsLayout() {

  useEffect(() => {
    crearTablaUsuarios();
  }, []);

  return (
    <Tabs>

      <Tabs.Screen
        name="index"
        options={{ title: 'Inicio', href: null }}
      />

      <Tabs.Screen
        name="alta"
        options={{ title: 'Formulario' }}
      />

      <Tabs.Screen
        name="consulta"
        options={{ title: 'Listado' }}
      />

    </Tabs>
  );
}