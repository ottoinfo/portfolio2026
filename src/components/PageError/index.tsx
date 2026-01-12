'use client';

import { Button } from '@mui/material';
import constants from '@/constants';
import useCapturePageError from '@/hooks/useCapturePageError';
import ErrorMessage from './ErrorMessage';

export type PageErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function PageError({
  error,
  reset,
}: PageErrorProps) {

  useCapturePageError(error);

  return (
    <div className="h-full w-full">
      <ErrorMessage>
        <Button color="primary" variant="contained" onClick={reset}>
          {constants.RESET_ERROR_BUTTON_TEXT}
        </Button>
      </ErrorMessage>
    </div>
  );
}
