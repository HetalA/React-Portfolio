import {
    Box,
    Image,
    Heading,
    Text,
    HStack,
  } from "@chakra-ui/react";
  import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
  import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
  
  const Card = ({ title, description, imageSrc }) => {
    return (
      <Box
        borderRadius="xl"
        overflow="hidden"
        bg="white"
        cursor="pointer"
        _hover={{ transform: "scale(1.02)", transition: "transform 0.2s" }}
      >
        {/* Project Image */}
        <Image
          src={imageSrc}
          alt={title}
          width="100%"
          height="250px"
          objectFit="cover"
        />
  
        {/* Card Content */}
        <Box p={6}>
          <Heading size="md" color="black" mb={3}>
            {title}
          </Heading>
          <Text color="gray.600" fontSize="sm" mb={4}>
            {description}
          </Text>
          <HStack spacing={2} color="black">
            <Text fontSize="sm" fontWeight="medium">
              See more
            </Text>
            <FontAwesomeIcon icon={faArrowRight} size="sm" />
          </HStack>
        </Box>
      </Box>
    );
  };
  
  export default Card;