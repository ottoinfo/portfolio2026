import { useCallback } from 'react';
import { useTranslations } from 'next-intl';
import { useSnackbar } from 'notistack';

export default function useCopyToClipboard() {
  const t = useTranslations();
  const { enqueueSnackbar } = useSnackbar();

  const copy = useCallback(
    async (text: string, options?: { confirmationMessage?: string }) => {
      const message = options?.confirmationMessage ?? `${t('COPIED')}: ${text}`;
      try {
        await navigator.clipboard.writeText(text);
        enqueueSnackbar({ message, variant: 'success' });
      } catch {
        enqueueSnackbar({ message: t('GENERIC_ERROR'), variant: 'error' });
      }
    },
    [enqueueSnackbar, t],
  );

  return { copy };
}
