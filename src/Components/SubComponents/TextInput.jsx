import styled from "styled-components";

const TextInput = styled.input`
  width: ${(props) => props.width || "1.5rem"};
  height: ${(props) => props.height || "1rem"};
  text-align: ${(props) => props.align || "center"};
  font-weight: bold;
  font-size: ${(props) => props.fontSize || "1rem"};
  line-height: ${(props) => props.lineHeight || "1.5rem"};
  color: ${(props) => props.color || "black"};

  /* Remove borders unless focused */
  border: none;
  border-radius: ${(props) => props.radius || "2px"};
  background: transparent;

  /* Chrome, Safari, Edge — remove steppers */
  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    -webkit-appearance: none;
    appearance: none;
    margin: 0;
  }

  /* Firefox — remove steppers */
  &[type="number"] {
    -moz-appearance: textfield;
  }

  &:focus {
    outline: 1.5px solid #333;
    outline-offset: 0;
  }
`;

export default TextInput;