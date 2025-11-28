/**
 * Utility functions for participant management
 * Handles color assignment and avatar generation
 */

const COLORS = [
  '#3b82f6', // blue
  '#ef4444', // red
  '#10b981', // green
  '#f59e0b', // amber
  '#8b5cf6', // purple
  '#ec4899', // pink
  '#06b6d4', // cyan
  '#f97316', // orange
  '#6366f1', // indigo
  '#14b8a6', // teal
];

// Fun emoji options for avatars
const EMOJIS = [
  '😀', '😊', '😎', '🤩', '🥳', '😋', '😍', '🤗',
  '😇', '🤓', '🧐', '😏', '😌', '🤔', '😴', '😵',
  '🤪', '🥰', '😘', '😗', '😙', '😚', '🙂', '🤗',
  '🤝', '👍', '👏', '🙌', '👌', '✌️', '🤞', '🤟',
  '👋', '🤚', '🖐️', '✋', '🖖', '👈', '👉', '👆',
];

/**
 * Generate a color for a participant based on their name
 * Uses a simple hash function to consistently assign colors
 */
export function getParticipantColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % COLORS.length;
  return COLORS[index];
}

/**
 * Generate avatar - first letter or random emoji based on name
 * If useEmoji is false, returns first letter
 * If useEmoji is true, returns consistent emoji based on name hash
 */
export function getParticipantAvatar(name: string, useEmoji: boolean = false): string {
  if (useEmoji) {
    // Use consistent emoji based on name hash
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % EMOJIS.length;
    return EMOJIS[index];
  }
  // Use first letter (default)
  return name.trim()[0].toUpperCase();
}

/**
 * Randomly decide whether to use emoji or letter for avatar
 * Returns true for emoji, false for letter
 */
export function shouldUseEmoji(name: string): boolean {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  // Use emoji for 30% of participants (for variety)
  return (Math.abs(hash) % 10) < 3;
}

/**
 * Get or create participant data
 */
export function getParticipantData(
  name: string,
  existingData?: Record<string, { name: string; color?: string; avatar?: string }>
): { name: string; color: string; avatar: string } {
  const existing = existingData?.[name];
  if (existing && existing.color && existing.avatar) {
    return {
      name: existing.name,
      color: existing.color,
      avatar: existing.avatar,
    };
  }

  return {
    name,
    color: existing?.color || getParticipantColor(name),
    avatar: existing?.avatar || getParticipantAvatar(name),
  };
}

