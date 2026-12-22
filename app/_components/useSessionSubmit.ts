"use client";

import { useState } from "react";

interface SessionSaveResult {
  sessionId: string;
}

interface SessionSaveError {
  error: string;
}

interface UseSessionSubmitOptions {
  save: (input: unknown) => Promise<SessionSaveResult | SessionSaveError>;
  getPayload: () => unknown;
  validate: () => string | null;
  onSuccess: (sessionId: string) => void;
  errorMessage: string;
  logMessage: string;
}

export default function useSessionSubmit({
  save,
  getPayload,
  validate,
  onSuccess,
  errorMessage,
  logMessage,
}: UseSessionSubmitOptions) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [savedSessionId, setSavedSessionId] = useState<string | null>(null);

  const handleSubmitForm = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmissionError(null);
    setSavedSessionId(null);

    const validationError = validate();
    if (validationError) {
      setSubmissionError(validationError);
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await save(getPayload());
      if ("error" in result) {
        setSubmissionError(result.error);
        return;
      }

      setSavedSessionId(result.sessionId);
      onSuccess(result.sessionId);
    } catch (error) {
      console.error(logMessage, error);
      setSubmissionError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    handleSubmitForm,
    isSubmitting,
    savedSessionId,
    setSavedSessionId,
    submissionError,
  };
}
