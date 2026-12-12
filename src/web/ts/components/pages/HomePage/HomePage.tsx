import { useEffect } from "react";
import type { ServiceContainer } from "../../../services/ServiceContainer/ServiceContainer.js";
import { AppContext } from "../../contexts/AppContext/AppContext.js";
import { useLocalizationContext } from "../../contexts/Localization/LocalizationContext.js";
import { Header } from "../../partials/Header/Header.js";
import { MainContent } from "../../partials/MainContent/MainContent.js";
import { Converter } from "../../partials/Converter/Converter.js";
import { Background } from "../../partials/Background/Background.js";
import { ZStack } from "../../design/ZStack/ZStack.js";

export type HomePageProps = {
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

export function HomePage({ container }: HomePageProps) {
  return (
    <AppContext container={container}>
      <AppContent />
    </AppContext>
  );
}
