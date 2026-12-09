import { useState } from 'react';
import { useDialogue } from '@/contexts/DialogueContext';
import { Button } from '@/components/ui/button';
import { CustomCommandDialog } from './CustomCommandDialog';
import { CustomCommand } from '@/types/dialogue';
import { Terminal, Edit2, Trash2, Plus } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export const CustomCommandList = () => {
  const { data, addCustomCommand, updateCustomCommand, deleteCustomCommand } = useDialogue();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCommand, setEditingCommand] = useState<CustomCommand | undefined>();

  const currentVersionData = data.versions[data.currentVersion];
  const versionColor = currentVersionData?.color;

  if (!currentVersionData) {
    return null;
  }

  const commands = currentVersionData.customCommands || [];

  const handleAdd = () => {
    setEditingCommand(undefined);
    setDialogOpen(true);
  };

  const handleEdit = (command: CustomCommand) => {
    setEditingCommand(command);
    setDialogOpen(true);
  };

  const handleSave = (command: Omit<CustomCommand, 'id'>) => {
    if (editingCommand) {
      updateCustomCommand(editingCommand.id, command);
      toast({ title: 'Command updated' });
    } else {
      addCustomCommand(command);
      toast({ title: 'Command added' });
    }
  };

  const handleDelete = (id: string) => {
    deleteCustomCommand(id);
    toast({ title: 'Command deleted' });
  };

  return (
    <div
      className="space-y-3"
    >
      <div
        className="flex items-center justify-between px-2"
      >
        <h2
          className="text-sm font-semibold text-foreground"
        >
          Custom Commands
        </h2>
        <Button
          size="sm"
          variant="ghost"
          onClick={handleAdd}
          className="h-7 w-7 p-0"
          aria-label="Add custom command"
        >
          <Plus
            className="h-4 w-4"
          />
        </Button>
      </div>

      <div
        className="space-y-1"
      >
        {commands.length === 0 && (
          <p
            className="px-2 text-xs text-muted-foreground"
          >
            No custom commands yet.
          </p>
        )}
        {commands.map((command) => (
          <div
            key={command.id}
            className="group flex items-start gap-2 rounded-lg border border-border bg-card p-3 transition-colors"
            onMouseEnter={(e) => {
              if (versionColor) {
                e.currentTarget.style.backgroundColor = versionColor + '20';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '';
            }}
          >
            <Terminal
              className="h-5 w-5 mt-0.5 text-muted-foreground flex-shrink-0"
            />
            <div
              className="flex-1 min-w-0"
            >
              <div
                className="font-medium text-sm text-foreground truncate"
              >
                {command.name}
              </div>
              <p
                className="text-xs text-muted-foreground mt-0.5 font-mono truncate"
              >
                {`<${command.parameterName}> · ${command.commands.length} command${command.commands.length > 1 ? 's' : ''}`}
              </p>
            </div>
            <div
              className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Button
                size="sm"
                variant="ghost"
                onClick={() => handleEdit(command)}
                className="h-7 w-7 p-0"
              >
                <Edit2
                  className="h-3.5 w-3.5"
                />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => handleDelete(command.id)}
                className="h-7 w-7 p-0 text-destructive hover:text-destructive"
              >
                <Trash2
                  className="h-3.5 w-3.5"
                />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <CustomCommandDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        command={editingCommand}
        onSave={handleSave}
      />
    </div>
  );
};
