import { TextInput, TextInputProps } from "react-native";

import { estilo } from "./styles";

export function Email({... rest}: TextInputProps) {

    return(
        <TextInput style ={estilo.email} {... rest} />
    )
    
}