import { GlassCard } from "@/components/common/GlassCard"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import type { Note } from "@/../Types/Note"
import { useNoteApi, } from "@/hooks/useNoteApi"
import {FormattedMessage, useIntl} from "react-intl"
import { useLanguage } from "@/hooks/useLanguage"

export function HomePage() {
  const { getAllNotes, createNote } = useNoteApi()
  const intl = useIntl()
  const { locale } = useLanguage()
  const [notes, setNotes] = useState<Note[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const navigate = useNavigate()

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) 
  )

  useEffect(() => {
    const fetchNotes = async () => {
      const notes = await getAllNotes()
      setNotes(notes)
    }
    fetchNotes()
  }, [getAllNotes])

  const handleCreateNote = async () => {
    const note = await createNote({
      title: "New Note",
      content: ""
    })
    if (note) navigate(`/${locale}/note/${note.id}`)
  }

  const handleNoteClick = (noteId:string)=>{
    navigate(`/${locale}/note/${noteId}`)
  }

  return (
    <div className="space-y-12">
      {/* Hero card */}
      <GlassCard className="px-4 py-6 flex flex-col  gap-4">
        <div className="flex justify-between ">
          <h1 className="text-xl font-bold"><FormattedMessage id="notes" /></h1>
          <Button onClick={handleCreateNote} className="cursor-pointer" ><Plus /> <FormattedMessage id="create" /></Button>
        </div>
        <div className="relative">
          <Search className="absolute top-1/2 left-4 -translate-y-1/2  text-muted-foreground" size={16} />
          <Input 
            placeholder={intl.formatMessage({ id: "search" })} 
            className="pl-10" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-4">
          {filteredNotes.map((note) => (
            <GlassCard onClick={()=>handleNoteClick(note.id)} key={note.id} className="p-4 hover:cursor-pointer">
              <div className="flex flex-col gap-2">
                <h2 className="font-bold">{note.title}</h2>
              </div>
            </GlassCard>
          ))}
        </div>
      </GlassCard>


    </div>
  )
}
