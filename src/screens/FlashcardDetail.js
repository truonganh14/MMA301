import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { getCardsByLesson } from '../services/db';

export default function FlashcardDetail({ route }) {
  const { lessonId, title } = route.params;
  const [cards, setCards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const animatedValue = new Animated.Value(0);

  // Lấy dữ liệu thẻ từ DB
  useEffect(() => {
    const loadCards = async () => {
      const data = await getCardsByLesson(lessonId);
      setCards(data);
    };
    loadCards();
  }, []);

  // Hàm xử lý lật thẻ
  const flipCard = () => {
    if (flipped) {
      Animated.spring(animatedValue, { toValue: 0, friction: 8, useNativeDriver: true }).start();
    } else {
      Animated.spring(animatedValue, { toValue: 180, friction: 8, useNativeDriver: true }).start();
    }
    setFlipped(!flipped);
  };

  const frontInterpolate = animatedValue.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });
  const backInterpolate = animatedValue.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  if (cards.length === 0) return <View style={styles.container}><Text>Đang tải thẻ...</Text></View>;

  return (
    <View style={styles.container}>
      <Text style={styles.progress}>{currentIndex + 1} / {cards.length}</Text>
      
      <TouchableOpacity onPress={flipCard} activeOpacity={1}>
        <View>
          {/* Mặt trước */}
          <Animated.View style={[styles.card, { transform: [{ rotateY: frontInterpolate }] }]}>
            <Text style={styles.cardText}>{cards[currentIndex].front}</Text>
            <Text style={styles.hint}>Chạm để xem đáp án</Text>
          </Animated.View>

          {/* Mặt sau */}
          <Animated.View style={[styles.card, styles.cardBack, { transform: [{ rotateY: backInterpolate }] }]}>
            <Text style={styles.cardText}>{cards[currentIndex].back}</Text>
          </Animated.View>
        </View>
      </TouchableOpacity>

      <View style={styles.navButtons}>
        <TouchableOpacity 
          style={styles.btn} 
          onPress={() => { if(currentIndex > 0) { setCurrentIndex(currentIndex - 1); setFlipped(false); animatedValue.setValue(0); } }}>
          <Text>Trước đó</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.btn, styles.btnNext]} 
          onPress={() => { if(currentIndex < cards.length - 1) { setCurrentIndex(currentIndex + 1); setFlipped(false); animatedValue.setValue(0); } }}>
          <Text style={{color: '#fff'}}>Tiếp theo</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f0f4f7' },
  progress: { marginBottom: 20, fontSize: 16, color: '#666' },
  card: {
    width: 300, height: 400, backgroundColor: '#fff', borderRadius: 20,
    alignItems: 'center', justifyContent: 'center', padding: 20,
    backfaceVisibility: 'hidden', elevation: 5,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2,
  },
  cardBack: { position: 'absolute', top: 0, backgroundColor: '#e3f2fd' },
  cardText: { fontSize: 22, fontWeight: 'bold', textAlign: 'center' },
  hint: { position: 'absolute', bottom: 20, color: '#aaa', fontSize: 12 },
  navButtons: { flexDirection: 'row', marginTop: 40, width: '80%', justifyContent: 'space-between' },
  btn: { padding: 15, borderRadius: 10, backgroundColor: '#ddd', width: '45%', alignItems: 'center' },
  btnNext: { backgroundColor: '#2f95dc' }
});