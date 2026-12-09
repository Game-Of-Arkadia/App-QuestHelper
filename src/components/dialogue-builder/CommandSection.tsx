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
    if (definitions.length === 0) return;
    onChange([...assigned, { id: crypto.randomUUID(), commandId: definitions[0].id, value: '' }]);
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
              value={def ? item.commandId : undefined}
              onValueChange={(commandId) => handleUpdate(item.id, { commandId })}
            >
              <SelectTrigger
                className="w-48"
              >
                <SelectValue
                  placeholder="Missing command"
                />
              </SelectTrigger>
              <SelectContent>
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
              value={item.value}
              onChange={(e) => handleUpdate(item.id, { value: e.target.value })}
              placeholder={def ? def.parameterName : 'value'}
              aria-label="Command parameter"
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
        disabled={definitions.length === 0}
        title={definitions.length === 0 ? 'Create a custom command first' : undefined}
      >
        <Plus
          className="h-3.5 w-3.5 mr-1.5"
        />
        Add command
      </Button>
    </div>
  );
};
