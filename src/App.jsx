import axios from "axios";
import React, { useEffect, useReducer } from "react";

const initialState = {
  data: [],
  loader: false,
  err: "",
};

function reduce(state, action) {
  switch (action.type) {
    case "DATA":
      return { ...state, data: action.payload };
    case "LOADING":
      return { ...state, loader: !state.loader };
    case "ERR":
      return { ...state, err: action.payload };
    default:
      return state;
  }
}

const App = () => {
  const [state, dispatch] = useReducer(reduce, initialState);

  useEffect(() => {
    dispatch({ type: "LOADING" });

    axios
      .get("https://69245b583ad095fb8473e105.mockapi.io/user/cards")
      .then((res) => dispatch({ type: "DATA", payload: res.data }))
      .catch((err) => dispatch({ type: "ERR", payload: err.message }))
      .finally(() => dispatch({ type: "LOADING" }));
  }, []);

  return <div>{state?.data?.length}</div>;
};

export default App;
