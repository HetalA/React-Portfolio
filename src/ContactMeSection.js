import {
  Box,
  Button,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Heading,
  Input,
  Select,
  Textarea,
  VStack,
} from "@chakra-ui/react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useEffect } from "react";
import useSubmit from "./hooks/useSubmit";
import { useAlertContext } from "./alertContext";

const ContactMeSection = () => {
  const { onOpen } = useAlertContext();          
  const { isLoading, response, submit } = useSubmit();

  const formik = useFormik({
    initialValues: {
      firstName: "",
      email: "",
      type: "hireMe",
      comment: "",
    },
    onSubmit: (values) => {
      submit("/api/contact", values);            
    },
    validationSchema: Yup.object({
      firstName: Yup.string().required("Required"),
      email: Yup.string().email("Invalid email address").required("Required"),
      type: Yup.string().required("Required"),
      comment: Yup.string()
        .min(25, "Must be at least 25 characters")
        .required("Required"),
    }),
  });

  useEffect(() => {
    if (response) {
      if (response.type === "success") {
        onOpen({
          type: "success",
          title: "All good!",
          message: response.message,            
        });
        formik.resetForm();                   
      } else {
        onOpen({
          type: "error",
          title: "Oops!",
          message: response.message,
        });
      }
    }
  }, [response]);

  return (
    <Box id="contactme-section" minH="100vh" bg="#4a2db5">
      <Heading color="white" size="2xl">Contact me</Heading>

      <Box>
        <form onSubmit={formik.handleSubmit}>
          <VStack spacing={6} align="stretch">

            <FormControl isInvalid={formik.touched.firstName && !!formik.errors.firstName}>
              <FormLabel color="white" fontSize="lg">Name</FormLabel>
              <Input
                id="firstName"
                bg="transparent"
                color="white"
                size="lg"
                borderRadius="lg"
                _hover={{ borderColor: "white" }}
                _focus={{ borderColor: "teal", boxShadow: "none" }}
                {...formik.getFieldProps("firstName")}
              />
              <FormErrorMessage>{formik.errors.firstName}</FormErrorMessage>
            </FormControl>

            <FormControl isInvalid={formik.touched.email && !!formik.errors.email}>
              <FormLabel color="white" fontSize="lg">Email Address</FormLabel>
              <Input
                id="email"
                type="email"
                bg="transparent"
                color="white"
                size="lg"
                borderRadius="lg"
                _hover={{ borderColor: "white" }}
                _focus={{ borderColor: "teal", boxShadow: "none" }}
                {...formik.getFieldProps("email")}
              />
              <FormErrorMessage>{formik.errors.email}</FormErrorMessage>
            </FormControl>

            <FormControl isInvalid={formik.touched.type && !!formik.errors.type}>
              <FormLabel color="white" fontSize="lg">Type of enquiry</FormLabel>
              <Select
                id="type"
                bg="transparent"
                color="white"
                size="lg"
                borderRadius="lg"
                _hover={{ borderColor: "white" }}
                _focus={{ borderColor: "teal", boxShadow: "none" }}
                {...formik.getFieldProps("type")}
              >
                <option value="hireMe">Freelance project proposal</option>
                <option value="openSource">Open source consultancy session</option>
                <option value="other">Other</option>
              </Select>
              <FormErrorMessage>{formik.errors.type}</FormErrorMessage>
            </FormControl>

            <FormControl isInvalid={formik.touched.comment && !!formik.errors.comment}>
              <FormLabel color="white" fontSize="lg">Your message</FormLabel>
              <Textarea
                id="comment"
                bg="transparent"
                color="white"
                size="lg"
                borderRadius="lg"
                height="250px"
                _hover={{ borderColor: "white" }}
                _focus={{ borderColor: "teal", boxShadow: "none" }}
                {...formik.getFieldProps("comment")}
              />
              <FormErrorMessage>{formik.errors.comment}</FormErrorMessage>
            </FormControl>

            <Button
              type="submit"
              color="white"
              size="lg"
              fontSize="lg"
              borderRadius="lg"
              isLoading={isLoading}
              loadingText="Submitting..."
              _hover={{ bg: "purple" }}
            >
              Submit
            </Button>

          </VStack>
        </form>
      </Box>
    </Box>
  );
};

export default ContactMeSection;