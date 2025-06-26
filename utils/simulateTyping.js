export const simulateTyping = (reply, dispatch, setTypingMessage) => {
  let currentIndex = 0;
  const typingSpeed = 50; // Human-like typing speed (adjustable)

  const interval = setInterval(() => {
    const currentText = reply.slice(0, currentIndex + 1);
    setTypingMessage(currentText); // Update local state for smooth effect
    dispatch(updateMessage({ reply: currentText })); // Update store (if needed)

    currentIndex++;

    if (currentIndex >= reply.length) {
      clearInterval(interval);
    }
  }, typingSpeed);

  return interval;
};