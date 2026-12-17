export type NoteStatus = "por ver" | "a ver" | "vista";

export interface Note {
  id: number;           // gerado com Date.now() ao submeter
  showName: string;
  score: number;        // 1 a 10
  status: NoteStatus;
  comment: string;
}

// valores do formulário antes de serem validados e guardados
export interface NoteFormValues {
  showName: string;
  score: string;
  status: NoteStatus;
  comment: string;
}
