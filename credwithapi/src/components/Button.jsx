const Button = ({ buttonName, handleFunction }) => {
  return (
    <button onClick={handleFunction && handleFunction}>{buttonName}</button>
  );
};

export default Button;
