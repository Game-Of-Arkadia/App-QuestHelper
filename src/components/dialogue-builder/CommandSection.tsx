import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Terminal, Trash2 } from 'lucide-react';
import { AssignedCommand, CustomCommand } from '@/types/dialogue';

interface CommandSectionProps {
  assigned: AssignedCommand[];
  definitions: CustomCommand[];
  onChange: (assigned: AssignedCommand[]) => void;
}

export const CommandSection = ({
  assigned,
  definitions,
  onChange,
}: CommandSectionProps) => {
  const handleAdd = () => {
    onChange([...assigned, {
      id: crypto.randomUUID(),
      commandId: definitions[0]?.id || '',
      value: '',
      rawCommand: definitions.length === 0 ? '' : undefined,
    }]);
  };

  const handleUpdate = (id: string, updates: Partial<AssignedCommand>) => {
    onChange(assigned.map((a) => (a.id === id ? { ...a, ...updates } : a)));
  };

  const handleRemove = (id: string) => {
    onChange(assigned.filter((a) => a.id !== id));
  };

  return (
    <div
      className="space-y-2"
    >
      {assigned.map((item) => {
        const isCustom = item.rawCommand !== undefined;
        const def = definitions.find((d) => d.id === item.commandId);
        return (
          <div
            key={item.id}
            className="flex items-center gap-2 rounded-md border border-border bg-muted/40 p-2"
          >
            <Terminal
              className="h-4 w-4 text-muted-foreground flex-shrink-0"
            />
            <Select
              value={isCustom ? '__custom__' : def ? item.commandId : undefined}
              onValueChange={(commandId) => handleUpdate(item.id, {
                commandId: commandId === '__custom__' ? '' : commandId,
                value: '',
                rawCommand: commandId === '__custom__' ? '' : undefined,
              })}
            >
              <SelectTrigger
                className="w-48"
                aria-label="Command type"
              >
                <SelectValue
                  placeholder="Missing command"
                />
              </SelectTrigger>
              <SelectContent>
              <SelectItem
                  value="__custom__"
                >
                  Custom
                </SelectItem>
                {definitions.map((d) => (
                  <SelectItem
                    key={d.id}
                    value={d.id}
                  >
                    {d.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              value={isCustom ? item.rawCommand : item.value}
              onChange={(e) => handleUpdate(item.id, isCustom
                ? { rawCommand: e.target.value }
                : { value: e.target.value })}
              placeholder={isCustom ? 'Enter command to execute' : def ? def.parameterName : 'value'}
              aria-label={isCustom ? 'Custom command' : 'Command parameter'}
              className="flex-1 font-mono text-sm"
            />
            <Button
              size="sm"
              variant="ghost"
              onClick={() => handleRemove(item.id)}
              className="h-8 w-8 p-0 text-destructive hover:text-destructive"
              aria-label="Remove command"
            >
              <Trash2
                className="h-4 w-4"
              />
            </Button>
          </div>
        );
      })}
      <Button
        size="sm"
        variant="outline"
        onClick={handleAdd}
      >
        <Plus
          className="h-3.5 w-3.5 mr-1.5"
        />
        Add command
      </Button>
    </div>
  );
};
