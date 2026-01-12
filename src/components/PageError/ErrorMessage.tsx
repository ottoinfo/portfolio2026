
import { Link } from '@mui/material';
import { ReactNode } from 'react';
import constants from '@/constants';

export default function ErrorMessage({
  children = null,
}: {
  children?: ReactNode;
}) {

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2">
      <p className="type-h1">{constants.PAGE_ERROR_OF_SOME_KIND}</p>

      <span className="type-body1">
        {constants.ERRORS_SUPPORT.replace('{emailLink}', '')}
        {' '}
        <Link href={`mailto:${constants.EMAIL}`}>
          {constants.EMAIL}
        </Link>
      </span>

      {children}
    </div>
  );
}
