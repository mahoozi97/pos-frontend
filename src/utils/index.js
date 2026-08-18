export const getRandomBG = () => {
  // Put the full class names here so Tailwind can find them
  const colors = [
    "bg-[#f6b100]",
    "bg-[#2e4a40]",
    "bg-[#664a04]",
    "bg-[#ababab]",
    "bg-[#025cca]",
  ];

  // Get a random index from 0 to 4
  const randomIndex = Math.floor(Math.random() * colors.length);

  return colors[randomIndex];
};
