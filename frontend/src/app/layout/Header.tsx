import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/hooks/useLanguage"
import {FormattedMessage} from "react-intl"
import { UserButton } from "@clerk/react"



export function Header() {
const {isRtl, toggleLanguage, locale}=useLanguage()

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="mx-auto w-full max-w-6xl px-4 pt-4 sm:px-6 lg:px-8">
        {/* Using glass class directly - header doesn't need rounded-2xl from glass-card */}
        <div className="glass-card flex items-center justify-between gap-4 rounded-2xl px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              to={`/${locale}`}
              className="text-sm font-semibold tracking-wide"
            >
            <FormattedMessage id="title" />
            </Link>
            <span className="hidden text-xs text-muted-foreground sm:inline">
            <FormattedMessage id="smartNotes" />
            </span>
          </div>

       

          <div className="flex items-center gap-2">
           <Button variant={"outline"} className="cursor-pointer" onClick={toggleLanguage}>{isRtl ? "English" : "العربية"}</Button>
           <UserButton />
          </div>
        </div>
        
   
      </div>
    </header>
  )
}
