import * as Sentry from '@sentry/nextjs';
import { useEffect } from 'react';
import constants from '@/constants';

/**
 * This is used primary with `global-error.tsx` and
 * `error.tsx` files.
 */
export default function useCapturePageError(
  error: Error & { digest?: string },
) {
  useEffect(() => {
    if (error.message !== constants.NETWORK_ERROR) {
      Sentry.withScope((scope) => {
        const userId = 'DEV_USER_ID';

        if (userId) {
          scope.setUser({
            id: userId,
          });
        }

        const priority =
          error.message === constants.MISSING_NECESSARY_COOKIES
            ? 'warning'
            : 'error';

        /**
         * Some errors we want to capture, but at a lower priority.
         */
        if (priority === 'warning') {
          Sentry.captureMessage(error.message, 'warning');
        } else {
          Sentry.captureException(error, {
            tags: {
              digest: error.digest,
            },
          });
        }
      });
    }

    if (error.digest) {

      console.error(`error digest: ${error.digest}`);
    }
  }, [error]);
}
