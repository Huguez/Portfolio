
export interface User {
   fullname:    string;
   email:       string;
   role:        string;
   description: string[];
   image:       string;
   CV:          string;
   createdAt:   Date;
   updatedAt:   Date;
   uid:         string;
}

export interface IAboutMeForm {
   description: string;
}