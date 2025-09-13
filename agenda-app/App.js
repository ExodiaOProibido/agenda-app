import React, { useState, useEffect } from 'react';
import {View, Text, TextInput, Button, FlatList, StyleSheet, TouchableOpacity} from 'react-native';
import { api } from './src/api';

export default function App() {
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [appointments, setAppointments] = useState([]);

  const fetchAppointments = async () => {
    try {
      const res = await api.get('/appointments');
      setAppointments(res.data);
    } catch (error) {
      console.error('Erro ao buscar compromissos:', error.message);
    }
  };

  
  const addAppointment = async () => {
    if (!title.trim()) return;
    try {
      await api.post('/appointments', {
        title,
        notes,
        date,
        time,
        status: 'pendente'
      });
      setTitle('');
      setNotes('');
      setDate('');
      setTime('');
      fetchAppointments();
    } catch (error) {
      console.error('Erro ao cadastrar:', error.message);
    }
  };

  const deleteAppointment = async (id) => {
    try {
      await api.delete(`/appointments/${id}`);
      fetchAppointments();
    } catch (error) {
      console.error('Erro ao excluir:', error.message);
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      await api.patch(`/appointments/${id}`, { status: newStatus });
      fetchAppointments();
    } catch (error) {
      console.error('Erro ao atualizar status:', error.message);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.title}>{item.title}</Text>
      <Text>{item.notes}</Text>
      <Text>{item.date} - {item.time}</Text>
      <Text>Status: {item.status}</Text>

      <View style={styles.actions}>
        <TouchableOpacity onPress={() => updateStatus(item.id, 'concluído')}>
          <Text style={styles.button}>Concluir</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => updateStatus(item.id, 'agendado')}>
          <Text style={styles.button}>Agendar</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => deleteAppointment(item.id)}>
          <Text style={[styles.button, { color: 'red' }]}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Agenda de Compromissos</Text>

      <TextInput
        style={styles.input}
        placeholder="Título"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={styles.input}
        placeholder="Anotações"
        value={notes}
        onChangeText={setNotes}
      />
      <TextInput
        style={styles.input}
        placeholder="Data (AAAA-MM-DD)"
        value={date}
        onChangeText={setDate}
      />
      <TextInput
        style={styles.input}
        placeholder="Hora (HH:MM)"
        value={time}
        onChangeText={setTime}
      />
      <Button title="Adicionar" onPress={addAppointment} />

      <FlatList
        data={appointments}
        keyExtractor={(item) => item.id?.toString()}
        renderItem={renderItem}
        style={{ marginTop: 20, width: '100%' }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40, backgroundColor: '#fff' },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  input: {
    borderWidth: 1, borderColor: '#ccc', padding: 8,
    marginVertical: 5, borderRadius: 5
  },
  item: {
    padding: 12, borderWidth: 1, borderColor: '#ddd',
    borderRadius: 6, marginBottom: 10
  },
  title: { fontWeight: 'bold', fontSize: 16 },
  actions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  button: { color: 'blue', marginHorizontal: 5 }
});
