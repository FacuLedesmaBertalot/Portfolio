import type { ReactNode } from 'react';

interface PostcardProps {
  heading: ReactNode;
  message: ReactNode;
  address: ReactNode;
  footer: ReactNode;
}

export function Postcard({ heading, message, address, footer }: Readonly<PostcardProps>) {
  return (
    <div className="flex h-full min-w-0 flex-col gap-4">
      <div className="grid grow gap-y-1 sm:grid-cols-[minmax(0,1fr)_14.25rem] sm:gap-x-5">
        <div className="flex min-w-0 flex-col justify-between gap-y-1">
          <div className="flex min-h-22 items-center pr-24 sm:min-h-0 sm:pr-0">{heading}</div>
          {message}
        </div>
        <div className="flex min-w-0 flex-col justify-end border-line sm:border-l sm:pt-24 sm:pl-5">
          {address}
        </div>
      </div>
      <div className="flex min-h-11 flex-wrap items-center gap-x-4 gap-y-2 sm:flex-nowrap">
        {footer}
      </div>
    </div>
  );
}
