import { useQuery } from "@tanstack/react-query";
import DateCounter from "./DateCounter";
import Header from "./Header";
import Main from "./Main";
import { useEffect, useReducer } from "react";
import Loader from "./Loader";
import Error from "./Error";
import StartScreen from "./StartScreen";

const initialState = {
  questions: [],
  status: "loading",
};

const reducer = (state, action) => {
  switch (action.type) {
    case "dataReceived":
      return {
        ...state,
        questions: action.payload,
        status: "ready",
      };
    case "dataFailed":
      return {
        ...state,
        status: "error",
      };
    default:
      throw new Error("Action unknown");
  }
};

const App = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { questions, status } = state;
  const numQuestions = questions.length;
  const { data, error } = useQuery({
    queryKey: ["questions"],
    queryFn: async () => {
      const response = await fetch(`http://localhost:9000/questions`);

      if (!response.ok) throw new Error("Failed to fetch data");

      return response.json();
    },
    retry: false,
  });

  useEffect(() => {
    if (data) {
      dispatch({ type: "dataReceived", payload: data });
    }
    if (error) dispatch({ type: "dataFailed" });
  }, [data, error]);

  console.log("data:", data);
  return (
    <div className="app">
      <Header />
      {/* <DateCounter /> */}
      <Main className="main">
        {status === "loading" && <Loader />}
        {status === "error" && <Error />}
        {status === "ready" && <StartScreen numQuestions={numQuestions} />}
      </Main>
    </div>
  );
};

export default App;
