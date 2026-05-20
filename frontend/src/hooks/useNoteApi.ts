import { useAuth } from "@clerk/react"
import type { Note, createNoteDt0, updateNoteDto } from "@/../Types/Note"
import { useCallback } from "react"
import { BASE_API_URL } from "@/lib/utils"

function useNoteApi() {
    const { getToken } = useAuth()


    const getAllNotes = useCallback(async () => {
        const token = await getToken()

        if (!token) {
            console.error("No token provided")
            return []
        }

        const response = await fetch(BASE_API_URL + "/api/notes", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        })
        const data: { notes: Note[] } = await response.json();
        return data.notes;
    }, [getToken])

    const createNote = async (note: createNoteDt0) => {
        const token = await getToken()

        if (!token) {
            console.error("No token provided")
            return null
        }

        const response = await fetch(BASE_API_URL + "/api/notes", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(note)
        })

        const data: { note: Note } = await response.json();
        return data.note;
    }

    const getNoteById = useCallback(async (id: string) => {
        const token = await getToken()

        if (!token) {
            console.error("No token provided")
            return null
        }

        const response = await fetch(BASE_API_URL + `/api/notes/${id}`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        })

        const data: { note: Note } = await response.json();
        return data.note;
    }, [getToken])

    const updateNote=async(id:string , note:updateNoteDto)=>{
        const token = await getToken()
        if (!token){
            console.error("No token provided")
            return null
        }

        const response = await fetch(BASE_API_URL + "/api/notes/"+ id, {
            method: "PATCH",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(note)
        })

        const data: { note: Note } = await response.json();
        return data.note;
    }


    const deleteNote=async(id:string)=>{
        const token =await getToken()
        if(!token){
            console.error("No token provided")
            return false
        }

        const response=await fetch(BASE_API_URL + "/api/notes/"+ id, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        })

        return response.ok;
    }

    return { getAllNotes, createNote, getNoteById ,updateNote ,deleteNote}



}

export { useNoteApi }