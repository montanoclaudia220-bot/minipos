import { http } from "./http";

export type Departament = {
    id: number;
    name: string;
  
};

export type CreateDepartamentDto = {
   
    name: string;
};

export type UpdateDepartamentDto = Partial<CreateDepartamentDto>;

export const departamentsApi = {

    list: () => http<Departament[]>("/departaments"),
    create: (dto: CreateDepartamentDto) =>        
        http<Departament>("/departaments", { method: "POST", body: JSON.stringify(dto) }),
    update: (id: number, dto: UpdateDepartamentDto) =>
        http<Departament>(`/departaments/${id}`, {
            method: "PATCH", body: JSON.stringify(dto)
        }),
    remove: (id: number) => http<void>(`/departaments/${id}`, { method: "DELETE" }),
};