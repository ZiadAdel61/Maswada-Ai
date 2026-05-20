import type { AutoSavingStatus } from "@/../Types/Note";
import { LoaderCircle } from "lucide-react";
import { CircleCheck } from "lucide-react";
import { CircleAlert } from "lucide-react";


type AutoSaveProps={
    autoSaving: AutoSavingStatus;
}

function AutoSave({ autoSaving }: AutoSaveProps) {
  
switch(autoSaving){
    case "saving":
        return (
            <div className="flex items-center gap-2">
            <LoaderCircle  className="text-zinc-500 size-4 animate-spin" />
             <span className="text-sm  text-zinc-500">Saving...</span>
            </div>
        )
    case "saved":
        return (
            <div className="flex items-center gap-2">
            <CircleCheck className="text-green-500 size-4" />
             <span className="text-sm text-green-500">Saved</span>
            </div>
        )
    case "unsaved":
        return(
            <div className="flex items-center gap-2">
            <CircleAlert  className="text-orange-500 size-4" />
             <span className="text-sm text-orange-500">Unsaved Changes</span>
            </div>
        )
    case "initial":
    default:
        return null
}
}

export default AutoSave