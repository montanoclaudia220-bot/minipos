import { http } from "./http";

export type Course = {
    id: number;
    code: string; 
    title: string; 
    departamenId: string; 
   
  

};

export type CreateCourseDto = {
    id: number;
    code: string; 
    title: string; 
    departamenId: string; 
   
};

export type UpdateCourseDto = Partial<CreateCourseDto>;

export const coursesApi = {

    list: () => http<Course[]>("/courses"),
    create: (dto: CreateCourseDto) =>        
        http<Course>("/courses", { method: "POST", body: JSON.stringify(dto) }),
    update: (id: number, dto: UpdateCourseDto) =>
        http<Course>(`/courses/${id}`, {
            method: "PATCH", body: JSON.stringify(dto)
        }),
    remove: (id: number) => http<void>(`/courses/${id}`, { method: "DELETE" }),
};