import { Box, Heading, SimpleGrid } from "@chakra-ui/react";
import Card from "./Card";

const projects = [
  {
    title: "React Space",
    description:
      "Handy tool belt to create amazing AR components in a React app, with redux integration via middleware",
    imageSrc: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=600",
  },
  {
    title: "React Infinite Scroll",
    description:
      "A scrollable bottom sheet with virtualisation support, native animations at 60 FPS and fully implemented in JS land 🔥",
    imageSrc: "https://images.unsplash.com/photo-1516156008625-3a9d6067fab5?w=600",
  },
  {
    title: "Photo Gallery",
    description:
      "A One-stop shop for photographers to share and monetize their photos, allowing them to have a second source of income",
    imageSrc: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600",
  },
  {
    title: "Event Planner",
    description:
      "A mobile application for leisure seekers to discover unique events and activities in their city with a few taps",
    imageSrc: "https://images.unsplash.com/photo-1555952517-2e8e729e0b44?w=600",
  },
];

const ProjectsSection = () => {
  return (
    <Box
      id="projects-section"
      minH="100vh"
      bg="#1a5c3a"
      py={16}
      px={{ base: 6, md: 12 }}
    >
      {/* Section Heading */}
      <Heading color="white" size="xl" mb={8}>
        Featured Projects
      </Heading>

      {/* 2-column grid of cards */}
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={8}>
        {projects.map((project, index) => (
          <Card
            key={index}
            title={project.title}
            description={project.description}
            imageSrc={project.imageSrc}
          />
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default ProjectsSection;