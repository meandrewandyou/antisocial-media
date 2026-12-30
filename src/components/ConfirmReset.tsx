import { Text } from 'react-native';
import {
  AlertDialog, AlertDialogBackdrop, AlertDialogBody, AlertDialogContent, AlertDialogFooter, AlertDialogHeader,
} from '@/components/ui/alert-dialog';
import { Button, ButtonText } from '@/components/ui/button';
import { useT } from '@/lib/store';

export function ConfirmReset({ open, title, body, onClose, onConfirm }: {
  open: boolean; title: string; body: string; onClose: () => void; onConfirm: () => void;
}) {
  const t = useT();
  return (
    <AlertDialog isOpen={open} onClose={onClose} size="lg">
      <AlertDialogBackdrop />
      <AlertDialogContent className="rounded-3xl">
        <AlertDialogHeader><Text className="font-display text-3xl text-foreground">{title}</Text></AlertDialogHeader>
        <AlertDialogBody className="mb-6 mt-2"><Text className="font-body text-base leading-6 text-foreground">{body}</Text></AlertDialogBody>
        <AlertDialogFooter>
          <Button variant="outline" onPress={onClose}><ButtonText className="font-sans-bold text-lg">{t('cancel')}</ButtonText></Button>
          <Button onPress={() => { onConfirm(); onClose(); }}><ButtonText className="font-sans-bold text-lg">{t('startOver')}</ButtonText></Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
