import Header from "./Header";
import { Box } from "@chakra-ui/react";
import LandingSection from "./LandingSection";
import ProjectsSection from "./ProjectsSection";
import ContactMeSection from "./ContactMeSection";

function App() {
  return (
    <Box>
      <Header />
      <Box pt="72px">
        <LandingSection />
        <ProjectsSection />
        <ContactMeSection />
      </Box>
    </Box>
  );
}

export default App;