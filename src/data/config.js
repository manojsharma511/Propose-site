/**
 * MANOJ KA PROPOSAL MISSION — MASTER CONFIGURATION
 * Edit this file to personalize the entire experience!
 */
export const romanticConfig = {
  // 1. SENDER (You — Manoj)
  sender: {
    name: "Manoj",
    fullName: "Manoj Kumar Sharma",
    photo: "/images/sender.jpg",
    profession: "Software Engineer",
    phone: "6350542691",
    bio: "Passionate developer building digital universes... aur baar-baar propose karne wala insaan. 😂❤️"
  },

  // 2. RECEIVER (The Special Person)
  receiver: {
    name: "[HER_NAME]",        // Replace with her name!
    photo: "/images/her-photo.jpg",
    nickname: "Cutie",
    pronoun: "she"             // "she" | "he" | "they"
  },

  // 3. RELATIONSHIP METADATA
  relationship: {
    type: "girlfriend",
    startDate: "",             // "2024-02-14T18:30:00" or leave empty
    title: "Humari Story",
    tagline: "Ek aisi story jo code ki gayi... pyaar se. 😂❤️"
  },

  // 4. THEME & VISUAL MOODS
  theme: {
    primaryColor: "#FF4F81",
    secondaryColor: "#FF8FA8",
    accentColor: "#FFD1DC",
    backgroundColor: "#0d0510",
    mascotType: "heart"        // "heart" (only option for now)
  },

  // 5. AUDIO & VOICE SETTINGS
  audio: {
    musicEnabled: true,
    musicSrc: "/music/hauhai_aaj_pehi_baar.mp3",
    musicTitle: "Hauhai Aaj Pehi Baar",
    musicArtist: "Apna Gaana ❤️",
    // Human voice files (place in public/audio/voice/)
    // If files don't exist, browser TTS is used as fallback
    voiceFiles: {
      intro: "/audio/voice/intro.mp3",
      funny01: "/audio/voice/funny-01.mp3",
      proposal01: "/audio/voice/proposal-01.mp3",
      emotional: "/audio/voice/emotional.mp3",
      finalProposal: "/audio/voice/final-proposal.mp3",
      celebration: "/audio/voice/celebration.mp3"
    },
    ttsEnabled: true,           // Browser TTS fallback
    defaultLanguage: "hi-IN"
  },

  // 6. PROPOSAL MODULE
  proposal: {
    enabled: true,
    question: "Will you be mine? ❤️",
    yesText: "YES ❤️",
    noText: "NO 😭",
    maybeText: "Maybe... 🥹",
    yesTitle: "YEEEEESSSSSS ❤️",
    yesMessage: "MANOJ OFFICIALLY JEET GAYA! 😂❤️",
    lateYesTitle: "FINALLY!!!! 😂❤️",
    lateYesMessage: "Worth the wait. ❤️\nProposal attempts: ∞"
  },

  // 7. LOVE LETTER
  loveLetter: {
    salutation: "Sunna...",
    lines: [
      "Tum meri favorite person ho.",
      "Tumhare saath hasi bhi achhi lagti hai.",
      "Silence bhi.",
      "Random baatein bhi.",
      "Aur tum...",
      "Tum bas achhe lagte ho. ❤️"
    ],
    closing: "Hamesha...",
    signature: "Tumhara Manoj ❤️"
  },

  // 8. EASTER EGG
  secretSurprise: {
    tapsRequired: 3,
    message: "I love you. ❤️"
  },

  // 9. CREATOR / WATERMARK
  creator: {
    enabled: true,
    name: "Manoj Kumar Sharma",
    role: "Software Engineer",
    phone: "6350542691",
    watermarkText: "Made by - Manoj Kumar Sharma",
    watermarkSubtext: "6350542691",
    devNote: "Haan... isi bande ne ye sab banaya hai. Thoda coding, thoda pagalpan, aur kaafi saara pyaar. ❤️"
  }
};
