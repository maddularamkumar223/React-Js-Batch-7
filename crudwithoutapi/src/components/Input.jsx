const Input = ({ label, type, placeholder, value, handleChange }) => {
  return (
    <aside>
      <label htmlFor="">{label}</label>
      <input
        type={type}
        name={label}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
      />
    </aside>
  );
};

export default Input;
