export const generateAIResponse = async (message) => {
    // Mock AI logic - Replace with real API call later
    const responses = [
        "That's interesting! Tell me more.",
        "I see what you mean.",
        "Could you elaborate on that?",
        "I'm just a mock AI, but I'm listening!",
        `You said: "${message}". I agree!`,
        "Analyzing your request... Done! Here is a placeholder response."
    ];

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Return random response or echo
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    return randomResponse;
};
