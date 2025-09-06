interface TextInputProps {
  placeholder: string;
  onChange: any;
}

export function TextInput({ placeholder}: TextInputProps) {
  return (
    <input
      placeholder={placeholder}
    //   onChange={onChange}
      style={{
        padding: 10,
        margin: 10,
        borderColor: "black",
        borderWidth: 1,
      }}
    />
  );
}
