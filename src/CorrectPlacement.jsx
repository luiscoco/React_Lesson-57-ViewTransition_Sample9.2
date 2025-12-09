// CorrectPlacement.js
import { ViewTransition } from 'react';

export default function CorrectPlacement() {
  return (
    <ViewTransition default="vt-fade">
      <div>
        <h2>Title inside ViewTransition</h2>
        <p>This wrapper can activate ViewTransition animations.</p>
      </div>
    </ViewTransition>
  );
}
