import { IntlProvider } from "react-intl";
import { useLanguage } from "@/hooks/useLanguage";
import {messages} from "@/i18n" 

export function IntlWrapper({children}:{
  children:React.ReactNode
}) {
const {locale}=useLanguage()

  return (
    <IntlProvider messages={messages[locale]} locale={locale} defaultLocale="en">
      {children}
    </IntlProvider>
  );
}