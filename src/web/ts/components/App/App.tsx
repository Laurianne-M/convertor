import { useEffect } from "react";
import type { ServiceContainer } from "../../services/ServiceContainer/ServiceContainer.js";
import { AppContext } from "../../contexts/AppContext/AppContext.js";
import { useLocalizationContext } from "../../contexts/Localization/LocalizationContext.js";
import { Header } from "../Header/Header.js";
import { MainContent } from "../MainContent/MainContent.js";
import { Converter } from "../Converter/Converter.js";
import { Background } from "../Background/Background.js";
import { ZStack } from "../ZStack/ZStack.js";

export type AppProps = {
  container: ServiceContainer;
};

function AppContent() {
  const { uiStrings } = useLocalizationContext();

  useEffect(() => {
    document.title = uiStrings.title;
  }, [uiStrings.title]);

  return (
    <ZStack>
      <Background />
      <div>
        <Header />
        <MainContent>
          <Converter />
        </MainContent>
      </div>
    </ZStack>
  );
}

export function App({ container }: AppProps) {
  return (
    <AppContext container={container}>
      <AppContent />
    </AppContext>
  );
}
