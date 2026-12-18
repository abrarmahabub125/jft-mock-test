/**
 * Skill → visual identity mapping. Uses semantic tokens only.
 * Solid colours identify the skill; the score badge tone refines once a
 * score exists (see `skillTone`).
 */
export const SKILLS = {
  "script-vocabulary": {
    label: "Script & Vocabulary",
    short: "Script",
    icon: "languages",
    dot: "bg-skill-script",
    soft: "bg-skill-script/12 text-skill-script",
    text: "text-skill-script",
    bar: "bg-skill-script",
  },
  "conversation-expression": {
    label: "Conversation & Expression",
    short: "Conversation",
    icon: "message",
    dot: "bg-skill-conversation",
    soft: "bg-skill-conversation/12 text-skill-conversation",
    text: "text-skill-conversation",
    bar: "bg-skill-conversation",
  },
  listening: {
    label: "Listening Comprehension",
    short: "Listening",
    icon: "headphones",
    dot: "bg-skill-listening",
    soft: "bg-skill-listening/12 text-skill-listening",
    text: "text-skill-listening",
    bar: "bg-skill-listening",
  },
  reading: {
    label: "Reading Comprehension",
    short: "Reading",
    icon: "book",
    dot: "bg-skill-reading",
    soft: "bg-skill-reading/12 text-skill-reading",
    text: "text-skill-reading",
    bar: "bg-skill-reading",
  },
};

export const SKILL_IDS = Object.keys(SKILLS);

export function skill(id) {
  return SKILLS[id] ?? SKILLS["script-vocabulary"];
}

/** Score badge tone by performance band (independent of skill colour). */
export function skillTone(pct) {
  if (pct >= 70) return "bg-success/15 text-success";
  if (pct >= 40) return "bg-warning/25 text-warning-fg";
  return "bg-destructive/12 text-destructive";
}
