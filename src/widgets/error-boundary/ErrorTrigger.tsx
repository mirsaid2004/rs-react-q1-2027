import { Badge, Button, Card } from '@/components';
import { BugIcon, WarningIcon } from '@/helpers/icons';
import { useState } from 'react';

function ErrorTrigger() {
  const [showError, setShowError] = useState(false);

  if (showError) throw new Error('Custom Error: This is simulaion error');

  return (
    <Card bgColor="primary" size="big" className="error-trigger">
      <Badge status="error" className="error-trigger__badge">
        <BugIcon />
      </Badge>
      <div className="error-trigger__description">
        <h3>ErrorBoundary diagnostics</h3>
        <p>Simulate a runtime render error to preview the fallback recovery screen.</p>
      </div>
      <Button
        size="big"
        className="error-trigger__action"
        onClick={() => {
          setShowError(true);
        }}
      >
        <WarningIcon /> Trigger error
      </Button>
    </Card>
  );
}

export default ErrorTrigger;
