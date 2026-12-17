import { AppData, Character, CustomCommand, VersionData } from '@/types/dialogue';

type LegacyVersionData = VersionData & {
  characters?: Character[];
  customCommands?: CustomCommand[];
};

type LegacyAppData = Omit<AppData, 'characters' | 'customCommands' | 'versions'> & {
  characters?: Character[];
  customCommands?: CustomCommand[];
  versions: Record<string, LegacyVersionData>;
};

const sameCharacter = (a: Character, b: Character) => (
  a.name === b.name && a.yamlConfig === b.yamlConfig
);

const sameCommand = (a: CustomCommand, b: CustomCommand) => (
  a.name === b.name &&
  a.parameterName === b.parameterName &&
  a.commands.length === b.commands.length &&
  a.commands.every((command, index) => command === b.commands[index])
);

const nextUniqueId = (usedIds: Set<string>, createId: () => string) => {
  let id = createId();
  while (usedIds.has(id)) {
    id = createId();
  }
  return id;
};

export const globalizeResources = (
  data: LegacyAppData,
  createId: () => string = () => crypto.randomUUID()
): AppData => {
  const characters = [...(data.characters || [])];
  const customCommands = [...(data.customCommands || [])];
  const characterIds = new Set(characters.map((character) => character.id));
  const commandIds = new Set(customCommands.map((command) => command.id));
  const versions: Record<string, VersionData> = {};

  Object.entries(data.versions).forEach(([versionId, version]) => {
    const characterIdMap = new Map<string, string>();
    const commandIdMap = new Map<string, string>();

    (version.characters || []).forEach((character) => {
      const existing = characters.find((item) => item.id === character.id);
      if (!existing) {
        characters.push(character);
        characterIds.add(character.id);
        characterIdMap.set(character.id, character.id);
        return;
      }
      if (sameCharacter(existing, character)) {
        characterIdMap.set(character.id, character.id);
        return;
      }
      const id = nextUniqueId(characterIds, createId);
      characters.push({ ...character, id });
      characterIds.add(id);
      characterIdMap.set(character.id, id);
    });

    (version.customCommands || []).forEach((command) => {
      const existing = customCommands.find((item) => item.id === command.id);
      if (!existing) {
        customCommands.push(command);
        commandIds.add(command.id);
        commandIdMap.set(command.id, command.id);
        return;
      }
      if (sameCommand(existing, command)) {
        commandIdMap.set(command.id, command.id);
        return;
      }
      const id = nextUniqueId(commandIds, createId);
      customCommands.push({ ...command, id });
      commandIds.add(id);
      commandIdMap.set(command.id, id);
    });

    const migratedVersion: LegacyVersionData = {
      ...version,
      quests: version.quests.map((quest) => ({
        ...quest,
        conversations: quest.conversations.map((conversation) => ({
          ...conversation,
          dialogue: conversation.dialogue.map((line) => ({
            ...line,
            characterId: characterIdMap.get(line.characterId) || line.characterId,
            assignedCommands: line.assignedCommands?.map((assigned) => ({
              ...assigned,
              commandId: commandIdMap.get(assigned.commandId) || assigned.commandId,
            })),
          })),
        })),
      })),
    };

    delete migratedVersion.characters;
    delete migratedVersion.customCommands;
    versions[versionId] = migratedVersion;
  });

  return {
    ...data,
    characters,
    customCommands,
    versions,
  };
};
