import React from 'react';

export default function Message({ author = 'System', children }) {
  return (
    <div className="message">
      <strong className="message-author">{author}:</strong>
      <span className="message-body">{children}</span>
    </div>
  );
}
