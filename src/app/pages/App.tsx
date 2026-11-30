import { BrowserRouter } from "react-router";
import { RouterContents } from "../router/router";
import { LanguageProvider } from "../../i18n/language-provider";

/** App */
function App() {
  return (
    <LanguageProvider><BrowserRouter>
      <RouterContents />
    </BrowserRouter></LanguageProvider>
  );
}

export default App;
