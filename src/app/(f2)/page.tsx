import React from 'react';
import { F2_BODY_HTML } from './f2Html';
import F2ClientScripts from './F2ClientScripts';

export default function HomePage() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: F2_BODY_HTML }} suppressHydrationWarning />
      <F2ClientScripts />
    </>
  );
}
