

import type { AutoSavingStatus ,Note } from "@/../Types/Note";
import { useEffect, useState } from "react";

type Props={
  handleSave:()=>Promise<void> ;
     userEdited:boolean
     note:Note | null;
}

function useAutoSave({handleSave , userEdited,note}:Props){
    const [autoSaving,setAutoSaving]=useState<AutoSavingStatus>("initial")

    useEffect(()=>{
      if(!note || !userEdited) return

      const timeoutId=setTimeout(()=>{
         handleSave()
      },1500)

      return ()=>clearTimeout(timeoutId)
    },[handleSave , note?.title , note?.content , userEdited])
 

    return {autoSaving,setAutoSaving}
}

export default useAutoSave

