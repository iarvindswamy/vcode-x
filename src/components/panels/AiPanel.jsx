// import React, { useState } from 'react';

// // Placeholder for a Send icon
// const SendIcon = () => (
//   <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//     <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"></path>
//   </svg>
// );

// const AiPanel = () => {
//   const [messages, setMessages] = useState([
//     { from: 'lara', text: "I'm Lara. How can I help you with your code today?" },
//   ]);
//   const [input, setInput] = useState('');

//   const handleSendMessage = (e) => {
//     e.preventDefault();
//     if (!input.trim()) return;

//     // Add user's message to the chat
//     const userMessage = { from: 'user', text: input };
//     // We'll add Lara's response logic here later
//     const laraResponse = { from: 'lara', text: 'Processing your request...' }; 

//     setMessages([...messages, userMessage, laraResponse]);
//     setInput('');
//     // TODO: Connect this to the laraAI.js API call
//   };

//   return (
//     <div className="h-full flex flex-col bg-gray-800 text-white p-2">
//       <div className="flex-1 overflow-y-auto pr-2">
//         {messages.map((msg, index) => (
//           <div
//             key={index}
//             className={`flex mb-3 ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
//           >
//             <div
//               className={`rounded-lg px-3 py-2 max-w-xs lg:max-w-md ${
//                 msg.from === 'lara'
//                   ? 'bg-blue-900/50'
//                   : 'bg-gray-700'
//               }`}
//             >
//               <p className="text-sm">{msg.text}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//       <form onSubmit={handleSendMessage} className="mt-2 flex items-center space-x-2">
//         <input
//           type="text"
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           placeholder="Ask Lara anything..."
//           className="flex-1 bg-gray-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//         <button
//           type="submit"
//           className="bg-blue-600 hover:bg-blue-500 rounded-md p-2"
//         >
//           <SendIcon />
//         </button>
//       </form>
//     </div>
//   );
// };

// export default AiPanel;



import React, { useState } from 'react';

// --- Send Icon ---
const SendIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"></path>
  </svg>
);

const AiPanel = () => {
  const [messages, setMessages] = useState([
    { from: 'lara', text: "I'm Lara. How can I help you with your code today?" },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // ✅ REPLACE 'YOUR_AWS_IP' with your EC2 server's public IP address
  const API_ENDPOINT = 'http://18.208.248.196:5000/ask-lara';

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { from: 'user', text: input };
    const prompt = input; 
    setInput(''); 
    setIsLoading(true);

    setMessages(prev => [
      ...prev,
      userMessage,
      { from: 'lara', text: 'Lara is typing...' }
    ]);

    try {
      // --- Call your AWS Backend ---
      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: prompt }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response from server');
      }

      const data = await response.json();
      const laraResponse = { from: 'lara', text: data.response };

      setMessages(prev => [
        ...prev.slice(0, -1), // Remove the "typing" message
        laraResponse          // Add the real response
      ]);

    } catch (error) {
      console.error(error);
      setMessages(prev => [
        ...prev.slice(0, -1),
        { from: 'lara', text: 'Sorry, I am having trouble connecting. Please try again.' }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-800 text-white p-2">
      <div className="flex-1 overflow-y-auto pr-2">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex mb-3 ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`rounded-lg px-3 py-2 max-w-xs lg:max-w-md ${
                msg.from === 'lara'
                  ? 'bg-blue-900/50'
                  : 'bg-gray-700'
              }`}
            >
              <p className="text-sm">{msg.text}</p>
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={handleSendMessage} className="mt-2 flex items-center space-x-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={isLoading ? "Lara is thinking..." : "Ask Lara anything..."}
          disabled={isLoading}
          className="flex-1 bg-gray-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="bg-blue-600 hover:bg-blue-500 rounded-md p-2 disabled:bg-gray-500"
        >
          <SendIcon />
        </button>
      </form>
    </div>
  );
};

export default AiPanel;