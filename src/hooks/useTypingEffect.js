import { useEffect, useState } from 'react';

/**
 * Cycles through `words`, typing and deleting each one, similar to a
 * terminal typing animation.
 */
export const useTypingEffect = (
  words,
  { typingSpeed = 80, deletingSpeed = 40, pauseDuration = 1500 } = {}
) => {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words?.length) return undefined;
    const currentWord = words[wordIndex % words.length];

    if (!isDeleting && text === currentWord) {
      const pause = setTimeout(() => setIsDeleting(true), pauseDuration);
      return () => clearTimeout(pause);
    }

    if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
      return undefined;
    }

    const timeout = setTimeout(
      () => {
        setText((prev) =>
          isDeleting ? currentWord.substring(0, prev.length - 1) : currentWord.substring(0, prev.length + 1)
        );
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseDuration]);

  return text;
};

export default useTypingEffect;
