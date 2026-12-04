'use client';

import { useEffect, useRef, useState } from 'react';
import { LoaderCircle, Mic, Square } from 'lucide-react';

import { processVoiceCommand } from '@/app/expenses/actions';
import { ProposalCard } from '@/components/expenses/proposal-card';
import { Button } from '@/components/ui/button';
import {
  addExpenseProposalSchema,
  type AddExpenseProposal,
  type Expense,
} from '@/lib/expenses';

type VoiceCommanderProps = {
  onConfirmExpense: (proposal: AddExpenseProposal) => void;
};

/**
 * Record → upload → show transcript + editable proposal.
 * Confirm applies via the parent; Cancel discards the proposal only.
 */
export function VoiceCommander({ onConfirmExpense }: VoiceCommanderProps) {
  const [recording, setRecording] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [transcript, setTranscript] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [proposal, setProposal] = useState<AddExpenseProposal | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  // Ignore stale onstop / server results after a newer recording starts.
  const requestIdRef = useRef(0);

  useEffect(() => {
    return () => {
      const recorder = mediaRecorderRef.current;
      if (recorder && recorder.state !== 'inactive') {
        recorder.onstop = null;
        recorder.stop();
      }
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  async function startRecording() {
    if (pending || recording) return;

    setError(null);
    setMessage(null);
    setTranscript(null);
    setProposal(null);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];

      const requestId = ++requestIdRef.current;
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };

      recorder.onstop = () => {
        void handleStop(requestId);
      };

      recorder.start();
      setRecording(true);
    } catch {
      setError('Microphone permission is required to use voice commands.');
    }
  }

  function stopRecording() {
    const recorder = mediaRecorderRef.current;
    if (!recorder || recorder.state === 'inactive') return;
    // Block Start immediately so a second recording cannot overlap the upload.
    setPending(true);
    setRecording(false);
    recorder.stop();
  }

  async function handleStop(requestId: number) {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;

    const blob = new Blob(chunksRef.current, {
      type: mediaRecorderRef.current?.mimeType || 'audio/webm',
    });
    chunksRef.current = [];

    if (requestId !== requestIdRef.current) return;

    if (blob.size === 0) {
      setPending(false);
      setError('Empty recording. Hold a bit longer and try again.');
      return;
    }

    setError(null);
    try {
      const formData = new FormData();
      formData.append('audio', blob, 'command.webm');
      const result = await processVoiceCommand(formData);

      if (requestId !== requestIdRef.current) return;

      if (!result.ok) {
        setError(result.error);
        return;
      }

      setTranscript(result.transcript || null);
      setMessage(result.message);
      setProposal(result.proposal);
    } catch {
      if (requestId !== requestIdRef.current) return;
      setError('Could not reach the server. Check your connection.');
    } finally {
      if (requestId === requestIdRef.current) {
        setPending(false);
      }
    }
  }

  function handleConfirm() {
    if (!proposal) return;
    const parsed = addExpenseProposalSchema.safeParse(proposal);
    if (!parsed.success) {
      setError('Fix the proposal fields before confirming.');
      return;
    }
    onConfirmExpense(parsed.data);
    setProposal(null);
    setError(null);
    setMessage('Expense added after your confirmation.');
  }

  const status = recording
    ? 'Listening…'
    : pending
      ? 'Understanding your command…'
      : '';

  return (
    <div className="flex flex-col gap-4" aria-busy={recording || pending}>
      <div className="flex flex-wrap items-center gap-3">
        {recording ? (
          <Button
            type="button"
            variant="destructive"
            onClick={stopRecording}
            aria-label="Stop recording"
          >
            <Square data-icon="inline-start" />
            Stop
          </Button>
        ) : (
          <Button
            type="button"
            onClick={() => void startRecording()}
            disabled={pending}
          >
            <Mic data-icon="inline-start" />
            Speak command
          </Button>
        )}
        <p
          className="flex min-h-5 items-center gap-2 text-sm text-muted-foreground"
          aria-live="polite"
          aria-atomic="true"
        >
          {recording && (
            <span
              className="size-2 animate-pulse rounded-full bg-destructive motion-reduce:animate-none"
              aria-hidden
            />
          )}
          {pending && !recording && (
            <LoaderCircle
              className="size-4 animate-spin motion-reduce:animate-none"
              aria-hidden
            />
          )}
          {status}
        </p>
      </div>

      <p className="text-sm text-muted-foreground">
        Example: “Add 250 taka for lunch today.”
      </p>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      {transcript && (
        <div className="rounded-xl border bg-muted/30 px-4 py-3 text-sm">
          <p className="text-xs font-medium text-muted-foreground">Heard</p>
          <p className="mt-1 whitespace-pre-wrap">{transcript}</p>
        </div>
      )}

      {message && !proposal && (
        <p className="text-sm text-muted-foreground">{message}</p>
      )}

      {proposal && (
        <ProposalCard
          value={proposal}
          onChange={setProposal}
          onConfirm={handleConfirm}
          onCancel={() => {
            setProposal(null);
            setMessage('Cancelled. Nothing was added.');
          }}
        />
      )}
    </div>
  );
}

/** Helper so the parent can build an Expense without duplicating fields. */
export function proposalToExpense(proposal: AddExpenseProposal): Expense {
  return {
    id: crypto.randomUUID(),
    amount: proposal.amount,
    currency: proposal.currency.trim() || 'BDT',
    category: proposal.category.trim(),
    note: proposal.note.trim(),
    date: proposal.date,
  };
}
