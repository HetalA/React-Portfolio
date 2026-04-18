import { Avatar, Box, Heading, Text, VStack } from "@chakra-ui/react";

const greeting = "Hello, I am Zendaya!";
const bio1 = "A frontend developer";
const bio2 = "specialised in React";

const LandingSection = () => {
  return (
    <Box
      minH="100vh"
      bg="#2e4372"
      display="flex"
      alignItems="center"
      justifyContent="center"
    >
      <VStack spacing={6}>
        <VStack spacing={3}>
          <Avatar
            src="https://i.pravatar.cc/150?img=7"
            size="xl"
            name="Zendaya"
          />
          <Text color="white" fontSize="md" fontWeight="medium">
            {greeting}
          </Text>
        </VStack>
        <Heading
          color="white"
          fontSize={{ base: "3xl", md: "5xl" }}
          fontWeight="extrabold"
          textAlign="center"
          lineHeight="1.2"
        >
          {bio1}
          <br />
          {bio2}
        </Heading>
      </VStack>
    </Box>
  );
};

export default LandingSection;