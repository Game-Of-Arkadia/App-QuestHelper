export interface Character {
  id: string;
  name: string;
  yamlConfig: string;
}

export interface Answer {
  id: string;
  text: string;
  linkedConversationId?: string;
}

export interface DialogueLine {
  id: string;
  characterId: string;
  displayName?: string;
  text: string;
  linkedToNext?: boolean;
  isQuestion?: boolean;
  answers?: Answer[];
  assignedCommands?: AssignedCommand[];
}

export interface Conversation {
  id: string;
  title: string;
  dialogue: DialogueLine[];
}

export interface Quest {
  id: string;
  title: string;
  conversations: Conversation[];
}

export interface VersionData {
  characters: Character[];
  customCommands?: CustomCommand[];
  quests: Quest[];
  activeQuestId: string | null;
  activeConversationId: string | null;
  name: string;
  color: string;
  folderPath: string;
}

export interface AppData {
  currentVersion: string;
  characters: Character[];
  customCommands?: CustomCommand[];
  versions: {
    [key: string]: VersionData;
  };
}

export interface CustomCommand {
  id: string;
  name: string;
  parameterName: string;
  commands: string[];
}

export interface AssignedCommand {
  id: string;
  commandId: string;
  value: string;
  rawCommand?: string;
}