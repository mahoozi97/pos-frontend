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

export const getAvatarName = (name) => {
  if (!name) return "";
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();
};

export const formatDate = (date) => {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  return `${months[date.getMonth()]} ${String(date.getDate()).padStart(2, "0")}, ${date.getFullYear()}`;
};

// export const getBgColor = () => {
//   const bgarr = [
//     "#b73e3e",
//     "#5b45b0",
//     "#7f167f",
//     "#735f32",
//     "#1d2569",
//     "#285430",
//   ];

//   const randomBg = Math.floor(Math.random() * bgarr.length);
//   const color = bgarr[randomBg];
//   return color;
// };

export const formatDateTime = (isoDate) => {
  return new Date(isoDate).toLocaleString("en-US", {
    timeZone: "Asia/Bahrain",
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

// For DB storage
export const roundToThree = (value) => {
  return Number(Math.round(Number(value) + "e3") + "e-3");
};

// For display in UI
export const formatCurrency = (value) => {
  return Number(value).toFixed(3);
};
