import { useTypingEffect } from '../../hooks/useTypingEffect';

/** Typing/cycling text used in the hero's animated role line. */
const AnimatedText = ({ words, className }) => {
  const text = useTypingEffect(words);

  return (
    <span className={className}>
      {text}
      <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-0.5 animate-blink bg-current align-middle" aria-hidden="true" />
      <span className="sr-only">{words.join(', ')}</span>
    </span>
  );
};

export default AnimatedText;
