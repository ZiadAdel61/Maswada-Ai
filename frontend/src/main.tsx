import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import App from "@/app/App"
import { ClerkProvider } from "@clerk/react"
import { LanguageProvider } from "@/contexts/LanguageProvider"
import { IntlWrapper } from "@/components/common/IntlWrapper"
import { BrowserRouter } from "react-router-dom"
const pk=import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if(!pk){
  throw new Error("Missing VITE_CLERK_PUBLISHABLE_KEY")
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider> 
        <IntlWrapper>
        <ClerkProvider publishableKey={pk}>
          <App />
        </ClerkProvider>
        </IntlWrapper>
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>
)
