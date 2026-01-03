import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Button, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as Notifications from 'expo-notifications';

export default function ReminderScreen() {
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        alert('Permission for notifications not granted!');
      }
    })();
  }, []);

  const scheduleReminder = async () => {
    const now = new Date();
    let triggerDate = new Date(now);

    triggerDate.setHours(date.getHours());
    triggerDate.setMinutes(date.getMinutes());
    triggerDate.setSeconds(0);
    triggerDate.setMilliseconds(0);

    if (triggerDate <= now) {
      triggerDate.setDate(triggerDate.getDate() + 1);
    }

    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Haircare Reminder',
        body: 'Time to take care of your hair!',
      },
      trigger: triggerDate,
    });

    alert(`Reminder set for ${triggerDate.toLocaleTimeString()}`);
    setShowPicker(false);
  };

  const onChange = (event, selectedDate) => {
    setShowPicker(Platform.OS === 'ios');
    if (selectedDate) setDate(selectedDate);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Set reminders for your hair care routine.</Text>
      <Button title="Pick Reminder Time" onPress={() => setShowPicker(true)} />
      {showPicker && (
        <DateTimePicker
          value={date}
          mode="time"
          is24Hour={true}
          display="default"
          onChange={onChange}
        />
      )}
      <Button title="Set Reminder" onPress={scheduleReminder} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  text: { fontSize: 18, color: '#6200EE', marginBottom: 20 },
});
