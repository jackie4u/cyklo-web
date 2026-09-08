export const SiteConfig = {
  title: "Cyklo Vačkář",
  description: "Váš obchod pro nákup jízdních kol a cyklistických doplňků v Prostějově",
  lang: "cs",
  contact: {
    phone: "+420 603 898 162",
    phoneLink: "+420603898162",
    email: "info@vackar.cz", // The email in Kontakt.astro was info@vackar.cz but check Uprkova address ?
    address: "Uprkova 74/16, 796 01 Prostějov 1",
    mapLink: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2592.7157234034935!2d17.10943937691797!3d49.47098585740116!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471257472823fcbb%3A0x2376b835706c52a2!2sUprkova%2074%2F16%2C%20796%2001%20Prost%C4%9Bjov%201!5e0!3m2!1scs!2scz!4v1722628347315!5m2!1scs!2scz",
    facebook: "https://www.facebook.com/cyklo.vackar",
  },
  openingHours: [
    { 
      label: "Pondělí - Pátek", 
      time: "9:00 - 17:00", 
      schema: { 
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], 
        opens: "09:00", 
        closes: "17:00" 
      } 
    },
    { 
      label: "Sobota", 
      time: "Zavřeno",
      schema: null
    },
    { 
      label: "Neděle", 
      time: "Zavřeno",
      schema: null
    },
  ],
  temporaryClosure: {
    isActive: true,
    label: "10. a 11. září (čtvrtek a pátek)",
    status: "zavřeno z důvodu 🚲 cyklistických závodů 🏁"
  }
};
