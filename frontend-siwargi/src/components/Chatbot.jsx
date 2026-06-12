import { useState } from 'react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Halo Warga! Saya asisten AI SIWARGI. Ada yang bisa saya bantu hari ini?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    // Masukkan pesan warga ke layar
    const newMessages = [...messages, { sender: 'user', text: input }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      // Tembak API Spring Boot yang baru saja kamu buat
      const response = await fetch('http://localhost:8080/api/chatbot/tanya', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ pesan: input }),
      });

      const data = await response.json();
      
      // Masukkan balasan AI ke layar
      setMessages([...newMessages, { sender: 'bot', text: data.jawaban }]);
    } catch (error) {
      setMessages([...newMessages, { sender: 'bot', text: 'Maaf, koneksi ke server terputus.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Jendela Chat */}
      {isOpen && (
        <div className="bg-white w-80 h-96 rounded-xl shadow-2xl flex flex-col border border-gray-200 overflow-hidden mb-4 transition-all duration-300">
          {/* Header */}
          <div className="bg-blue-600 text-white p-4 font-bold flex justify-between items-center">
            <span>🤖 SIWARGI Bot</span>
            <button onClick={() => setIsOpen(false)} className="hover:text-gray-200">
              ✖
            </button>
          </div>

          {/* Area Pesan */}
          <div className="flex-1 p-4 overflow-y-auto bg-gray-50 flex flex-col gap-3">
            {messages.map((msg, index) => (
              <div key={index} className={`max-w-[80%] p-3 rounded-lg text-sm ${msg.sender === 'user' ? 'bg-blue-500 text-white self-end rounded-br-none' : 'bg-gray-200 text-gray-800 self-start rounded-bl-none'}`}>
                {msg.text}
              </div>
            ))}
            {isLoading && (
              <div className="bg-gray-200 text-gray-800 self-start p-3 rounded-lg rounded-bl-none text-sm animate-pulse">
                Mengetik...
              </div>
            )}
          </div>

          {/* Area Ketik */}
          <div className="p-3 bg-white border-t border-gray-200 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Tanya sesuatu..."
              className="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm"
            />
            <button 
              onClick={sendMessage}
              disabled={isLoading}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700 disabled:bg-gray-400"
            >
              ➤
            </button>
          </div>
        </div>
      )}

      {/* Tombol Melayang (Floating Button) */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 text-white p-4 rounded-full shadow-xl hover:bg-blue-700 transition-transform transform hover:scale-110 flex items-center justify-center font-bold text-xl"
        >
          💬
        </button>
      )}
    </div>
  );
}