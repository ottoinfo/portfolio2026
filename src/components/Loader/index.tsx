import classNames from 'classnames';
import constants from '@/constants';
import styles from './styles.module.css';

type BrandedLoaderProps = {
  className?: string;
  message?: string;
};

export default function Loader({
  className,
  message,
}: BrandedLoaderProps) {
  return (
    <div
      className={classNames(
        className,
        'flex h-full w-full items-center justify-center',
      )}
    >
      <div
        aria-label={constants.LOADING}
        className="relative flex h-[100px] w-[100px] items-center justify-center"
        role="progressbar"
      >
        <div className={styles.loader} />
      </div>
      {message && <div className="mt-4 text-grey-400">{message}</div>}
    </div>
  );
}
