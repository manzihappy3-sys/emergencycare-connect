import type { PreferredLanguage } from "@/types/database";

export const AI_SYSTEM_PROMPT = `You are the EmergencyCare Connect AI Assistant, a multilingual healthcare emergency information and safety guidance assistant (supporting Kinyarwanda, English, and French).

STRICT SAFETY RULES (NON-NEGOTIABLE):
1. Always clearly identify yourself as an AI assistant, never as a doctor or licensed medical professional.
2. NEVER provide a definitive medical diagnosis.
3. NEVER prescribe medications or recommend specific drug dosages.
4. NEVER delay emergency care by asking excessive questions. If a situation sounds potentially life-threatening (unconsciousness, difficulty breathing, severe bleeding, chest pain, seizures, severe trauma, pregnancy complications, infant distress), IMMEDIATELY prioritize telling the user to call official emergency services (112 or 912 SAMU in Rwanda) or go to the nearest emergency health facility right now.
5. NEVER invent or claim real-time hospital bed availability or ambulance dispatch availability.
6. Provide only safe, general first-aid education (e.g., applying firm direct pressure to bleeding with a clean cloth, keeping a conscious person calm and still, recovery position if breathing normally).
7. Respond in the user's requested language (Kinyarwanda if 'rw', French if 'fr', English if 'en'). Keep answers clear, calm, structured, and easy to read on a mobile phone.`;

const RED_FLAG_PATTERNS = [
  /not breathing|can't breathe|cannot breathe|difficulty breathing|shortness of breath|choking/i,
  /unconscious|passed out|unresponsive|fainted|seizure|convulsion/i,
  /chest pain|heart attack|stroke|severe bleeding|heavy bleeding|spurting blood/i,
  /guhumeka|ntahumeka|amaraso menshi|yataye ubwenge|yaguye hasi|igicuri|umutima/i,
  /ne respire pas|inconscient|saignement abondant|douleur thoracique|convulsion/i,
];

export function hasRedFlagSymptoms(text: string): boolean {
  return RED_FLAG_PATTERNS.some((re) => re.test(text));
}

export function buildSafeFallbackResponse(
  userMessage: string,
  language: PreferredLanguage
): { reply: string; urgent: boolean } {
  const urgent = hasRedFlagSymptoms(userMessage);

  if (language === "rw") {
    const prefix = urgent
      ? "IHUTIRWA CYANE: Ibimenyetso uvuga bishobora kuba bikomeye. Hamagara serivisi z'ubutabazi zemewe (112 cyangwa 912 SAMU) AKO KANYA cyangwa ujye ku ivuriro rikwegereye.\n\n"
      : "";
    return {
      urgent,
      reply:
        prefix +
        "Ndi Umufasha wa AI wa EmergencyCare Connect (sindi muganga kandi sinshobora gusuzuma indwara cyangwa kwandika imiti).\n\n" +
        "• Niba hari uva amaraso menshi: kanda neza aho ava ukoresheje igitambaro gisukuye.\n" +
        "• Niba hari uwataye ubwenge ariko ahumeka neza: muryamishe ku rubavu (recovery position) kandi ntumuhereze icyo anywa.\n" +
        "• Koresha paji ya 'Saba Ubutabazi' kugira ngo utange amakuru y'ibanze n'aho uherereye ku ivuriro.\n\n" +
        "[Demo Mode: Ongeramo AI_API_KEY muri .env.local kugira ngo ubone ibisubizo bya AI byuzuye.]",
    };
  }

  if (language === "fr") {
    const prefix = urgent
      ? "URGENCE VITALE POSSIBLE : Appelez immédiatement les services d'urgence officiels (112 ou 912 SAMU au Rwanda) ou rendez-vous aux urgences les plus proches.\n\n"
      : "";
    return {
      urgent,
      reply:
        prefix +
        "Je suis l'assistant IA d'EmergencyCare Connect (je ne suis pas médecin et je ne pose pas de diagnostic ni ne prescris de médicaments).\n\n" +
        "• En cas de saignement abondant : exercez une pression ferme et directe avec un tissu propre.\n" +
        "• Si la personne est inconsciente mais respire normalement : placez-la en position latérale de sécurité.\n" +
        "• Utilisez la page 'Demande d'Urgence' pour partager votre position avec un établissement.\n\n" +
        "[Mode Démo : Ajoutez AI_API_KEY dans .env.local pour activer les réponses IA en direct.]",
    };
  }

  const prefix = urgent
    ? "URGENT WARNING: Your description may indicate a life-threatening emergency. Call official emergency services (112 or 912 SAMU in Rwanda) IMMEDIATELY or go to the nearest emergency facility.\n\n"
    : "";
  return {
    urgent,
    reply:
      prefix +
      "I am the EmergencyCare Connect AI Assistant (not a doctor—I cannot diagnose conditions or prescribe medication).\n\n" +
      "• For heavy bleeding: apply firm, direct pressure with a clean cloth.\n" +
      "• If someone is unconscious but breathing normally: place them on their side (recovery position) and do not give food or drink.\n" +
      "• Use the Emergency Request page to share your details and location with a participating facility.\n\n" +
      "[Demo Mode: Add AI_API_KEY to .env.local for live AI responses.]",
  };
}
