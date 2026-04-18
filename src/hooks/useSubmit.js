import { useCallback, useState } from "react";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const useSubmit = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState(null);

  const submit = useCallback(async (url, data) => {
    setIsLoading(true);
    try {
      await wait(2000);
      const random = Math.random();
      if (random < 0.5) {
        setResponse({
          type: "success",
          message: `Thanks for your submission ${data.firstName}, we will get back to you shortly!`,
        });
      } else {
        throw new Error("Something went wrong");
      }
    } catch (error) {
      setResponse({
        type: "error",
        message: "Something went wrong, please try again later!",
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { isLoading, response, submit };
};

export default useSubmit;