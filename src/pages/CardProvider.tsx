import {
  Component,
  createContext,
  createSignal,
  ParentProps,
  useContext,
} from "solid-js";

const [selectedIsEza, setSelectedIsEza] = createSignal(true);

const contextValue = {
  selectedIsEza,
  setSelectedIsEza,
};

const CardContext = createContext(contextValue);

export const CardProvider: Component<ParentProps> = (props) => {
  return (
    <CardContext.Provider value={contextValue}>
      {props.children}
    </CardContext.Provider>
  );
};

export const useCard = () => {
  return useContext(CardContext)!;
};
