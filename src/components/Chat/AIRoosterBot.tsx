import { useState, useRef, useEffect } from "react";
import { Send, X, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const AIRoosterBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "🐓 Cock-a-doodle-doo! Welcome to Muku's Poultry Farm! I'm your friendly rooster assistant. How can I help you with your poultry needs today?",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [roosterState, setRoosterState] = useState<'idle' | 'listening' | 'thinking' | 'scratching'>('idle');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Rooster responses for common poultry questions
  const roosterResponses = {
    greeting: [
      "🐓 Welcome to Muku's Poultry Farm! I'm here to help with all your poultry questions!",
      "Cock-a-doodle-doo! Great to see you at our farm! What can I help you find today?",
      "🐔 Hello there! Ready to explore our amazing poultry products and services?"
    ],
    chicks: [
      "🐣 We have premium day-old chicks including ISA Brown from Belgium! They're healthy, vaccinated, and ready for your farm. Would you like to know more about our breeds?",
      "Our day-old chicks are the finest quality! We import ISA Brown from Belgium and also have excellent local breeds. What type of operation are you planning?",
    ],
    eggs: [
      "🥚 Fresh farm eggs daily! Our hens lay the most nutritious eggs in Uganda. We have different sizes and can arrange bulk orders. How many dozens do you need?",
      "Our eggs are fresh, clean, and perfect for both consumption and hatching. We maintain strict quality standards!",
    ],
    services: [
      "🏗️ We offer complete poultry services: farm construction, electrical work, plumbing, and veterinary care. What type of service interests you?",
      "Our expert team can help build your dream poultry farm from ground up! Construction, electrical, plumbing - we do it all professionally.",
    ],
    equipment: [
      "🔧 We have all the poultry equipment you need: feeders, waterers, incubators, cages, and more! What equipment are you looking for?",
      "Quality equipment is key to successful poultry farming! We stock everything from basic feeders to advanced automated systems.",
    ],
    price: [
      "💰 Our prices are very competitive! For specific pricing, please contact us at +256 701 234 567 or visit our products section. Bulk discounts available!",
      "We offer the best value in Uganda! Call us for current pricing - we often have special promotions for serious farmers!",
    ],
    default: [
      "🐓 That's a great question! For detailed information, please contact our team at +256 701 234 567 or browse our products and services sections.",
      "Hmm, let me think about that... 🤔 You might find what you're looking for in our articles section, or feel free to call us directly!",
      "🐔 I'd love to help with that! Our experienced team at Muku's Poultry Farm can give you the best advice. Check out our contact page!",
    ]
  };

  const getResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return roosterResponses.greeting[Math.floor(Math.random() * roosterResponses.greeting.length)];
    }
    if (message.includes('chick') || message.includes('baby') || message.includes('young')) {
      return roosterResponses.chicks[Math.floor(Math.random() * roosterResponses.chicks.length)];
    }
    if (message.includes('egg')) {
      return roosterResponses.eggs[Math.floor(Math.random() * roosterResponses.eggs.length)];
    }
    if (message.includes('service') || message.includes('construction') || message.includes('build')) {
      return roosterResponses.services[Math.floor(Math.random() * roosterResponses.services.length)];
    }
    if (message.includes('equipment') || message.includes('feeder') || message.includes('tool')) {
      return roosterResponses.equipment[Math.floor(Math.random() * roosterResponses.equipment.length)];
    }
    if (message.includes('price') || message.includes('cost') || message.includes('how much')) {
      return roosterResponses.price[Math.floor(Math.random() * roosterResponses.price.length)];
    }
    
    return roosterResponses.default[Math.floor(Math.random() * roosterResponses.default.length)];
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    setRoosterState('scratching');
    
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate rooster thinking and responding
    setTimeout(() => {
      setRoosterState('thinking');
      
      setTimeout(() => {
        const response = getResponse(inputValue);
        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: response,
          isUser: false,
          timestamp: new Date()
        };

        setMessages(prev => [...prev, botMessage]);
        setIsTyping(false);
        setRoosterState('idle');
      }, 1500);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    if (e.target.value.length > 0) {
      setRoosterState('listening');
    } else {
      setRoosterState('idle');
    }
  };

  return (
    <>
      {/* Chat Button */}
      <div className={`fixed bottom-6 right-6 z-50 flex items-center space-x-3 transform transition-all duration-300 ${
        !isOpen ? 'scale-100' : 'scale-0'
      }`}>
        <div className="bg-white/90 backdrop-blur-sm text-primary px-3 py-2 rounded-full shadow-lg font-medium text-sm whitespace-nowrap">
          Ask me
        </div>
        <Button
          onClick={() => setIsOpen(true)}
          className="rounded-full w-16 h-16 shadow-lg hover:scale-110 transition-transform duration-300"
          style={{ 
            background: 'linear-gradient(135deg, #3B82F6, #EF4444)',
          }}
        >
          {/* Animated Rooster Icon */}
          <div className={`text-2xl transform transition-transform duration-300 ${
            roosterState === 'listening' ? 'scale-110 rotate-12' : 
            roosterState === 'thinking' ? 'animate-bounce' :
            roosterState === 'scratching' ? 'animate-scratch' : ''
          }`}>
            🐓
          </div>
        </Button>
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-96 h-[500px] bg-card rounded-xl shadow-2xl border border-border overflow-hidden animate-scale-in">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-secondary text-white p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`text-2xl transform transition-transform duration-300 ${
                roosterState === 'listening' ? 'scale-110 rotate-12' : 
                roosterState === 'thinking' ? 'animate-bounce' :
                roosterState === 'scratching' ? 'animate-scratch' : ''
              }`}>
                🐓
              </div>
              <div>
                <h3 className="font-semibold">Rooster Assistant</h3>
                <p className="text-xs opacity-90">
                  {roosterState === 'listening' ? 'Listening...' :
                   roosterState === 'thinking' ? 'Thinking...' :
                   roosterState === 'scratching' ? 'Processing...' :
                   'Online'}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Messages */}
          <ScrollArea className="h-80 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-lg ${
                      message.isUser
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-foreground'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                    <p className="text-xs opacity-70 mt-1">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-muted text-foreground p-3 rounded-lg max-w-[80%]">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <div className="flex space-x-2">
              <Input
                value={inputValue}
                onChange={handleInputChange}
                onKeyPress={handleKeyPress}
                placeholder="Ask about our poultry products..."
                className="flex-1"
              />
              <Button onClick={handleSend} size="sm">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIRoosterBot;