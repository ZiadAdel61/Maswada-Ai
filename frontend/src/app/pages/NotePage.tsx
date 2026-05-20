import { GlassCard } from "@/components/common/GlassCard";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Book, Languages, Pencil } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useNoteApi } from "@/hooks/useNoteApi";
import React, { useState,useEffect ,useCallback, useMemo } from "react";
import type { Note  } from "@/../Types/Note";
import { toast } from "sonner";
import { DeleteDialoge } from "@/components/common/DeleteDialoge";
import AutoSave from "@/components/Note/AutoSave";
import useAutoSave from "@/hooks/useAutoSave";
import useAiFeatures from "@/hooks/useAiFeatures";
import { detectTextDirection } from "@/lib/utils";
import {ArrowRight} from "lucide-react";
import type {Mode} from "@/../Types/Note"
import {FormattedMessage, useIntl} from "react-intl"
import { useLanguage } from "@/hooks/useLanguage";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"




 function NotePage() {
  const intl = useIntl()
  const { isRtl, locale } = useLanguage()
    const navigate=useNavigate()
    const {getNoteById , updateNote,deleteNote}=useNoteApi()
    const {translate ,summarize,rewrite}=useAiFeatures()
    const [note,setNote]=useState<Note | null>(null)
    const [isloading,setIsLoading]=useState<boolean>(true)

   
    const {id}=useParams()
    const handleBack=()=>{
        navigate(-1)
    }
    const [userEdited,setUserEdited]=useState<boolean>(false)

      const contentTextDirection= useMemo(()=>detectTextDirection(note?.content || ""),[note?.content])
         const titleTextDirection= useMemo(()=>detectTextDirection(note?.title || ""),[note?.title])
     const handleSave=useCallback( async()=>{
      if(!note) return
      setAutoSaving("saving")
      const updatedNote=await updateNote(note.id,{title:note.title , content:note.content})
      if(updatedNote){
        setNote(updatedNote)
        setUserEdited(false)
       setAutoSaving("saved")
      }
    },[note,updateNote])
    const {autoSaving,setAutoSaving}=useAutoSave({handleSave , userEdited,note})
        
    useEffect(() => {
      const fetchNote = async () => {
        if(!id) return
        const note = await getNoteById(id)
        setNote(note)
        setIsLoading(false)
      }
      fetchNote()
    }, [getNoteById, id])

    const handleTitleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
      setNote(prev =>prev? {...prev,title:e.target.value }:null)
      setUserEdited(true)
      setAutoSaving("unsaved")
    }

    const handleContentChange=(e:React.ChangeEvent<HTMLTextAreaElement>)=>{
      setNote(prev =>prev? {...prev,content:e.target.value }:null)
      setUserEdited(true)
      setAutoSaving("unsaved")
    }

    const handleTranslate=async()=>{
      if(!note) return
      const translated=await translate({noteId:note.id})
      if(translated){
        setNote(prev =>prev? {...prev,content:translated }:null)
        setUserEdited(true)
        setAutoSaving("unsaved")
        toast.success("Note translated successfully")
        return
      }
      toast.error("Failed to translate note")
    }

    const handleSummarize=async()=>{
      if(!note) return
      const summarized=await summarize({noteId:note.id})
      if(summarized){
        setNote(prev =>prev? {...prev,content:summarized }:null)
        setUserEdited(true)
        setAutoSaving("unsaved")
        toast.success("Note summarized successfully")
        return
      }
      toast.error("Failed to summarize note")
    }

    const handleRewrite=async(mode : Mode)=>{
      if(!note) return
      const rewritten=await rewrite({noteId:note.id,text:note.content,mode:mode})
      if(rewritten){
        setNote(prev =>prev? {...prev,content:rewritten }:null)
        setUserEdited(true)
        setAutoSaving("unsaved")
        toast.success("Note rewritten successfully")
        return
      }
      toast.error("Failed to rewrite note")
    }

    if (isloading && !note) {
      return <div>Loading...</div>
    }

   

  

    const handleDelete=async()=>{
      if(!note) return
      const deleted=await deleteNote(note.id)
     if(deleted){
      navigate(`/${locale}`)
      toast.success("Note deleted successfully")
     }
    }

    return (
        <GlassCard className="p-4 flex flex-col gap-4">
           <div className="flex justify-between "> 
            <div className="flex gap-2">
             <Button onClick={handleBack} variant="outline" className="cursor-pointer">{isRtl ? <ArrowRight /> : <ArrowLeft />}<FormattedMessage id="back" /></Button>
            <AutoSave autoSaving={autoSaving} />
            </div>
            <DeleteDialoge buttonText={intl.formatMessage({ id: "delete" })} title={intl.formatMessage({ id: "delete" })} description="This will permanently delete this note" handleDelete={handleDelete} />
           </div>
           <div className="flex  items-center gap-2">
            <Button onClick={handleTranslate} className="cursor-pointer"><Languages /><FormattedMessage id="translate" /></Button>
            <Button onClick={handleSummarize} className="cursor-pointer"><Book /><FormattedMessage id="summarize" /></Button>
               <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button className="cursor-pointer"><Pencil /><FormattedMessage id="change" /></Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={()=>handleRewrite("comedy")}>
          <FormattedMessage id="comedy" />    
          </DropdownMenuItem>
          <DropdownMenuItem onClick={()=>handleRewrite("casual")}>
            <FormattedMessage id="casual" />    
          </DropdownMenuItem>
          <DropdownMenuItem onClick={()=>handleRewrite("formal")}>
            <FormattedMessage id="formal" />      
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
      </DropdownMenuContent>
    </DropdownMenu>
           </div>
           <div className="flex flex-col gap-4">
            <Input onChange={handleTitleChange} dir={titleTextDirection}  value={note?.title} className="bg-transparent dark:bg-transparent border-none  text-3xl sm:text-4xl md:text-5xl font-bold h-auto py-2   focus-visible:ring-0 " placeholder="Title" ></Input>
            <Textarea onChange={handleContentChange} dir={contentTextDirection}  rows={20} value={note?.content} className="bg-transparent dark:bg-transparent border-none  text-xl sm:text-2xl   focus-visible:ring-0 min-h-[400px]" placeholder="Note Content" ></Textarea>
           </div>
        </GlassCard>
    ) 
}

export default NotePage;