import { useState, type FormEvent } from "react";
import type { Note, NoteFormValues, NoteStatus } from "../types/note";

interface NoteFormProps {
  onAddNote: (note: Note) => void;
}

type FormField = "showName" | "score" | "comment";
type FormErrors = Partial<Record<FormField, string>>;

const NOTE_STATUSES: NoteStatus[] = ["por ver", "a ver", "vista"];

const EMPTY_VALUES: NoteFormValues = {
  showName: "",
  score: "",
  status: "por ver",
  comment: "",
};

const FIELD_CLASS_NAME =
  "w-full rounded-xl border border-[#3A3A3E] bg-[#111113] px-4 py-3 text-[#F4F1EA] outline-none focus-visible:border-[#4C7DFF] focus-visible:ring-2 focus-visible:ring-[#4C7DFF]/40";

function isNoteStatus(value: string): value is NoteStatus {
  return NOTE_STATUSES.some((status) => status === value);
}

function validate(values: NoteFormValues): FormErrors {
  const errors: FormErrors = {};
  const score = Number(values.score);

  if (!values.showName.trim()) {
    errors.showName = "Indica o nome da série.";
  }
  if (!values.score.trim() || !Number.isInteger(score) || score < 1 || score > 10) {
    errors.score = "A nota tem de ser um número inteiro entre 1 e 10.";
  }
  if (!values.comment.trim()) {
    errors.comment = "Escreve um comentário.";
  }

  return errors;
}

export default function NoteForm({ onAddNote }: NoteFormProps) {
  const [values, setValues] = useState<NoteFormValues>({ ...EMPTY_VALUES });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function updateField(field: FormField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmitted(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);
    setSubmitted(false);

    if (Object.keys(nextErrors).length > 0) return;

    onAddNote({
      id: Date.now(),
      showName: values.showName.trim(),
      score: Number(values.score),
      status: values.status,
      comment: values.comment.trim(),
    });

    setValues({ ...EMPTY_VALUES });
    setSubmitted(true);
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-2xl border border-[#222225] bg-[#0D0D0F] p-5 sm:p-7"
    >
      <div>
        <h2 className="text-xl font-semibold">Adicionar nota pessoal</h2>
        <p className="mt-1 text-sm text-[#9C988F]">
          Regista a tua avaliação e uma nota sobre a série.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="note-show-name" className="text-sm font-medium">
          Nome da série
        </label>
        <input
          id="note-show-name"
          name="showName"
          type="text"
          value={values.showName}
          onChange={(event) => updateField("showName", event.currentTarget.value)}
          aria-invalid={Boolean(errors.showName)}
          aria-describedby={errors.showName ? "note-show-name-error" : undefined}
          className={FIELD_CLASS_NAME}
          placeholder="Ex.: The Bear"
          autoComplete="off"
        />
        {errors.showName && (
          <p id="note-show-name-error" role="alert" className="text-sm text-[#FF7A6B]">
            {errors.showName}
          </p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="note-score" className="text-sm font-medium">
            Nota (1–10)
          </label>
          <input
            id="note-score"
            name="score"
            type="number"
            min="1"
            max="10"
            step="1"
            value={values.score}
            onChange={(event) => updateField("score", event.currentTarget.value)}
            aria-invalid={Boolean(errors.score)}
            aria-describedby={errors.score ? "note-score-error" : undefined}
            className={FIELD_CLASS_NAME}
            placeholder="8"
          />
          {errors.score && (
            <p id="note-score-error" role="alert" className="text-sm text-[#FF7A6B]">
              {errors.score}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="note-status" className="text-sm font-medium">
            Estado
          </label>
          <select
            id="note-status"
            name="status"
            value={values.status}
            onChange={(event) => {
              const status = event.currentTarget.value;
              if (!isNoteStatus(status)) return;
              setValues((current) => ({ ...current, status }));
              setSubmitted(false);
            }}
            className={FIELD_CLASS_NAME}
          >
            {NOTE_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status === "por ver" ? "Por ver" : status === "a ver" ? "A ver" : "Vista"}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="note-comment" className="text-sm font-medium">
          Comentário
        </label>
        <textarea
          id="note-comment"
          name="comment"
          rows={4}
          value={values.comment}
          onChange={(event) => updateField("comment", event.currentTarget.value)}
          aria-invalid={Boolean(errors.comment)}
          aria-describedby={errors.comment ? "note-comment-error" : undefined}
          className={FIELD_CLASS_NAME}
          placeholder="O que achaste da série?"
        />
        {errors.comment && (
          <p id="note-comment-error" role="alert" className="text-sm text-[#FF7A6B]">
            {errors.comment}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="flex h-11 cursor-pointer items-center justify-center self-start rounded-full bg-[#4C7DFF] px-5 text-sm font-semibold text-[#070708] hover:bg-[#6B93FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4C7DFF]"
      >
        Guardar nota
      </button>

      {submitted && (
        <p role="status" aria-live="polite" className="text-sm text-[#8FCE9B]">
          Nota adicionada com sucesso.
        </p>
      )}
    </form>
  );
}