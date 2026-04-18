import { createContext, useContext, useState } from "react";
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogOverlay,
} from "@chakra-ui/react";
import { useRef } from "react";

const AlertContext = createContext(undefined);

export const AlertProvider = ({ children }) => {
  const [state, setState] = useState({
    isOpen: false,
    type: "success",
    title: "",
    message: "",
  });

  const cancelRef = useRef();

  const onOpen = ({ type, title, message }) => {
    setState({ isOpen: true, type, title, message });
  };

  const onClose = () => {
    setState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <AlertContext.Provider value={{ onOpen }}>
      {children}

      <AlertDialog
        isOpen={state.isOpen}
        leastDestructiveRef={cancelRef}
        onClose={onClose}
      >
        <AlertDialogOverlay>
          <AlertDialogContent
            bg={state.type === "success" ? "green.300" : "red.300"}
            py={4}
          >
            <AlertDialogHeader fontSize="lg" fontWeight="bold" color="black">
              {state.title}
            </AlertDialogHeader>
            <AlertDialogBody color="black">
              {state.message}
            </AlertDialogBody>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>
    </AlertContext.Provider>
  );
};

export const useAlertContext = () => useContext(AlertContext);