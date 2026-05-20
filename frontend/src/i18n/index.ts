import en from "./en.json"
import ar from "./ar.json"

export const messages={
    en,
    ar
}

export const defaultLocale= "en"

export const SupportedLocale= ["en","ar"]
export type Locale= keyof typeof messages
    
