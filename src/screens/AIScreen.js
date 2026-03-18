import React, { useState } from 'react';
import { View, TextInput, Button, ScrollView, Text, StyleSheet } from 'react-native';

export default function AIScreen() {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('Chào bạn! Mình là gia sư AI. Bạn cần mình giải thích gì hôm nay?');

  const askAI = () => {
    setResponse("Đang suy nghĩ...");
    // Logic gọi API Gemini sẽ nằm ở đây
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.chatBox}>
        <Text style={styles.aiText}>{response}</Text>
      </ScrollView>
      <View style={styles.inputArea}>
        <TextInput
          style={styles.input}
          placeholder="Nhập câu hỏi tại đây..."
          value={input}
          onChangeText={setInput}
        />
        <Button title="Gửi" onPress={askAI} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  chatBox: { flex: 1, backgroundColor: '#e9e9eb', borderRadius: 10, padding: 15, marginBottom: 10 },
  aiText: { fontSize: 16, lineHeight: 24, color: '#333' },
  inputArea: { flexDirection: 'row', alignItems: 'center' },
  input: { flex: 1, borderBottomWidth: 1, marginRight: 10, padding: 8 }
});