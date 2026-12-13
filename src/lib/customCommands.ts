import { AssignedCommand, CustomCommand } from '@/types/dialogue';

export const placeholderFor = (parameterName: string) => `<${parameterName.trim() || 'parameter'}>`;

export const expandCustomCommand = (command: CustomCommand, value: string): string[] => {
  const placeholder = placeholderFor(command.parameterName);
  return command.commands
    .map((c) => c.trim())
    .filter((c) => c)
    .map((c) => c.split(placeholder).join(value));
};

export const resolveAssignedCommands = (
  assigned: AssignedCommand[] | undefined,
  definitions: CustomCommand[] | undefined
): string[] => {
  if (!assigned) return [];
  return assigned.flatMap((a) => {
    if (a.rawCommand !== undefined) {
      return a.rawCommand.trim() ? [a.rawCommand] : [];
    }
    const def = definitions?.find((d) => d.id === a.commandId);
    return def ? expandCustomCommand(def, a.value) : [];
  });
};

export const quoteYaml = (value: string) => `'${value.replace(/'/g, "''")}'`;

export const buildPostActionsYaml = (
  assigned: AssignedCommand[] | undefined,
  definitions: CustomCommand[] | undefined,
  indent: string
): string => {
  const commands = resolveAssignedCommands(assigned, definitions);
  if (commands.length === 0) return '';
  let yaml = `${indent}"post-actions":\n`;
  commands.forEach((c) => {
    yaml += `${indent}  - ${quoteYaml(c)}\n`;
  });
  return yaml;
};
