import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { CustomCommand } from '@/types/dialogue';
import { placeholderFor } from '@/lib/customCommands';

interface CustomCommandDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  command?: CustomCommand;
  onSave: (command: Omit<CustomCommand, 'id'>) => void;
}

export const CustomCommandDialog = ({
  open,
  onOpenChange,
  command,
  onSave,
}: CustomCommandDialogProps) => {
  const [name, setName] = useState('');
  const [parameterName, setParameterName] = useState('parameter');
  const [commandsText, setCommandsText] = useState('');

  useEffect(() => {
    if (command) {
      setName(command.name);
      setParameterName(command.parameterName);
      setCommandsText(command.commands.join('\n'));
    } else {
      setName('');
      setParameterName('parameter');
      setCommandsText('');
    }
  }, [command, open]);

  const commands = commandsText.split('\n').map((c) => c.trim()).filter((c) => c);
  const canSave = name.trim() && parameterName.trim() && commands.length > 0;

  const handleSave = () => {
    if (!canSave) return;
    onSave({ name: name.trim(), parameterName: parameterName.trim(), commands });
    onOpenChange(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent
        className="sm:max-w-lg"
      >
        <DialogHeader>
          <DialogTitle>
            {command ? `Edit ${command.name}` : 'New custom command'}
          </DialogTitle>
        </DialogHeader>
        <div
          className="space-y-4 py-4"
        >
          <div
            className="space-y-2"
          >
            <Label
              htmlFor="command-name"
            >
              Name
            </Label>
            <Input
              id="command-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="My super cool command"
            />
          </div>
          <div
            className="space-y-2"
          >
            <Label
              htmlFor="command-parameter"
            >
              Parameter name
            </Label>
            <Input
              id="command-parameter"
              value={parameterName}
              onChange={(e) => setParameterName(e.target.value)}
              placeholder="parameter"
            />
            <p
              className="text-xs text-muted-foreground"
            >
              Use
              {' '}
              <code
                className="font-mono"
              >
                {placeholderFor(parameterName)}
              </code>
              {' '}
              in the commands where the value should go.
            </p>
          </div>
          <div
            className="space-y-2"
          >
            <Label
              htmlFor="command-lines"
            >
              Commands (one per line, executed in order)
            </Label>
            <Textarea
              id="command-lines"
              value={commandsText}
              onChange={(e) => setCommandsText(e.target.value)}
              placeholder={`kill %player_name% ${placeholderFor(parameterName)} times @console`}
              rows={6}
              className="font-mono text-sm"
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={!canSave}
          >
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
