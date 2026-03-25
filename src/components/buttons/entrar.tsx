import { Text, TouchableOpacity } from "react-native";

import { estilo } from "./styles";

export function Entrar() {
    
    return (
        <TouchableOpacity style = {estilo.entrar}>
            <Text style = {estilo.label}>Entrar</Text>
        </TouchableOpacity>
    )
}