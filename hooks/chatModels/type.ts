interface ChatModelStatus {
    _id: string;
    title: string;
    nickName: string;
    enabled: boolean;
    default: boolean;
    add: string;
    history: string;
    delete: string;
}
  
export type ChatModelState = {
    models: ChatModelStatus[];
    loading: boolean;
    error: string | null;
    anonymously: string;
}