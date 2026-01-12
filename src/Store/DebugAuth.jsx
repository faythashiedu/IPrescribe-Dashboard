import useAuthStore from "./auth.store";

const DebugAuth = () => {
  const state = useAuthStore();
  console.log("Auth store state:", state);
  
  return null; // this component doesn’t render anything
};

export default DebugAuth;
