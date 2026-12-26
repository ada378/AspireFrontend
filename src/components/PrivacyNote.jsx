import React from 'react';

// Opens in a new tab so a half-filled form is not lost
export default function PrivacyNote() {
  return (
    <p className="text-xs text-slate-600 text-center">
      We use these details to contact you about your enquiry.{' '}
      <a href="/privacy-policy" target="_blank" rel="noopener" className="text-blue-700 underline">Privacy Policy</a>
    </p>
  );
}
