import { axiosInstance } from "./config.service";

// Schemas
import type { ContactPayload, VacationPayload } from "@/schemas/schemas";

// Send the filled Contact form
export const sendContactFn = async (data: ContactPayload) => {
    const response = await axiosInstance.post("/contact", data);
    return response.data;
}

// Send the filled Vacation form
export const sendVacationFn = async (data: VacationPayload) => {
    const response = await axiosInstance.post("/vacation", data);
    return response.data;
}