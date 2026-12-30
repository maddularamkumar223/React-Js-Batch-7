const InputField = ({
  label,
  name,
  placeholder,
  handleChange,
  type,
  value,
}) => {
  return (
    <aside>
      <label htmlFor={name}>{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        onChange={handleChange}
        value={value}
        name={name}
      />
    </aside>
  );
};

export default InputField;
