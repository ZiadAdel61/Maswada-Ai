import {  useAuth } from "@clerk/react"
import type {  CreateTranslateDto, CreateTranslateResponseDto ,CreateSummarizeDto,CreateSummarizeResponseDto ,CreateRewriteDto,CreateRewriteResponseDto } from "@/../Types/Note"
import { BASE_API_URL } from "@/lib/utils"


function useAiFeatures(){

    const {getToken}=useAuth()
     const translate = async (note: CreateTranslateDto) => {
            const token = await getToken()
    
            if (!token) {
                console.error("No token provided")
                return null
            }
    
            const response = await fetch(BASE_API_URL + "/api/ai/translate", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(note)
            })
    
            const data:CreateTranslateResponseDto = await response.json();
            return data.result;
        }

        

    const summarize = async (note: CreateSummarizeDto) => {
            const token = await getToken()
    
            if (!token) {
                console.error("No token provided")
                return null
            }
    
            const response = await fetch(BASE_API_URL + "/api/ai/summarize", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(note)
            })
    
            const data:CreateSummarizeResponseDto = await response.json();
            return data.result;
        }

         const rewrite = async (note: CreateRewriteDto) => {
            const token = await getToken()
    
            if (!token) {
                console.error("No token provided")
                return null
            }
    
            const response = await fetch(BASE_API_URL + "/api/ai/rewrite", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(note)
            })
    
            const data:CreateRewriteResponseDto = await response.json();
            return data.result;
        }

        
        return {
            translate,
            summarize,
            rewrite
        }
}

export default useAiFeatures
