
export type Note={
  id: string;
  user_id: string;
  title: string;
  content: string;
  summary: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export type createNoteDt0={
  title: string;
  content: string;
}

export type updateNoteDto={
  title?: string;
  content?: string;
}

export type AutoSavingStatus = "initial" | "saving" | "saved" | "unsaved";


export type CreateTranslateDto= {
noteId?:string
text?:string
}

export type CreateTranslateResponseDto= {
    result: string;
    
} 


export type CreateSummarizeDto= {
noteId?:string
text?:string
}

export type CreateSummarizeResponseDto= {
    result: string;
    
} 

export type CreateRewriteDto= {
noteId?:string
text?:string
mode:Mode
}

export type CreateRewriteResponseDto= {
    result: string;
    
} 


export type Mode="comedy"|"casual"|"formal" 
