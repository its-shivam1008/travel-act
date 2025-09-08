import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Send, Bot, User, MapPin, Calendar, DollarSign } from 'lucide-react-native';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  suggestions?: string[];
}

const initialMessages: Message[] = [
  {
    id: '1',
    text: "Hello! I'm your AI travel assistant. I can help you plan trips, find destinations, estimate budgets, and answer travel questions. What would you like to explore today?",
    sender: 'ai',
    timestamp: new Date(),
    suggestions: [
      "Plan a 7-day trip to Europe",
      "Best beaches for families",
      "Budget for Tokyo vacation",
      "Adventure activities in Bali"
    ]
  }
];

const quickActions = [
  { id: 1, title: 'Plan a Trip', icon: MapPin, color: '#3B82F6' },
  { id: 2, title: 'Find Dates', icon: Calendar, color: '#10B981' },
  { id: 3, title: 'Budget Help', icon: DollarSign, color: '#F59E0B' },
];

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(text.trim());
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse.text,
        sender: 'ai',
        timestamp: new Date(),
        suggestions: aiResponse.suggestions,
      };
      
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (userInput: string): { text: string; suggestions?: string[] } => {
    const input = userInput.toLowerCase();
    
    if (input.includes('trip') || input.includes('plan')) {
      return {
        text: "I'd love to help you plan your trip! To give you the best recommendations, could you tell me:\n\n• Your preferred destination or region\n• Travel dates or duration\n• Budget range\n• Type of experience (adventure, relaxation, culture, etc.)\n• Number of travelers",
        suggestions: [
          "Europe for 10 days",
          "Beach vacation for 2 weeks",
          "Cultural trip to Asia",
          "Adventure in South America"
        ]
      };
    }
    
    if (input.includes('budget')) {
      return {
        text: "Budget planning is crucial for a great trip! I can help estimate costs for:\n\n✈️ Flights and transportation\n🏨 Accommodation\n🍽️ Food and dining\n🎭 Activities and attractions\n🛍️ Shopping and miscellaneous\n\nWhich destination are you considering?",
        suggestions: [
          "Budget for Japan trip",
          "Europe backpacking costs",
          "Luxury Maldives budget",
          "Family trip to Disney"
        ]
      };
    }
    
    if (input.includes('beach') || input.includes('beaches')) {
      return {
        text: "Great choice! Here are some amazing beach destinations:\n\n🏝️ **Maldives** - Crystal clear waters, luxury resorts\n🏖️ **Bali, Indonesia** - Great for families, beautiful temples\n🌺 **Hawaii** - Perfect for all ages, volcanic beaches\n🏛️ **Santorini, Greece** - Stunning sunsets, romantic vibes\n\nWould you like VR previews of any of these?",
        suggestions: [
          "Show me Maldives VR",
          "Family hotels in Bali",
          "Hawaii activity packages",
          "Santorini romantic packages"
        ]
      };
    }
    
    if (input.includes('europe')) {
      return {
        text: "Europe is fantastic! Here's a suggested 10-day itinerary:\n\n🗼 **Paris** (3 days) - Eiffel Tower, Louvre, Seine cruise\n🏛️ **Rome** (3 days) - Colosseum, Vatican, Italian cuisine\n🏰 **Prague** (2 days) - Historic center, beer culture\n🌷 **Amsterdam** (2 days) - Canals, museums, cycling\n\nEstimated budget: $2,500-$4,000 per person. Want me to find packages?",
        suggestions: [
          "Find Europe packages",
          "Book Paris hotels",
          "Rome VR preview",
          "Compare flight prices"
        ]
      };
    }
    
    return {
      text: "I understand you're looking for travel help! I can assist with trip planning, destination recommendations, budget estimates, activity suggestions, and more. What specific aspect of travel would you like to explore?",
      suggestions: [
        "Recommend destinations",
        "Help with itinerary",
        "Find best deals",
        "Travel tips and advice"
      ]
    };
  };

  const handleSuggestionPress = (suggestion: string) => {
    sendMessage(suggestion);
  };

  const handleQuickAction = (action: string) => {
    let text = '';
    switch (action) {
      case 'Plan a Trip':
        text = 'I want to plan a new trip';
        break;
      case 'Find Dates':
        text = 'Help me find the best travel dates';
        break;
      case 'Budget Help':
        text = 'I need help with travel budget planning';
        break;
    }
    if (text) sendMessage(text);
  };

  const renderMessage = (message: Message) => (
    <View key={message.id} style={styles.messageContainer}>
      <View style={[
        styles.messageBubble,
        message.sender === 'user' ? styles.userMessage : styles.aiMessage
      ]}>
        <View style={styles.messageHeader}>
          {message.sender === 'ai' ? (
            <Bot size={16} color="#3B82F6" />
          ) : (
            <User size={16} color="#FFFFFF" />
          )}
          <Text style={[
            styles.senderName,
            message.sender === 'user' ? styles.userSenderName : styles.aiSenderName
          ]}>
            {message.sender === 'ai' ? 'AI Assistant' : 'You'}
          </Text>
        </View>
        <Text style={[
          styles.messageText,
          message.sender === 'user' ? styles.userMessageText : styles.aiMessageText
        ]}>
          {message.text}
        </Text>
      </View>
      
      {message.suggestions && (
        <View style={styles.suggestionsContainer}>
          <Text style={styles.suggestionsTitle}>Suggestions:</Text>
          {message.suggestions.map((suggestion, index) => (
            <TouchableOpacity
              key={index}
              style={styles.suggestionButton}
              onPress={() => handleSuggestionPress(suggestion)}
            >
              <Text style={styles.suggestionText}>{suggestion}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Bot size={24} color="#3B82F6" />
          <Text style={styles.headerTitle}>AI Travel Assistant</Text>
        </View>
        <Text style={styles.headerSubtitle}>Your personal travel planning companion</Text>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActionsContainer}>
        {quickActions.map((action) => (
          <TouchableOpacity
            key={action.id}
            style={[styles.quickAction, { borderColor: action.color }]}
            onPress={() => handleQuickAction(action.title)}
          >
            <action.icon size={16} color={action.color} />
            <Text style={[styles.quickActionText, { color: action.color }]}>
              {action.title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Messages */}
      <ScrollView 
        style={styles.messagesContainer}
        showsVerticalScrollIndicator={false}
      >
        {messages.map(renderMessage)}
        
        {isTyping && (
          <View style={styles.typingIndicator}>
            <View style={styles.typingBubble}>
              <Bot size={16} color="#3B82F6" />
              <Text style={styles.typingText}>AI is typing...</Text>
              <View style={styles.typingDots}>
                <View style={styles.dot} />
                <View style={styles.dot} />
                <View style={styles.dot} />
              </View>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Input */}
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.inputContainer}
      >
        <View style={styles.inputRow}>
          <TextInput
            style={styles.textInput}
            placeholder="Ask me about travel plans, destinations, budgets..."
            value={inputText}
            onChangeText={setInputText}
            multiline
            maxLength={500}
          />
          <TouchableOpacity
            style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
            onPress={() => sendMessage(inputText)}
            disabled={!inputText.trim()}
          >
            <Send size={20} color={!inputText.trim() ? "#9CA3AF" : "#FFFFFF"} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginLeft: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  quickActionsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
  },
  quickAction: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    backgroundColor: '#FFFFFF',
  },
  quickActionText: {
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 4,
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  messageContainer: {
    marginVertical: 8,
  },
  messageBubble: {
    maxWidth: '85%',
    padding: 12,
    borderRadius: 16,
  },
  userMessage: {
    backgroundColor: '#3B82F6',
    alignSelf: 'flex-end',
    borderBottomRightRadius: 4,
  },
  aiMessage: {
    backgroundColor: '#F3F4F6',
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 4,
  },
  messageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  senderName: {
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 4,
  },
  userSenderName: {
    color: 'rgba(255, 255, 255, 0.8)',
  },
  aiSenderName: {
    color: '#6B7280',
  },
  messageText: {
    fontSize: 15,
    lineHeight: 20,
  },
  userMessageText: {
    color: '#FFFFFF',
  },
  aiMessageText: {
    color: '#1F2937',
  },
  suggestionsContainer: {
    marginTop: 8,
    marginLeft: 12,
  },
  suggestionsTitle: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 6,
    fontWeight: '500',
  },
  suggestionButton: {
    backgroundColor: '#EBF8FF',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 4,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  suggestionText: {
    color: '#3B82F6',
    fontSize: 13,
    fontWeight: '500',
  },
  typingIndicator: {
    alignSelf: 'flex-start',
    marginVertical: 8,
  },
  typingBubble: {
    backgroundColor: '#F3F4F6',
    padding: 12,
    borderRadius: 16,
    borderBottomLeftRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  typingText: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 6,
    marginRight: 8,
  },
  typingDots: {
    flexDirection: 'row',
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#9CA3AF',
    marginHorizontal: 1,
  },
  inputContainer: {
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 16,
    maxHeight: 100,
    backgroundColor: '#F9FAFB',
  },
  sendButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: '#F3F4F6',
  },
});