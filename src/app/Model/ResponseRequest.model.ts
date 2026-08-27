export type ResponseRequestModel<T> = {
    data: T;
    errors: ErrorModel[] | null;
    success: boolean;
    rows: number;
    totalRows: number;
    errorMessage: string;

}

export type ErrorModel={
    code: number;
    message: string;
}