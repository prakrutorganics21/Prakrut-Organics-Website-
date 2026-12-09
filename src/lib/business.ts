export const business = {
  name: "Red Root Garlic",
  wordmark: "RED ROOT",
  tagline: "GARLIC · GLOBAL SUPPLY",
  email: "prakrutorganics21@gmail.com",
  phone: "8010231134",
  whatsapp: "",
  address: "",
  mapEmbedUrl: "",
};

export const whatsappUrl = business.whatsapp
  ? `https://wa.me/${business.whatsapp.replace(/\D/g, "")}`
  : "";
