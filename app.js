import { Ionicons } from '@expo/vector-icons';
import { GoogleGenerativeAI } from "@google/generative-ai";
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    FlatList,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

// Import các dịch vụ từ db.js
import { getLessons, initDatabase, saveLesson } from './src/services/db';

// --- 1. MÀN HÌNH ĐĂNG NHẬP ---
function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (email && password) {
      navigation.navigate('Main');
    } else {
      Alert.alert("Thông báo", "Vui lòng nhập email và mật khẩu test");
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#fff' }}>
      <Ionicons name="school" size={80} color="#2f95dc" style={{ alignSelf: 'center', marginBottom: 20 }} />
      <Text style={{ fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginBottom: 30, color: '#2f95dc' }}>Smart Learning</Text>
      <TextInput 
        style={styles.inputField} 
        placeholder="Email" 
        value={email} 
        onChangeText={setEmail} 
      />
      <TextInput 
        style={styles.inputField} 
        placeholder="Mật khẩu" 
        secureTextEntry 
        value={password} 
        onChangeText={setPassword} 
      />
      <TouchableOpacity style={styles.primaryButton} onPress={handleLogin}>
        <Text style={styles.buttonText}>ĐĂNG NHẬP</Text>
      </TouchableOpacity>
    </View>
  );
}

// --- 2. MÀN HÌNH DANH SÁCH BÀI HỌC (HomeScreen đã sửa) ---
function HomeScreen({ navigation }) {
  const [lessons, setLessons] = useState([]);

  useEffect(() => {
    const setup = async () => {
      await initDatabase(); 
      const existingData = await getLessons();
      if (existingData.length === 0) {
        // Nạp dữ liệu mẫu vào SQLite nếu lần đầu chạy
        await saveLesson(1, 'React Native Basics', 12, '#FFD700');
        await saveLesson(2, 'Javascript ES6', 20, '#00BFFF');
        await saveLesson(3, 'English Vocabulary', 50, '#32CD32');
      }
      const data = await getLessons();
      setLessons(data);
    };
    setup();
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => navigation.navigate('Detail', { title: item.title })}
    >
      <View style={{ flex: 1 }}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardSubtitle}>{item.count} thẻ học</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#ccc" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Thư viện của bạn</Text>
      <FlatList
        data={lessons}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

// --- 3. MÀN HÌNH CHI TIẾT BÀI HỌC ---
function DetailScreen({ route, navigation }) {
  const { title } = route.params;
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 40, marginBottom: 20 }}>
        <Ionicons name="arrow-back" size={28} color="#2f95dc" />
      </TouchableOpacity>
      <Text style={styles.header}>{title}</Text>
      <View style={styles.flashcardPlaceholder}>
        <Text style={styles.aiText}>Nội dung chi tiết của bài học "{title}".</Text>
        <Text style={{ marginTop: 20, color: '#666' }}>[Tính năng Flashcard đang được phát triển]</Text>
        <Ionicons name="albums-outline" size={100} color="#eee" style={{ alignSelf: 'center', marginTop: 50 }} />
      </View>
    </View>
  );
}


// --- 4. MÀN HÌNH GIA SƯ AI (BẢN CẬP NHẬT CHỐNG LỖI 404) ---
function AIScreen() {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  // Khởi tạo AI trực tiếp bên trong hàm để đảm bảo lấy đúng bản cập nhật
  const genAI = new GoogleGenerativeAI("AIzaSyDh6WHHia-WZpw5_UOCeYa9Oux-R92oCo8");

  const askGemini = async () => {
    if (!input) return;
    setLoading(true);
    setResponse('');
    
    try {
      // SỬA: Thêm "gemini-1.5-flash-latest" - đây là định danh model mới nhất của Google
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });
      
      const result = await model.generateContent(input);
      
      // Chờ phản hồi văn bản
      const text = await result.response.text(); 
      setResponse(text);
    } catch (error) {
      console.log("Chi tiết lỗi:", error);
      // Nếu vẫn lỗi 404, có nghĩa là API Key của bạn chưa được kích hoạt cho model này
      setResponse("Lỗi kết nối AI (404). Bạn hãy kiểm tra lại kết nối mạng hoặc cập nhật thư viện bằng lệnh: npm install @google/generative-ai@latest");
    } finally {
      setLoading(false);
      setInput('');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Gia sư AI</Text>
      <ScrollView style={styles.chatBox} contentContainerStyle={{ paddingBottom: 20 }}>
        {response ? (
          <Text style={styles.aiText}>{response}</Text>
        ) : (
          <Text style={{ color: '#999', textAlign: 'center', marginTop: 20 }}>
            Hỏi mình bất cứ kiến thức gì nhé!
          </Text>
        )}
        {loading && <ActivityIndicator color="#2f95dc" style={{ marginTop: 20 }} />}
      </ScrollView>
      
      <View style={styles.inputArea}>
        <TextInput
          style={styles.input}
          placeholder="Hỏi AI..."
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity 
          style={[styles.sendButton, { opacity: loading ? 0.5 : 1 }]} 
          onPress={askGemini}
          disabled={loading}
        >
          <Ionicons name="send" size={20} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

// --- 5. ĐIỀU HƯỚNG ---
const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName = route.name === 'Study' ? 'book' : 'chatbubbles';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#2f95dc',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
      })}
    >
      <Tab.Screen name="Study" component={HomeScreen} options={{ title: 'Học tập' }} />
      <Tab.Screen name="AI Assistant" component={AIScreen} options={{ title: 'Gia sư AI' }} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
        <Stack.Screen name="Detail" component={DetailScreen} options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// --- 6. STYLES (Đã gộp style của HomeScreen mới) ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, marginTop: 10, color: '#333' },
  list: { paddingBottom: 20 },
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
  },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  cardSubtitle: { fontSize: 14, color: '#666', marginTop: 5 },
  inputField: { borderBottomWidth: 1, borderBottomColor: '#ccc', marginBottom: 20, padding: 10, fontSize: 16 },
  primaryButton: { backgroundColor: '#2f95dc', padding: 15, borderRadius: 10, marginTop: 10 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: 16 },
  chatBox: { flex: 1, backgroundColor: '#fff', borderRadius: 15, padding: 15, marginBottom: 15 },
  aiText: { fontSize: 16, lineHeight: 24, color: '#444' },
  inputArea: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 25, paddingHorizontal: 15, paddingVertical: 5, elevation: 2 },
  input: { flex: 1, height: 40 },
  sendButton: { backgroundColor: '#2f95dc', padding: 10, borderRadius: 20, marginLeft: 10 },
  flashcardPlaceholder: { flex: 1, justifyContent: 'center', backgroundColor: '#fff', borderRadius: 20, padding: 30, elevation: 1 }
});