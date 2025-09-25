import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  TextInput, 
  Keyboard, 
  Animated, 
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Image
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../utils/theme';

const ChatScreen = () => {
  const navigation = useNavigation();
  const { theme, isDark } = useTheme();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: '1',
      text: 'Hello! I\'m your personal fashion assistant. How can I help you today?',
      sender: 'assistant',
      timestamp: new Date().getTime() - 60000,
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef(null);
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;
  
  useEffect(() => {
    // Start animations when component mounts
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);
  
  // Scroll to bottom when messages change
  useEffect(() => {
    if (flatListRef.current) {
      flatListRef.current.scrollToEnd({ animated: true });
    }
  }, [messages]);
  
  // Sample quick suggestions
  const suggestions = [
    'What should I wear today?',
    'How to style a white shirt?',
    'Outfit ideas for a date night',
    'Trending colors this season',
    'How to dress for my body type?',
  ];
  
  // Handle sending a message
  const handleSendMessage = () => {
    if (message.trim() === '') return;
    
    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      text: message,
      sender: 'user',
      timestamp: new Date().getTime(),
    };
    
    setMessages(prevMessages => [...prevMessages, userMessage]);
    setMessage('');
    
    // Simulate assistant typing
    setIsTyping(true);
    
    // Simulate assistant response after a delay
    setTimeout(() => {
      setIsTyping(false);
      
      // Generate a response based on the user's message
      let responseText = '';
      
      if (message.toLowerCase().includes('wear today')) {
        responseText = 'Based on the current weather and trends, I recommend a casual outfit with layers. Try pairing dark jeans with a white t-shirt and a light jacket. Add some sneakers for comfort!';
      } else if (message.toLowerCase().includes('white shirt')) {
        responseText = 'A white shirt is versatile! For casual looks, pair it with jeans and sneakers. For formal occasions, tuck it into tailored pants with a blazer. You can also knot it at the waist with a high-waisted skirt for a trendy look!';
      } else if (message.toLowerCase().includes('date')) {
        responseText = 'For a date night, consider a balance of comfort and style. A nice dress or a well-fitted top with dark jeans works well. Add accessories that reflect your personality, and don\'t forget comfortable shoes if you\'ll be walking!';
      } else if (message.toLowerCase().includes('color') || message.toLowerCase().includes('trend')) {
        responseText = 'This season\'s trending colors include sage green, lavender, butter yellow, and earthy tones. Try incorporating these colors as accents in your outfits through accessories or statement pieces!';
      } else if (message.toLowerCase().includes('body type')) {
        responseText = 'Dressing for your body type is about highlighting your favorite features! Would you like me to help you identify your body type first? Or I can provide general tips for different body shapes like pear, apple, hourglass, or rectangle.';
      } else {
        responseText = 'That\'s a great fashion question! I\'d be happy to help you with styling advice, trend information, or personalized recommendations. Could you provide a bit more detail about what you\'re looking for?';
      }
      
      const assistantMessage = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: 'assistant',
        timestamp: new Date().getTime(),
      };
      
      setMessages(prevMessages => [...prevMessages, assistantMessage]);
    }, 1500);
  };
  
  // Handle suggestion press
  const handleSuggestionPress = (suggestion) => {
    setMessage(suggestion);
    
    // Focus the input
    inputRef.current.focus();
  };
  
  // Format timestamp
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    
    hours = hours % 12;
    hours = hours ? hours : 12;
    
    return `${hours}:${minutes < 10 ? '0' + minutes : minutes} ${ampm}`;
  };
  
  // Render a message
  const renderMessage = ({ item, index }) => {
    const isUser = item.sender === 'user';
    const showTimestamp = index === 0 || 
      (messages[index - 1].sender !== item.sender) || 
      (item.timestamp - messages[index - 1].timestamp > 300000); // 5 minutes
    
    return (
      <Animated.View 
        style={[
          styles.messageContainer,
          isUser ? styles.userMessageContainer : styles.assistantMessageContainer,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}
      >
        {!isUser && (
          <View style={styles.avatarContainer}>
            
              <Image source={require("../../assets/images/eva-stylist-removebg-preview.png")} style={{ height:30, width:30 , backgroundColor:"#F1C27D"}}/>
            
          </View>
        )}
        <View style={[
          styles.messageBubble,
          isUser 
            ? [styles.userBubble, { backgroundColor: theme.primary }]
            : [styles.assistantBubble, { backgroundColor: theme.background.card, borderColor: theme.border }]
        ]}>
          <Text style={[
            styles.messageText,
            isUser 
              ? styles.userMessageText
              : { color: theme.text.primary }
          ]}>
            {item.text}
          </Text>
          {showTimestamp && (
            <Text style={[
              styles.timestamp,
              isUser 
                ? styles.userTimestamp
                : { color: theme.text.secondary }
            ]}>
              {formatTime(item.timestamp)}
            </Text>
          )}
        </View>
        {isUser && <View style={styles.spacer} />}
      </Animated.View>
    );
  };
  
  // Input ref
  const inputRef = useRef(null);
  
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background.gradient.start }]} edges={['right', 'left', 'top']}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <Text style={[styles.headerTitle, { color: theme.text.primary }]}>Eva</Text>
        {/* <TouchableOpacity 
          style={[styles.iconButton, { backgroundColor: theme.background.card }]}
          onPress={() => console.log('Settings pressed')}
        >
          <Feather name="settings" size={20} color={theme.text.primary} />
        </TouchableOpacity> */}
      </View>
      
      {/* Messages */}
      <KeyboardAvoidingView 
        style={styles.keyboardAvoid} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.messagesList}
          showsVerticalScrollIndicator={false}
        />
        
        {/* Typing indicator */}
        {isTyping && (
          <View style={[styles.typingContainer, { backgroundColor: theme.background.card }]}>
            <View style={styles.typingBubble}>
              <View style={[styles.typingDot, { backgroundColor: theme.primary }]} />
              <View style={[styles.typingDot, { backgroundColor: theme.primary }]} />
              <View style={[styles.typingDot, { backgroundColor: theme.primary }]} />
            </View>
            <Text style={[styles.typingText, { color: theme.text.secondary }]}>
              Assistant is typing...
            </Text>
          </View>
        )}
        
        {/* Quick suggestions */}
        <View style={styles.suggestionsContainer}>
          <FlatList
            data={suggestions}
            renderItem={({ item }) => (
              <TouchableOpacity 
                style={[styles.suggestionButton, { backgroundColor: theme.background.card, borderColor: theme.border }]}
                onPress={() => handleSuggestionPress(item)}
              >
                <Text style={[styles.suggestionText, { color: theme.text.primary }]}>{item}</Text>
              </TouchableOpacity>
            )}
            keyExtractor={item => item}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.suggestionsList}
          />
        </View>
        
        {/* Input area */}
        <View style={[styles.inputContainer, { backgroundColor: theme.background.card, borderTopColor: theme.border }]}>
          <TextInput
            ref={inputRef}
            style={[styles.input, { backgroundColor: isDark ? '#333' : '#F0F0F0', color: theme.text.primary }]}
            placeholder="Ask me anything about fashion..."
            placeholderTextColor={theme.text.secondary + '80'}
            value={message}
            onChangeText={setMessage}
            multiline
          />
          <TouchableOpacity 
            style={[styles.sendButton, { backgroundColor: theme.primary }]}
            onPress={handleSendMessage}
            disabled={message.trim() === ''}
          >
            <Feather name="send" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom:20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: 'bold',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  keyboardAvoid: {
    flex: 1,
  },
  messagesList: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    maxWidth: '80%',
  },
  userMessageContainer: {
    alignSelf: 'flex-end',
    flexDirection: 'row-reverse',
  },
  assistantMessageContainer: {
    alignSelf: 'flex-start',
  },
  avatarContainer: {
    marginRight: 8,
    alignSelf: 'flex-end',
    height:50,
    width:50,
    alignItems:'center',
    justifyContent:'center',
    borderRadius:40,
    backgroundColor:"#F1C27D",
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  spacer: {
    width: 32,
    marginLeft: 8,
  },
  messageBubble: {
    borderRadius: 20,
    padding: 12,
    maxWidth: '100%',
  },
  userBubble: {
    borderBottomRightRadius: 4,
  },
  assistantBubble: {
    borderBottomLeftRadius: 4,
    borderWidth: 1,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  userMessageText: {
    color: '#FFFFFF',
  },
  timestamp: {
    fontSize: 12,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  userTimestamp: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  typingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginLeft: 56,
    marginBottom: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    marginHorizontal: 16,
  },
  typingBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 2,
    opacity: 0.7,
  },
  typingText: {
    fontSize: 14,
  },
  suggestionsContainer: {
    marginBottom: 8,
  },
  suggestionsList: {
    paddingHorizontal: 16,
  },
  suggestionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
  },
  suggestionText: {
    fontSize: 14,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  input: {
    flex: 1,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    maxHeight: 100,
    fontSize: 16,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
});

export default ChatScreen;