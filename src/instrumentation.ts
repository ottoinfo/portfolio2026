// /* eslint import/prefer-default-export: 0 */
import * as Sentry from '@sentry/nextjs';

export const onRequestError = Sentry.captureRequestError;

export async function register() {
//   if (process.env.NEXT_RUNTIME === 'nodejs') {
//     Sentry.init({
//       dsn: 'https://267fad368c84a7ea4e1e902ed6e666b1@o1081265.ingest.us.sentry.io/4506595208986624',
//       enabled:
//         process.env.NEXT_PUBLIC_SENTRY_ENV === 'production' ||
//         process.env.NEXT_PUBLIC_SENTRY_ENV === 'stage' ||
//         process.env.NEXT_PUBLIC_SENTRY_ENV === 'deploy-preview',
//       environment: process.env.NEXT_PUBLIC_SENTRY_ENV,

//       // Define how likely traces are sampled. Adjust this value in production, or use tracesSampler for greater control.
//       tracesSampleRate: 0.25,

//       // Setting this option to true will print useful information to the console while you're setting up Sentry.
//       debug: false,
//     });
//   }

//   if (process.env.NEXT_RUNTIME === 'edge') {
//     Sentry.init({
//       dsn: 'https://267fad368c84a7ea4e1e902ed6e666b1@o1081265.ingest.us.sentry.io/4506595208986624',
//       enabled:
//         process.env.NEXT_PUBLIC_SENTRY_ENV === 'production' ||
//         process.env.NEXT_PUBLIC_SENTRY_ENV === 'stage' ||
//         process.env.NEXT_PUBLIC_SENTRY_ENV === 'deploy-preview',
//       environment: process.env.NEXT_PUBLIC_SENTRY_ENV,

//       // Define how likely traces are sampled. Adjust this value in production, or use tracesSampler for greater control.
//       tracesSampleRate: 0.25,

//       // Setting this option to true will print useful information to the console while you're setting up Sentry.
//       debug: false,
//     });
//   }
}
