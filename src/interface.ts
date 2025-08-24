export interface ResponseType {
    statusCode: number;
    message: string;
    data?: any;
}

export interface AuthCredential {
    email: string;
    password: string;
}

export interface UserType {
    id: number;
    email: string;
    password: string;
}

export interface ProfileType {
    id: number;
    email: string;
}