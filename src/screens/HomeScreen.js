function HomeScreen({ navigation }) {
  const [lessons, setLessons] = useState([]); // 1. Dùng state để chứa dữ liệu từ DB

  useEffect(() => {
    const setup = async () => {
      await initDatabase(); // Khởi tạo DB
      let data = await getLessons(); // Lấy dữ liệu từ SQLite
      
      // Nếu DB trống, nạp dữ liệu mẫu của bạn vào
      if (data.length === 0) {
        await saveLesson(1, 'React Native Basics', 12, '#FFD700');
        await saveLesson(2, 'Javascript ES6', 20, '#00BFFF');
        await saveLesson(3, 'English Vocabulary', 50, '#32CD32');
        data = await getLessons();
      }
      setLessons(data);
    };
    setup();
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card} 
      // Chuyển sang màn hình Detail và gửi kèm tiêu đề bài học
      onPress={() => navigation.navigate('Detail', { title: item.title })}
    >
      <View style={{ flex: 1 }}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardSubtitle}>{item.count} thẻ học</Text>
      </View>
      {/* Thêm icon mũi tên cho giống ứng dụng hiện đại */}
      <Ionicons name="chevron-forward" size={20} color="#ccc" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Thêm tiêu đề màn hình */}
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